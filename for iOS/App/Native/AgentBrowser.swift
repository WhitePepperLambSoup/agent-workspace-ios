import UIKit
import WebKit

/// The agent's own browser (Android: AgentBrowser, same requests and answers): one web view behind
/// the app's screen, driven by the `browser` and `browser_view` tools. Pages get no bridge to the
/// app, only http(s) pages load, and the engine's own port on this phone is off limits. It keeps its
/// own cookies and storage, apart from the console's.
///
/// Every call blocks an engine thread while the web view work runs on the main queue.
final class AgentBrowser: NSObject, WKNavigationDelegate, WKUIDelegate, WKURLSchemeHandler {
    static let shared = AgentBrowser()

    private static let pageTimeout: TimeInterval = 30
    private static let settleQuiet: TimeInterval = 0.6
    private static let maxScriptResult = 1_000_000
    /// Workspace pages open on this private scheme, served from the opened file's folder.
    private static let fileScheme = "agent-page"
    private static let fileHost = "workspace"
    /// Its own website data, kept between runs (iOS 17: a data store of its own).
    private static let storeIdentifier = UUID(uuidString: "6d1f3c2a-8b4e-4f7a-9c1d-2e3f4a5b6c7d")!

    // Main queue only.
    private var view: WKWebView?
    private var rulePort: Int?
    // Read from engine threads; written on the main queue.
    private let stateLock = NSLock()
    private var loading = false
    private var lastFinished = Date.distantPast
    private var mainFrameError: String?
    private var lastDialog: String?
    private var blocked: String?
    private var fileRoot: URL?
    private var fileOpened: URL?

    private func locked<T>(_ body: () -> T) -> T {
        stateLock.lock()
        defer { stateLock.unlock() }
        return body()
    }

    static func register(_ registry: NativeRegistry) {
        registry.register("AgentBrowser", ["execute": { args in AgentBrowser.shared.execute(try args.string(0)) }])
    }

    func execute(_ raw: String) -> String {
        do {
            guard !Thread.isMainThread else { throw failure("browser_error", "The browser runs on an engine worker thread") }
            guard let request = JSON.object(raw) else { throw failure("browser_error", "invalid request") }
            let result: [String: Any]
            switch request.string("action") ?? "" {
            case "navigate":
                result = try navigate(request.string("url") ?? "", timeout: Self.seconds(request["timeout_ms"], Self.pageTimeout))
            case "open_file": result = try openFile(root: request.string("root") ?? "", path: request.string("path") ?? "")
            // check_page: a workspace page drawn as the user's preview draws it, in a web view of its own.
            case "check_html": result = PageCheck.run(root: request.string("root") ?? "", path: request.string("path") ?? "")
            case "back": result = try back()
            case "evaluate":
                result = try evaluate(request.string("script") ?? "", timeout: Self.seconds(request["timeout_ms"], 10))
            case "settle":
                _ = settle(Self.seconds(request["max_ms"], 15))
                result = state()
            case "screenshot": result = try screenshot()
            case "state": result = state()
            case "clear": result = clear()
            case "close":
                close()
                result = ["ok": true]
            default:
                throw failure("unsupported_action", "Unsupported browser action: \(request.string("action") ?? "")")
            }
            return JSON.string(result)
        } catch let problem as Problem {
            return JSON.string(["ok": false, "error": ["code": problem.code, "message": problem.message]])
        } catch {
            return JSON.string(["ok": false, "error": ["code": "browser_error", "message": error.localizedDescription]])
        }
    }

    private struct Problem: Error {
        let code: String
        let message: String
    }

    private func failure(_ code: String, _ message: String) -> Problem { Problem(code: code, message: message) }

    private static func seconds(_ value: Any?, _ fallback: TimeInterval) -> TimeInterval {
        (value as? NSNumber).map { $0.doubleValue / 1000 } ?? fallback
    }

    private func onMain<T>(_ body: @escaping () -> T) -> T {
        DispatchQueue.main.sync(execute: body)
    }

    // MARK: Addresses

    /// The engine's port; EngineController belongs to the main queue.
    private var enginePort: Int? {
        let read = { EngineController.shared.baseURL.flatMap { URL(string: $0)?.port } }
        return Thread.isMainThread ? read() : DispatchQueue.main.sync(execute: read)
    }

    /// http(s) only, and never this app's own engine port, however its address is written.
    func allowed(_ url: URL) -> Bool {
        guard let scheme = url.scheme?.lowercased(), scheme == "http" || scheme == "https" else { return false }
        return !engine(url)
    }

    private func engine(_ url: URL) -> Bool {
        guard let host = url.host, let port = enginePort else { return false }
        let effective = url.port ?? (url.scheme?.lowercased() == "https" ? 443 : 80)
        return effective == port && Self.thisPhone(host)
    }

    static func thisPhone(_ raw: String) -> Bool {
        var host = (raw.removingPercentEncoding ?? raw).lowercased()
        while host.hasSuffix(".") { host.removeLast() }
        if host == "localhost" || host.hasSuffix(".localhost") { return true }
        let literal = host.trimmingCharacters(in: CharacterSet(charactersIn: "[]"))
        if literal.contains(":") {
            if literal == "::1" || literal == "::" || literal == "0:0:0:0:0:0:0:1" { return true }
            if literal.hasPrefix("::ffff:") { return thisPhone(String(literal.dropFirst(7))) }
            return false
        }
        guard let value = ipv4(host) else { return false }
        return value >> 24 == 127 || value == 0
    }

    /// An IPv4 address in any form WebKit accepts (1 to 4 parts, decimal, octal or hex), or nil.
    private static func ipv4(_ host: String) -> UInt64? {
        let parts = host.split(separator: ".", omittingEmptySubsequences: false).map(String.init)
        guard (1...4).contains(parts.count) else { return nil }
        var numbers: [UInt64] = []
        for part in parts {
            guard !part.isEmpty, part.allSatisfy({ $0.isLetter || $0.isNumber }) else { return nil }
            let number: UInt64?
            if part.hasPrefix("0x") || part.hasPrefix("0X") {
                number = part.count == 2 ? 0 : UInt64(part.dropFirst(2), radix: 16)
            } else if part.count > 1 && part.hasPrefix("0") {
                number = UInt64(part.dropFirst(), radix: 8)
            } else {
                number = UInt64(part, radix: 10)
            }
            guard let number else { return nil }
            numbers.append(number)
        }
        guard numbers.dropLast().allSatisfy({ $0 <= 255 }), let last = numbers.last,
              last < (UInt64(1) << (8 * (5 - numbers.count)))
        else { return nil }
        var value = last
        for (index, number) in numbers.dropLast().enumerated() { value += number << (8 * (3 - index)) }
        return value
    }

    // MARK: The web view

    /// Blocks pages from reaching the engine's port with fetch, frames or images (main queue).
    private func installRules(on view: WKWebView, port: Int, done: @escaping () -> Void) {
        let hosts = ["127\\\\.[0-9.]+", "localhost", "[^/]*\\\\.localhost", "\\\\[::1\\\\]", "0\\\\.0\\\\.0\\\\.0", "\\\\[::\\\\]"]
        let rules = hosts.map { "{\"trigger\":{\"url-filter\":\"^https?://\($0):\(port)/\"},\"action\":{\"type\":\"block\"}}" }
        let source = "[" + rules.joined(separator: ",") + "]"
        WKContentRuleListStore.default().compileContentRuleList(forIdentifier: "agent-browser-\(port)", encodedContentRuleList: source) { list, error in
            if let error { NSLog("[content rules] in-app browser: %@", error.localizedDescription) }
            view.configuration.userContentController.removeAllContentRuleLists()
            if let list { view.configuration.userContentController.add(list) }
            self.rulePort = port
            done()
        }
    }

    private func webView() throws -> WKWebView {
        let port = enginePort
        let ready = DispatchSemaphore(value: 0)
        let made: WKWebView = onMain {
            if let view = self.view {
                if let port, port != self.rulePort { self.installRules(on: view, port: port) { ready.signal() } } else { ready.signal() }
                return view
            }
            let configuration = WKWebViewConfiguration()
            configuration.websiteDataStore = WKWebsiteDataStore(forIdentifier: Self.storeIdentifier)
            configuration.setURLSchemeHandler(self, forURLScheme: Self.fileScheme)
            configuration.preferences.javaScriptCanOpenWindowsAutomatically = false
            configuration.mediaTypesRequiringUserActionForPlayback = .all
            configuration.allowsInlineMediaPlayback = true
            let window = IsolatedHtml.hostWindow()
            let size = window?.bounds.size ?? CGSize(width: 390, height: 844)
            let view = WKWebView(frame: CGRect(origin: .zero, size: size), configuration: configuration)
            view.navigationDelegate = self
            view.uiDelegate = self
            view.isUserInteractionEnabled = false
            view.backgroundColor = .white
            view.isOpaque = true
            // Behind the app's own screen: a web view outside any window stops drawing and may stop its scripts.
            window?.insertSubview(view, at: 0)
            self.view = view
            if let port { self.installRules(on: view, port: port) { ready.signal() } } else { ready.signal() }
            return view
        }
        _ = ready.wait(timeout: .now() + 10)
        return made
    }

    /// Waits for the page to finish loading and stay quiet briefly; false on timeout.
    private func settle(_ maximum: TimeInterval) -> Bool {
        let deadline = Date().addingTimeInterval(min(max(maximum, 0.1), Self.pageTimeout))
        while Date() < deadline {
            let quiet = locked { !loading && Date().timeIntervalSince(lastFinished) >= Self.settleQuiet }
            if quiet && onMain({ (self.view?.estimatedProgress ?? 1) >= 1 }) { return true }
            Thread.sleep(forTimeInterval: 0.1)
        }
        return false
    }

    private func navigate(_ address: String, timeout: TimeInterval) throws -> [String: Any] {
        guard let url = URL(string: address), allowed(url) else {
            throw failure("blocked_url", "Only http and https pages can be opened (not this app's own port)")
        }
        return try load(url, timeout: timeout)
    }

    private func load(_ url: URL, timeout: TimeInterval) throws -> [String: Any] {
        let browser = try webView()
        locked {
            blocked = nil
            loading = true
        }
        onMain { _ = browser.load(URLRequest(url: url)) }
        let finished = settle(timeout)
        var result = state()
        result["timed_out"] = !finished
        return result
    }

    /// Workspace files open on a private scheme served from the opened file's folder (never above
    /// it), so pages the agent wrote load with their images, scripts and styles.
    private func openFile(root: String, path: String) throws -> [String: Any] {
        let folder = URL(fileURLWithPath: root).resolvingSymlinksInPath().standardizedFileURL
        let target = folder.appendingPathComponent(path).resolvingSymlinksInPath().standardizedFileURL
        var isDirectory: ObjCBool = false
        guard FileManager.default.fileExists(atPath: target.path, isDirectory: &isDirectory), !isDirectory.boolValue,
              target.path.hasPrefix(folder.path + "/")
        else { throw failure("bad_path", "The file is not inside the opened folder") }
        locked {
            fileRoot = folder
            fileOpened = target
        }
        let relative = String(target.path.dropFirst(folder.path.count + 1)).split(separator: "/")
            .map { $0.addingPercentEncoding(withAllowedCharacters: .urlPathAllowed.subtracting(CharacterSet(charactersIn: "/?#"))) ?? String($0) }
            .joined(separator: "/")
        guard let url = URL(string: "\(Self.fileScheme)://\(Self.fileHost)/\(relative)") else {
            throw failure("bad_path", "The file name cannot be opened")
        }
        return try load(url, timeout: Self.pageTimeout)
    }

    private func back() throws -> [String: Any] {
        let browser = try webView()
        let moved: Bool = onMain {
            guard browser.canGoBack else { return false }
            browser.goBack()
            return true
        }
        if moved {
            locked { loading = true }
            _ = settle(Self.pageTimeout)
        }
        var result = state()
        result["moved"] = moved
        return result
    }

    private func evaluate(_ script: String, timeout: TimeInterval) throws -> [String: Any] {
        guard !script.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty, script.count <= 200_000 else {
            throw failure("browser_error", "The script is empty or too long")
        }
        let browser = try webView()
        let done = DispatchSemaphore(value: 0)
        var answer: String = "null"
        DispatchQueue.main.async {
            browser.evaluateJavaScript(script, in: nil, in: .page) { result in
                // Android hands back the value as JSON text; so does this.
                if case .success(let value) = result, !(value is NSNull),
                   let data = try? JSONSerialization.data(withJSONObject: value, options: [.fragmentsAllowed]),
                   let text = String(data: data, encoding: .utf8) {
                    answer = text
                }
                done.signal()
            }
        }
        guard done.wait(timeout: .now() + min(max(timeout, 0.5), 30)) == .success else {
            throw failure("script_timeout", "The page did not answer in time")
        }
        guard answer.utf8.count <= Self.maxScriptResult else { throw failure("result_too_large", "The page returned too much data") }
        var result = state()
        result["value"] = answer
        return result
    }

    private func state() -> [String: Any] {
        let (url, title, canGoBack): (String, String, Bool) = onMain {
            (self.view?.url?.absoluteString ?? "", self.view?.title ?? "", self.view?.canGoBack ?? false)
        }
        var result: [String: Any] = ["ok": true, "url": url, "title": title, "can_go_back": canGoBack]
        locked {
            result["loading"] = loading
            if let mainFrameError { result["load_error"] = mainFrameError }
            if let lastDialog { result["dialog"] = lastDialog; self.lastDialog = nil }
            if let blocked { result["blocked_navigation"] = blocked; self.blocked = nil }
        }
        return result
    }

    private func screenshot() throws -> [String: Any] {
        guard onMain({ self.view != nil }) else { throw failure("no_page", "Open a page first") }
        let done = DispatchSemaphore(value: 0)
        var image: UIImage?
        DispatchQueue.main.async {
            guard let view = self.view else { done.signal(); return }
            let configuration = WKSnapshotConfiguration()
            configuration.afterScreenUpdates = true
            view.takeSnapshot(with: configuration) { snapshot, _ in
                image = snapshot
                done.signal()
            }
        }
        guard done.wait(timeout: .now() + 10) == .success, let image else {
            throw failure("browser_error", "The page could not be drawn")
        }
        var result = state()
        result["screenshot"] = try Self.saveCapture(image, prefix: "browser-", markBlank: true)
        return result
    }

    /// A picture for the model, at most 1600 pixels on its longer side, in the workspace's private
    /// capture folder (the engine reads it from there); keeps the newest twenty with the prefix.
    static func saveCapture(_ image: UIImage, prefix: String, markBlank: Bool = false) throws -> [String: Any] {
        let pixels = CGSize(width: image.size.width * image.scale, height: image.size.height * image.scale)
        let factor = min(1.0, 1600.0 / Double(max(pixels.width, pixels.height, 1)))
        let size = CGSize(width: max(1, Int(Double(pixels.width) * factor)), height: max(1, Int(Double(pixels.height) * factor)))
        let format = UIGraphicsImageRendererFormat()
        format.scale = 1
        format.opaque = true
        let scaled = UIGraphicsImageRenderer(size: size, format: format).image { context in
            UIColor.white.setFill()
            context.fill(CGRect(origin: .zero, size: size))
            image.draw(in: CGRect(origin: .zero, size: size))
        }
        guard let png = scaled.pngData() else { throw Problem(code: "browser_error", message: "The screenshot could not be encoded") }
        let folder = AppPaths.workspaceDir.appendingPathComponent("automation/screenshots", isDirectory: true)
        try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        let name = "\(prefix)\(UUID().uuidString.lowercased()).png"
        let output = folder.appendingPathComponent(name)
        try png.write(to: output)
        let old = (try? FileManager.default.contentsOfDirectory(at: folder, includingPropertiesForKeys: [.contentModificationDateKey])) ?? []
        let shots = old.filter { $0.lastPathComponent.hasPrefix(prefix) && $0.pathExtension == "png" }
            .sorted { modified($0) > modified($1) }
        for file in shots.dropFirst(20) { try? FileManager.default.removeItem(at: file) }
        var capture: [String: Any] = [
            "path": "automation/screenshots/\(name)", "absolute_path": output.path, "media_type": "image/png",
            "width": Int(size.width), "height": Int(size.height),
        ]
        if markBlank { capture["blank"] = uniform(scaled) }
        return capture
    }

    private static func modified(_ url: URL) -> Date {
        (try? url.resourceValues(forKeys: [.contentModificationDateKey]).contentModificationDate) ?? .distantPast
    }

    /// A one-colour image: the page did not draw.
    private static func uniform(_ image: UIImage) -> Bool {
        guard let cgImage = image.cgImage, let data = cgImage.dataProvider?.data, let bytes = CFDataGetBytePtr(data) else { return false }
        let perPixel = max(1, cgImage.bitsPerPixel / 8)
        func pixel(_ x: Int, _ y: Int) -> UInt32 {
            let offset = y * cgImage.bytesPerRow + x * perPixel
            var value: UInt32 = 0
            for index in 0..<min(perPixel, 4) { value = value << 8 | UInt32(bytes[offset + index]) }
            return value
        }
        let first = pixel(0, 0)
        for row in 0..<64 {
            for column in 0..<48 where pixel((cgImage.width - 1) * column / 47, (cgImage.height - 1) * row / 63) != first {
                return false
            }
        }
        return true
    }

    /// Forgets cookies, storage and history, e.g. after signing in somewhere for one task.
    private func clear() -> [String: Any] {
        close()
        let done = DispatchSemaphore(value: 0)
        DispatchQueue.main.async {
            WKWebsiteDataStore(forIdentifier: Self.storeIdentifier)
                .removeData(ofTypes: WKWebsiteDataStore.allWebsiteDataTypes(), modifiedSince: .distantPast) { done.signal() }
        }
        _ = done.wait(timeout: .now() + 10)
        return ["ok": true]
    }

    private func close() {
        onMain {
            self.view?.stopLoading()
            self.view?.removeFromSuperview()
            self.view = nil
            self.rulePort = nil
        }
        locked { loading = false }
    }

    // MARK: WKNavigationDelegate

    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let url = action.request.url else { return decisionHandler(.cancel) }
        if url.scheme == Self.fileScheme && url.host == Self.fileHost { return decisionHandler(.allow) }
        if url.scheme == "about" || url.scheme == "data" || url.scheme == "blob" { return decisionHandler(.allow) }
        if allowed(url) {
            // Leaving the workspace page: its folder is no longer served to anyone.
            if action.targetFrame?.isMainFrame == true {
                locked {
                    fileRoot = nil
                    fileOpened = nil
                }
            }
            return decisionHandler(.allow)
        }
        locked { blocked = String(url.absoluteString.prefix(300)) }
        decisionHandler(.cancel)
    }

    func webView(_ webView: WKWebView, didStartProvisionalNavigation navigation: WKNavigation!) {
        locked {
            loading = true
            mainFrameError = nil
        }
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        locked {
            loading = false
            lastFinished = Date()
        }
    }

    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) { failed(error) }

    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) { failed(error) }

    private func failed(_ error: Error) {
        let nsError = error as NSError
        locked {
            loading = false
            lastFinished = Date()
            // A navigation this browser cancelled itself is not a load error.
            if !(nsError.domain == NSURLErrorDomain && nsError.code == NSURLErrorCancelled) && nsError.code != 102 {
                mainFrameError = "\(nsError.code): \(nsError.localizedDescription)"
            }
        }
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        locked {
            loading = false
            mainFrameError = "the page's process ended; open it again"
        }
    }

    // MARK: WKUIDelegate: no one is looking at this page

    func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping () -> Void) {
        locked { lastDialog = "alert: \(message.prefix(500))" }
        completionHandler()
    }

    func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage message: String,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (Bool) -> Void) {
        locked { lastDialog = "confirm (declined): \(message.prefix(500))" }
        completionHandler(false)
    }

    func webView(_ webView: WKWebView, runJavaScriptTextInputPanelWithPrompt prompt: String, defaultText: String?,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (String?) -> Void) {
        locked { lastDialog = "prompt (declined): \(prompt.prefix(500))" }
        completionHandler(nil)
    }

    // MARK: Workspace page files

    private static let webExtensions: Set<String> = [
        "html", "htm", "css", "js", "mjs", "json", "map", "svg", "png", "jpg", "jpeg", "gif", "webp",
        "avif", "bmp", "ico", "woff", "woff2", "ttf", "otf", "wasm",
    ]
    private static let secretNames: Set<String> = [
        ".env", ".envrc", ".git-credentials", ".netrc", ".npmrc", ".pypirc", "_netrc", "credentials",
        "credentials.json", "id_dsa", "id_ecdsa", "id_ed25519", "id_rsa", "id_xmss", "known_hosts",
        "secrets.json", "terraform.rc",
    ]
    private static let secretFolders: Set<String> = [".git", ".aws", ".azure", ".docker", ".kube", ".ssh", "gcloud"]
    private static let secretSuffixes = [".jks", ".key", ".keystore", ".p12", ".pem", ".pfx", ".ppk"]

    /// What a workspace page may load from its folder (Android: WorkspacePageFiles).
    static func servable(_ segments: [String]) -> Bool {
        let parts = segments.filter { !$0.isEmpty }.map { $0.lowercased() }
        guard let name = parts.last else { return false }
        if parts.contains(where: { secretFolders.contains($0) }) { return false }
        if secretNames.contains(name) || name.hasPrefix(".env.") || secretSuffixes.contains(where: { name.hasSuffix($0) }) { return false }
        return webExtensions.contains((name as NSString).pathExtension)
    }

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url else { return }
        let (root, opened) = locked { (fileRoot, fileOpened) }
        let segments = url.path.split(separator: "/").map { String($0) }
        guard url.host == Self.fileHost, let root, !segments.contains("..") else { return respond(task, url, status: 404, type: "text/plain", body: Data()) }
        let file = segments.reduce(root) { $0.appendingPathComponent($1) }.resolvingSymlinksInPath().standardizedFileURL
        var isDirectory: ObjCBool = false
        guard file.path.hasPrefix(root.path + "/"), FileManager.default.fileExists(atPath: file.path, isDirectory: &isDirectory),
              !isDirectory.boolValue
        else { return respond(task, url, status: 404, type: "text/plain", body: Data()) }
        // Everything else only as part of a web page, and nothing secret by any part of its path.
        let relative = String(file.path.dropFirst(root.path.count + 1)).split(separator: "/").map(String.init)
        guard file == opened || Self.servable(relative), let body = try? Data(contentsOf: file) else {
            return respond(task, url, status: 404, type: "text/plain", body: Data())
        }
        let type: String
        switch file.pathExtension.lowercased() {
        case "html", "htm": type = "text/html; charset=utf-8"
        case "css": type = "text/css; charset=utf-8"
        case "js", "mjs": type = "text/javascript; charset=utf-8"
        case "json", "map": type = "application/json"
        case "svg": type = "image/svg+xml"
        case "png": type = "image/png"
        case "jpg", "jpeg": type = "image/jpeg"
        case "gif": type = "image/gif"
        case "webp": type = "image/webp"
        case "wasm": type = "application/wasm"
        case "txt", "md": type = "text/plain; charset=utf-8"
        default: type = "application/octet-stream"
        }
        respond(task, url, status: 200, type: type, body: body)
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}

    private func respond(_ task: WKURLSchemeTask, _ url: URL, status: Int, type: String, body: Data) {
        let headers = ["Content-Type": type, "Cache-Control": "no-store", "Content-Length": String(body.count)]
        task.didReceive(HTTPURLResponse(url: url, statusCode: status, httpVersion: "HTTP/1.1", headerFields: headers)!)
        task.didReceive(body)
        task.didFinish()
    }
}

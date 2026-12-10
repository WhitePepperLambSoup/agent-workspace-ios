import CryptoKit
import UIKit
import WebKit

/// run_python (ios_adapter/python_tool.py): Python code in a sandbox. iOS does not let an app start
/// another program, and code the model writes should not run inside the app's own interpreter next
/// to the engine and its keys, so it runs in Pyodide (CPython compiled to WebAssembly) in a web view
/// behind the app's screen: WebKit runs it in a separate, sandboxed process that a crash, a runaway
/// loop or too much memory takes down without the app.
///
/// - The page and Pyodide load from the app (scheme aw-python:); its content policy allows no other
///   address, so code cannot reach the network. Packages that are not in the app (Pyodide's own
///   distribution, PyPI for pure-Python ones) are fetched here, checked against their SHA-256 and
///   kept for next time.
/// - Workspace files are copied into the worker before a run, only those new or changed since the
///   last one; files the run writes or deletes are copied back.
/// - The worker stays up between runs and is started ahead of time while a task runs for someone
///   who used Python lately, with the packages they used; it is let go after five idle minutes, on a
///   memory warning or when the app leaves the screen.
final class PythonSandbox: NSObject {
    static let shared = PythonSandbox()

    static let scheme = "aw-python"
    private static let host = "sandbox"
    private static let pageURL = URL(string: "\(scheme)://\(host)/index.html")!
    private static let pypiBases = ["https://pypi.org/pypi/", "https://pypi.tuna.tsinghua.edu.cn/pypi/"]
    private static let pypiFileHosts: Set<String> = ["files.pythonhosted.org", "pypi.tuna.tsinghua.edu.cn"]
    private static let idleRelease: TimeInterval = 300
    private static let recentUse: TimeInterval = 14 * 86400
    private static let lastUsedKey = "python_sandbox_last_used"
    private static let modulesKey = "python_sandbox_modules"
    private static let pipKey = "python_sandbox_pip_names"
    private static let preloadable: Set<String> = ["numpy", "pandas", "matplotlib", "scipy", "sympy", "PIL", "sklearn"]
    private static let liveKeep = 256 * 1024

    // Copied in per run: files up to 32 MB, 128 MB and 5000 files in all.
    private static let fileLimit: Int64 = 32 * 1024 * 1024
    private static let totalLimit: Int64 = 128 * 1024 * 1024
    private static let entryLimit = 5000
    private static let skippedFolders: Set<String> = ["node_modules", "__pycache__", "venv"]

    static let bundleDir: URL? = Bundle.main.resourceURL?.appendingPathComponent("python", isDirectory: true)

    private static let cacheDir: URL = {
        let base = FileManager.default.urls(for: .cachesDirectory, in: .userDomainMask)[0]
        return base.appendingPathComponent("python-sandbox", isDirectory: true)
    }()

    static var available: Bool {
        guard let bundleDir else { return false }
        return FileManager.default.fileExists(atPath: bundleDir.appendingPathComponent("pyodide/pyodide.mjs").path)
    }

    /// Pyodide's version (its package.json), for the CDN address of packages not in the app.
    static let version: String = {
        guard let url = bundleDir?.appendingPathComponent("pyodide/package.json"),
              let data = try? Data(contentsOf: url),
              let object = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
              let version = object["version"] as? String
        else { return "" }
        return version
    }()

    /// file name → SHA-256 of each package in Pyodide's lock file.
    private static let packageDigests: [String: String] = {
        guard let url = bundleDir?.appendingPathComponent("pyodide/pyodide-lock.json"),
              let data = try? Data(contentsOf: url),
              let object = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
              let packages = object["packages"] as? [String: [String: Any]]
        else { return [:] }
        var digests: [String: String] = [:]
        for entry in packages.values {
            if let name = entry["file_name"] as? String, let digest = entry["sha256"] as? String { digests[name] = digest.lowercased() }
        }
        return digests
    }()

    static func register(_ registry: NativeRegistry) {
        registry.register("IosPython", [
            "available": { _ in available },
            "start": { args in shared.start(try args.string(0)) },
            "poll": { args in shared.poll(try args.string(0)) },
            "stop": { args in shared.stop(try args.string(0)); return true },
            "prepare": { _ in shared.prepare(); return true },
            "status": { _ in JSON.string(shared.status()) },
        ])
    }

    // MARK: Runs (any thread)

    private final class Run {
        let id: String
        let root: URL
        var command: [String: Any]
        var pending = ""
        var live = ""
        var result: [String: Any]?
        var writeErrors: [String] = []
        var kept: [String] = []
        var startup = "cold"
        var leftOut: [String] = []
        var leftOutCount = 0

        init(id: String, root: URL, command: [String: Any]) {
            self.id = id
            self.root = root
            self.command = command
        }
    }

    private let lock = NSLock()
    private var runs: [String: Run] = [:]
    private let io = DispatchQueue(label: "python-sandbox-io")
    private let reads = DispatchQueue(label: "python-sandbox-reads", attributes: .concurrent)

    private func locked<T>(_ body: () -> T) -> T {
        lock.lock()
        defer { lock.unlock() }
        return body()
    }

    /// Queues a run. The request: root, cwd, mode ("code" or "script"), code or script (relative to
    /// root), args, input, packages, timeout_seconds.
    func start(_ requestJson: String) -> String {
        guard Self.available else { return JSON.failure("Python is not part of this build of the app") }
        guard let request = JSON.object(requestJson), let rootText = request.string("root") else {
            return JSON.failure("invalid request")
        }
        let root = URL(fileURLWithPath: rootText).resolvingSymlinksInPath().standardizedFileURL
        var isDirectory: ObjCBool = false
        guard FileManager.default.fileExists(atPath: root.path, isDirectory: &isDirectory), isDirectory.boolValue else {
            return JSON.failure("the workspace folder is not there")
        }
        let mode = request.string("mode") == "script" ? "script" : "code"
        let cwd = request.string("cwd") ?? "."
        guard cwd == "." || Self.contained(root, cwd) != nil else { return JSON.failure("cwd is outside the workspace") }
        if mode == "script" {
            guard let script = request.string("script"), let file = Self.contained(root, script),
                  FileManager.default.fileExists(atPath: file.path)
            else { return JSON.failure("the script is not in the workspace") }
        }
        let listing = Self.listing(root)
        let id = UUID().uuidString
        var command: [String: Any] = [
            "id": id, "mode": mode, "cwd": cwd, "root_key": root.path, "files": listing.entries,
            "args": request["args"] as? [String] ?? [], "packages": request["packages"] as? [String] ?? [],
            "timeout_seconds": min(max(request.int("timeout_seconds") ?? 60, 1), 600),
        ]
        if let code = request.string("code") { command["code"] = code }
        if let script = request.string("script") { command["script"] = script }
        if let input = request.string("input") { command["input"] = input }
        let run = Run(id: id, root: root, command: command)
        run.leftOut = Array(listing.leftOut.prefix(20))
        run.leftOutCount = listing.leftOut.count
        locked { runs[id] = run }
        UserDefaults.standard.set(Date().timeIntervalSince1970, forKey: Self.lastUsedKey)
        DispatchQueue.main.async {
            self.waiting.append(id)
            self.pump()
        }
        return JSON.ok(["run_id": id, "files_listed": listing.entries.count])
    }

    /// New output since the last poll, and the result once the run is over.
    func poll(_ id: String) -> String {
        let answer: [String: Any]? = locked {
            guard let run = runs[id] else { return nil }
            var answer: [String: Any] = ["output": run.pending, "done": run.result != nil]
            run.pending = ""
            if let result = run.result {
                var merged = result
                if !run.writeErrors.isEmpty { merged["write_errors"] = Array(run.writeErrors.prefix(20)) }
                if !run.kept.isEmpty { merged["kept"] = Array(run.kept.prefix(20)) }
                if run.leftOutCount > 0 {
                    merged["left_out"] = run.leftOut
                    merged["left_out_count"] = run.leftOutCount
                }
                merged["startup"] = run.startup
                answer["result"] = merged
                runs[id] = nil
            }
            return answer
        }
        guard let answer else { return JSON.failure("no such run") }
        return JSON.ok(answer)
    }

    func stop(_ id: String) {
        DispatchQueue.main.async {
            if self.active == id {
                self.evaluate("window.__awSandbox && __awSandbox.stop(\(JSON.string(id)))")
            } else if let index = self.waiting.firstIndex(of: id) {
                self.waiting.remove(at: index)
                self.finish(id, ["stopped": true, "exit_code": NSNull(), "stdout": "", "stderr": ""])
            }
        }
    }

    /// Starts the worker ahead of a run.
    func prepare() {
        DispatchQueue.main.async { self.ensurePage() }
    }

    /// While a task runs (TaskMonitor): the worker is made ready for someone who used Python lately.
    func taskActive() {
        dispatchPrecondition(condition: .onQueue(.main))
        let last = UserDefaults.standard.double(forKey: Self.lastUsedKey)
        guard Self.available, last > 0, Date().timeIntervalSince1970 - last < Self.recentUse,
              UIApplication.shared.applicationState != .background
        else { return }
        ensurePage()
        scheduleRelease()
    }

    func status() -> [String: Any] {
        let read: () -> [String: Any] = {
            [
                "available": Self.available, "version": Self.version, "page": self.webView != nil,
                "booted": self.bootMs != nil, "boot_ms": jsonValue(self.bootMs), "warm_ms": jsonValue(self.warmMs),
                "warmed": self.warmed, "boot_error": jsonValue(self.bootError), "queued": self.waiting.count,
                "running": self.active != nil,
            ]
        }
        return Thread.isMainThread ? read() : DispatchQueue.main.sync(execute: read)
    }

    // MARK: The page (main queue)

    private var webView: WKWebView?
    private var pageReady = false
    private var bootMs: Int?
    private var warmMs: Int?
    private var warmed: [String] = []
    private var bootError: String?
    private var waiting: [String] = []
    private var active: String?
    private var activeRoot: URL?
    private var releaseWork: DispatchWorkItem?
    private var stoppedTasks = Set<ObjectIdentifier>()
    private var observing = false

    private func ensurePage() {
        dispatchPrecondition(condition: .onQueue(.main))
        guard webView == nil, Self.available else { return }
        if !observing {
            observing = true
            let center = NotificationCenter.default
            center.addObserver(self, selector: #selector(releaseIfIdle), name: UIApplication.didReceiveMemoryWarningNotification, object: nil)
            center.addObserver(self, selector: #selector(releaseIfIdle), name: UIApplication.didEnterBackgroundNotification, object: nil)
        }
        let configuration = WKWebViewConfiguration()
        configuration.websiteDataStore = .nonPersistent()
        configuration.setURLSchemeHandler(self, forURLScheme: Self.scheme)
        configuration.preferences.javaScriptCanOpenWindowsAutomatically = false
        configuration.userContentController.add(WeakScriptHandler(self), name: "awPython")
        let view = WKWebView(frame: CGRect(x: 0, y: 0, width: 2, height: 2), configuration: configuration)
        view.navigationDelegate = self
        view.isUserInteractionEnabled = false
        view.alpha = 0.01
        // Behind the app's own screen: a web view outside any window may stop running its scripts.
        IsolatedHtml.hostWindow()?.insertSubview(view, at: 0)
        webView = view
        pageReady = false
        bootMs = nil
        warmMs = nil
        warmed = []
        bootError = nil
        IsolatedHtml.rules { list in
            if let list, let view = self.webView { view.configuration.userContentController.add(list) }
            self.webView?.load(URLRequest(url: Self.pageURL))
        }
    }

    private func bootOptions() -> [String: Any] {
        let modules = (UserDefaults.standard.array(forKey: Self.modulesKey) as? [String] ?? []).filter(Self.preloadable.contains)
        let pip = UserDefaults.standard.dictionary(forKey: Self.pipKey) as? [String: String] ?? [:]
        return ["preload": Array(modules.prefix(4)), "pip": pip]
    }

    private func evaluate(_ script: String) {
        webView?.evaluateJavaScript(script, completionHandler: nil)
    }

    private func pump() {
        dispatchPrecondition(condition: .onQueue(.main))
        releaseWork?.cancel()
        guard active == nil, !waiting.isEmpty else { return }
        guard webView != nil, pageReady else { return ensurePage() }
        let id = waiting.removeFirst()
        guard let run = locked({ runs[id] }) else { return pump() }
        active = id
        activeRoot = run.root
        let startup = bootMs == nil ? "cold" : "warm"
        locked { run.startup = startup }
        evaluate("__awSandbox.run(\(JSON.string(run.command)))")
    }

    private func finish(_ id: String, _ result: [String: Any]) {
        dispatchPrecondition(condition: .onQueue(.main))
        // After the files the run wrote are in (they are written in order on the same queue).
        io.async {
            self.locked {
                guard let run = self.runs[id] else { return }
                var result = result
                if result["stdout"] == nil { result["stdout"] = run.live }
                run.result = result
            }
            DispatchQueue.main.async {
                if self.active == id {
                    self.active = nil
                    self.activeRoot = nil
                }
                self.pump()
                self.scheduleRelease()
            }
        }
    }

    private func failAll(_ message: String) {
        let ids = (active.map { [$0] } ?? []) + waiting
        active = nil
        activeRoot = nil
        waiting = []
        for id in ids { finish(id, ["error": message, "exit_code": NSNull(), "stderr": ""]) }
    }

    private func scheduleRelease() {
        releaseWork?.cancel()
        let work = DispatchWorkItem { [weak self] in self?.releaseIfIdle() }
        releaseWork = work
        DispatchQueue.main.asyncAfter(deadline: .now() + Self.idleRelease, execute: work)
    }

    @objc private func releaseIfIdle() {
        guard active == nil, waiting.isEmpty, let view = webView else { return }
        view.stopLoading()
        view.removeFromSuperview()
        webView = nil
        pageReady = false
        bootMs = nil
    }

    private func remember(modules: [String]) {
        let picked = modules.filter(Self.preloadable.contains)
        guard !picked.isEmpty else { return }
        var list = UserDefaults.standard.array(forKey: Self.modulesKey) as? [String] ?? []
        list.removeAll(where: picked.contains)
        list.insert(contentsOf: picked, at: 0)
        UserDefaults.standard.set(Array(list.prefix(6)), forKey: Self.modulesKey)
    }

    // MARK: Workspace files

    /// A path inside `root`, or nil (absolute paths, "..", links out of the folder).
    static func contained(_ root: URL, _ relative: String) -> URL? {
        guard !relative.isEmpty, !relative.hasPrefix("/"), !relative.split(separator: "/").contains("..") else { return nil }
        let candidate = root.appendingPathComponent(relative).standardizedFileURL
        let resolved = candidate.resolvingSymlinksInPath()
        let base = root.path.hasSuffix("/") ? root.path : root.path + "/"
        guard candidate.path.hasPrefix(base), resolved.path.hasPrefix(base) || resolved.path == candidate.path else { return nil }
        return candidate
    }

    /// What is copied in: [path, size, mtime ms] per file and [path, -1, 0] per folder; shallow files
    /// first, within the limits above. Hidden folders (.git and the like), node_modules and
    /// __pycache__ stay out.
    static func listing(_ root: URL) -> (entries: [[Any]], leftOut: [String]) {
        let keys: [URLResourceKey] = [.isDirectoryKey, .isRegularFileKey, .isSymbolicLinkKey, .fileSizeKey, .contentModificationDateKey]
        guard let walker = FileManager.default.enumerator(at: root, includingPropertiesForKeys: keys, options: [], errorHandler: { _, _ in true }) else {
            return ([], [])
        }
        var files: [(path: String, depth: Int, size: Int64, mtime: Int64)] = []
        var folders: [[Any]] = []
        var leftOut: [String] = []
        let base = root.path.hasSuffix("/") ? root.path : root.path + "/"
        for case let url as URL in walker {
            guard files.count + folders.count < entryLimit * 2 else {
                leftOut.append("(more files)")
                break
            }
            let values = try? url.resourceValues(forKeys: Set(keys))
            let name = url.lastPathComponent
            guard url.path.hasPrefix(base) else { continue }
            let path = String(url.path.dropFirst(base.count))
            if values?.isSymbolicLink == true { continue }
            if values?.isDirectory == true {
                if name.hasPrefix(".") || skippedFolders.contains(name) {
                    walker.skipDescendants()
                    continue
                }
                folders.append([path, -1, 0])
                continue
            }
            guard values?.isRegularFile == true, !name.hasSuffix(".icloud") else { continue }
            let size = Int64(values?.fileSize ?? 0)
            let mtime = Int64(((values?.contentModificationDate ?? Date()).timeIntervalSince1970 * 1000).rounded())
            files.append((path, path.split(separator: "/").count, size, mtime))
        }
        files.sort { $0.depth != $1.depth ? $0.depth < $1.depth : $0.path < $1.path }
        var entries = folders
        var total: Int64 = 0
        var count = 0
        for file in files {
            if file.size > fileLimit || total + file.size > totalLimit || count >= entryLimit {
                leftOut.append(file.path)
                continue
            }
            total += file.size
            count += 1
            entries.append([file.path, file.size, file.mtime])
        }
        return (entries, leftOut)
    }

    private func write(_ run: Run, path: String, mtime: Double, base64: String) {
        guard let data = Data(base64Encoded: base64), let target = Self.contained(run.root, path) else {
            locked { run.writeErrors.append(path) }
            return
        }
        do {
            var isDirectory: ObjCBool = false
            if FileManager.default.fileExists(atPath: target.path, isDirectory: &isDirectory), isDirectory.boolValue {
                throw UserFacingError("a folder has that name")
            }
            try FileManager.default.createDirectory(at: target.deletingLastPathComponent(), withIntermediateDirectories: true)
            try data.write(to: target, options: [.atomic])
            // The worker's time for the file, so the next run sees it unchanged.
            try FileManager.default.setAttributes([.modificationDate: Date(timeIntervalSince1970: mtime / 1000)], ofItemAtPath: target.path)
        } catch {
            locked { run.writeErrors.append(path) }
        }
    }

    private func remove(_ run: Run, path: String, size: Int64, mtime: Int64) {
        guard let target = Self.contained(run.root, path),
              let values = try? target.resourceValues(forKeys: [.isRegularFileKey, .fileSizeKey, .contentModificationDateKey]),
              values.isRegularFile == true
        else { return }
        let current = Int64(((values.contentModificationDate ?? .distantPast).timeIntervalSince1970 * 1000).rounded())
        // Changed by something else since it was copied in: kept.
        guard Int64(values.fileSize ?? -1) == size, abs(current - mtime) <= 2 else {
            locked { run.kept.append(path) }
            return
        }
        try? FileManager.default.removeItem(at: target)
    }
}

// MARK: Messages from the page

extension PythonSandbox: WKScriptMessageHandler, WKNavigationDelegate {
    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let body = message.body as? [String: Any], let kind = body.string("kind") else { return }
        let id = body.string("id") ?? ""
        let run = locked { runs[id] }
        switch kind {
        case "page_ready":
            pageReady = true
            evaluate("__awSandbox.boot(\(JSON.string(bootOptions())))")
            pump()
        case "booted":
            bootMs = body.int("ms")
            NSLog("[python] worker ready in %d ms (Pyodide %@)", bootMs ?? -1, body.string("version") ?? "?")
        case "boot_failed", "worker_error":
            bootError = String((body.string("error") ?? "the Python worker did not start").prefix(2000))
            NSLog("[python] %@: %@", kind, bootError ?? "")
        case "warmed":
            warmMs = body.int("ms")
            warmed = body["modules"] as? [String] ?? []
        case "output":
            guard let run, let text = body.string("text") else { return }
            locked {
                run.pending += text
                if run.live.count < Self.liveKeep { run.live += text }
            }
        case "file":
            guard let run, let path = body.string("path"), let data = body.string("b64") else { return }
            let mtime = (body["mtime"] as? NSNumber)?.doubleValue ?? Date().timeIntervalSince1970 * 1000
            io.async { self.write(run, path: path, mtime: mtime, base64: data) }
        case "remove":
            guard let run, let path = body.string("path") else { return }
            let size = (body["size"] as? NSNumber)?.int64Value ?? -1
            let mtime = (body["mtime"] as? NSNumber)?.int64Value ?? -1
            io.async { self.remove(run, path: path, size: size, mtime: mtime) }
        case "state":
            guard let name = body.string("name"), let text = body.string("text"),
                  name.range(of: #"^matplotlib/fontlist-v\d+\.json$"#, options: .regularExpression) != nil
            else { return }
            let target = Self.cacheDir.appendingPathComponent("state/\(name)")
            io.async {
                try? FileManager.default.createDirectory(at: target.deletingLastPathComponent(), withIntermediateDirectories: true)
                try? Data(text.utf8).write(to: target, options: [.atomic])
            }
        case "pip":
            if let names = body["names"] as? [String: String] { UserDefaults.standard.set(names, forKey: Self.pipKey) }
        case "started":
            break
        case "result":
            var result = body
            result.removeValue(forKey: "kind")
            result.removeValue(forKey: "id")
            if let files = body["files"] as? [String: Any], let packages = files["packages"] as? [String: Any],
               let modules = packages["modules"] as? [String] { remember(modules: modules) }
            finish(id, result)
        case "run_failed":
            finish(id, ["error": String((body.string("error") ?? "the run failed").prefix(2000)), "exit_code": NSNull(), "stderr": ""])
        case "killed":
            let reason = body.string("reason") ?? ""
            bootMs = nil
            var result: [String: Any] = ["exit_code": NSNull(), "stderr": ""]
            switch reason {
            case "timeout": result["timed_out"] = true
            case "stopped": result["stopped"] = true
            default: result["error"] = "copying files in and loading packages took more than 5 minutes"
            }
            finish(id, result)
        default:
            break
        }
    }

    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        decisionHandler(action.request.url == Self.pageURL ? .allow : .cancel)
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        guard webView === self.webView else { return }
        NSLog("[python] the sandbox's web process ended")
        webView.removeFromSuperview()
        self.webView = nil
        pageReady = false
        bootMs = nil
        failAll("the Python sandbox stopped (it used too much memory or crashed); run it again")
    }
}

// MARK: The page's files

extension PythonSandbox: WKURLSchemeHandler {
    private static let policy = "default-src 'none'; script-src \(scheme): 'unsafe-eval' 'wasm-unsafe-eval'; "
        + "worker-src \(scheme):; connect-src \(scheme):; style-src 'none'; img-src 'none'; object-src 'none'; "
        + "base-uri 'none'; form-action 'none'"

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url, url.host == Self.host else { return respond(task, status: 404) }
        let parts = url.path.split(separator: "/", omittingEmptySubsequences: true).map(String.init)
        guard let first = parts.first, !parts.contains("..") else { return respond(task, status: 404) }
        let rest = parts.dropFirst().joined(separator: "/")
        switch first {
        case "index.html", "sandbox.js", "worker.js", "runner.py":
            guard parts.count == 1 else { return respond(task, status: 404) }
            serve(task, file: Self.bundleDir?.appendingPathComponent(first))
        case "pyodide", "fonts":
            guard parts.count == 2 else { return respond(task, status: 404) }
            serve(task, file: Self.bundleDir?.appendingPathComponent("\(first)/\(rest)"))
        case "packages":
            guard parts.count == 2 else { return respond(task, status: 404) }
            package(task, name: rest)
        case "workspace":
            guard let root = activeRoot, let file = Self.contained(root, rest) else { return respond(task, status: 404) }
            serve(task, file: file, cache: false)
        case "state":
            state(task, path: rest, listing: url.path.hasSuffix("/"))
        case "pypi":
            guard parts.count == 3, parts[2] == "json" else { return respond(task, status: 404) }
            pypiProject(task, name: parts[1])
        case "pypi-files":
            guard parts.count >= 3, Self.pypiFileHosts.contains(parts[1]) else { return respond(task, status: 404) }
            pypiFile(task, host: parts[1], path: parts.dropFirst(2).joined(separator: "/"))
        default:
            respond(task, status: 404)
        }
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {
        stoppedTasks.insert(ObjectIdentifier(task as AnyObject))
    }

    private static func type(of name: String) -> String {
        switch (name as NSString).pathExtension.lowercased() {
        case "html": return "text/html"
        case "js", "mjs": return "text/javascript"
        case "wasm": return "application/wasm"
        case "json": return "application/json"
        case "py", "txt": return "text/plain; charset=utf-8"
        case "ttf": return "font/ttf"
        default: return "application/octet-stream"
        }
    }

    /// On the main queue, unless the page gave up on the load.
    private func respond(_ task: WKURLSchemeTask, status: Int, type: String = "text/plain", body: Data = Data(), cache: Bool = false) {
        let send = {
            let key = ObjectIdentifier(task as AnyObject)
            if self.stoppedTasks.remove(key) != nil { return }
            guard let url = task.request.url else { return }
            var headers = ["Content-Type": type, "Content-Length": String(body.count),
                           "Cache-Control": cache ? "max-age=86400" : "no-store"]
            if type == "text/html" || type == "text/javascript" { headers["Content-Security-Policy"] = Self.policy }
            let response = HTTPURLResponse(url: url, statusCode: status, httpVersion: "HTTP/1.1", headerFields: headers)!
            task.didReceive(response)
            task.didReceive(body)
            task.didFinish()
        }
        if Thread.isMainThread { send() } else { DispatchQueue.main.async(execute: send) }
    }

    private func serve(_ task: WKURLSchemeTask, file: URL?, cache: Bool = true) {
        guard let file else { return respond(task, status: 404) }
        reads.async {
            guard let data = try? Data(contentsOf: file, options: [.mappedIfSafe]) else {
                return self.respond(task, status: 404)
            }
            self.respond(task, status: 200, type: Self.type(of: file.lastPathComponent), body: data, cache: cache)
        }
    }

    /// A package from Pyodide's distribution: in the app, kept from before, or fetched from the CDN
    /// and checked against the lock file's SHA-256.
    private func package(_ task: WKURLSchemeTask, name: String) {
        if let bundled = Self.bundleDir?.appendingPathComponent("pyodide/\(name)"),
           FileManager.default.fileExists(atPath: bundled.path) {
            return serve(task, file: bundled)
        }
        guard let digest = Self.packageDigests[name], !Self.version.isEmpty else { return respond(task, status: 404) }
        let kept = Self.cacheDir.appendingPathComponent("packages/\(name)")
        if FileManager.default.fileExists(atPath: kept.path) { return serve(task, file: kept) }
        let sources = ["https://cdn.jsdelivr.net", "https://fastly.jsdelivr.net"].compactMap {
            URL(string: "\($0)/pyodide/v\(Self.version)/full/\(name)")
        }
        download(sources, check: { Self.sha256($0) == digest }) { data in
            guard let data else { return self.respond(task, status: 502) }
            try? FileManager.default.createDirectory(at: kept.deletingLastPathComponent(), withIntermediateDirectories: true)
            try? data.write(to: kept, options: [.atomic])
            self.respond(task, status: 200, type: Self.type(of: name), body: data, cache: true)
        }
    }

    private func state(_ task: WKURLSchemeTask, path: String, listing: Bool) {
        let folder = Self.cacheDir.appendingPathComponent("state/matplotlib", isDirectory: true)
        if listing && path == "matplotlib" {
            let names = (try? FileManager.default.contentsOfDirectory(atPath: folder.path)) ?? []
            return respond(task, status: 200, type: "application/json", body: Data(JSON.string(names.sorted()).utf8))
        }
        guard path.hasPrefix("matplotlib/"), !path.dropFirst("matplotlib/".count).contains("/") else {
            return respond(task, status: 404)
        }
        serve(task, file: folder.appendingPathComponent(String(path.dropFirst("matplotlib/".count))), cache: false)
    }

    /// PyPI's JSON for a project, with its file addresses pointed at pypi-files below; kept a day.
    private func pypiProject(_ task: WKURLSchemeTask, name: String) {
        guard name.range(of: #"^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$"#, options: .regularExpression) != nil else {
            return respond(task, status: 404)
        }
        let kept = Self.cacheDir.appendingPathComponent("pypi-json/\(name.lowercased()).json")
        if let values = try? kept.resourceValues(forKeys: [.contentModificationDateKey]),
           let date = values.contentModificationDate, Date().timeIntervalSince(date) < 86400,
           let data = try? Data(contentsOf: kept) {
            return respond(task, status: 200, type: "application/json", body: data)
        }
        let sources = Self.pypiBases.compactMap { URL(string: "\($0)\(name)/json") }
        fetch(sources, check: { JSON.object(String(decoding: $0, as: UTF8.self)) != nil }) { data, source in
            guard let data, let source, let object = try? JSONSerialization.jsonObject(with: data) as? [String: Any] else {
                // Offline: what was kept, however old.
                if let old = try? Data(contentsOf: kept) { return self.respond(task, status: 200, type: "application/json", body: old) }
                return self.respond(task, status: 404)
            }
            let rewritten = Self.rewrite(object, from: source)
            let body = (try? JSONSerialization.data(withJSONObject: rewritten)) ?? data
            try? FileManager.default.createDirectory(at: kept.deletingLastPathComponent(), withIntermediateDirectories: true)
            try? body.write(to: kept, options: [.atomic])
            self.respond(task, status: 200, type: "application/json", body: body)
        }
    }

    private static func rewrite(_ project: [String: Any], from source: URL) -> [String: Any] {
        func fix(_ files: Any?) -> Any? {
            guard let list = files as? [[String: Any]] else { return files }
            return list.map { entry -> [String: Any] in
                var entry = entry
                // micropip downloads only from http(s) addresses: the worker sends this made-up one
                // to pypi-files on this scheme (worker.js, PYPI_FILES).
                if let text = entry["url"] as? String, let absolute = URL(string: text, relativeTo: source)?.absoluteURL,
                   let host = absolute.host, pypiFileHosts.contains(host) {
                    entry["url"] = "https://pypi-files.invalid/\(host)\(absolute.path)"
                }
                return entry
            }
        }
        var project = project
        project["urls"] = fix(project["urls"])
        if let releases = project["releases"] as? [String: Any] {
            project["releases"] = releases.mapValues { fix($0) ?? [] }
        }
        return project
    }

    private func pypiFile(_ task: WKURLSchemeTask, host: String, path: String) {
        guard let source = URL(string: "https://\(host)/\(path)") else { return respond(task, status: 404) }
        let name = (path as NSString).lastPathComponent
        // A wheel's .metadata file (PEP 658) is what micropip reads first to resolve dependencies.
        guard [".whl", ".whl.metadata", ".tar.gz", ".zip"].contains(where: name.hasSuffix) else { return respond(task, status: 404) }
        let kept = Self.cacheDir.appendingPathComponent("pypi-files/\(Self.sha256(Data(path.utf8)).prefix(16))-\(name)")
        if FileManager.default.fileExists(atPath: kept.path) { return serve(task, file: kept) }
        // micropip checks the file against the digest PyPI lists for it.
        download([source], check: { _ in true }) { data in
            guard let data else { return self.respond(task, status: 502) }
            try? FileManager.default.createDirectory(at: kept.deletingLastPathComponent(), withIntermediateDirectories: true)
            try? data.write(to: kept, options: [.atomic])
            self.respond(task, status: 200, type: "application/octet-stream", body: data, cache: true)
        }
    }

    private static func sha256(_ data: Data) -> String {
        SHA256.hash(data: data).map { String(format: "%02x", $0) }.joined()
    }

    /// The first source that answers with a body that passes `check` (64 MB at most).
    private func download(_ sources: [URL], check: @escaping (Data) -> Bool, done: @escaping (Data?) -> Void) {
        fetch(sources, check: check) { data, _ in done(data) }
    }

    /// As `download`, also saying which source answered.
    private func fetch(_ sources: [URL], check: @escaping (Data) -> Bool, done: @escaping (Data?, URL?) -> Void) {
        guard let source = sources.first else { return done(nil, nil) }
        var request = URLRequest(url: source, timeoutInterval: 30)
        request.setValue("application/json", forHTTPHeaderField: "Accept")
        URLSession.shared.dataTask(with: request) { data, response, _ in
            let status = (response as? HTTPURLResponse)?.statusCode ?? 0
            if let data, (200..<300).contains(status), data.count <= 64 * 1024 * 1024, check(data) {
                return done(data, source)
            }
            self.fetch(Array(sources.dropFirst()), check: check, done: done)
        }.resume()
    }
}

// MARK: Self-check

extension PythonSandbox {
    /// Runs a request to the end from a background thread (NativeSelfCheck).
    func runToEnd(_ request: [String: Any], timeout: TimeInterval) -> [String: Any] {
        precondition(!Thread.isMainThread)
        guard let started = JSON.object(start(JSON.string(request))), started.bool("ok") == true,
              let id = started.string("run_id")
        else { return ["error": "the run did not start"] }
        let deadline = Date().addingTimeInterval(timeout)
        var output = ""
        while Date() < deadline {
            Thread.sleep(forTimeInterval: 0.2)
            guard let answer = JSON.object(poll(id)) else { continue }
            output += answer.string("output") ?? ""
            if let result = answer["result"] as? [String: Any] {
                var result = result
                result["live_output_chars"] = output.count
                return result
            }
        }
        stop(id)
        return ["error": "no result in \(Int(timeout)) s"]
    }
}

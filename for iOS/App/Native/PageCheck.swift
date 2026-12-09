import UIKit
import WebKit

/// check_page on iOS (Android: PageCheck): a workspace HTML file drawn as the user's preview draws
/// it (HtmlPreviewController: isolated, offline, inline scripts and styles only), behind the app's
/// screen at its size, with what went wrong: console errors and warnings, uncaught errors, the loads
/// the preview refuses, and how much of the page shows. Runs on an engine thread; its web view lives
/// on the main queue for the one check.
enum PageCheck {
    private static let loadTimeout: TimeInterval = 15
    private static let probeTimeout: TimeInterval = 8
    private static let maxItems = 30
    private static let maxText = 300

    // In the page itself: what it shows once it has settled.
    private static let probe = """
    <script>(() => { const report = () => { try {
      const body = document.body; let visible = 0;
      for (const el of (body ? body.querySelectorAll('*') : [])) { const box = el.getBoundingClientRect();
        if (box.width > 0 && box.height > 0) visible++; if (visible > 500) break; }
      window.__agentHtmlSend({ kind: 'page', page: { title: document.title || '', text: body ? (body.innerText || '').trim().length : 0,
        visible, height: document.documentElement.scrollHeight, wide: document.documentElement.scrollWidth > innerWidth + 1 } });
    } catch (e) { window.__agentHtmlSend({ kind: 'page', page: { error: String(e) } }); } };
    addEventListener('load', () => setTimeout(report, 800)); })();</script>
    """

    private final class Session: NSObject, WKNavigationDelegate, WKScriptMessageHandler {
        private let lock = NSLock()
        private var consoleItems: [[String: Any]] = []
        private var navigationItems: [String] = []
        private var pageReport: [String: Any]?
        private var loaded = false
        var view: WKWebView?

        private func locked<T>(_ body: () -> T) -> T {
            lock.lock()
            defer { lock.unlock() }
            return body()
        }

        var isLoaded: Bool { locked { loaded } }
        var page: [String: Any]? { locked { pageReport } }
        var console: [[String: Any]] { locked { Array(consoleItems.prefix(PageCheck.maxItems)) } }
        var navigations: [String] { locked { navigationItems } }

        func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
            guard let body = message.body as? [String: Any] else { return }
            locked {
                switch body["kind"] as? String {
                case "page":
                    if pageReport == nil { pageReport = body["page"] as? [String: Any] ?? [:] }
                case "console":
                    guard let level = body["level"] as? String, level == "error" || level == "warning",
                          consoleItems.count < PageCheck.maxItems * 2 else { return }
                    let text = String((body["text"] as? String ?? "").prefix(PageCheck.maxText))
                    guard !consoleItems.contains(where: { $0["text"] as? String == text }) else { return }
                    consoleItems.append(["level": level, "text": text, "line": (body["line"] as? NSNumber)?.intValue ?? 0])
                default:
                    break
                }
            }
        }

        func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            if IsolatedHtml.allows(action) { return decisionHandler(.allow) }
            let target = String((action.request.url?.absoluteString ?? "").prefix(PageCheck.maxText))
            locked { if !navigationItems.contains(target) && navigationItems.count < PageCheck.maxItems { navigationItems.append(target) } }
            decisionHandler(.cancel)
        }

        func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) { locked { loaded = true } }

        func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) { locked { loaded = true } }

        func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
            locked {
                loaded = true
                if pageReport == nil { pageReport = ["error": "the page's process ended (too much memory or a crash)"] }
            }
        }
    }

    private static func failure(_ code: String, _ message: String) -> [String: Any] {
        ["ok": false, "error": ["code": code, "message": message]]
    }

    static func run(root: String, path: String) -> [String: Any] {
        let folder = URL(fileURLWithPath: root).resolvingSymlinksInPath().standardizedFileURL
        let file = folder.appendingPathComponent(path).resolvingSymlinksInPath().standardizedFileURL
        var isDirectory: ObjCBool = false
        guard FileManager.default.fileExists(atPath: file.path, isDirectory: &isDirectory), !isDirectory.boolValue,
              file.path.hasPrefix(folder.path + "/")
        else { return failure("bad_path", "The file is not in the workspace") }
        guard ["html", "htm"].contains(file.pathExtension.lowercased()) else { return failure("not_html", "Only .html files can be checked") }
        let size = (try? file.resourceValues(forKeys: [.fileSizeKey]).fileSize) ?? 0
        guard size <= IsolatedHtml.maxBytes else { return failure("too_large", "The page is larger than the preview opens") }
        guard let data = try? Data(contentsOf: file) else { return failure("bad_path", "The page could not be read") }
        let html = String(decoding: data, as: UTF8.self)

        let ready = DispatchSemaphore(value: 0)
        var rules: WKContentRuleList?
        DispatchQueue.main.async {
            IsolatedHtml.rules { list in
                rules = list
                ready.signal()
            }
        }
        _ = ready.wait(timeout: .now() + 10)
        let session = Session()
        let viewport: CGSize = DispatchQueue.main.sync {
            let bounds = IsolatedHtml.hostWindow()?.bounds.size ?? CGSize(width: 390, height: 844)
            let size = CGSize(width: min(max(bounds.width, 320), 1440), height: min(max(bounds.height, 480), 3200))
            let view = WKWebView(frame: CGRect(origin: .zero, size: size),
                                 configuration: IsolatedHtml.configuration(handler: session, rules: rules))
            view.navigationDelegate = session
            view.isUserInteractionEnabled = false
            view.backgroundColor = .white
            view.isOpaque = true
            // Behind the app's own screen: a web view outside any window does not draw.
            IsolatedHtml.hostWindow()?.insertSubview(view, at: 0)
            session.view = view
            view.loadHTMLString(IsolatedHtml.document(IsolatedHtml.reporter + probe + html), baseURL: IsolatedHtml.baseURL)
            return size
        }
        defer {
            DispatchQueue.main.async {
                session.view?.stopLoading()
                session.view?.removeFromSuperview()
                session.view = nil
            }
        }
        let loadDeadline = Date().addingTimeInterval(loadTimeout)
        while !session.isLoaded && Date() < loadDeadline { Thread.sleep(forTimeInterval: 0.1) }
        let loaded = session.isLoaded
        let probeDeadline = Date().addingTimeInterval(probeTimeout)
        while session.page == nil && Date() < probeDeadline { Thread.sleep(forTimeInterval: 0.1) }

        let drawn = DispatchSemaphore(value: 0)
        var image: UIImage?
        DispatchQueue.main.async {
            guard let view = session.view else {
                drawn.signal()
                return
            }
            let configuration = WKSnapshotConfiguration()
            configuration.afterScreenUpdates = true
            view.takeSnapshot(with: configuration) { snapshot, _ in
                image = snapshot
                drawn.signal()
            }
        }
        guard drawn.wait(timeout: .now() + 10) == .success, let image else {
            return failure("render_failed", "The page could not be drawn")
        }
        let screenshot: [String: Any]
        do {
            screenshot = try AgentBrowser.saveCapture(image, prefix: "page-check-")
        } catch {
            return failure("render_failed", "The picture could not be saved")
        }
        return [
            "ok": true, "file": path, "viewport": "\(Int(viewport.width))x\(Int(viewport.height))", "loaded": loaded,
            "scripts_run": true, "page": jsonValue(session.page), "console": session.console, "blocked": [String](),
            "navigations": session.navigations, "screenshot": screenshot,
        ]
    }
}

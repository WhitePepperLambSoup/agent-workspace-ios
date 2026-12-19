import GameController
import UIKit
import WebKit

/// The app's one screen: the shared web UI served by the engine (Android: WebUiActivity), with a
/// native start-up screen until the engine answers.
final class MainViewController: UIViewController {
    private var webView: WKWebView!
    private let bridge = WebBridge()
    private let glassMotion = GlassMotion()
    private let loadingView = LoadingView()
    private var statusBarStyle: UIStatusBarStyle = .default
    private var loadedToken: String?
    /// Loads in a row that ended without the page's scripts running (checkPageReady).
    private var incompleteLoads = 0
    private var pageFailed = false
    /// Once per run, not per window.
    private static var updateCheckedThisRun = false
    private static var spotlightRefreshedThisRun = false
    /// The conversation this window was opened for ("在新窗口打开"), opened once the page is ready.
    var initialSession: String?

    override var preferredStatusBarStyle: UIStatusBarStyle { statusBarStyle }

    /// The window the user is in (an iPad or iPhone Duo can show several): where sheets the engine
    /// asks for appear, where shared files and tapped notices go.
    static weak var active: MainViewController?

    /// This window, or no window has been in front yet.
    var isActiveWindow: Bool { Self.active == nil || Self.active === self }

    /// Makes this window the one things go to (it came to the front, or is the first).
    private func claimActive() {
        Self.active = self
        BackupController.shared.main = self
        DeviceLinkPickers.shared.main = self
        ShareInbox.shared.main = self
    }

    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        claimActive()
        // A long-press menu item or a shortcut that started the app; the page itself may still be loading.
        QuickEntry.screenAppeared(self)
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(named: "LaunchBackground") ?? .systemBackground
        bridge.controller = self
        if Self.active == nil { claimActive() }
        // A tap in another of this app's windows brings that one to the front.
        NotificationCenter.default.addObserver(forName: UIScene.didActivateNotification, object: nil, queue: .main) { [weak self] note in
            guard let self, let scene = note.object as? UIScene, scene === self.view.window?.windowScene else { return }
            self.claimActive()
        }
        // Files staged for a computer (up to 50 × 100 MB) would otherwise wait for the next pick.
        DispatchQueue.global(qos: .utility).async {
            ComputerSend.sweep()
            ShareInbox.sweepSystemInbox()
        }
        // Before the engine starts: it swaps in a restore the app confirmed.
        BackupController.finishInterrupted()
        setUpWebView()
        setUpLoadingView()

        // Back in the app after twelve hours: look for a new version again.
        NotificationCenter.default.addObserver(forName: UIApplication.didBecomeActiveNotification, object: nil, queue: .main) { [weak self] _ in
            guard let self, Self.updateCheckedThisRun, self.isActiveWindow else { return }
            UpdateCheck.checkIfDue(from: self, atStart: false)
        }
        NotificationCenter.default.addObserver(forName: .openSessionRequested, object: nil, queue: .main) { [weak self] note in
            guard let self, self.isActiveWindow, let session = note.userInfo?["session_id"] as? String else { return }
            self.openSession(session, attempt: 0)
        }
        // A task from the watch, a Shortcuts action or a notification's reply (TaskMonitor.announce).
        NotificationCenter.default.addObserver(forName: .taskStarted, object: nil, queue: .main) { [weak self] note in
            self?.dispatchPageEvent("agent-task-elsewhere", detail: ["session_id": note.userInfo?["session_id"] as? String ?? "",
                                                                    "task_id": note.userInfo?["task_id"] as? String ?? ""])
        }
        // Conversations iCloud brought from the user's other devices (CloudSync).
        NotificationCenter.default.addObserver(forName: .conversationsSynced, object: nil, queue: .main) { [weak self] note in
            self?.dispatchPageEvent("agent-conversations-synced", detail: ["session_ids": note.userInfo?["session_ids"] as? [String] ?? []])
        }
        // A tapped device link notice: its conversation, the computer's page or the hand-off list.
        NotificationCenter.default.addObserver(forName: .deviceLinkNoticeOpened, object: nil, queue: .main) { [weak self] note in
            guard self?.isActiveWindow == true else { return }
            let info = note.userInfo ?? [:]
            if let session = info["session_id"] as? String, !session.isEmpty {
                self?.openSession(session, attempt: 0)
            } else if let page = info["page"] as? String, !page.isEmpty {
                self?.openMenuPage(page, attempt: 0)
            } else if let host = info["host_id"] as? String, !host.isEmpty {
                self?.openComputer(host, section: info["section"] as? String ?? "", attempt: 0)
            }
        }
        // A new model service or key: ask about the service before anything goes to it (AiConsent).
        NotificationCenter.default.addObserver(forName: .providerSettingsSaved, object: nil, queue: .main) { [weak self] _ in
            guard let self, Self.active === self else { return }
            AiConsent.ensure(from: self)
        }
        // A keyboard attached or taken off: Enter sends with one, makes a new line without.
        for name in [Notification.Name.GCKeyboardDidConnect, .GCKeyboardDidDisconnect] {
            NotificationCenter.default.addObserver(forName: name, object: nil, queue: .main) { [weak self] _ in
                self?.evaluate(KeyCommands.keyboardScript())
            }
        }
        // Reduce Transparency switched while the app runs: the glass turns solid (or back) at once.
        NotificationCenter.default.addObserver(forName: UIAccessibility.reduceTransparencyStatusDidChangeNotification,
                                               object: nil, queue: .main) { [weak self] _ in
            self?.evaluate(GlassStyle.accessibilityScript())
        }

        let engine = EngineController.shared
        // iOS may end the page's process and take the engine's port while the app is away: the page
        // then loads before the port is back.
        NotificationCenter.default.addObserver(forName: EngineController.reachableAgain, object: nil, queue: .main) { [weak self] _ in
            if self?.pageFailed == true { self?.reconnect() }
        }
        NotificationCenter.default.addObserver(forName: EngineController.stateChanged, object: nil, queue: .main) { [weak self] _ in
            self?.engineStateChanged(EngineController.shared.state)
        }
        engineStateChanged(engine.state)
        if engine.state == .stopped { engine.start() }
    }

    /// Opens a fresh conversation the way a global entry does (a finished voice note: "note" with the
    /// recording's inbox batch), waiting while the page loads or is busy.
    func quickAsk(_ options: [String: Any], attempt: Int = 0) {
        let script = "(function(){return window.AgentMobileUi?.quickAsk?.(\(JSON.string(options))) === true;})()"
        webView.evaluateJavaScript(script) { [weak self] value, _ in
            // Up to a minute: started from a shortcut, the engine and page start first.
            guard (value as? Bool) != true, attempt < 120 else { return }
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.5) { self?.quickAsk(options, attempt: attempt + 1) }
        }
    }

    /// Opens a paired computer's page at a section (approvals, jobs, inbox), waiting for the page.
    private func openComputer(_ hostId: String, section: String, attempt: Int) {
        let target = JSON.string(["host_id": String(hostId.prefix(128)), "section": String(section.prefix(20))])
        webView.evaluateJavaScript("(function(){return window.AgentDeviceLink?.openComputer?.(\(target)) === true;})()") { [weak self] value, _ in
            guard (value as? Bool) != true, attempt < 40 else { return }
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.5) { self?.openComputer(hostId, section: section, attempt: attempt + 1) }
        }
    }

    /// Opens a page of the menu by its button, once a conversation is open.
    private func openMenuPage(_ button: String, attempt: Int) {
        let script = "(function(){var button=document.getElementById(\(JSON.string(button)));"
            + "if(!button||!window.AgentMobileUi||!document.getElementById('sessionSelector')?.value)return false;"
            + "if(!document.getElementById('elderScreen')?.hidden)return true;"
            + "window.AgentMobileUi.openMenu();button.click();return true;})()"
        webView.evaluateJavaScript(script) { [weak self] value, _ in
            guard (value as? Bool) != true, attempt < 40 else { return }
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.5) { self?.openMenuPage(button, attempt: attempt + 1) }
        }
    }

    /// Opens a conversation (a tapped notice), waiting while the page loads or switches.
    private func openSession(_ sessionId: String, attempt: Int) {
        let script = "window.AgentMobileUi && window.AgentMobileUi.openSession ? "
            + "(window.AgentMobileUi.openSession(\(JSON.string(sessionId))) || window.AgentMobileUi.sessionOpening() === \(JSON.string(sessionId))) : false"
        webView.evaluateJavaScript(script) { [weak self] value, _ in
            guard (value as? Bool) != true, attempt < 40 else { return }
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.5) { self?.openSession(sessionId, attempt: attempt + 1) }
        }
    }

    /// Puts text in the composer (voice input, text shared from another app), waiting while the
    /// page loads or opens a conversation; false to `done` when the page never took it.
    func deliverSharedText(_ text: String, attempt: Int = 0, done: ((Bool) -> Void)? = nil) {
        let script = "(function(){return window.AgentMobileUi?.receiveSharedText(\(JSON.string(text))) === true;})()"
        webView.evaluateJavaScript(script) { [weak self] value, _ in
            if (value as? Bool) == true { done?(true); return }
            guard attempt < 40 else { done?(false); return }
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.5) {
                self?.deliverSharedText(text, attempt: attempt + 1, done: done)
            }
        }
    }

    private func setUpWebView() {
        let configuration = WKWebViewConfiguration()
        let content = WKUserContentController()
        content.addUserScript(bridge.userScript())
        content.addUserScript(GlassStyle.userScript())
        content.add(PageLogHandler(), name: "pageLog")
        content.add(glassMotion, name: GlassMotion.messageName)
        configuration.userContentController = content
        configuration.allowsInlineMediaPlayback = true
        configuration.mediaTypesRequiringUserActionForPlayback = []
        configuration.websiteDataStore = .default()
        configuration.preferences.javaScriptCanOpenWindowsAutomatically = false

        webView = WKWebView(frame: view.bounds, configuration: configuration)
        glassMotion.webView = webView
        webView.uiDelegate = self
        webView.navigationDelegate = self
        webView.isOpaque = false
        webView.backgroundColor = .clear
        webView.scrollView.backgroundColor = .clear
        // The page lays itself out around the notch and home indicator (viewport-fit=cover).
        webView.scrollView.contentInsetAdjustmentBehavior = .never
        webView.allowsBackForwardNavigationGestures = false
        webView.allowsLinkPreview = false
        #if DEBUG
        if #available(iOS 16.4, *) { webView.isInspectable = true }
        #endif
        view.addSubview(webView)
        // The keyboard shortens the web view, as Android's adjustResize does (the page asks for that
        // with interactive-widget=resizes-content, which WebKit ignores). Left to itself WebKit keeps
        // the page full height under the keyboard, the page shrinks to the part above it
        // (--visible-height), and WebKit then scrolls the whole page up by the keyboard's height to
        // show the focused field: the composer jumped to the top with an empty band below it.
        webView.translatesAutoresizingMaskIntoConstraints = false
        view.keyboardLayoutGuide.usesBottomSafeArea = false // without a keyboard: down to the screen's edge
        NSLayoutConstraint.activate([
            webView.topAnchor.constraint(equalTo: view.topAnchor),
            webView.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            webView.trailingAnchor.constraint(equalTo: view.trailingAnchor),
            webView.bottomAnchor.constraint(equalTo: view.keyboardLayoutGuide.topAnchor),
        ])
        // html and body never scroll (overflow: hidden; the timeline and sheets scroll inside), so
        // any offset of the page as a whole is WebKit revealing a field: kept at the top.
        webView.scrollView.delegate = self

        // Android's back button: a swipe in from the left edge asks the page to close its top panel.
        let edge = UIScreenEdgePanGestureRecognizer(target: self, action: #selector(backSwipe(_:)))
        edge.edges = .left
        view.addGestureRecognizer(edge)
    }

    private func setUpLoadingView() {
        loadingView.frame = view.bounds
        loadingView.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        loadingView.onRetry = { [weak self] in self?.reconnect() }
        view.addSubview(loadingView)
    }

    // MARK: Engine

    private func engineStateChanged(_ state: EngineController.State) {
        if state == .ready { TaskMonitor.shared.start() } else { TaskMonitor.shared.stop() }
        switch state {
        case .starting, .stopped:
            loadingView.show(message: UiText.of("正在启动…", "Starting…"), error: nil)
        case .ready:
            loadConsole()
            // The engine made its folders (tmp): keep the ones that can be made again out of backups.
            DispatchQueue.global(qos: .utility).async { BackupExclusion.apply() }
        case .failed:
            let engine = EngineController.shared
            loadingView.show(message: UiText.of("引擎没有启动", "The engine did not start"), error: engine.lastError)
            StartupRecord.update(page: "failed")
        }
    }

    private func loadConsole() {
        guard let url = EngineController.shared.consoleURL else { return }
        loadedToken = EngineController.shared.token
        pageFailed = false
        StartupRecord.update(page: "loading")
        webView.load(URLRequest(url: url))
    }

    /// Starts the engine if needed, then reloads the page with its current address and token.
    func reconnect() {
        let engine = EngineController.shared
        switch engine.state {
        case .ready: loadConsole()
        case .stopped, .failed: engine.start()
        case .starting: break
        }
    }

    @objc private func backSwipe(_ gesture: UIScreenEdgePanGestureRecognizer) {
        guard gesture.state == .recognized else { return }
        webView.evaluateJavaScript("window.AgentMobileUi && window.AgentMobileUi.handleBack ? window.AgentMobileUi.handleBack() : false")
    }

    // MARK: Things the bridge asks for

    func showToast(_ text: String) {
        ToastView.show(text, in: view)
    }

    func share(items: [Any], subject: String?) {
        let sheet = UIActivityViewController(activityItems: items, applicationActivities: nil)
        if let subject, !subject.isEmpty { sheet.setValue(subject, forKey: "subject") }
        sheet.popoverPresentationController?.sourceView = view
        sheet.popoverPresentationController?.sourceRect = CGRect(x: view.bounds.midX, y: view.bounds.maxY - 80, width: 1, height: 1)
        topPresenter().present(sheet, animated: true)
    }

    func setBarsAppearance(dark: Bool, color: String) {
        statusBarStyle = dark ? .lightContent : .darkContent
        setNeedsStatusBarAppearanceUpdate()
        if let parsed = UIColor(hex: color) { view.backgroundColor = parsed }
    }

    /// The iPhone Duo's fold as the system reports it (iOS 27.1: a .division reserved region), in the
    /// web view's points, which are the page's CSS px. Also in the layout record.
    func foldInfo() -> [String: Any] {
        guard #available(iOS 27.1, *), let webView else { return ["reported": false] }
        let regions = webView.reservedRegions(kind: .division, options: .includeInactive)
        guard let region = regions.first(where: { $0.isActive }) ?? regions.first else { return ["reported": false] }
        let frame = region.frame, margins = region.margins
        return [
            "reported": true, "active": region.isActive, "count": regions.count,
            "vertical": frame.height > frame.width,
            "frame": [frame.minX, frame.minY, frame.width, frame.height].map { Double($0) },
            "margins": [margins.top, margins.left, margins.bottom, margins.right].map { Double($0) },
            // What the page keeps clear: the region and the room the system asks for beside it.
            "left": Double(frame.minX - margins.left), "right": Double(frame.maxX + margins.right),
        ]
    }

    /// The fold last sent to the page (as script text), so a layout pass that changes nothing is quiet.
    private var foldSent: String?

    /// Tells the page about a fold down the middle of the screen, or that there is none (folded
    /// shut, a horizontal fold, another device). The page lays the list and the conversation on
    /// either side of it (98-wide-layout.js).
    private func sendFold() {
        // Before the page is ready the call does nothing; the page-ready check sends it again.
        guard webView != nil else { return }
        let info = foldInfo()
        let usable = info["active"] as? Bool == true && info["vertical"] as? Bool == true
        let fold: Any = usable ? ["left": info["left"] ?? 0, "right": info["right"] ?? 0] : NSNull()
        let script = "window.AgentMobileUi?.setFold?.(\(JSON.string(fold)));"
        guard script != foldSent else { return }
        foldSent = script
        evaluate(script)
    }

    override func viewDidLayoutSubviews() {
        super.viewDidLayoutSubviews()
        sendFold()
    }

    /// Runs a script in the page (native → page events: AgentMobileUi calls and CustomEvents).
    func evaluate(_ script: String, completion: ((Any?) -> Void)? = nil) {
        webView.evaluateJavaScript(script) { value, _ in completion?(value) }
    }

    /// Fires `name` on window with `detail` (Android: dispatchPageEvent).
    func dispatchPageEvent(_ name: String, detail: Any) {
        let script = "window.dispatchEvent(new CustomEvent(\(JSON.string(name)), { detail: \(JSON.string(detail)) }));"
        evaluate(script)
    }

    func topPresenter() -> UIViewController {
        var top: UIViewController = self
        while let presented = top.presentedViewController { top = presented }
        return top
    }
}

// MARK: - Keyboard

extension MainViewController: UIScrollViewDelegate {
    func scrollViewDidScroll(_ scrollView: UIScrollView) {
        // The page cannot be zoomed (user-scalable=no); an offset is WebKit moving it for a field.
        guard scrollView.contentOffset != .zero, scrollView.zoomScale <= scrollView.minimumZoomScale + 0.01 else { return }
        scrollView.contentOffset = .zero
    }
}

// MARK: - Navigation

extension MainViewController: WKNavigationDelegate {
    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let url = navigationAction.request.url, let scheme = url.scheme?.lowercased() else {
            decisionHandler(.cancel)
            return
        }
        if ["about", "data", "blob"].contains(scheme) {
            decisionHandler(.allow)
            return
        }
        if let base = EngineController.shared.baseURL, url.absoluteString.hasPrefix(base + "/") || url.absoluteString == base {
            decisionHandler(.allow)
            return
        }
        // Everything else leaves the app: links to web pages open in the browser.
        if (scheme == "http" || scheme == "https" || scheme == "mailto" || scheme == "tel"), navigationAction.targetFrame?.isMainFrame != false {
            UIApplication.shared.open(url)
        }
        decisionHandler(.cancel)
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        checkPageReady(attempt: 0)
    }

    private func checkPageReady(attempt: Int) {
        webView.evaluateJavaScript("typeof window.AgentMobileUi === 'object' && document.readyState === 'complete'") { [weak self] value, _ in
            guard let self else { return }
            if (value as? Bool) == true {
                self.loadingView.hide()
                self.incompleteLoads = 0
                StartupRecord.update(page: "ready")
                self.evaluate(KeyCommands.keyboardScript())
                self.foldSent = nil
                self.sendFold()
                SmokeWalk.runIfRequested(self)
                AiConsent.ensure(from: self)
                if let session = self.initialSession {
                    self.initialSession = nil
                    self.openSession(session, attempt: 0)
                }
                if !Self.updateCheckedThisRun, !ProcessInfo.processInfo.arguments.contains("--smoke-walk") {
                    Self.updateCheckedThisRun = true
                    UpdateCheck.checkIfDue(from: self, atStart: true)
                }
                if !Self.spotlightRefreshedThisRun {
                    Self.spotlightRefreshedThisRun = true
                    DispatchQueue.main.asyncAfter(deadline: .now() + 5) { SpotlightIndex.refresh() }
                }
            } else if attempt < 40 {
                DispatchQueue.main.asyncAfter(deadline: .now() + 0.25) { self.checkPageReady(attempt: attempt + 1) }
            } else if self.incompleteLoads < 2 {
                // A script did not arrive (a dropped connection): nothing on the page works. Load it again.
                self.incompleteLoads += 1
                NSLog("[page] incomplete after loading, loading it again (%d)", self.incompleteLoads)
                self.reconnect()
            } else {
                // Show the page anyway; it reports its own errors.
                self.incompleteLoads = 0
                self.loadingView.hide()
                StartupRecord.update(page: "incomplete")
            }
        }
    }

    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
        pageLoadFailed(error)
    }

    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        pageLoadFailed(error)
    }

    private func pageLoadFailed(_ error: Error) {
        let nsError = error as NSError
        if nsError.domain == NSURLErrorDomain && nsError.code == NSURLErrorCancelled { return }
        pageFailed = true
        loadingView.show(message: UiText.of("无法打开界面", "Could not open the app's page"), error: error.localizedDescription)
        StartupRecord.update(page: "failed", error: error.localizedDescription)
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        // iOS ended the page's process (memory); load it again.
        reconnect()
    }
}

// MARK: - Dialogs and the bridge

extension MainViewController: WKUIDelegate {
    func webView(_ webView: WKWebView, runJavaScriptTextInputPanelWithPrompt prompt: String, defaultText: String?,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (String?) -> Void) {
        if prompt == WebBridge.promptMarker {
            guard frame.isMainFrame, let base = EngineController.shared.baseURL,
                  frame.request.url?.absoluteString.hasPrefix(base) == true || frame.securityOrigin.host == "127.0.0.1"
            else {
                completionHandler(nil)
                return
            }
            bridge.handle(payload: defaultText ?? "") { completionHandler($0) }
            return
        }
        // Secret entry (API keys, PIN): a native field that hides what is typed (Android: onJsPrompt).
        let secure = defaultText == "__agent_secret__" || defaultText == "__agent_pin__"
        let alert = UIAlertController(title: nil, message: prompt, preferredStyle: .alert)
        alert.addTextField { field in
            field.isSecureTextEntry = secure
            field.text = secure ? "" : defaultText
            if defaultText == "__agent_pin__" { field.keyboardType = .numberPad }
        }
        alert.addAction(UIAlertAction(title: UiText.of("取消", "Cancel"), style: .cancel) { _ in completionHandler(nil) })
        alert.addAction(UIAlertAction(title: UiText.of("确定", "OK"), style: .default) { _ in
            completionHandler(alert.textFields?.first?.text ?? "")
        })
        topPresenter().present(alert, animated: true)
    }

    func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping () -> Void) {
        let alert = UIAlertController(title: nil, message: message, preferredStyle: .alert)
        alert.addAction(UIAlertAction(title: UiText.of("确定", "OK"), style: .default) { _ in completionHandler() })
        topPresenter().present(alert, animated: true)
    }

    func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage message: String,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (Bool) -> Void) {
        let alert = UIAlertController(title: nil, message: message, preferredStyle: .alert)
        alert.addAction(UIAlertAction(title: UiText.of("取消", "Cancel"), style: .cancel) { _ in completionHandler(false) })
        alert.addAction(UIAlertAction(title: UiText.of("确定", "OK"), style: .default) { _ in completionHandler(true) })
        topPresenter().present(alert, animated: true)
    }

    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration,
                 for navigationAction: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        // target=_blank links: open web pages in the browser instead of a new window.
        if let url = navigationAction.request.url, let scheme = url.scheme?.lowercased(), scheme == "http" || scheme == "https" {
            if let base = EngineController.shared.baseURL, url.absoluteString.hasPrefix(base) {
                webView.load(navigationAction.request)
            } else {
                UIApplication.shared.open(url)
            }
        }
        return nil
    }
}

/// Page errors reported by ios-bridge.js, kept in diagnostics/page-errors.log.
private final class PageLogHandler: NSObject, WKScriptMessageHandler {
    private static let limit = 256 * 1024

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let body = message.body as? [String: Any] else { return }
        let line = "\(ISO8601DateFormatter().string(from: Date())) [\(body["kind"] as? String ?? "?")] \(body["message"] as? String ?? "")\n"
        NSLog("[page] %@", line)
        let url = AppPaths.diagnosticsDir.appendingPathComponent("page-errors.log")
        if let size = try? FileManager.default.attributesOfItem(atPath: url.path)[.size] as? Int, size > Self.limit {
            try? FileManager.default.removeItem(at: url)
        }
        if let handle = try? FileHandle(forWritingTo: url) {
            handle.seekToEndOfFile()
            handle.write(Data(line.utf8))
            try? handle.close()
        } else {
            try? Data(line.utf8).write(to: url)
        }
    }
}

extension UIColor {
    convenience init?(hex: String) {
        var text = hex
        if text.hasPrefix("#") { text.removeFirst() }
        guard text.count == 6, let value = Int(text, radix: 16) else { return nil }
        self.init(red: CGFloat((value >> 16) & 0xFF) / 255, green: CGFloat((value >> 8) & 0xFF) / 255,
                  blue: CGFloat(value & 0xFF) / 255, alpha: 1)
    }
}

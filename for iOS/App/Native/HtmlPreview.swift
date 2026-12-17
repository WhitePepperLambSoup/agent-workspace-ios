import UIKit
import WebKit

/// Generated HTML run in isolation (Android: WorkspaceHtmlPreviewActivity): no bridge to the app,
/// no network, no other files. The page goes into a sandboxed frame (opaque origin, scripts only)
/// under a content policy that allows inline scripts and styles and data:/blob: resources, nothing
/// else; a content rule list blocks web addresses besides. check_page (PageCheck) draws pages the
/// same way, so it sees what the user's preview shows.
enum IsolatedHtml {
    static let maxBytes = 32 * 1024 * 1024
    static let baseURL = URL(string: "https://workspace-html.invalid/")!
    static let handlerName = "agentHtml"

    static let documentStartGuard = """
    (() => {
      const blocked = [
        'RTCPeerConnection', 'webkitRTCPeerConnection',
        'RTCDataChannel', 'RTCIceTransport', 'RTCDtlsTransport',
        'RTCSctpTransport', 'RTCRtpSender', 'RTCRtpReceiver',
        'RTCRtpTransceiver', 'Worker', 'SharedWorker', 'WebSocket',
        'EventSource', 'WebTransport'
      ];
      for (const name of blocked) {
        try { Object.defineProperty(globalThis, name, { value: undefined, writable: false, configurable: false }); } catch (e) {}
      }
      try {
        Object.defineProperty(globalThis.navigator, 'serviceWorker', { value: undefined, writable: false, configurable: false });
      } catch (e) {}
    })();
    """

    // Generated pages often keep their state in localStorage, which the sandbox's opaque origin
    // rejects, so a to-do page could not even add an item. Each preview gets in-memory storage that
    // lasts while it is open; nothing reaches the app. (Android: STORAGE_SHIM, same script.)
    static let storageShim = """
    (() => {
      const storage = () => {
        const items = new Map();
        const api = {
          get length() { return items.size; },
          key(index) { const keys = Array.from(items.keys()); return index >= 0 && index < keys.length ? keys[index] : null; },
          getItem(key) { key = String(key); return items.has(key) ? items.get(key) : null; },
          setItem(key, value) { items.set(String(key), String(value)); },
          removeItem(key) { items.delete(String(key)); },
          clear() { items.clear(); }
        };
        return new Proxy(api, {
          get(target, name, receiver) {
            if (typeof name === 'symbol' || name in target) return Reflect.get(target, name, receiver);
            return items.has(name) ? items.get(name) : undefined;
          },
          set(target, name, value) {
            if (typeof name === 'symbol' || name in target) return false;
            target.setItem(name, value);
            return true;
          },
          deleteProperty(target, name) { if (typeof name !== 'symbol') target.removeItem(name); return true; },
          has(target, name) { return name in target || items.has(String(name)); },
          ownKeys() { return Array.from(items.keys()); },
          getOwnPropertyDescriptor(target, name) {
            return typeof name !== 'symbol' && items.has(name)
              ? { value: items.get(name), writable: true, enumerable: true, configurable: true }
              : undefined;
          }
        });
      };
      for (const name of ['localStorage', 'sessionStorage']) {
        try { Object.defineProperty(window, name, { value: storage(), configurable: true }); } catch (e) {}
      }
    })();
    """

    /// In the page itself, before its own scripts: console errors and warnings, uncaught errors and
    /// refused loads, passed up to the outer document (the frame cannot reach the app itself).
    static let reporter = """
    <script>(() => {
      const send = (message) => { try { parent.postMessage({ __agentHtmlReport: message }, '*'); } catch (e) {} };
      const text = (value) => {
        try { return typeof value === 'string' ? value : (value && value.stack) ? String(value.stack) : JSON.stringify(value); }
        catch (e) { return String(value); }
      };
      for (const [name, level] of [['error', 'error'], ['warn', 'warning']]) {
        const original = console[name];
        console[name] = function (...args) {
          send({ kind: 'console', level, text: args.map(text).join(' ').slice(0, 300) });
          return original.apply(this, args);
        };
      }
      addEventListener('error', (event) => {
        if (event.target && event.target !== window) return;
        send({ kind: 'console', level: 'error', text: String(event.message || 'Script error').slice(0, 300), line: event.lineno || 0 });
      }, true);
      addEventListener('unhandledrejection', (event) => {
        send({ kind: 'console', level: 'error', text: ('Unhandled promise rejection: ' + text(event.reason)).slice(0, 300) });
      });
      addEventListener('securitypolicyviolation', (event) => {
        send({ kind: 'console', level: 'error', text: ('Refused to load ' + (event.blockedURI || 'a resource')
          + ' because it violates the Content Security Policy directive ' + event.violatedDirective).slice(0, 300) });
      });
      window.__agentHtmlSend = send;
    })();</script>
    """

    /// The outer document: forwards the frame's reports to the app.
    private static let relay = """
    addEventListener('message', (event) => {
      const frame = document.querySelector('iframe');
      const message = event.data && event.data.__agentHtmlReport;
      if (message && frame && event.source === frame.contentWindow) {
        try { window.webkit.messageHandlers.\(handlerName).postMessage(message); } catch (e) {}
      }
    });
    """

    private static func htmlEncode(_ text: String) -> String {
        text.replacingOccurrences(of: "&", with: "&amp;").replacingOccurrences(of: "<", with: "&lt;")
            .replacingOccurrences(of: ">", with: "&gt;").replacingOccurrences(of: "\"", with: "&quot;")
            .replacingOccurrences(of: "'", with: "&#39;")
    }

    static func document(_ html: String) -> String {
        // The opaque sandbox origin keeps generated scripts away from the outer document; the
        // frame's policy is parsed before the generated tags.
        let policy = "default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' data: blob:; "
            + "style-src 'unsafe-inline' data: blob:; img-src data: blob:; font-src data: blob:; "
            + "media-src data: blob:; connect-src 'none'; object-src 'none'; "
            + "worker-src 'none'; form-action 'none'; base-uri 'none'"
        let isolation = "<meta http-equiv=\"Content-Security-Policy\" content=\"\(policy); frame-src 'none'\">"
            + "<script>for(const name of ['RTCPeerConnection','webkitRTCPeerConnection']){"
            + "try{Object.defineProperty(window,name,{value:undefined,writable:false,configurable:false});}catch(e){}}"
            + "</script><script>\(storageShim)</script>"
        let inner = htmlEncode("<!doctype html>\(isolation)\(html)")
        return "<!doctype html><html><head><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">"
            + "<meta http-equiv=\"Content-Security-Policy\" content=\"\(policy); frame-src 'self' about:\">"
            + "<style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:#fff}"
            + "iframe{display:block;border:0;width:100%;height:100%}</style></head><body>"
            + "<iframe title=\"HTML preview\" sandbox=\"allow-scripts\" referrerpolicy=\"no-referrer\" srcdoc=\"\(inner)\"></iframe>"
            + "</body></html>"
    }

    // Main queue only.
    private static var compiledRules: WKContentRuleList?

    /// Web and socket addresses are blocked outright (the policy refuses them too); compiled once.
    static func rules(_ done: @escaping (WKContentRuleList?) -> Void) {
        dispatchPrecondition(condition: .onQueue(.main))
        if let compiledRules { return done(compiledRules) }
        // One rule per kind of address: url-filter knows no "|", and with one the whole list failed.
        let source = #"""
        [{"trigger":{"url-filter":"^https?://"},"action":{"type":"block"}},
         {"trigger":{"url-filter":"^wss?://"},"action":{"type":"block"}},
         {"trigger":{"url-filter":"^ftp://"},"action":{"type":"block"}},
         {"trigger":{"url-filter":"^https://workspace-html\\.invalid/$"},"action":{"type":"ignore-previous-rules"}}]
        """#
        WKContentRuleListStore.default().compileContentRuleList(forIdentifier: "agent-html-preview-1", encodedContentRuleList: source) { list, error in
            DispatchQueue.main.async {
                if let error { NSLog("[content rules] isolated pages: %@", error.localizedDescription) }
                compiledRules = list
                done(list)
            }
        }
    }

    static func configuration(handler: WKScriptMessageHandler, rules: WKContentRuleList?) -> WKWebViewConfiguration {
        let configuration = WKWebViewConfiguration()
        configuration.websiteDataStore = .nonPersistent()
        configuration.preferences.javaScriptCanOpenWindowsAutomatically = false
        configuration.mediaTypesRequiringUserActionForPlayback = .all
        configuration.allowsInlineMediaPlayback = true
        let content = configuration.userContentController
        content.addUserScript(WKUserScript(source: documentStartGuard, injectionTime: .atDocumentStart, forMainFrameOnly: false))
        content.addUserScript(WKUserScript(source: relay, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        content.add(WeakScriptHandler(handler), name: handlerName)
        if let rules { content.add(rules) }
        return configuration
    }

    /// The document itself and its sandboxed frame; nothing is navigated to.
    static func allows(_ action: WKNavigationAction) -> Bool {
        guard let url = action.request.url else { return false }
        if url.scheme == "about" { return true }
        return url == baseURL && action.targetFrame?.isMainFrame == true && action.navigationType == .other
    }

    static func hostWindow() -> UIWindow? {
        let scenes = UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }
        return scenes.compactMap(\.keyWindow).first ?? scenes.flatMap(\.windows).first
    }
}

/// The user content controller keeps its handlers: this keeps them from keeping their pages.
final class WeakScriptHandler: NSObject, WKScriptMessageHandler {
    private weak var target: WKScriptMessageHandler?

    init(_ target: WKScriptMessageHandler) {
        self.target = target
    }

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        target?.userContentController(controller, didReceive: message)
    }
}

/// A workspace HTML file opened from the file list: the page runs, isolated, full screen.
final class HtmlPreviewController: UIViewController, WKNavigationDelegate, WKScriptMessageHandler {
    private let file: URL
    private let onClose: () -> Void
    private var closed = false
    private var webView: WKWebView?
    private let status = UILabel()

    static func present(file: URL, from presenter: UIViewController, onClose: @escaping () -> Void) {
        let preview = HtmlPreviewController(file: file, onClose: onClose)
        let navigation = UINavigationController(rootViewController: preview)
        navigation.modalPresentationStyle = .fullScreen
        presenter.present(navigation, animated: true)
    }

    private init(file: URL, onClose: @escaping () -> Void) {
        self.file = file
        self.onClose = onClose
        super.init(nibName: nil, bundle: nil)
    }

    @available(*, unavailable)
    required init?(coder: NSCoder) { fatalError("not used") }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .white
        title = file.lastPathComponent
        navigationItem.rightBarButtonItem = UIBarButtonItem(barButtonSystemItem: .done, target: self, action: #selector(done))
        status.text = UiText.of("正在打开预览…", "Opening the preview…")
        status.textColor = .darkGray
        status.numberOfLines = 0
        status.font = .preferredFont(forTextStyle: .footnote)
        status.backgroundColor = .white
        status.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(status)
        NSLayoutConstraint.activate([
            status.leadingAnchor.constraint(equalTo: view.safeAreaLayoutGuide.leadingAnchor, constant: 16),
            status.trailingAnchor.constraint(equalTo: view.safeAreaLayoutGuide.trailingAnchor, constant: -16),
            status.bottomAnchor.constraint(equalTo: view.safeAreaLayoutGuide.bottomAnchor, constant: -12),
        ])
        let file = self.file
        DispatchQueue.global(qos: .userInitiated).async {
            let size = (try? file.resourceValues(forKeys: [.fileSizeKey]).fileSize) ?? 0
            let data = size <= IsolatedHtml.maxBytes ? try? Data(contentsOf: file) : nil
            DispatchQueue.main.async {
                guard let data else { return self.fail(UiText.of("无法打开这个网页预览", "Unable to open this HTML preview")) }
                IsolatedHtml.rules { rules in self.load(String(decoding: data, as: UTF8.self), rules: rules) }
            }
        }
    }

    private func load(_ html: String, rules: WKContentRuleList?) {
        guard !closed else { return }
        let page = WKWebView(frame: view.bounds, configuration: IsolatedHtml.configuration(handler: self, rules: rules))
        page.navigationDelegate = self
        page.backgroundColor = .white
        page.isOpaque = true
        page.translatesAutoresizingMaskIntoConstraints = false
        view.insertSubview(page, belowSubview: status)
        NSLayoutConstraint.activate([
            page.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            page.trailingAnchor.constraint(equalTo: view.trailingAnchor),
            page.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor),
            page.bottomAnchor.constraint(equalTo: view.bottomAnchor),
        ])
        webView = page
        status.isHidden = true
        page.loadHTMLString(IsolatedHtml.document(IsolatedHtml.reporter + html), baseURL: IsolatedHtml.baseURL)
    }

    private func fail(_ message: String) {
        status.text = message
        status.isHidden = false
        webView?.isHidden = true
    }

    @objc private func done() {
        dismiss(animated: true)
        close()
    }

    override func viewDidDisappear(_ animated: Bool) {
        super.viewDidDisappear(animated)
        if isBeingDismissed || navigationController?.isBeingDismissed == true { close() }
    }

    private func close() {
        guard !closed else { return }
        closed = true
        webView?.stopLoading()
        onClose()
    }

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let body = message.body as? [String: Any], body["kind"] as? String == "console",
              body["level"] as? String == "error", let text = body["text"] as? String
        else { return }
        status.text = UiText.of("预览出错：", "Preview error: ") + String(text.prefix(240))
        status.isHidden = false
    }

    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        decisionHandler(IsolatedHtml.allows(action) ? .allow : .cancel)
    }

    // A page that crashes its process (or is reclaimed for memory) cannot be shown again in this view.
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        webView.removeFromSuperview()
        self.webView = nil
        fail(UiText.of("这个预览已停止（页面占用内存过多或出错），请重新打开", "This preview stopped (its page used too much memory or crashed); open it again"))
    }
}

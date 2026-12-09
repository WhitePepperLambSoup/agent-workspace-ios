import UIKit
import WebKit

/// Typesets Markdown or a LaTeX document (math by KaTeX) into an A4 PDF (Android: HtmlPdfTypesetter):
/// a web view behind the app's own screen renders the shared page (web_companion/pdf/typeset.html)
/// and iOS's print renderer writes it out in pages.
///
/// The page loads only from the app's bundle on a private scheme: every other request, including any
/// address written in the document, is refused by the page's content policy.
enum PdfTypesetter {
    struct Failure: Error {
        let message: String
    }

    private static let scheme = "agent-pdf"
    private static let pageURL = URL(string: "\(scheme)://typeset/pdf/typeset.html")!
    /// A4 in points and the page's margins (20 mm top and bottom, 18 mm at the sides).
    private static let paper = CGRect(x: 0, y: 0, width: 595.28, height: 841.89)
    private static let printable = paper.insetBy(dx: 51.02, dy: 56.69)

    /// Blocks an engine thread until `request` (format, title, content, font_size) is printed into
    /// `output`. Returns the page's report, such as how many formulas failed.
    static func typeset(_ request: [String: Any], to output: URL, timeout: TimeInterval) throws -> [String: Any] {
        precondition(!Thread.isMainThread, "typesetting waits for the main thread")
        let deadline = Date().addingTimeInterval(timeout)
        let session = Session(document: Data(JSON.string(request).utf8))
        DispatchQueue.main.sync { session.start() }
        defer { DispatchQueue.main.async { session.close() } }
        // The page reports when the document is in and its fonts have loaded.
        var state: [String: Any]?
        while state == nil {
            guard Date() < deadline else { throw Failure(message: "Typesetting timed out") }
            Thread.sleep(forTimeInterval: 0.15)
            state = session.state()
        }
        guard let report = state, report["ok"] as? Bool == true else {
            let reason = String(describing: state?["error"] ?? "unknown")
            throw Failure(message: "The document could not be typeset: " + String(reason.prefix(300)))
        }
        let data: Data = try DispatchQueue.main.sync {
            guard let data = session.printed() else { throw Failure(message: "Printing the PDF failed") }
            return data
        }
        try data.write(to: output, options: .withoutOverwriting)
        return report
    }

    private final class Session: NSObject, WKNavigationDelegate, WKURLSchemeHandler {
        private let document: Data
        private var webView: WKWebView?
        private let base: URL? = Bundle.main.resourceURL?.appendingPathComponent("app/for Android/web_companion", isDirectory: true)

        init(document: Data) {
            self.document = document
        }

        func start() {
            let configuration = WKWebViewConfiguration()
            configuration.setURLSchemeHandler(self, forURLScheme: PdfTypesetter.scheme)
            configuration.websiteDataStore = .nonPersistent()
            configuration.preferences.javaScriptCanOpenWindowsAutomatically = false
            let view = WKWebView(frame: CGRect(x: 0, y: 0, width: 800, height: 1200), configuration: configuration)
            view.navigationDelegate = self
            view.isUserInteractionEnabled = false
            view.backgroundColor = .white
            // Behind the app's own screen: a web view outside any window may stop running its scripts.
            let window = UIApplication.shared.connectedScenes.compactMap { ($0 as? UIWindowScene)?.keyWindow }.first
            window?.insertSubview(view, at: 0)
            webView = view
            view.load(URLRequest(url: PdfTypesetter.pageURL))
        }

        func close() {
            webView?.stopLoading()
            webView?.removeFromSuperview()
            webView = nil
        }

        /// The page's `__pdfState` once it has one; read from an engine thread.
        func state() -> [String: Any]? {
            let done = DispatchSemaphore(value: 0)
            var text: String?
            DispatchQueue.main.async {
                guard let view = self.webView else { done.signal(); return }
                view.evaluateJavaScript("JSON.stringify(window.__pdfState || null)") { value, _ in
                    text = value as? String
                    done.signal()
                }
            }
            guard done.wait(timeout: .now() + 5) == .success, let text, text != "null" else { return nil }
            return JSON.object(text)
        }

        /// On the main queue: the page printed onto A4 pages.
        func printed() -> Data? {
            guard let view = webView else { return nil }
            let renderer = UIPrintPageRenderer()
            renderer.addPrintFormatter(view.viewPrintFormatter(), startingAtPageAt: 0)
            renderer.setValue(NSValue(cgRect: PdfTypesetter.paper), forKey: "paperRect")
            renderer.setValue(NSValue(cgRect: PdfTypesetter.printable), forKey: "printableRect")
            let data = NSMutableData()
            UIGraphicsBeginPDFContextToData(data, PdfTypesetter.paper, nil)
            renderer.prepare(forDrawingPages: NSRange(location: 0, length: renderer.numberOfPages))
            let bounds = UIGraphicsGetPDFContextBounds()
            for page in 0..<renderer.numberOfPages {
                UIGraphicsBeginPDFPage()
                renderer.drawPage(at: page, in: bounds)
            }
            UIGraphicsEndPDFContext()
            return renderer.numberOfPages > 0 ? data as Data : nil
        }

        // MARK: The page's files

        func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
            guard let url = task.request.url, url.host == "typeset", task.request.httpMethod ?? "GET" == "GET" else {
                return respond(task, status: 404, type: "text/plain", body: Data())
            }
            let path = String(url.path.drop(while: { $0 == "/" }))
            if path == "pdf/document.json" {
                return respond(task, status: 200, type: "application/json", body: document)
            }
            let fonts = path.hasPrefix("pdf/fonts/") && path.hasSuffix(".woff2") && path.filter({ $0 == "/" }).count == 2
            let allowed = ["pdf/typeset.html", "pdf/typeset.js", "pdf/katex.min.css", "static/mobile-vendor.js"].contains(path) || fonts
            guard allowed, !path.contains(".."), let base, let body = try? Data(contentsOf: base.appendingPathComponent(path)) else {
                return respond(task, status: 404, type: "text/plain", body: Data())
            }
            let type: String
            switch (path as NSString).pathExtension {
            case "html": type = "text/html"
            case "js": type = "text/javascript"
            case "css": type = "text/css"
            default: type = "font/woff2"
            }
            respond(task, status: 200, type: type, body: body)
        }

        func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}

        private func respond(_ task: WKURLSchemeTask, status: Int, type: String, body: Data) {
            guard let url = task.request.url else { return }
            var headers = ["Content-Type": type, "Cache-Control": "no-store", "Content-Length": String(body.count)]
            if type == "text/html" {
                headers["Content-Security-Policy"] = "default-src \(PdfTypesetter.scheme): 'unsafe-inline' 'unsafe-eval'; "
                    + "img-src \(PdfTypesetter.scheme): data:; font-src \(PdfTypesetter.scheme): data:"
            }
            let response = HTTPURLResponse(url: url, statusCode: status, httpVersion: "HTTP/1.1", headerFields: headers)!
            task.didReceive(response)
            task.didReceive(body)
            task.didFinish()
        }

        // Nothing but the page itself is opened (a link in the document goes nowhere).
        func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            decisionHandler(action.request.url?.scheme == PdfTypesetter.scheme ? .allow : .cancel)
        }
    }
}

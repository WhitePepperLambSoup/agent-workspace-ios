import UIKit
import WebKit

/// `window.AndroidBridge` for the shared web UI (Android: NativeJsBridge).
///
/// The page calls these methods synchronously and reads their return values, as Android's
/// `addJavascriptInterface` allows. WKWebView has no synchronous channel, so the injected script
/// (Resources/ios-bridge.js) sends each call through `window.prompt`, which blocks the page's script
/// until the app answers. Calls run one at a time on a background queue, like Android's bridge
/// thread; methods that touch UIKit hop to the main queue.
///
/// Only the methods implemented here exist on the page, so the UI hides what iOS cannot do (it
/// checks `typeof bridge.method === "function"` before offering a feature).
final class WebBridge {
    typealias Method = (_ arguments: [Any]) throws -> Any?

    static let promptMarker = "__aw_bridge__"

    weak var controller: MainViewController? {
        didSet { files.controller = controller }
    }
    let files = WorkspaceFiles()
    private var methods: [String: Method] = [:]
    let queue = DispatchQueue(label: "web-bridge", qos: .userInitiated)

    init() {
        registerMethods()
    }

    func register(_ name: String, _ method: @escaping Method) {
        methods[name] = method
    }

    var methodNames: [String] { methods.keys.sorted() }

    /// The script that defines `window.AndroidBridge` before any page script runs.
    func userScript() -> WKUserScript {
        let template = Bundle.main.url(forResource: "ios-bridge", withExtension: "js")
            .flatMap { try? String(contentsOf: $0, encoding: .utf8) } ?? ""
        let source = template.replacingOccurrences(of: "__AW_METHODS__", with: JSON.string(methodNames))
        return WKUserScript(source: source, injectionTime: .atDocumentStart, forMainFrameOnly: true)
    }

    /// Answers one prompt call; `completion` gets `{"v": value}` or `{"e": message}`.
    func handle(payload: String, completion: @escaping (String) -> Void) {
        guard let call = JSON.parse(payload) as? [Any], call.count == 2,
              let name = call[0] as? String, let arguments = call[1] as? [Any]
        else {
            completion(JSON.string(["e": "invalid bridge call"]))
            return
        }
        guard let method = methods[name] else {
            completion(JSON.string(["e": "\(name) is not available on iOS"]))
            return
        }
        queue.async {
            let answer: String
            do {
                let value = try method(arguments)
                answer = JSON.string(["v": value ?? NSNull()])
            } catch {
                answer = JSON.string(["e": error.localizedDescription])
            }
            DispatchQueue.main.async { completion(answer) }
        }
    }

    /// Runs `work` on the main queue and waits for its result (bridge calls run on `queue`).
    func onMain<T>(_ work: @escaping () -> T) -> T {
        if Thread.isMainThread { return work() }
        return DispatchQueue.main.sync(execute: work)
    }
}

import UIKit

/// run_shortcut (ios_adapter/ios_tools.py): runs one of the user's shortcuts through the Shortcuts
/// app's x-callback-url and waits for it to come back with the output. This is how the agent
/// reaches what iOS keeps from apps (volume, Focus, Wi-Fi, Bluetooth, Home accessories, other
/// apps' actions) when the user has a shortcut for it.
final class ShortcutRunner {
    static let shared = ShortcutRunner()

    private let lock = NSLock()
    private var waiting: [String: WaitBox<[String: Any]>] = [:]

    static func register(_ registry: NativeRegistry) {
        registry.register("IosShortcuts", [
            "run": { args in shared.run(try args.string(0)) },
        ])
    }

    /// From a bridge thread: opens the shortcut and waits until it reports back or times out.
    func run(_ requestJson: String) -> String {
        guard let request = JSON.object(requestJson) else { return Self.failure("invalid", "Invalid request") }
        let name = (request.string("name") ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
        guard !name.isEmpty, name.count <= 120 else { return Self.failure("invalid", "Give the shortcut's name") }
        let input = String((request.string("input") ?? "").prefix(4000))
        let timeout = TimeInterval(min(max(request.int("timeout_seconds") ?? 120, 10), 600))

        let id = UUID().uuidString
        var items = [("name", name)]
        if !input.isEmpty { items += [("input", "text"), ("text", input)] }
        items += [
            ("x-success", "\(AgentLinks.scheme)://shortcut/success/\(id)"),
            ("x-cancel", "\(AgentLinks.scheme)://shortcut/cancel/\(id)"),
            ("x-error", "\(AgentLinks.scheme)://shortcut/error/\(id)"),
        ]
        guard let url = URL(string: "shortcuts://x-callback-url/run-shortcut?\(AgentLinks.query(items))") else {
            return Self.failure("invalid", "The shortcut's name or input cannot be sent")
        }

        let box = WaitBox<[String: Any]>()
        lock.lock()
        waiting[id] = box
        lock.unlock()
        defer {
            lock.lock()
            waiting[id] = nil
            lock.unlock()
        }

        let opening = WaitBox<Bool>()
        DispatchQueue.main.async {
            // Another app can only be opened from the screen; a task in the background cannot.
            guard UIApplication.shared.applicationState == .active else {
                opening.value = false
                opening.done.signal()
                return
            }
            UIApplication.shared.open(url, options: [:]) { opened in
                opening.value = opened
                opening.done.signal()
            }
        }
        _ = opening.done.wait(timeout: .now() + 15)
        guard opening.value == true else {
            return Self.failure("not_on_screen", "Shortcuts can only be run while Agent Workspace is on screen; ask the user to open it and try again")
        }
        guard box.done.wait(timeout: .now() + timeout) == .success, let result = box.value else {
            return Self.failure("timeout", "The shortcut did not report back in \(Int(timeout)) s: it may still be running, or no shortcut is named "
                + "\"\(name)\" (the Shortcuts app shows that itself and tells no one); ask the user to check the name there")
        }
        return JSON.string(result)
    }

    /// agentworkspace://shortcut/<success|cancel|error>/<id>?result=…&errorMessage=… (the
    /// Shortcuts app's x-success, x-cancel and x-error). True when it was one of these links.
    func finish(_ url: URL) -> Bool {
        let parts = url.pathComponents.filter { $0 != "/" }
        guard url.host == "shortcut", parts.count == 2 else { return false }
        let query = Dictionary((URLComponents(url: url, resolvingAgainstBaseURL: false)?.queryItems ?? []).map { ($0.name, $0.value ?? "") },
                               uniquingKeysWith: { first, _ in first })
        let result: [String: Any]
        switch parts[0] {
        case "success":
            result = ["ok": true, "output": String((query["result"] ?? "").prefix(20000))]
        case "cancel":
            result = ["ok": false, "code": "cancelled", "error": "The shortcut was stopped before it finished"]
        default:
            let message = query["errorMessage"].flatMap { $0.isEmpty ? nil : $0 } ?? "The shortcut failed"
            result = ["ok": false, "code": "shortcut_error", "error": String(message.prefix(500))]
        }
        lock.lock()
        let box = waiting[parts[1]]
        lock.unlock()
        box?.value = result
        box?.done.signal()
        return true
    }

    private static func failure(_ code: String, _ message: String) -> String {
        JSON.string(["ok": false, "code": code, "error": message])
    }
}

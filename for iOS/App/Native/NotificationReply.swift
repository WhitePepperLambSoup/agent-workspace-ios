import UIKit
import UserNotifications

/// The app's notification categories, changed one at a time so one part of the app does not drop
/// another's (the system keeps one set for the whole app).
enum NotificationCategories {
    private static let queue = DispatchQueue(label: "notification-categories")

    static func add(_ added: [UNNotificationCategory]) {
        queue.async {
            let center = UNUserNotificationCenter.current()
            let done = DispatchSemaphore(value: 0)
            center.getNotificationCategories { existing in
                let names = Set(added.map(\.identifier))
                var all = existing.filter { !names.contains($0.identifier) }
                all.formUnion(added)
                center.setNotificationCategories(all)
                done.signal()
            }
            _ = done.wait(timeout: .now() + 5)
        }
    }
}

/// Time to finish something after the app left the screen (main queue only).
final class BackgroundTime {
    private var id = UIBackgroundTaskIdentifier.invalid

    init(_ name: String) {
        id = UIApplication.shared.beginBackgroundTask(withName: name) { [weak self] in self?.end() }
    }

    func end() {
        guard id != .invalid else { return }
        UIApplication.shared.endBackgroundTask(id)
        id = .invalid
    }
}

/// Replying to a finished task's notification continues its conversation without opening the
/// app (Android: notification reply). The task starts in the background; a long one goes on when
/// the app is opened.
enum NotificationReply {
    static let category = "agent-task-done"
    static let action = "agent-task-reply"

    static func registerCategory() {
        let reply = UNTextInputNotificationAction(identifier: action, title: UiText.of("回复", "Reply"), options: [],
                                                  textInputButtonTitle: UiText.of("发送", "Send"),
                                                  textInputPlaceholder: UiText.of("让 Agent 接着做…", "Tell the agent what to do next…"))
        NotificationCategories.add([UNNotificationCategory(identifier: category, actions: [reply], intentIdentifiers: [], options: []),
                                    BackgroundRun.pausedNoticeCategory])
    }

    /// Main queue. True when the response was a reply; `done` is called once it was handed on.
    static func handle(_ response: UNNotificationResponse, done: @escaping () -> Void) -> Bool {
        guard response.actionIdentifier == action, let reply = response as? UNTextInputNotificationResponse else { return false }
        let text = String(reply.userText.trimmingCharacters(in: .whitespacesAndNewlines).prefix(8000))
        let session = response.notification.request.content.userInfo["session_id"] as? String ?? ""
        guard !text.isEmpty, !session.isEmpty else {
            done()
            return true
        }
        let time = BackgroundTime("notification-reply")
        Task { @MainActor in
            do {
                try await AutomationRun.engineReady()
                _ = try await AutomationRun.post("/mobile/tasks", [
                    "session_id": session,
                    "prompt": text,
                    "request_id": "notification-reply-\(UUID().uuidString)",
                ])
            } catch {
                NotificationReply.failed(error, session: session)
            }
            done()
            time.end()
        }
        return true
    }

    private static func failed(_ error: Error, session: String) {
        let content = UNMutableNotificationContent()
        content.title = UiText.of("回复没有发出去", "The reply was not sent")
        content.body = error.localizedDescription
        content.userInfo = ["session_id": session]
        content.threadIdentifier = session
        UNUserNotificationCenter.current().add(UNNotificationRequest(identifier: "agent-reply-failed:\(UUID().uuidString)", content: content, trigger: nil))
    }
}

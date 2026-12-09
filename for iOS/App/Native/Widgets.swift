import ActivityKit
import UIKit
import WidgetKit

/// The app's side of the widgets (Widgets/, Shared/WidgetShared.swift; Android: AgentWidgets).
///
/// The quick-ask and quick-task widgets, the Control Center buttons and the running task's Live
/// Activity need nothing from the app's files. The task and AI card widgets read what is written
/// here into the App Group container, which exists only when the app was installed with a signature
/// that has the group (the IPA with widget data); without it these writes are skipped.
enum WidgetData {
    private static let queue = DispatchQueue(label: "widget-data")

    static func register(_ registry: NativeRegistry) {
        registry.register("AgentWidgets", [
            // mobile_widget_card.publish: the latest reply of the conversation chosen for the card.
            "publishCard": { args in publishCard(try args.string(0)) },
        ])
    }

    /// Changes the shared state and reloads the widgets of these kinds when it changed.
    static func update(_ kinds: [String], _ change: @escaping (inout WidgetState) -> Void) {
        queue.async {
            guard WidgetStore.available else { return }
            var state = WidgetStore.read() ?? WidgetState()
            let before = state
            change(&state)
            guard state != before, WidgetStore.write(state) else { return }
            for kind in kinds { WidgetCenter.shared.reloadTimelines(ofKind: kind) }
        }
    }

    private static func publishCard(_ json: String) -> Bool {
        guard let card = JSON.object(json) else { return false }
        let title = String((card.string("title") ?? "").prefix(80))
        let text = String((card.string("text") ?? "").prefix(600))
        let session = card.string("session_id") ?? ""
        let at = (card["at"] as? NSNumber).map { Date(timeIntervalSince1970: $0.doubleValue / 1000) } ?? Date()
        update(["AgentCard"]) { state in
            state.card = title.isEmpty && text.isEmpty ? nil : WidgetState.Card(title: title, text: text, sessionId: session, at: at)
        }
        return true
    }

    /// The tasks the task monitor saw (TaskMonitor.pollOnce).
    static func tasks(_ snapshots: [TaskSnapshot]) {
        let running = snapshots.filter { $0.state == "running" || $0.state == "queued" }
        let waiting = snapshots.filter { $0.state == "waiting_approval" }
        let featured = waiting.first ?? running.first
        let summary = WidgetState.Tasks(active: running.count, waiting: waiting.count,
                                        preview: String((featured?.preview ?? "").prefix(140)),
                                        sessionId: featured?.sessionId ?? "")
        update(["AgentTasks"]) { $0.tasks = summary }
    }

    /// The first schedule notice (ScheduleNotices.sync).
    static func nextSchedule(_ notice: ScheduleNotices.Notice?) {
        let next = notice.map { WidgetState.Schedule(title: $0.title, due: $0.due) }
        update(["AgentTasks"]) { $0.nextSchedule = next }
    }

    /// The page's quick tasks (JSON array of {title, detail, prompt}); the first four are shown.
    static func quickTasks(_ json: String) -> Bool {
        guard let items = JSON.parse(json) as? [[String: Any]] else { return false }
        var tasks: [WidgetState.QuickTask] = []
        for item in items {
            let title = (item.string("title") ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
            let prompt = String((item.string("prompt") ?? "").prefix(4000))
            guard !title.isEmpty, !prompt.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty else { continue }
            tasks.append(WidgetState.QuickTask(title: String(title.prefix(20)),
                                               detail: String((item.string("detail") ?? "").trimmingCharacters(in: .whitespaces).prefix(40)),
                                               prompt: prompt))
            if tasks.count == 4 { break }
        }
        update(["AgentQuickTasks"]) { $0.quickTasks = tasks }
        return true
    }
}

/// The running (or waiting) task as a Live Activity on the Lock Screen and in the Dynamic Island.
final class TaskActivities {
    static let shared = TaskActivities()

    // Main queue only.
    private var current: Activity<AgentTaskAttributes>?
    private var lastState: AgentTaskAttributes.ContentState?

    /// Main queue: the tasks the monitor saw. An activity can only be started while the app is in
    /// front; once started it is updated and ended from the background as well.
    func sync(_ tasks: [TaskSnapshot]) {
        let live = tasks.filter { ["running", "queued", "waiting_approval"].contains($0.state) }
        guard let featured = live.first(where: { $0.state == "waiting_approval" }) ?? live.first else {
            end()
            return
        }
        let state = AgentTaskAttributes.ContentState(waiting: featured.state == "waiting_approval",
                                                     detail: String(featured.preview.prefix(140)),
                                                     startedAt: featured.createdAt ?? Date())
        if current == nil {
            // One left from before the app was last closed.
            for activity in Activity<AgentTaskAttributes>.activities {
                if activity.attributes.taskId == featured.taskId, current == nil {
                    current = activity
                } else {
                    Task { await activity.end(nil, dismissalPolicy: .immediate) }
                }
            }
        }
        if let activity = current, activity.attributes.taskId == featured.taskId {
            guard state != lastState else { return }
            lastState = state
            Task { await activity.update(ActivityContent(state: state, staleDate: nil)) }
            return
        }
        end()
        guard UIApplication.shared.applicationState == .active, ActivityAuthorizationInfo().areActivitiesEnabled else { return }
        do {
            current = try Activity.request(attributes: AgentTaskAttributes(taskId: featured.taskId, sessionId: featured.sessionId),
                                           content: ActivityContent(state: state, staleDate: nil), pushType: nil)
            lastState = state
        } catch {
            NSLog("[tasks] live activity refused: %@", error.localizedDescription)
        }
    }

    private func end() {
        guard let activity = current else { return }
        current = nil
        lastState = nil
        Task { await activity.end(nil, dismissalPolicy: .immediate) }
    }
}

/// The Live Activity's stop button (StopAgentTaskIntent runs here, in the app).
enum AgentTaskControl {
    static func stop(_ taskId: String) async throws {
        try await AutomationRun.engineReady()
        let allowed = CharacterSet.urlPathAllowed.subtracting(CharacterSet(charactersIn: "/"))
        let id = taskId.addingPercentEncoding(withAllowedCharacters: allowed) ?? taskId
        _ = try await AutomationRun.post("/mobile/tasks/\(id)/cancel", [:])
    }
}

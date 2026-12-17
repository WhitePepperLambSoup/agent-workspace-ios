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

/// The running (or waiting) task as a Live Activity on the Lock Screen and in the Dynamic Island:
/// what it is doing now (the running tool), how many steps it took, and how long it has run.
///
/// Only the app can update it, and a suspended app cannot: each update says when it was made and
/// carries a stale date two minutes on, refreshed every 45 s while the app runs. Past that date the
/// views show "paused at 14:32" instead of a clock that would claim the task still runs. A task
/// that finished stays on the Lock Screen for 15 minutes as 已完成 / 执行失败 (a tap opens it).
final class TaskActivities {
    static let shared = TaskActivities()
    private static let liveStates: Set<String> = ["running", "queued", "waiting_approval"]
    private static let staleAfter: TimeInterval = 120
    private static let refreshEvery: TimeInterval = 45
    private static let finishedStays: TimeInterval = 15 * 60

    // Main queue only.
    private var current: Activity<AgentTaskAttributes>?
    private var lastState: AgentTaskAttributes.ContentState?
    private var lastSent = Date.distantPast

    /// Main queue: the tasks the monitor saw (finished ones stay in its answer for a while). An
    /// activity can only be started while the app is in front; once started it is updated and
    /// ended from the background as well.
    func sync(_ tasks: [TaskSnapshot]) {
        let live = tasks.filter { Self.liveStates.contains($0.state) }
        let featured = live.first(where: { $0.state == "waiting_approval" }) ?? live.first
        if current == nil {
            // One left from before the app was last closed.
            for activity in Activity<AgentTaskAttributes>.activities {
                if activity.attributes.taskId == featured?.taskId, current == nil {
                    current = activity
                } else {
                    Task { await activity.end(nil, dismissalPolicy: .immediate) }
                }
            }
        }
        if let activity = current, activity.attributes.taskId != featured?.taskId {
            close(activity, outcome: tasks.first { $0.taskId == activity.attributes.taskId })
        }
        guard let featured else { return }
        let now = Date()
        let state = Self.content(featured, others: live.count - 1, now: now)
        if let activity = current {
            guard Self.differs(state, lastState) || now.timeIntervalSince(lastSent) >= Self.refreshEvery else { return }
            lastState = state
            lastSent = now
            Task { await activity.update(ActivityContent(state: state, staleDate: now.addingTimeInterval(Self.staleAfter))) }
            return
        }
        guard UIApplication.shared.applicationState == .active, ActivityAuthorizationInfo().areActivitiesEnabled else { return }
        do {
            current = try Activity.request(attributes: AgentTaskAttributes(taskId: featured.taskId, sessionId: featured.sessionId),
                                           content: ActivityContent(state: state, staleDate: now.addingTimeInterval(Self.staleAfter)),
                                           pushType: nil)
            lastState = state
            lastSent = now
        } catch {
            NSLog("[tasks] live activity refused: %@", error.localizedDescription)
        }
    }

    /// The task left the live list: it shows how it ended when it finished, else it goes.
    private func close(_ activity: Activity<AgentTaskAttributes>, outcome: TaskSnapshot?) {
        let last = lastState
        current = nil
        lastState = nil
        lastSent = .distantPast
        guard let outcome, outcome.state == "succeeded" || outcome.state == "failed", var final = last else {
            Task { await activity.end(nil, dismissalPolicy: .immediate) }
            return
        }
        let now = Date()
        let done = outcome.state == "succeeded"
        final.phase = done ? "done" : "failed"
        final.title = done ? UiText.of("已完成", "Done") : UiText.of("执行失败", "Failed")
        final.symbol = done ? "checkmark.circle.fill" : "exclamationmark.triangle.fill"
        final.updatedAt = now
        final.endedAt = now
        final.others = 0
        Task {
            await activity.end(ActivityContent(state: final, staleDate: nil),
                               dismissalPolicy: .after(now.addingTimeInterval(Self.finishedStays)))
        }
    }

    private static func content(_ task: TaskSnapshot, others: Int, now: Date) -> AgentTaskAttributes.ContentState {
        let phase: String
        let title: String
        let symbol: String
        switch task.state {
        case "waiting_approval":
            phase = "waiting"
            title = UiText.of("等待你批准", "Waiting for your approval")
            symbol = "hand.raised.fill"
        case "queued":
            phase = "queued"
            title = UiText.of("排队中", "Queued")
            symbol = "hourglass"
        default:
            phase = "running"
            let words = doing(task.tool)
            title = words.0
            symbol = words.1
        }
        return AgentTaskAttributes.ContentState(phase: phase, title: title, symbol: symbol,
                                                detail: String(task.preview.prefix(140)),
                                                startedAt: task.createdAt ?? now, steps: task.steps,
                                                others: max(0, others), updatedAt: now, endedAt: nil)
    }

    /// Whether anything but the time of the update changed.
    private static func differs(_ state: AgentTaskAttributes.ContentState, _ last: AgentTaskAttributes.ContentState?) -> Bool {
        guard var last else { return true }
        last.updatedAt = state.updatedAt
        return last != state
    }

    /// The running tool in words, with a symbol for the Dynamic Island.
    static func doing(_ tool: String) -> (String, String) {
        let name = tool.lowercased()
        guard !name.isEmpty else { return (UiText.of("思考中", "Thinking"), "sparkles") }
        let kinds: [(prefixes: [String], chinese: String, english: String, symbol: String)] = [
            (["run_subagents"], "帮手在分头做", "Helpers at work", "person.3.fill"),
            (["read_health"], "读取健康数据", "Reading Health data", "heart.text.square"),
            (["translate_"], "翻译", "Translating", "character.bubble"),
            (["run_python"], "运行 Python", "Running Python", "chevron.left.forwardslash.chevron.right"),
            (["web_", "http_request", "browser", "download_file", "fetch_"], "查网页", "Browsing the web", "globe"),
            (["knowledge_", "paper_", "read_paper", "reference_", "check_references", "memory_", "scholar"],
             "查资料", "Looking it up", "books.vertical.fill"),
            (["calendar", "reminder", "set_alarm", "set_timer", "list_alarms", "cancel_alarm", "schedule"],
             "安排日程", "Calendar", "calendar"),
            (["attach_image", "image", "photo", "camera", "ocr"], "看图片", "Looking at an image", "photo"),
            (["transcribe_audio", "speak", "audio"], "处理音频", "Audio", "waveform"),
            (["run_shortcut"], "运行快捷指令", "Running a shortcut", "square.2.layers.3d"),
            (["create_", "write_", "edit_", "office_", "render_", "append_", "replace_", "move_", "copy_", "make_directory"],
             "写文件", "Writing files", "doc.badge.plus"),
            (["read_", "list_", "search_", "find_", "grep", "glob", "stat_"], "读文件", "Reading files", "doc.text.magnifyingglass"),
        ]
        // "web_" is a prefix; a whole word ("image") may stand anywhere in the name.
        func matches(_ key: String) -> Bool { key.hasSuffix("_") ? name.hasPrefix(key) : name.contains(key) }
        for kind in kinds where kind.prefixes.contains(where: matches) {
            return (UiText.of(kind.chinese, kind.english), kind.symbol)
        }
        return (UiText.of("使用工具", "Using a tool"), "wrench.and.screwdriver.fill")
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

import AppIntents
import Foundation

/// The reply a finished task gave, read from the end of its events (the watch and Siri).
enum TaskReply {
    /// nil when the engine could not be asked; "" when the task left no reply. Off the main thread.
    static func text(_ task: String, sequence: Int64) -> String? {
        guard let id = pathPart(task),
              let reply = try? HTTP.engine("GET", "/mobile/tasks/\(id)/events?after=\(max(0, sequence - 60))", timeout: 5),
              reply.0 == 200, let events = reply.1["events"] as? [[String: Any]]
        else { return nil }
        for event in events.reversed() {
            let envelope = event["payload"] as? [String: Any] ?? [:]
            let payload = envelope["data"] as? [String: Any] ?? envelope
            if event["event_type"] as? String == "task.completed", let found = payload["text"] as? String,
               !found.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
                return found.trimmingCharacters(in: .whitespacesAndNewlines)
            }
            if event["event_type"] as? String == "runtime.message.created", payload["role"] as? String == "assistant",
               let found = payload["content"] as? String, !found.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
                return found.trimmingCharacters(in: .whitespacesAndNewlines)
            }
        }
        return ""
    }

    static func pathPart(_ id: String) -> String? {
        id.addingPercentEncoding(withAllowedCharacters: .urlPathAllowed.subtracting(CharacterSet(charactersIn: "/")))
    }
}

/// Siri and the Shortcuts app: a task in a new conversation without opening the app. A reply that
/// comes within the wait is said and handed to the shortcut's next action; a longer task goes on,
/// and TaskMonitor's notice says when it is done or waits for an approval.
struct RunAgentTaskIntent: AppIntent {
    static let title: LocalizedStringResource = "让 Agent 完成任务"
    static let description: IntentDescription? = IntentDescription(
        "在后台新开一个对话，把任务交给 Agent，不用打开应用。在等待时间内做完就给出回复，回复也可以交给快捷指令的下一个操作；没做完的任务继续进行，完成或需要你批准时会发通知。")
    static let openAppWhenRun = false

    @Parameter(title: "任务", requestValueDialog: IntentDialog("要 Agent 做什么？"))
    var request: String

    @Parameter(title: "最多等待（秒）", description: "0 到 600 秒。Siri 等得太久会先结束对话，用 Siri 时不要超过 25 秒；任务没做完会继续，完成后发通知。",
               default: 25)
    var wait: Int

    /// What Siri reads out; the whole reply goes to the shortcut.
    static let spokenLength = 300
    static let replyLength = 20_000

    func perform() async throws -> some IntentResult & ReturnsValue<String> & ProvidesDialog {
        let text = String(request.trimmingCharacters(in: .whitespacesAndNewlines).prefix(8000))
        guard !text.isEmpty else { throw UserFacingError(UiText.of("没有要做的事。", "Nothing to do.")) }
        let settings = ProviderSettings.load()
        if AiConsent.pendingHost(settings) != nil {
            let name = AiConsent.serviceName(settings.baseUrl)
            throw UserFacingError(UiText.of("请先打开 Agent Workspace，同意把对话发给 \(name) 后再用。",
                                            "Open Agent Workspace and agree to send conversations to \(name) first."))
        }
        try await AutomationRun.engineReady()

        let firstLine = text.split(whereSeparator: \.isNewline).first.map(String.init) ?? text
        var new: [String: Any] = ["title": String(firstLine.prefix(40))]
        if let workspace = await Self.background({ Self.latestWorkspace() }) { new["workspace_id"] = workspace }
        let created = JSON.object(try await AutomationRun.post("/sessions", new)) ?? [:]
        guard let session = created["id"] as? String, !session.isEmpty else {
            throw UserFacingError(UiText.of("没能新建对话。", "The conversation was not created."))
        }
        let started = JSON.object(try await AutomationRun.post("/mobile/tasks", [
            "session_id": session,
            "prompt": text,
            "request_id": "siri-\(UUID().uuidString)",
        ])) ?? [:]
        guard let task = (started["task"] as? [String: Any])?["task_id"] as? String, !task.isEmpty else {
            throw UserFacingError(UiText.of("任务没有开始，请打开应用看看。", "The task did not start; open the app to see why."))
        }

        let deadline = Date().addingTimeInterval(TimeInterval(min(max(wait, 0), 600)))
        var state = "queued"
        var sequence: Int64 = 0
        while true {
            if let detail = await Self.background({ Self.detail(task) }) {
                state = detail.state
                sequence = detail.sequence
            }
            if ["succeeded", "failed", "cancelled", "interrupted", "waiting_approval"].contains(state) || Date() >= deadline { break }
            try await Task.sleep(nanoseconds: 1_000_000_000)
        }

        switch state {
        case "succeeded":
            let reply = await Self.background({ TaskReply.text(task, sequence: sequence) }) ?? ""
            if await MainActor.run(body: { AppLock.shared.enabled }) {
                return .result(value: "", dialog: IntentDialog(stringLiteral: UiText.of(
                    "做完了。应用锁已打开，回复请在应用里看。", "Done. The app lock is on; read the reply in the app.")))
            }
            guard !reply.isEmpty else {
                return .result(value: "", dialog: IntentDialog(stringLiteral: UiText.of("做完了，没有文字回复。", "Done, with no written reply.")))
            }
            var spoken = String(reply.prefix(Self.spokenLength))
            if reply.count > Self.spokenLength {
                spoken += UiText.of("……完整回复在应用里。", "… The whole reply is in the app.")
            }
            return .result(value: String(reply.prefix(Self.replyLength)), dialog: IntentDialog(stringLiteral: spoken))
        case "waiting_approval":
            return .result(value: "", dialog: IntentDialog(stringLiteral: UiText.of(
                "任务需要你批准一步，请看通知或打开应用。", "The task needs your approval for a step; see the notice or open the app.")))
        case "failed", "cancelled", "interrupted":
            throw UserFacingError(UiText.of("任务没有完成，打开应用可以看到原因。", "The task did not finish; open the app to see why."))
        default:
            return .result(value: "", dialog: IntentDialog(stringLiteral: UiText.of(
                "已经开始，还在进行。完成后会发通知。", "Started and still running. A notice will say when it is done.")))
        }
    }

    /// The task's state and its last event, or nil when the engine did not answer.
    private static func detail(_ task: String) -> (state: String, sequence: Int64)? {
        guard let id = TaskReply.pathPart(task),
              let reply = try? HTTP.engine("GET", "/mobile/tasks/\(id)", timeout: 5), reply.0 == 200,
              let value = reply.1["task"] as? [String: Any], let state = value["state"] as? String
        else { return nil }
        return (state, (value["last_sequence"] as? NSNumber)?.int64Value ?? 0)
    }

    /// The workspace of the latest conversation: where a task begun from Siri belongs. Without one
    /// the engine uses its default workspace.
    private static func latestWorkspace() -> String? {
        guard let reply = try? HTTP.engine("GET", "/sessions", timeout: 5), reply.0 == 200,
              let sessions = reply.1["sessions"] as? [[String: Any]]
        else { return nil }
        let open = sessions.filter { $0["archived"] as? Bool != true }
        return open.max { ($0["updated_at"] as? String ?? "") < ($1["updated_at"] as? String ?? "") }?["workspace_id"] as? String
    }

    /// HTTP.engine blocks: off the cooperative threads.
    private static func background<T>(_ body: @escaping () -> T) async -> T {
        await withCheckedContinuation { continuation in
            DispatchQueue.global(qos: .userInitiated).async { continuation.resume(returning: body()) }
        }
    }
}

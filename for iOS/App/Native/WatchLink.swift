import Foundation
import UIKit
import WatchConnectivity

/// The Apple Watch app's link (Watch/, Shared/WatchProtocol.swift). The phone keeps the watch's
/// task list current while TaskMonitor watches the engine, with the start of each reply and what
/// a waiting task asks to do, and does what the watch asks: a new conversation, a reply, or one
/// approval for this time only. These go to the engine as a notification reply does.
///
/// While the app lock is on, no conversation text goes to the watch and approvals wait for the
/// phone.
final class WatchLink: NSObject, WCSessionDelegate {
    static let shared = WatchLink()

    /// Tasks on the watch, and the finished ones whose reply it gets.
    private static let shownTasks = 12
    private static let answeredTasks = 4
    private static let answerLength = 1200
    /// WatchConnectivity refuses larger application contexts (about 64 KB).
    private static let maxState = 48_000

    private let queue = DispatchQueue(label: "watch-link")
    // queue only
    private var latest = WatchState()
    private var lastSent: WatchState?
    private var answers: [String: String] = [:]
    private var approvals: [String: WatchApproval] = [:]

    private var session: WCSession? { WCSession.isSupported() ? WCSession.default : nil }

    /// At launch: the watch can wake the app in the background to ask something.
    func start() {
        guard let session else { return }
        session.delegate = self
        session.activate()
    }

    /// A watch is paired and has the app.
    private var watchReady: Bool {
        guard let session, session.activationState == .activated else { return false }
        return session.isPaired && session.isWatchAppInstalled
    }

    /// For the self-check.
    func status() -> [String: Any] {
        guard let session else { return ["supported": false] }
        return ["supported": true, "activated": session.activationState == .activated,
                "paired": session.isPaired, "app_installed": session.isWatchAppInstalled]
    }

    // MARK: The list

    /// TaskMonitor's latest `/mobile/tasks?active=1` answer.
    func tasks(_ raw: [[String: Any]]) {
        guard watchReady else { return }
        queue.async {
            let state = self.build(raw)
            self.send(state)
        }
    }

    // queue only
    private func build(_ raw: [[String: Any]]) -> WatchState {
        let locked = AppLock.shared.enabled
        var tasks: [WatchTask] = []
        for value in raw.prefix(64) {
            guard let snapshot = TaskSnapshot(value) else { continue }
            tasks.append(WatchTask(id: snapshot.taskId, sessionId: snapshot.sessionId, state: snapshot.state,
                                   prompt: locked ? "" : String(snapshot.preview.prefix(300)), answer: nil,
                                   error: nil, approval: nil, createdAt: snapshot.createdAt,
                                   steps: snapshot.steps, tool: snapshot.tool))
        }
        tasks.sort { ($0.createdAt ?? .distantPast) > ($1.createdAt ?? .distantPast) }
        tasks = Array(tasks.prefix(Self.shownTasks))
        if !locked {
            var answered = 0
            for index in tasks.indices {
                let task = tasks[index]
                let value = raw.first { ($0["task_id"] as? String) == task.id } ?? [:]
                switch task.state {
                case "succeeded" where answered < Self.answeredTasks:
                    answered += 1
                    let sequence = (value["last_sequence"] as? NSNumber)?.int64Value ?? 0
                    tasks[index].answer = answer(task.id, sequence: sequence)
                case "failed":
                    tasks[index].error = (value["reason"] as? String).map { String($0.prefix(300)) }
                case "waiting_approval":
                    if let id = TaskSnapshot(value)?.approvalId { tasks[index].approval = approval(id, task: task.id) }
                default:
                    break
                }
            }
        }
        // What the phone no longer lists is not asked for again.
        let ids = Set(tasks.map(\.id))
        answers = answers.filter { ids.contains($0.key) }
        let waiting = Set(tasks.compactMap { $0.approval?.id })
        approvals = approvals.filter { waiting.contains($0.key) }
        latest = WatchState(tasks: tasks, locked: locked, engineRunning: true, updatedAt: Date())
        return latest
    }

    /// The start of a finished task's reply, from the end of its events.
    // queue only
    private func answer(_ task: String, sequence: Int64) -> String? {
        if let known = answers[task] { return known.isEmpty ? nil : known }
        guard let id = task.addingPercentEncoding(withAllowedCharacters: .urlPathAllowed.subtracting(CharacterSet(charactersIn: "/"))),
              let reply = try? HTTP.engine("GET", "/mobile/tasks/\(id)/events?after=\(max(0, sequence - 60))", timeout: 5),
              reply.0 == 200, let events = reply.1["events"] as? [[String: Any]]
        else { return nil }
        var text = ""
        for event in events.reversed() {
            let envelope = event["payload"] as? [String: Any] ?? [:]
            let payload = envelope["data"] as? [String: Any] ?? envelope
            if event["event_type"] as? String == "task.completed", let found = payload["text"] as? String, !found.isEmpty {
                text = found
                break
            }
            if event["event_type"] as? String == "runtime.message.created", payload["role"] as? String == "assistant",
               let found = payload["content"] as? String, !found.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
                text = found
                break
            }
        }
        let start = String(text.trimmingCharacters(in: .whitespacesAndNewlines).prefix(Self.answerLength))
        answers[task] = start
        return start.isEmpty ? nil : start
    }

    /// What a waiting task asks to do, as the phone's approval card says it.
    // queue only
    private func approval(_ id: String, task: String) -> WatchApproval? {
        if let known = approvals[id] { return known }
        guard let found = pendingApproval(id, task: task) else { return nil }
        let details = found["details"] as? [String: Any] ?? [:]
        let kind = found["kind"] as? String ?? ""
        var title = kind
        var lines: [String] = []
        if kind == "egress", let endpoint = details["endpoint"] as? String {
            title = UiText.of("发送到 \(URL(string: endpoint)?.host ?? endpoint)", "Send to \(URL(string: endpoint)?.host ?? endpoint)")
            if let categories = details["data_categories"] as? [String], !categories.isEmpty {
                lines.append(UiText.of("内容：", "Content: ") + categories.joined(separator: ", "))
            }
        } else if kind == "tool", let tool = details["tool"] as? String {
            title = UiText.of("工具：\(tool)", "Tool: \(tool)")
            let arguments = details["arguments"] as? [String: Any] ?? [:]
            for name in arguments.keys.sorted() where !name.hasPrefix("_") {
                let value = arguments[name]
                lines.append("\(name): \(value as? String ?? JSON.string(value))")
            }
        } else {
            lines.append(JSON.string(details))
        }
        let warning = (details["untrusted_content"] as? String).map { _ in
            UiText.of("这一步可能是被 AI 读到的外部内容驱动的。请确认这确实是你要做的。",
                      "This step may be driven by outside content the AI read. Make sure it is what you want.")
        }
        let approval = WatchApproval(id: id, title: String(title.prefix(120)),
                                     detail: String(lines.joined(separator: "\n").prefix(600)), warning: warning)
        approvals[id] = approval
        return approval
    }

    /// The engine's approval request, while it still waits.
    private func pendingApproval(_ id: String, task: String) -> [String: Any]? {
        guard let path = task.addingPercentEncoding(withAllowedCharacters: .urlPathAllowed.subtracting(CharacterSet(charactersIn: "/"))),
              let reply = try? HTTP.engine("GET", "/mobile/tasks/\(path)", timeout: 5), reply.0 == 200
        else { return nil }
        return (reply.1["approvals"] as? [[String: Any]])?.first { ($0["request_id"] as? String) == id }
    }

    // queue only
    private func send(_ state: WatchState) {
        guard let session, watchReady else { return }
        if let lastSent, lastSent.sameContent(as: state), Date().timeIntervalSince(lastSent.updatedAt) < 300 { return }
        var shrunk = state
        var data = shrunk.encoded() ?? Data()
        // Replies go first, from the oldest, then the oldest tasks.
        while data.count > Self.maxState {
            if let index = shrunk.tasks.lastIndex(where: { $0.answer != nil }) {
                shrunk.tasks[index].answer = nil
            } else if !shrunk.tasks.isEmpty {
                shrunk.tasks.removeLast()
            } else {
                break
            }
            data = shrunk.encoded() ?? Data()
        }
        do {
            try session.updateApplicationContext([WatchProtocol.stateKey: data])
            lastSent = shrunk
        } catch {
            NSLog("watch link: %@", error.localizedDescription)
        }
    }

    // MARK: What the watch asks

    func session(_ session: WCSession, didReceiveMessage message: [String: Any],
                 replyHandler: @escaping ([String: Any]) -> Void) {
        DispatchQueue.main.async {
            let time = BackgroundTime("watch-request")
            Task { @MainActor in
                let answer = await self.perform(message)
                replyHandler(answer)
                time.end()
            }
        }
    }

    func session(_ session: WCSession, didReceiveMessage message: [String: Any]) {
        // The watch always waits for an answer; one without a reply handler is not acted on.
    }

    @MainActor
    private func perform(_ message: [String: Any]) async -> [String: Any] {
        let action = WatchProtocol.Action(rawValue: message[WatchProtocol.actionKey] as? String ?? "")
        let text = String(((message[WatchProtocol.textKey] as? String) ?? "")
            .trimmingCharacters(in: .whitespacesAndNewlines).prefix(WatchProtocol.maxText))
        do {
            switch action {
            case .refresh:
                break
            case .ask:
                guard !text.isEmpty else { throw UserFacingError(UiText.of("没有要问的话", "Nothing to ask")) }
                try await AutomationRun.engineReady()
                let firstLine = text.split(whereSeparator: \.isNewline).first.map(String.init) ?? text
                let created = JSON.object(try await AutomationRun.post("/sessions", ["title": String(firstLine.prefix(40))])) ?? [:]
                guard let session = created["id"] as? String, !session.isEmpty else {
                    throw UserFacingError(UiText.of("没能新建对话", "The conversation was not created"))
                }
                try await start(text, in: session)
            case .reply:
                let session = (message[WatchProtocol.sessionKey] as? String) ?? ""
                guard !text.isEmpty, !session.isEmpty else { throw UserFacingError(UiText.of("没有要说的话", "Nothing to send")) }
                try await AutomationRun.engineReady()
                try await start(text, in: session)
            case .resolve:
                try await resolve(task: message[WatchProtocol.taskKey] as? String ?? "",
                                  approval: message[WatchProtocol.approvalKey] as? String ?? "",
                                  allowed: message[WatchProtocol.allowedKey] as? Bool == true)
            case nil:
                throw UserFacingError(UiText.of("手表上的 Agent Workspace 比 iPhone 上的新，请更新 iPhone 上的应用。",
                                                "The watch app is newer than the iPhone app; update the iPhone app."))
            }
        } catch {
            return ["ok": false, "error": error.localizedDescription, WatchProtocol.stateKey: await current() ?? Data()]
        }
        return ["ok": true, WatchProtocol.stateKey: await current() ?? Data()]
    }

    private func start(_ text: String, in session: String) async throws {
        _ = try await AutomationRun.post("/mobile/tasks", [
            "session_id": session,
            "prompt": text,
            "request_id": "watch-\(UUID().uuidString)",
        ])
    }

    @MainActor
    private func resolve(task: String, approval: String, allowed: Bool) async throws {
        guard !AppLock.shared.enabled else {
            throw UserFacingError(UiText.of("应用锁已打开，请在 iPhone 上处理这个请求。",
                                            "The app lock is on; handle this request on the iPhone."))
        }
        guard EngineController.shared.state == .ready, !task.isEmpty, !approval.isEmpty else {
            throw UserFacingError(UiText.of("这个请求已经不在等待了。", "This request is no longer waiting."))
        }
        // Only an approval its task still waits for.
        let waiting = await onQueue { self.pendingApproval(approval, task: task) != nil }
        guard waiting, let path = approval.addingPercentEncoding(withAllowedCharacters: .urlPathAllowed.subtracting(CharacterSet(charactersIn: "/"))) else {
            throw UserFacingError(UiText.of("这个请求已经不在等待了。", "This request is no longer waiting."))
        }
        _ = try await AutomationRun.post("/mobile/approvals/\(path)/resolve", ["allowed": allowed, "scope": "once"])
    }

    /// The list as the engine has it now, also sent as the application context.
    @MainActor
    private func current() async -> Data? {
        let running = EngineController.shared.state == .ready
        return await onQueue {
            var state = self.latest
            if running, let reply = try? HTTP.engine("GET", "/mobile/tasks?active=1", timeout: 5), reply.0 == 200,
               let tasks = reply.1["tasks"] as? [[String: Any]] {
                state = self.build(tasks)
                self.send(state)
            } else {
                state.engineRunning = false
            }
            return state.encoded()
        }
    }

    private func onQueue<T>(_ body: @escaping () -> T) async -> T {
        await withCheckedContinuation { continuation in
            queue.async { continuation.resume(returning: body()) }
        }
    }

    // MARK: Session life cycle

    func session(_ session: WCSession, activationDidCompleteWith activationState: WCSessionActivationState, error: Error?) {}

    func sessionDidBecomeInactive(_ session: WCSession) {}

    /// Another watch was chosen: the link starts again for it.
    func sessionDidDeactivate(_ session: WCSession) {
        queue.async { self.lastSent = nil }
        session.activate()
    }

    /// The watch app was installed, or a watch paired: it gets the list on the next poll.
    func sessionWatchStateDidChange(_ session: WCSession) {
        queue.async { self.lastSent = nil }
    }
}

import Combine
import Foundation
import WatchConnectivity

/// A page of the watch app.
enum WatchRoute: Hashable {
    case conversation(String)
    case task(String)
}

/// The watch's side of the link to the phone (the phone's is App/Native/WatchLink.swift): the list
/// of tasks and conversations the phone sends, kept for the next start, the messages of the
/// conversations that were opened, and what the watch asks the phone to do.
final class WatchModel: NSObject, ObservableObject, WCSessionDelegate {
    @Published private(set) var state: WatchState
    @Published private(set) var reachable = false
    /// A request is on its way to the phone.
    @Published private(set) var busy = false
    /// What happened to the last request.
    @Published var notice: String?
    @Published var path: [WatchRoute] = []
    /// What was said last in each conversation that was opened; only while the app runs.
    @Published private(set) var messages: [String: [WatchMessage]] = [:]
    /// The conversation whose messages are on their way, and why the last ones did not come.
    @Published private(set) var reading: String?
    @Published private(set) var readingProblem: String?

    private static let stateKey = "watch_state"
    private static let kept = 12

    override init() {
        state = WatchState.decode(UserDefaults.standard.data(forKey: WatchModel.stateKey)) ?? WatchState(updatedAt: .distantPast)
        super.init()
        #if targetEnvironment(simulator)
        if showSample() { return }
        #endif
        guard WCSession.isSupported() else { return }
        WCSession.default.delegate = self
        WCSession.default.activate()
    }

    // MARK: Requests

    func refresh() {
        send([WatchProtocol.actionKey: WatchProtocol.Action.refresh.rawValue], done: nil)
    }

    func ask(_ text: String) {
        let text = Self.clean(text)
        guard !text.isEmpty else { return }
        send([WatchProtocol.actionKey: WatchProtocol.Action.ask.rawValue, WatchProtocol.textKey: text],
             done: L.of("已在 iPhone 上开始新对话", "Started a new conversation on the iPhone")) { answer in
            // The new conversation opens, so its reply is read where it was asked.
            guard answer["ok"] as? Bool == true, !self.state.locked,
                  let session = answer[WatchProtocol.sessionKey] as? String, !session.isEmpty else { return }
            self.notice = nil
            self.path = [.conversation(session)]
        }
    }

    /// The conversation's latest messages, from the phone.
    func read(_ session: String) {
        guard !state.locked else { return }
        reading = session
        readingProblem = nil
        send([WatchProtocol.actionKey: WatchProtocol.Action.messages.rawValue, WatchProtocol.sessionKey: session], done: nil) { answer in
            if self.reading == session { self.reading = nil }
            if let messages = WatchMessage.decode(answer[WatchProtocol.messagesKey] as? Data) {
                self.messages[session] = messages
            } else {
                self.readingProblem = answer["error"] as? String ?? L.of("iPhone 没有完成这个请求", "The iPhone did not do it")
            }
        }
    }

    func reply(_ text: String, in session: String) {
        let text = Self.clean(text)
        guard !text.isEmpty else { return }
        send([WatchProtocol.actionKey: WatchProtocol.Action.reply.rawValue, WatchProtocol.textKey: text,
              WatchProtocol.sessionKey: session],
             done: L.of("已发给 iPhone，接着做", "Sent to the iPhone"))
    }

    func resolve(_ task: WatchTask, allowed: Bool) {
        guard let approval = task.approval else { return }
        send([WatchProtocol.actionKey: WatchProtocol.Action.resolve.rawValue, WatchProtocol.taskKey: task.id,
              WatchProtocol.approvalKey: approval.id, WatchProtocol.allowedKey: allowed],
             done: allowed ? L.of("已允许这一次", "Allowed this time") : L.of("已拒绝", "Declined"))
    }

    private static func clean(_ text: String) -> String {
        String(text.trimmingCharacters(in: .whitespacesAndNewlines).prefix(WatchProtocol.maxText))
    }

    /// `done`: what to say when it worked (nil: nothing is said either way). `then` gets the phone's
    /// answer, or why there is none.
    private func send(_ message: [String: Any], done: String?, then: (([String: Any]) -> Void)? = nil) {
        let session = WCSession.default
        guard WCSession.isSupported(), session.activationState == .activated, session.isReachable else {
            let problem = L.of("连不上 iPhone：请把 iPhone 放在附近并解锁一次。", "Can't reach the iPhone: keep it nearby and unlock it once.")
            if done != nil { notice = problem }
            then?(["error": problem])
            return
        }
        if done != nil {
            busy = true
            notice = L.of("正在发给 iPhone…", "Sending to the iPhone…")
        }
        session.sendMessage(message, replyHandler: { answer in
            DispatchQueue.main.async {
                self.busy = false
                if let data = answer[WatchProtocol.stateKey] as? Data, let state = WatchState.decode(data) { self.accept(state) }
                if answer["ok"] as? Bool == true {
                    if let done { self.notice = done }
                } else if done != nil {
                    self.notice = answer["error"] as? String ?? L.of("iPhone 没有完成这个请求", "The iPhone did not do it")
                }
                then?(answer)
            }
        }, errorHandler: { error in
            DispatchQueue.main.async {
                self.busy = false
                let code = (error as? WCError)?.code
                let problem = code == .messageReplyTimedOut
                    ? L.of("iPhone 没有及时回答，稍后看看对话列表。", "The iPhone did not answer in time; check the list later.")
                    : L.of("没发出去：", "Not sent: ") + error.localizedDescription
                if done != nil { self.notice = problem }
                then?(["error": problem])
            }
        })
    }

    // MARK: The list

    /// The phone's list, with finished tasks it no longer lists kept a while.
    private func accept(_ incoming: WatchState) {
        var merged = incoming
        let listed = Set(incoming.tasks.map(\.id))
        merged.tasks += state.tasks.filter { !listed.contains($0.id) && $0.finished }
        merged.tasks.sort { ($0.createdAt ?? .distantPast) > ($1.createdAt ?? .distantPast) }
        merged.tasks = Array(merged.tasks.prefix(Self.kept))
        if merged.locked {
            messages = [:]
            path.removeAll { if case .conversation = $0 { return true } else { return false } }
            for index in merged.tasks.indices {
                merged.tasks[index].prompt = ""
                merged.tasks[index].answer = nil
                merged.tasks[index].error = nil
                merged.tasks[index].approval = nil
            }
        }
        state = merged
        UserDefaults.standard.set(merged.encoded(), forKey: Self.stateKey)
    }

    // MARK: WCSessionDelegate

    func session(_ session: WCSession, activationDidCompleteWith activationState: WCSessionActivationState, error: Error?) {
        let context = session.receivedApplicationContext
        let reachable = session.isReachable
        DispatchQueue.main.async {
            self.reachable = reachable
            if let data = context[WatchProtocol.stateKey] as? Data, let state = WatchState.decode(data),
               state.updatedAt > self.state.updatedAt {
                self.accept(state)
            }
            self.refresh()
        }
    }

    func session(_ session: WCSession, didReceiveApplicationContext applicationContext: [String: Any]) {
        guard let data = applicationContext[WatchProtocol.stateKey] as? Data, let state = WatchState.decode(data) else { return }
        DispatchQueue.main.async { self.accept(state) }
    }

    func sessionReachabilityDidChange(_ session: WCSession) {
        let reachable = session.isReachable
        DispatchQueue.main.async { self.reachable = reachable }
    }
}

#if targetEnvironment(simulator)
extension WatchModel {
    /// `--shot home|conversation|approval|locked`: a page with sample text for the build's layout
    /// pictures (scripts/watch_shots.sh). A simulated watch has no phone to ask.
    private func showSample() -> Bool {
        let arguments = ProcessInfo.processInfo.arguments
        guard let index = arguments.firstIndex(of: "--shot"), index + 1 < arguments.count else { return false }
        let page = arguments[index + 1]
        let now = Date()
        var task = WatchTask(id: "t1", sessionId: "s1", state: "running", prompt: "把这周的跑步记录整理成表格", answer: nil, error: nil,
                             approval: nil, createdAt: now.addingTimeInterval(-40), steps: 2, tool: L.of("读取健康数据", "Reading Health data"))
        if page == "approval" {
            task.state = "waiting_approval"
            task.approval = WatchApproval(id: "a1", title: L.of("写文件 · write_file", "Writing files · write_file"), detail: "path: 跑步/本周.md\ncontent: | 日期 | 距离 |", warning: nil)
        }
        let locked = page == "locked"
        if locked { task.prompt = "" }
        state = WatchState(tasks: [task], conversations: locked ? [] : [
            WatchConversation(id: "s1", title: "跑步记录", updatedAt: now, open: true),
            WatchConversation(id: "s2", title: "周末去哪里露营，顺便看看天气和要带的东西", updatedAt: now.addingTimeInterval(-5400), open: false),
            WatchConversation(id: "s3", title: "翻译说明书", updatedAt: now.addingTimeInterval(-90000), open: false),
        ], locked: locked, engineRunning: true, updatedAt: now)
        reachable = true
        messages = ["s1": [
            WatchMessage(id: "m1", mine: true, text: "这周跑了几次？", cut: false),
            WatchMessage(id: "m2", mine: false, text: "## 本周跑步\n共 **3 次**，合计 18.4 公里：\n- 周一 5.2 公里\n- 周三 6.0 公里\n- 周六 7.2 公里", cut: true),
        ]]
        if page == "conversation" || page == "approval" { path = [.conversation("s1")] }
        return true
    }
}
#endif

/// The watch's words in the language the watch is set to: Chinese or English.
enum L {
    static let chinese = Locale.preferredLanguages.first?.hasPrefix("zh") ?? false

    static func of(_ zh: String, _ en: String) -> String { chinese ? zh : en }

    static func state(_ state: String) -> String {
        switch state {
        case "queued": return of("排队中", "Queued")
        case "running": return of("进行中", "Running")
        case "waiting_approval": return of("等待批准", "Awaiting approval")
        case "succeeded": return of("已完成", "Done")
        case "failed": return of("失败", "Failed")
        case "cancelled": return of("已取消", "Cancelled")
        case "interrupted": return of("已中断", "Interrupted")
        default: return state
        }
    }
}

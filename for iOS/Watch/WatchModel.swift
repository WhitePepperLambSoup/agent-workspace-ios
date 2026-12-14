import Combine
import Foundation
import WatchConnectivity

/// The watch's side of the link to the phone (the phone's is App/Native/WatchLink.swift): the task
/// list the phone sends, kept for the next start, and what the watch asks the phone to do.
final class WatchModel: NSObject, ObservableObject, WCSessionDelegate {
    @Published private(set) var state: WatchState
    @Published private(set) var reachable = false
    /// A request is on its way to the phone.
    @Published private(set) var busy = false
    /// What happened to the last request.
    @Published var notice: String?

    private static let stateKey = "watch_state"
    private static let kept = 12

    override init() {
        state = WatchState.decode(UserDefaults.standard.data(forKey: WatchModel.stateKey)) ?? WatchState(updatedAt: .distantPast)
        super.init()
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
             done: L.of("已在 iPhone 上开始新对话", "Started a new conversation on the iPhone"))
    }

    func reply(_ text: String, to task: WatchTask) {
        let text = Self.clean(text)
        guard !text.isEmpty else { return }
        send([WatchProtocol.actionKey: WatchProtocol.Action.reply.rawValue, WatchProtocol.textKey: text,
              WatchProtocol.sessionKey: task.sessionId],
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

    private func send(_ message: [String: Any], done: String?) {
        let session = WCSession.default
        guard WCSession.isSupported(), session.activationState == .activated, session.isReachable else {
            if done != nil { notice = L.of("连不上 iPhone：请把 iPhone 放在附近并解锁一次。", "Can't reach the iPhone: keep it nearby and unlock it once.") }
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
            }
        }, errorHandler: { error in
            DispatchQueue.main.async {
                self.busy = false
                guard done != nil else { return }
                let code = (error as? WCError)?.code
                self.notice = code == .messageReplyTimedOut
                    ? L.of("iPhone 没有及时回答，稍后看看任务列表。", "The iPhone did not answer in time; check the list later.")
                    : L.of("没发出去：", "Not sent: ") + error.localizedDescription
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

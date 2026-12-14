import AppIntents
import UserNotifications

/// Agent Workspace's Focus filter (Settings › Focus › a Focus › Focus filters): while that Focus is
/// on, task notices (TaskMonitor) can arrive quietly in Notification Center, without sound or
/// banner. When the Focus ends, iOS runs the filter with its default values (off): notices are
/// normal again.
struct AgentFocusFilter: SetFocusFilterIntent {
    static let title: LocalizedStringResource = "Agent Workspace 通知"
    static let description: IntentDescription? = IntentDescription(
        "这个专注模式打开时，可以让任务完成、失败等通知安静地放进通知中心，不响铃也不弹横幅。")

    @Parameter(title: "任务结果安静送达", default: false)
    var quietResults: Bool

    @Parameter(title: "等待批准的通知也安静送达", default: false)
    var quietApprovals: Bool

    var displayRepresentation: DisplayRepresentation {
        let parts = [quietResults ? "任务结果安静送达" : nil, quietApprovals ? "批准请求安静送达" : nil].compactMap { $0 }
        let summary = parts.isEmpty ? "照常提醒" : parts.joined(separator: "，")
        return DisplayRepresentation(title: "Agent Workspace 通知", subtitle: "\(summary)")
    }

    func perform() async throws -> some IntentResult {
        FocusQuiet.save(results: quietResults, approvals: quietApprovals)
        return .result()
    }
}

/// What the active Focus asked for; nothing while no Focus with the filter is on.
enum FocusQuiet {
    private static let resultsKey = "focus_quiet_results"
    private static let approvalsKey = "focus_quiet_approvals"

    static func save(results: Bool, approvals: Bool) {
        UserDefaults.standard.set(results, forKey: resultsKey)
        UserDefaults.standard.set(approvals, forKey: approvalsKey)
    }

    /// Makes a notice quiet when the active Focus asked for it.
    static func apply(to content: UNMutableNotificationContent, approval: Bool) {
        let quiet = UserDefaults.standard.bool(forKey: approval ? approvalsKey : resultsKey)
        guard quiet else { return }
        content.sound = nil
        content.interruptionLevel = .passive
    }
}

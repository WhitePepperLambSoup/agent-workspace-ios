import BackgroundTasks
import UIKit
import UserNotifications

/// Watches the engine's tasks (Android: TaskNotificationMonitor in TermuxDaemonService).
///
/// It polls `/mobile/tasks?active=1` while the engine runs and
/// - posts a notification when a task finishes, fails, waits for approval or goes quiet for five
///   minutes, as Android does (only while the app is not in front: the page shows these itself);
/// - keeps the app running while a task runs: iOS suspends an app soon after it leaves the screen,
///   so a running task asks for background time, and on iOS 26 a continued-processing task that
///   the system shows with its progress.
final class TaskMonitor: NSObject {
    static let shared = TaskMonitor()

    private let queue = DispatchQueue(label: "task-monitor")
    private var running = false
    private var generation = 0
    private var failures = 0
    private let tracker = TaskTracker(storage: AppPaths.file("task-notification-state.json"))
    private var appActive = true
    private var backgroundTask: UIBackgroundTaskIdentifier = .invalid
    private var continued: AnyObject?
    private var continuedSequence: Int64 = -1
    private var continuedProgress: Int64 = 0
    /// The system refused the continued task: not asked again until this task ends (it was asked on
    /// every poll, every two seconds).
    private var continuedRefused = false

    /// Continued-task names must match BGTaskSchedulerPermittedIdentifiers ("<bundle id>.task.*" as
    /// built). Not the running bundle id: Sideloadly and AltStore install under their own (for
    /// example "<bundle id>.CMHJVHP66C"), and every request was refused.
    static let continuedTaskPrefix: String = {
        let permitted = Bundle.main.object(forInfoDictionaryKey: "BGTaskSchedulerPermittedIdentifiers") as? [String] ?? []
        if let wildcard = permitted.first(where: { $0.hasSuffix(".*") }) { return String(wildcard.dropLast()) }
        return (Bundle.main.bundleIdentifier ?? "agentworkspace") + ".task."
    }()

    static let enabledKey = "task_notifications_enabled"

    static var notificationsEnabled: Bool {
        get { UserDefaults.standard.object(forKey: enabledKey) as? Bool ?? true }
        set { UserDefaults.standard.set(newValue, forKey: enabledKey) }
    }

    private override init() {
        super.init()
        let center = NotificationCenter.default
        center.addObserver(self, selector: #selector(didEnterBackground), name: UIApplication.didEnterBackgroundNotification, object: nil)
        center.addObserver(self, selector: #selector(willEnterForeground), name: UIApplication.willEnterForegroundNotification, object: nil)
        UNUserNotificationCenter.current().delegate = self
    }

    // MARK: Polling

    /// Starts watching once the engine answers; safe to call again.
    func start() {
        // Launched in the background (a Shortcuts automation) the app never "enters" it.
        if Thread.isMainThread { appActive = UIApplication.shared.applicationState != .background }
        queue.async {
            guard !self.running else { return }
            self.running = true
            self.generation += 1
            self.failures = 0
            self.poll(generation: self.generation)
        }
    }

    func stop() {
        queue.async {
            self.running = false
            self.generation += 1
            DispatchQueue.main.async {
                TaskActivities.shared.sync([])
                self.tasksChanged(active: false, sequence: 0, preview: nil)
            }
        }
    }

    private func poll(generation current: Int) {
        guard running, generation == current else { return }
        let delay = pollOnce()
        queue.asyncAfter(deadline: .now() + delay) { self.poll(generation: current) }
    }

    private func pollOnce() -> TimeInterval {
        let reply: (Int, [String: Any])
        do {
            reply = try HTTP.engine("GET", "/mobile/tasks?active=1", timeout: 3)
        } catch {
            return unreachable()
        }
        guard (200..<300).contains(reply.0), let tasks = reply.1["tasks"] as? [[String: Any]] else { return unreachable() }
        failures = 0
        let snapshots = tasks.compactMap(TaskSnapshot.init)
        let enabled = Self.notificationsEnabled
        let changes = tracker.accept(snapshots, enabled: enabled)
        let active = snapshots.filter { $0.state == "running" || $0.state == "queued" }
        WidgetData.tasks(snapshots)
        WatchLink.shared.tasks(tasks)
        DispatchQueue.main.async {
            TaskActivities.shared.sync(snapshots)
            for change in changes { self.publish(change) }
            self.tasksChanged(active: !active.isEmpty, sequence: active.map(\.sequence).max() ?? 0,
                              preview: active.first?.preview)
        }
        if !active.isEmpty { return 2 }
        if snapshots.contains(where: { $0.state == "waiting_approval" }) { return 5 }
        return 10
    }

    private func unreachable() -> TimeInterval {
        failures += 1
        if failures >= 3 {
            DispatchQueue.main.async {
                TaskActivities.shared.sync([])
                self.tasksChanged(active: false, sequence: 0, preview: nil)
            }
            return 10
        }
        return 2
    }

    // MARK: Notifications

    private func publish(_ change: TaskTracker.Change) {
        let center = UNUserNotificationCenter.current()
        let identifier = "agent-task:\(change.task.taskId)"
        if change.cancel {
            center.removeDeliveredNotifications(withIdentifiers: [identifier])
            return
        }
        // The page in front already shows results and approvals.
        guard !appActive else { return }
        let content = UNMutableNotificationContent()
        switch change.task.state {
        case "waiting_approval": content.title = UiText.of("任务等待批准", "Task awaiting approval")
        case "failed": content.title = UiText.of("任务执行失败", "Task failed")
        case TaskTracker.quietState: content.title = UiText.of("任务 5 分钟没有新进展", "No progress on a task for 5 minutes")
        default: content.title = UiText.of("任务已完成", "Task completed")
        }
        content.body = change.task.preview.isEmpty ? "Agent Workspace" : change.task.preview
        content.sound = change.task.state == "waiting_approval" ? .default : nil
        content.userInfo = ["session_id": change.task.sessionId, "task_id": change.task.taskId]
        content.threadIdentifier = change.task.sessionId
        if change.task.state == "succeeded" || change.task.state == "failed" {
            // Long-press to reply: the conversation goes on (NotificationReply).
            content.categoryIdentifier = NotificationReply.category
        }
        // A Focus with Agent Workspace's filter on (FocusFilter.swift).
        FocusQuiet.apply(to: content, approval: change.task.state == "waiting_approval")
        center.add(UNNotificationRequest(identifier: identifier, content: content, trigger: nil))
    }

    /// What permission is asked for. The store screenshots' run takes quiet notifications, which iOS
    /// grants without its question: that would cover the page in the picture.
    static var permissionOptions: UNAuthorizationOptions {
        let options: UNAuthorizationOptions = [.alert, .sound, .badge]
        return ProcessInfo.processInfo.arguments.contains("--store-walk") ? options.union(.provisional) : options
    }

    /// Asks for permission the first time notifications are on (Android 13's POST_NOTIFICATIONS).
    static func requestPermission(completion: ((Bool) -> Void)? = nil) {
        UNUserNotificationCenter.current().requestAuthorization(options: permissionOptions) { granted, _ in
            DispatchQueue.main.async { completion?(granted) }
        }
    }

    static func permissionGranted() -> Bool {
        let done = DispatchSemaphore(value: 0)
        var granted = false
        UNUserNotificationCenter.current().getNotificationSettings { settings in
            granted = settings.authorizationStatus == .authorized || settings.authorizationStatus == .provisional
            done.signal()
        }
        _ = done.wait(timeout: .now() + 2)
        return granted
    }

    static func cancelAll() {
        let center = UNUserNotificationCenter.current()
        center.getDeliveredNotifications { delivered in
            center.removeDeliveredNotifications(withIdentifiers: delivered.map(\.request.identifier).filter { $0.hasPrefix("agent-task:") })
        }
    }

    // MARK: Staying alive while a task runs (main queue)

    @objc private func didEnterBackground() {
        appActive = false
    }

    @objc private func willEnterForeground() {
        appActive = true
        endBackgroundTime()
    }

    private func tasksChanged(active: Bool, sequence: Int64, preview: String?) {
        if active {
            if !appActive { beginBackgroundTime() }
            startContinued(sequence: sequence, preview: preview)
            // The task may run Python: its sandbox gets ready now rather than at the first run.
            PythonSandbox.shared.taskActive()
        } else {
            endBackgroundTime()
            finishContinued()
        }
    }

    private func beginBackgroundTime() {
        guard backgroundTask == .invalid else { return }
        backgroundTask = UIApplication.shared.beginBackgroundTask(withName: "agent-task") { [weak self] in
            self?.endBackgroundTime()
        }
    }

    private func endBackgroundTime() {
        guard backgroundTask != .invalid else { return }
        UIApplication.shared.endBackgroundTask(backgroundTask)
        backgroundTask = .invalid
    }

    /// iOS 26: a task the user started keeps running after they leave the app, shown by the system
    /// with its progress. It has to be asked for while the app is in front.
    private func startContinued(sequence: Int64, preview: String?) {
        guard #available(iOS 26.0, *) else { return }
        if let task = continued as? BGContinuedProcessingTask {
            if sequence != continuedSequence {
                continuedSequence = sequence
                // The engine does not know how many steps are left: each step moves the bar a little.
                continuedProgress = min(continuedProgress + 3, 95)
                task.progress.completedUnitCount = continuedProgress
            }
            return
        }
        guard appActive, continued == nil, !continuedRefused else { return }
        let identifier = Self.continuedTaskPrefix + UUID().uuidString.prefix(8).lowercased()
        let title = UiText.of("Agent 正在执行任务", "Agent is running a task")
        let subtitle = String((preview ?? "").prefix(80))
        let registered = BGTaskScheduler.shared.register(forTaskWithIdentifier: identifier, using: .main) { [weak self] task in
            guard let self, let task = task as? BGContinuedProcessingTask else {
                task.setTaskCompleted(success: false)
                return
            }
            task.progress.totalUnitCount = 100
            task.progress.completedUnitCount = self.continuedProgress
            task.expirationHandler = { [weak self] in
                self?.continued = nil
                task.setTaskCompleted(success: false)
            }
            self.continued = task
        }
        guard registered else {
            continuedRefused = true
            NSLog("[tasks] continued processing: %@ was not accepted", identifier)
            return
        }
        let request = BGContinuedProcessingTaskRequest(identifier: identifier, title: title, subtitle: subtitle)
        request.strategy = .fail
        do {
            try BGTaskScheduler.shared.submit(request)
            continued = NSNull()  // asked for; the handler puts the task here
            continuedSequence = sequence
            continuedProgress = 0
        } catch {
            continuedRefused = true
            NSLog("[tasks] continued processing refused: %@", error.localizedDescription)
        }
    }

    private func finishContinued() {
        continuedRefused = false
        guard #available(iOS 26.0, *) else { return }
        if let task = continued as? BGContinuedProcessingTask {
            task.progress.completedUnitCount = 100
            task.setTaskCompleted(success: true)
        }
        continued = nil
        continuedProgress = 0
    }
}

extension TaskMonitor: UNUserNotificationCenterDelegate {
    func userNotificationCenter(_ center: UNUserNotificationCenter, willPresent notification: UNNotification,
                                withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void) {
        completionHandler([])
    }

    /// A tapped notice opens its conversation.
    func userNotificationCenter(_ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse,
                                withCompletionHandler completionHandler: @escaping () -> Void) {
        if DeviceLinkNotices.handle(response) {
            completionHandler()
            return
        }
        if NotificationReply.handle(response, done: completionHandler) { return }
        if let session = response.notification.request.content.userInfo["session_id"] as? String {
            NotificationCenter.default.post(name: .openSessionRequested, object: nil, userInfo: ["session_id": session])
        }
        completionHandler()
    }
}

extension Notification.Name {
    static let openSessionRequested = Notification.Name("AgentWorkspaceOpenSession")
}

/// One task as `/mobile/tasks` lists it (Android: TaskNotificationSnapshot).
struct TaskSnapshot {
    static let states: Set<String> = ["queued", "running", "waiting_approval", "succeeded", "failed", "cancelled", "interrupted"]

    let taskId: String
    let sessionId: String
    let state: String
    let preview: String
    let createdAt: Date?
    let approvalId: String?
    let sequence: Int64
    let quietCheck: Bool
    /// Tools started so far and the one running now ("" between steps), for the Live Activity.
    let steps: Int
    let tool: String

    init?(_ value: [String: Any]) {
        guard let id = (value["task_id"] as? String)?.trimmingCharacters(in: .whitespaces), !id.isEmpty,
              let session = (value["session_id"] as? String)?.trimmingCharacters(in: .whitespaces), !session.isEmpty,
              let state = value["state"] as? String, Self.states.contains(state)
        else { return nil }
        taskId = id
        sessionId = session
        self.state = state
        preview = String((value["prompt_preview"] as? String ?? "").prefix(256))
        createdAt = (value["created_at"] as? String).flatMap(Self.date)
        approvalId = (value["approval_id"] as? String).flatMap { $0.isEmpty || $0 == "null" ? nil : $0 }
        sequence = (value["last_sequence"] as? NSNumber)?.int64Value ?? 0
        quietCheck = (value["quiet_check"] as? Bool) ?? false
        steps = (value["steps"] as? NSNumber)?.intValue ?? 0
        tool = String((value["tool"] as? String ?? "").prefix(80))
    }

    init(taskId: String, sessionId: String, state: String) {
        self.taskId = taskId
        self.sessionId = sessionId
        self.state = state
        preview = ""
        createdAt = nil
        approvalId = nil
        sequence = 0
        quietCheck = false
        steps = 0
        tool = ""
    }

    func with(state: String) -> TaskSnapshot { TaskSnapshot(copying: self, state: state) }

    private init(copying other: TaskSnapshot, state: String) {
        taskId = other.taskId
        sessionId = other.sessionId
        self.state = state
        preview = other.preview
        createdAt = other.createdAt
        approvalId = other.approvalId
        sequence = other.sequence
        quietCheck = other.quietCheck
        steps = other.steps
        tool = other.tool
    }

    private static func date(_ text: String) -> Date? {
        let formatter = ISO8601DateFormatter()
        formatter.formatOptions = [.withInternetDateTime, .withFractionalSeconds]
        if let value = formatter.date(from: text) { return value }
        formatter.formatOptions = [.withInternetDateTime]
        return formatter.date(from: text)
    }
}

/// Which task changes were already told, saved before anything is posted so a restart does not
/// tell them again (Android: TaskNotificationTracker, same rules).
final class TaskTracker {
    struct Change {
        let cancel: Bool
        let task: TaskSnapshot
    }

    static let quietState = "quiet"
    static let quietSeconds: TimeInterval = 5 * 60
    static let maxRecords = 500

    private let storage: URL
    private let startedAt = Date()
    private var baseline: Date?
    private var records: [String: [String: Any]] = [:]

    init(storage: URL) {
        self.storage = storage
        if let data = try? Data(contentsOf: storage), let ledger = JSON.parse(String(decoding: data, as: UTF8.self)) as? [String: Any] {
            baseline = (ledger["baseline_at"] as? NSNumber).map { Date(timeIntervalSince1970: $0.doubleValue / 1000) }
            records = ledger["tasks"] as? [String: [String: Any]] ?? [:]
        }
    }

    func accept(_ tasks: [TaskSnapshot], enabled: Bool, now: Date = Date()) -> [Change] {
        let firstSnapshot = baseline == nil
        let base = baseline ?? startedAt
        var seen = Set<String>()
        var changes: [Change] = []
        var changed = firstSnapshot
        for task in tasks {
            seen.insert(task.taskId)
            let previous = records[task.taskId]
            var handled = Set(previous?["handled"] as? [String] ?? [])
            var waitingVisible = previous?["waiting_visible"] as? Bool ?? false
            if waitingVisible && (task.state != "waiting_approval" || !enabled) {
                changes.append(Change(cancel: true, task: task))
                waitingVisible = false
            }
            let lastSequence = (previous?["sequence"] as? NSNumber)?.int64Value ?? -1
            let movedAt: Double = previous == nil || task.sequence != lastSequence
                ? now.timeIntervalSince1970 * 1000
                : (previous?["moved_at"] as? NSNumber)?.doubleValue ?? now.timeIntervalSince1970 * 1000
            var quietVisible = previous?["quiet_visible"] as? Bool ?? false
            if quietVisible && (task.state != "running" || task.sequence != lastSequence || !enabled) {
                changes.append(Change(cancel: true, task: task))
                quietVisible = false
            }
            var key: String?
            switch task.state {
            case "waiting_approval":
                if let approval = task.approvalId { key = "approval:\(approval)" }
                else if previous?["state"] as? String == "waiting_approval" { key = previous?["approval_key"] as? String }
                else { key = "approval-sequence:\(task.sequence)" }
            case "succeeded", "failed": key = task.state
            default: key = nil
            }
            if let key, !handled.contains(key) {
                let current = task.state == "waiting_approval" || (!firstSnapshot && previous != nil)
                    || (task.createdAt.map { $0 >= base } ?? false)
                if enabled && current {
                    changes.append(Change(cancel: false, task: task))
                    waitingVisible = task.state == "waiting_approval"
                }
                handled.insert(key)
            }
            let quietKey = "quiet:\(task.sequence)"
            if enabled && task.state == "running" && task.quietCheck
                && now.timeIntervalSince1970 * 1000 - movedAt >= Self.quietSeconds * 1000 && !handled.contains(quietKey) {
                changes.append(Change(cancel: false, task: task.with(state: Self.quietState)))
                handled.insert(quietKey)
                quietVisible = true
            }
            let record: [String: Any] = [
                "session_id": task.sessionId,
                "state": task.state,
                "approval_key": jsonValue(task.state == "waiting_approval" ? key : nil),
                "waiting_visible": waitingVisible,
                "sequence": NSNumber(value: task.sequence),
                "moved_at": NSNumber(value: movedAt),
                "quiet_visible": quietVisible,
                "handled": Array(handled).sorted(),
            ]
            if Self.differs(previous, record) { changed = true }
            records[task.taskId] = record
        }
        for (id, record) in records where !seen.contains(id) {
            if record["waiting_visible"] as? Bool == true || record["quiet_visible"] as? Bool == true {
                changes.append(Change(cancel: true, task: TaskSnapshot(taskId: id, sessionId: record["session_id"] as? String ?? "",
                                                                       state: record["state"] as? String ?? "")))
                var updated = record
                updated["waiting_visible"] = false
                updated["quiet_visible"] = false
                records[id] = updated
                changed = true
            }
        }
        if prune(seen) { changed = true }
        baseline = base
        if changed { save() }
        return changes
    }

    private static func differs(_ previous: [String: Any]?, _ next: [String: Any]) -> Bool {
        guard let previous else { return true }
        let volatile: Set<String> = ["sequence", "moved_at"]
        let keys = Set(previous.keys).union(next.keys).subtracting(volatile)
        return keys.contains { JSON.string(previous[$0]) != JSON.string(next[$0]) }
    }

    private func prune(_ seen: Set<String>) -> Bool {
        let excess = records.count - Self.maxRecords
        guard excess > 0 else { return false }
        let removable = records.filter { id, record in
            !seen.contains(id) && record["waiting_visible"] as? Bool != true && record["quiet_visible"] as? Bool != true
        }
        let gone = removable.sorted {
            (($0.value["moved_at"] as? NSNumber)?.doubleValue ?? 0) < (($1.value["moved_at"] as? NSNumber)?.doubleValue ?? 0)
        }.prefix(excess).map(\.key)
        gone.forEach { records.removeValue(forKey: $0) }
        return !gone.isEmpty
    }

    private func save() {
        let ledger: [String: Any] = [
            "baseline_at": NSNumber(value: (baseline ?? startedAt).timeIntervalSince1970 * 1000),
            "tasks": records,
        ]
        try? AppPaths.writeAtomically(Data(JSON.string(ledger).utf8), to: storage)
    }
}

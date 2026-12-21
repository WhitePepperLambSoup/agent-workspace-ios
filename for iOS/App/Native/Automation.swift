import AppIntents
import AVFoundation
import Network
import UIKit
import UserNotifications

// Scheduled tasks and automatic triggers (Android: MobileScheduleCoordinator, TriggerEvents).
//
// Android wakes the engine with an alarm when a schedule is due, and its engine service watches for
// charging, Wi-Fi, headphones and the like the whole time. An iOS app cannot start itself at a set
// time or keep watching the phone in the background, so here:
// - each schedule's due time is a notification; opening the app runs what is due (the engine checks
//   every 15 s while it runs, and runs a schedule up to 24 hours late);
// - the events are noticed while the app runs, and at any other time the Shortcuts app's
//   automations (charger connected, joins a Wi-Fi network, an app opened, battery level, a
//   Bluetooth device connects) report them with the "Agent rule" action below.

/// Notifications at the schedules' due times. The engine sends its schedule list after every change
/// and every 30 s while it runs.
enum ScheduleNotices {
    private static let prefix = "agent-schedule:"
    private static let queue = DispatchQueue(label: "schedule-notices")
    // queue only
    private static var lastPlan = ""
    /// Occurrences of a repeating schedule given a notice ahead of time, and notices in all
    /// (iOS keeps at most 64 pending notifications for an app, alarms and timers included).
    static let perSchedule = 3
    static let total = 40
    private static let dueKey = "next_schedule_due"

    /// When the next scheduled task is due; BackgroundRun asks iOS for time then.
    static var nextDue: Date? {
        let saved = UserDefaults.standard.double(forKey: dueKey)
        return saved > 0 ? Date(timeIntervalSince1970: saved) : nil
    }

    struct Notice: Equatable {
        let identifier: String
        let scheduleId: String
        let sessionId: String
        let title: String
        let due: Date
    }

    static func register(_ registry: NativeRegistry) {
        registry.register("MobileScheduleCoordinator", [
            "syncGlobalFromJson": { args in try sync(try args.string(0)) },
        ])
    }

    /// The notices for these schedules (the engine's snapshot items), nearest first.
    static func plan(_ items: [[String: Any]], now: Date = Date()) -> [Notice] {
        var notices: [Notice] = []
        for item in items.prefix(128) {
            guard item.bool("enabled") == true, let id = item.string("schedule_id"), !id.isEmpty, id.count <= 256,
                  let dueText = item.string("next_due_at"), var due = date(dueText)
            else { continue }
            let title = String((item.string("title") ?? "").prefix(160))
            let session = item.string("session_id") ?? ""
            let soon = now.addingTimeInterval(5)
            if let repeatSeconds = item.int("repeat_seconds"), (900...31_536_000).contains(repeatSeconds) {
                let interval = TimeInterval(repeatSeconds)
                if due <= soon { due += (soon.timeIntervalSince(due) / interval).rounded(.down) * interval + interval }
                for index in 0..<perSchedule {
                    notices.append(Notice(identifier: "\(prefix)\(id):\(index)", scheduleId: id, sessionId: session,
                                          title: title, due: due.addingTimeInterval(TimeInterval(index) * interval)))
                }
            } else if due > soon, item.string("last_status").map({ ["scheduled", ""].contains($0) }) ?? true {
                notices.append(Notice(identifier: "\(prefix)\(id):0", scheduleId: id, sessionId: session, title: title, due: due))
            }
        }
        return Array(notices.sorted { $0.due < $1.due }.prefix(total))
    }

    /// Python's isoformat(): "2026-12-10T08:00:00+00:00", microseconds optional.
    static func date(_ text: String) -> Date? {
        var core = text
        var fraction = 0.0
        if let dot = text.firstIndex(of: "."),
           let zone = text[dot...].firstIndex(where: { $0 == "+" || $0 == "-" || $0 == "Z" }) {
            fraction = Double("0" + String(text[dot..<zone])) ?? 0
            core = String(text[..<dot]) + String(text[zone...])
        }
        let formatter = ISO8601DateFormatter()
        formatter.formatOptions = [.withInternetDateTime]
        return formatter.date(from: core)?.addingTimeInterval(fraction)
    }

    private static func sync(_ payload: String) throws -> Bool {
        guard let document = JSON.object(payload), let items = document["schedules"] as? [[String: Any]] else {
            throw UserFacingError("invalid schedule list")
        }
        let notices = plan(items)
        WidgetData.nextSchedule(notices.first)
        UserDefaults.standard.set(notices.first?.due.timeIntervalSince1970 ?? 0, forKey: dueKey)
        let byId = Dictionary(items.compactMap { item in item.string("schedule_id").map { ($0, item) } }, uniquingKeysWith: { first, _ in first })
        queue.async {
            ScheduleNotices.clearHandled(byId)
            let signature = notices.map { "\($0.identifier)|\($0.due.timeIntervalSince1970)|\($0.title)|\($0.sessionId)" }.joined(separator: "\n")
            guard signature != ScheduleNotices.lastPlan else { return }
            if ScheduleNotices.replacePending(with: notices) { ScheduleNotices.lastPlan = signature }
        }
        return true
    }

    /// Takes away delivered notices whose occurrence has been run (the app was open, or opened
    /// since) or whose schedule is gone.
    private static func clearHandled(_ schedules: [String: [String: Any]]) {
        let center = UNUserNotificationCenter.current()
        let done = DispatchSemaphore(value: 0)
        var handled: [String] = []
        center.getDeliveredNotifications { delivered in
            for notice in delivered where notice.request.identifier.hasPrefix(ScheduleNotices.prefix) {
                let info = notice.request.content.userInfo
                guard let id = info["schedule_id"] as? String, let dueText = info["due"] as? String,
                      let notified = ScheduleNotices.date(dueText) else { continue }
                guard let item = schedules[id], item.bool("enabled") == true,
                      let current = item.string("next_due_at").flatMap({ ScheduleNotices.date($0) }) else {
                    handled.append(notice.request.identifier)
                    continue
                }
                let once = item.int("repeat_seconds") == nil
                if current > notified.addingTimeInterval(1) || (once && item.string("last_status") != "scheduled") {
                    handled.append(notice.request.identifier)
                }
            }
            done.signal()
        }
        _ = done.wait(timeout: .now() + 5)
        if !handled.isEmpty { center.removeDeliveredNotifications(withIdentifiers: handled) }
    }

    /// Replaces the pending notices; false when they could not all be added.
    private static func replacePending(with notices: [Notice]) -> Bool {
        let center = UNUserNotificationCenter.current()
        let listed = DispatchSemaphore(value: 0)
        var old: [String] = []
        center.getPendingNotificationRequests { requests in
            old = requests.map(\.identifier).filter { $0.hasPrefix(ScheduleNotices.prefix) }
            listed.signal()
        }
        _ = listed.wait(timeout: .now() + 5)
        if !old.isEmpty { center.removePendingNotificationRequests(withIdentifiers: old) }
        guard !notices.isEmpty, authorized(center) else { return notices.isEmpty }
        var complete = true
        let calendar = Calendar.current
        let stamp = ISO8601DateFormatter()
        for notice in notices {
            let content = UNMutableNotificationContent()
            content.title = notice.title.isEmpty ? UiText.of("定时任务", "Scheduled task") : notice.title
            content.body = UiText.of("到时间了。任务还没开始的话，打开 Agent Workspace 就会运行。",
                                     "It's time. If the task has not started, open Agent Workspace to run it.")
            content.sound = .default
            content.threadIdentifier = "agent-schedule"
            content.userInfo = ["schedule_id": notice.scheduleId, "session_id": notice.sessionId, "due": stamp.string(from: notice.due)]
            let parts = calendar.dateComponents([.year, .month, .day, .hour, .minute, .second], from: notice.due)
            let request = UNNotificationRequest(identifier: notice.identifier, content: content,
                                                trigger: UNCalendarNotificationTrigger(dateMatching: parts, repeats: false))
            let added = DispatchSemaphore(value: 0)
            center.add(request) { error in
                if error != nil { complete = false }
                added.signal()
            }
            _ = added.wait(timeout: .now() + 5)
        }
        return complete
    }

    /// Asks once (the first schedule the user makes), then reads the answer.
    private static func authorized(_ center: UNUserNotificationCenter) -> Bool {
        let done = DispatchSemaphore(value: 0)
        var status = UNAuthorizationStatus.notDetermined
        center.getNotificationSettings { settings in
            status = settings.authorizationStatus
            done.signal()
        }
        _ = done.wait(timeout: .now() + 5)
        if status == .notDetermined {
            let asked = DispatchSemaphore(value: 0)
            var granted = false
            center.requestAuthorization(options: TaskMonitor.permissionOptions) { answer, _ in
                granted = answer
                asked.signal()
            }
            _ = asked.wait(timeout: .now() + 120)
            return granted
        }
        return status == .authorized || status == .provisional || status == .ephemeral
    }
}

/// The trigger events the app notices while it runs, and whether the phone is online.
final class TriggerEvents {
    static let shared = TriggerEvents()

    private let lock = NSLock()
    private let monitor = NWPathMonitor()
    private var online = true
    private var onWifi: Bool?
    private var batteryState = UIDevice.BatteryState.unknown
    private var batteryLevel = -1
    // For tasks queued to start later (mobile_task_queue); read from the engine's thread.
    private var plugged = false
    private var unmetered = false

    static func register(_ registry: NativeRegistry) {
        shared.start()
        registry.register("TriggerEvents", [
            // Android rereads the apps to watch; iOS sees app openings only through Shortcuts.
            "invalidate": { _ in nil },
            "online": { _ in shared.isOnline },
            "charging": { _ in shared.isCharging },
            "unmetered": { _ in shared.isUnmetered },
        ])
    }

    var isOnline: Bool {
        lock.lock()
        defer { lock.unlock() }
        return online
    }

    /// Plugged in (charging or full).
    var isCharging: Bool {
        lock.lock()
        defer { lock.unlock() }
        return plugged
    }

    /// Online through a network that is neither expensive (cellular, a hotspot) nor constrained
    /// (Low Data Mode): Wi-Fi as a rule.
    var isUnmetered: Bool {
        lock.lock()
        defer { lock.unlock() }
        return unmetered
    }

    private func notePlugged(_ state: UIDevice.BatteryState) {
        lock.lock()
        plugged = state == .charging || state == .full
        lock.unlock()
    }

    /// Main queue (UIDevice).
    private func start() {
        monitor.pathUpdateHandler = { [weak self] path in self?.pathChanged(path) }
        monitor.start(queue: DispatchQueue(label: "trigger-network"))
        let device = UIDevice.current
        device.isBatteryMonitoringEnabled = true
        batteryState = device.batteryState
        notePlugged(device.batteryState)
        batteryLevel = Self.percent(device.batteryLevel)
        let center = NotificationCenter.default
        center.addObserver(forName: UIDevice.batteryStateDidChangeNotification, object: nil, queue: .main) { [weak self] _ in
            self?.batteryStateChanged()
        }
        center.addObserver(forName: UIDevice.batteryLevelDidChangeNotification, object: nil, queue: .main) { [weak self] _ in
            self?.batteryLevelChanged()
        }
        center.addObserver(forName: AVAudioSession.routeChangeNotification, object: nil, queue: nil) { [weak self] note in
            self?.routeChanged(note)
        }
    }

    private static func percent(_ level: Float) -> Int {
        level < 0 ? -1 : Int((level * 100).rounded())
    }

    private func pathChanged(_ path: NWPath) {
        let wifi = path.status == .satisfied && path.usesInterfaceType(.wifi)
        lock.lock()
        online = path.status == .satisfied
        unmetered = path.status == .satisfied && !path.isExpensive && !path.isConstrained
        let joined = onWifi == false && wifi  // not on start-up, only a change while running
        onWifi = wifi
        lock.unlock()
        // iOS gives the network's name only to apps with a special entitlement: an event without a
        // name starts the Wi-Fi triggers that are set for any network.
        if joined { Self.fire(kind: "wifi") }
    }

    private func batteryStateChanged() {
        let state = UIDevice.current.batteryState
        let plugged = (state == .charging || state == .full) && batteryState == .unplugged
        batteryState = state
        notePlugged(state)
        if plugged { Self.fire(kind: "charging") }
    }

    private func batteryLevelChanged() {
        let level = Self.percent(UIDevice.current.batteryLevel)
        let previous = batteryLevel
        batteryLevel = level
        if level >= 0, previous > level { Self.fire(kind: "battery_low", value: String(level), previous: String(previous)) }
    }

    private func routeChanged(_ note: Notification) {
        guard let raw = note.userInfo?[AVAudioSessionRouteChangeReasonKey] as? UInt,
              AVAudioSession.RouteChangeReason(rawValue: raw) == .newDeviceAvailable else { return }
        let listening: Set<AVAudioSession.Port> = [.headphones, .bluetoothA2DP, .bluetoothHFP, .bluetoothLE, .usbAudio, .carAudio]
        if let output = AVAudioSession.sharedInstance().currentRoute.outputs.first(where: { listening.contains($0.portType) }) {
            Self.fire(kind: "headset", value: output.portName)
        }
    }

    /// Tells the engine, if it runs; its triggers decide what starts (and wait out their cooldown).
    static func fire(kind: String, value: String = "", previous: String = "") {
        DispatchQueue.global(qos: .utility).async {
            _ = try? HTTP.engine("POST", "/mobile/triggers/fire",
                                 body: ["kind": kind, "value": String(value.prefix(200)), "previous": previous], timeout: 20)
        }
    }
}

// MARK: - Shortcuts automations

/// For the actions below: starts the engine when the app was launched in the background for them.
enum AutomationRun {
    @MainActor
    static func engineReady(timeout: TimeInterval = 25) async throws {
        let engine = EngineController.shared
        BackgroundRun.shared.woken(nil)
        if engine.state == .stopped || engine.state == .failed { engine.start() }
        let deadline = Date().addingTimeInterval(timeout)
        while engine.state != .ready {
            if engine.state == .failed || Date() > deadline {
                throw UserFacingError(UiText.of("Agent Workspace 的引擎没有启动，请打开应用看看。",
                                                "The Agent Workspace engine did not start; open the app to see why."))
            }
            try await Task.sleep(nanoseconds: 250_000_000)
        }
        // Notices when what starts finishes or waits for approval, and background time while it runs.
        TaskMonitor.shared.start()
    }

    /// A request to the engine off the main queue, answered as its JSON text.
    static func post(_ path: String, _ body: [String: Any]) async throws -> String {
        let text = JSON.string(body)
        return try await withCheckedThrowingContinuation { continuation in
            DispatchQueue.global(qos: .userInitiated).async {
                do {
                    let (status, answer) = try HTTP.engine("POST", path, body: JSON.object(text) ?? [:], timeout: 30)
                    guard (200..<300).contains(status) else {
                        throw UserFacingError(answer.string("error") ?? "HTTP \(status)")
                    }
                    continuation.resume(returning: JSON.string(answer))
                } catch {
                    continuation.resume(throwing: error)
                }
            }
        }
    }
}

enum AgentTriggerKind: String, AppEnum {
    case charging
    case wifi
    case appOpen = "app_open"
    case batteryLow = "battery_low"
    case headset

    static let typeDisplayRepresentation: TypeDisplayRepresentation = "事件"
    static let caseDisplayRepresentations: [AgentTriggerKind: DisplayRepresentation] = [
        .charging: "开始充电",
        .wifi: "连上 Wi-Fi",
        .appOpen: "打开某个应用",
        .batteryLow: "电量低",
        .headset: "连上耳机或蓝牙音频设备",
    ]
}

struct RunAgentRuleIntent: AppIntent {
    static let title: LocalizedStringResource = "触发 Agent 自动规则"
    static let description: IntentDescription? = IntentDescription(
        "告诉 Agent Workspace 某个事件发生了，运行「定时任务 › 自动触发」里为它设置的规则。放在「快捷指令」App 的自动化里使用，例如「充电器：已连接」「无线局域网：加入」「App：已打开」「电池电量：低于」「蓝牙：已连接」。任务在后台开始，较长的任务在打开应用后继续。")
    static let openAppWhenRun = false

    @Parameter(title: "事件")
    var event: AgentTriggerKind

    @Parameter(title: "名称", description: "Wi-Fi 名称、应用名称或耳机名称，与规则里填写的一致；不填只匹配没有填名称的规则。")
    var name: String?

    func perform() async throws -> some IntentResult & ReturnsValue<String> {
        try await AutomationRun.engineReady()
        var value = (name ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
        var previous = ""
        if event == .batteryLow {
            // The rule's mark is matched against the level now: the automation fires below its own mark.
            let level = await MainActor.run { () -> Int in
                UIDevice.current.isBatteryMonitoringEnabled = true
                return Int((max(UIDevice.current.batteryLevel, 0) * 100).rounded())
            }
            value = String(level)
            previous = "100"
        }
        let answer = JSON.object(try await AutomationRun.post("/mobile/triggers/fire",
                                                              ["kind": event.rawValue, "value": String(value.prefix(200)), "previous": previous])) ?? [:]
        let started = (answer["started"] as? [[String: Any]] ?? []).filter { $0["error"] == nil }.count
        return .result(value: started > 0
            ? UiText.of("已开始 \(started) 条规则", "Started \(started) rule(s)")
            : UiText.of("没有匹配的规则，或还在冷却时间内", "No rule matched, or it is still cooling down"))
    }
}

struct RunDueSchedulesIntent: AppIntent {
    static let title: LocalizedStringResource = "运行到期的 Agent 定时任务"
    static let description: IntentDescription? = IntentDescription(
        "在后台开始已经到时间的定时任务。可以放在「快捷指令」App 的「特定时间」自动化里，让定时任务不用打开应用也准时开始；较长的任务在打开应用后继续。")
    static let openAppWhenRun = false

    func perform() async throws -> some IntentResult & ReturnsValue<String> {
        try await AutomationRun.engineReady()
        let answer = JSON.object(try await AutomationRun.post("/mobile/schedules/run", [:])) ?? [:]
        let count = (answer["dispatched"] as? [Any])?.count ?? 0
        return .result(value: count > 0
            ? UiText.of("已开始 \(count) 个定时任务", "Started \(count) scheduled task(s)")
            : UiText.of("现在没有到期的定时任务", "No scheduled task is due"))
    }
}

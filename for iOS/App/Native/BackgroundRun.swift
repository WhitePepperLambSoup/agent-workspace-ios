import BackgroundTasks
import UIKit
import UserNotifications

/// Keeps the app running while a task runs after the user left it (Android: the foreground service).
///
/// iOS stops an app seconds after it leaves the screen. Two things put that off:
/// - background time (every iOS): about 30 s;
/// - a continued-processing task (iOS 26): as long as the system allows, shown with its progress.
///   It has to be asked for while the app is in front, and the system ends one whose progress stands
///   still for about 30 s. The first version asked up to 10 s after the task started, and its
///   progress went up 3 of 100 with every look and stopped at 95: after a minute of writing, the
///   system saw nothing more happen and ended it.
///
/// When the time runs out with a task unfinished, a notice says so. The task is not lost: it goes on
/// when the app is opened (ios_adapter/background.py), also when iOS ended the app meanwhile
/// (RunRecord). What happened is kept in diagnostics/background.log, part of the diagnostics report.
/// Main queue only.
final class BackgroundRun: NSObject {
    static let shared = BackgroundRun()

    /// Continued-task names must match BGTaskSchedulerPermittedIdentifiers ("<bundle id>.task.*" as
    /// built). Not the running bundle id: Sideloadly and AltStore install under their own (for
    /// example "<bundle id>.CMHJVHP66C"), and every request was refused.
    private static let identifierPrefix: String = {
        let permitted = Bundle.main.object(forInfoDictionaryKey: "BGTaskSchedulerPermittedIdentifiers") as? [String] ?? []
        if let wildcard = permitted.first(where: { $0.hasSuffix(".*") }) { return String(wildcard.dropLast()) }
        return (Bundle.main.bundleIdentifier ?? "agentworkspace") + ".task."
    }()

    private static let pausedNotice = "agent-paused"
    private static let beat: TimeInterval = 2
    /// The engine may be too busy to answer for a while; silence this long means it is gone.
    private static let silence: TimeInterval = 60
    private static let launchLimit: TimeInterval = 15
    private static let maxRefusals = 6
    private static let units: Int64 = 100_000_000

    private var inFront = true
    private var leftAt: Date?
    private var active = false
    private var engineHeard = Date()
    private var steps = 0
    private var tool = ""
    private var preview = ""
    private var session = ""
    private var timer: DispatchSourceTimer?
    private var lastTick: Date?
    private var wrapUp: DispatchWorkItem?

    private var time: UIBackgroundTaskIdentifier = .invalid
    private var timeSpent = false
    private var toldPaused = false

    private var continued: BGTask?
    private var launchedAt = Date()
    private var stepsAtLaunch = 0
    private var completed: Int64 = 0
    private var shownSubtitle = ""
    private var requested: (id: String, at: Date)?
    private var askAgainAt = Date.distantPast
    private var refusals = 0
    private var notPermitted = false

    private override init() {
        super.init()
        inFront = UIApplication.shared.applicationState != .background
        let center = NotificationCenter.default
        center.addObserver(self, selector: #selector(leaving), name: UIApplication.willResignActiveNotification, object: nil)
        center.addObserver(self, selector: #selector(left), name: UIApplication.didEnterBackgroundNotification, object: nil)
        center.addObserver(self, selector: #selector(back), name: UIApplication.willEnterForegroundNotification, object: nil)
        center.addObserver(self, selector: #selector(back), name: UIApplication.didBecomeActiveNotification, object: nil)
    }

    /// A task runs, or waits its turn.
    var hasTask: Bool { active }

    var appInFront: Bool { inFront }

    // MARK: What the task monitor saw

    /// After every answer of the engine: whether a task runs (or waits its turn) and what it does.
    func update(active now: Bool, steps: Int, tool: String, preview: String, session: String) {
        engineHeard = Date()
        guard now else {
            if active {
                // A moment for the notice and the Live Activity to go out, and for a next task.
                guard wrapUp == nil else { return }
                let work = DispatchWorkItem { [weak self] in self?.end(success: true) }
                wrapUp = work
                DispatchQueue.main.asyncAfter(deadline: .now() + 2, execute: work)
            } else if leftAt.map({ Date().timeIntervalSince($0) > 5 }) ?? true {
                releaseTime()
            }
            return
        }
        wrapUp?.cancel()
        wrapUp = nil
        self.steps = steps
        self.tool = tool
        self.preview = preview
        self.session = session
        if !active {
            active = true
            RunRecord.shared.note(task: true)
            refusals = 0
            askAgainAt = .distantPast
            startTimer()
        }
        if inFront { ask() } else { holdTime() }
    }

    /// The engine stopped or has not answered for long.
    func engineGone() {
        guard active else { return releaseTime() }
        end(success: false)
    }

    private func end(success: Bool) {
        active = false
        RunRecord.shared.note(task: false)
        wrapUp?.cancel()
        wrapUp = nil
        timer?.cancel()
        timer = nil
        lastTick = nil
        if let requested {
            BGTaskScheduler.shared.cancel(taskRequestWithIdentifier: requested.id)
            self.requested = nil
        }
        if let task = continued {
            continued = nil
            if #available(iOS 26.0, *), let task = task as? BGContinuedProcessingTask {
                task.progress.completedUnitCount = Self.units
            }
            task.setTaskCompleted(success: success)
            if !inFront { BackgroundLog.add("continued task done after \(seconds(since: launchedAt)) s") }
        }
        releaseTime()
    }

    // MARK: The app leaves and comes back

    @objc private func leaving() {
        guard active else { return }
        askAgainAt = .distantPast
        refusals = min(refusals, Self.maxRefusals - 1)
        ask()
    }

    @objc private func left() {
        inFront = false
        leftAt = Date()
        timeSpent = false
        toldPaused = false
        guard EngineController.shared.state == .ready else { return }
        if active {
            let state = continued != nil ? "running" : requested != nil ? "asked for" : "not there"
            BackgroundLog.add("left the app with a task running; continued task: \(state)")
        }
        // Also when no task is known: a message sent just before leaving may be on its way.
        holdTime()
        TaskMonitor.shared.lookNow()
    }

    @objc private func back() {
        guard !inFront || leftAt != nil else { return }
        inFront = true
        if active, let leftAt { BackgroundLog.add("back in the app after \(seconds(since: leftAt)) s") }
        leftAt = nil
        releaseTime()
        UNUserNotificationCenter.current().removeDeliveredNotifications(withIdentifiers: [Self.pausedNotice])
        TaskMonitor.shared.lookNow()
    }

    private func startTimer() {
        timer?.cancel()
        let timer = DispatchSource.makeTimerSource(queue: .main)
        timer.schedule(deadline: .now() + Self.beat, repeating: Self.beat)
        timer.setEventHandler { [weak self] in self?.tick() }
        lastTick = Date()
        self.timer = timer
        timer.resume()
    }

    private func tick() {
        let now = Date()
        if let last = lastTick, now.timeIntervalSince(last) > 10 {
            BackgroundLog.add("the app did not run for \(Int(now.timeIntervalSince(last))) s")
            engineHeard = now // it could not answer either
        }
        lastTick = now
        guard active else { return }
        RunRecord.shared.note(task: true)
        if now.timeIntervalSince(engineHeard) > Self.silence {
            BackgroundLog.add("the engine has not answered for \(Int(Self.silence)) s")
            return end(success: false)
        }
        advance()
        // Asked again only in front: the request is all there is once the app has been left.
        if inFront, let requested, now.timeIntervalSince(requested.at) > Self.launchLimit {
            BGTaskScheduler.shared.cancel(taskRequestWithIdentifier: requested.id)
            self.requested = nil
            refusals += 1
            BackgroundLog.add("continued task did not start within \(Int(Self.launchLimit)) s")
        }
        if inFront { ask() }
    }

    // MARK: Background time

    private func holdTime() {
        guard time == .invalid, continued == nil, !timeSpent else { return }
        time = UIApplication.shared.beginBackgroundTask(withName: "agent-task") { [weak self] in self?.timeIsUp() }
    }

    private func releaseTime() {
        guard time != .invalid else { return }
        UIApplication.shared.endBackgroundTask(time)
        time = .invalid
    }

    private func timeIsUp() {
        timeSpent = true
        if active, continued == nil {
            BackgroundLog.add("background time is up with a task running")
            tellPaused()
        }
        releaseTime()
    }

    /// PythonSandbox: a run of the task stands still although the app itself still runs.
    func pythonStopped() {
        guard active else { return }
        tellPaused()
    }

    /// The app is about to be stopped with a task unfinished.
    private func tellPaused() {
        guard !inFront, !toldPaused, TaskMonitor.notificationsEnabled else { return }
        toldPaused = true
        let content = UNMutableNotificationContent()
        content.title = UiText.of("任务已暂停", "Task paused")
        content.body = UiText.of("iOS 停止了应用的后台运行。打开应用后，任务会接着执行。",
                                 "iOS stopped the app in the background. The task goes on when you open the app.")
        content.userInfo = ["session_id": session]
        content.threadIdentifier = session
        FocusQuiet.apply(to: content, approval: false)
        UNUserNotificationCenter.current().add(UNNotificationRequest(identifier: Self.pausedNotice, content: content, trigger: nil))
    }

    // MARK: The continued-processing task

    private func ask() {
        guard #available(iOS 26.0, *) else { return }
        guard inFront, continued == nil, requested == nil, !notPermitted, refusals < Self.maxRefusals, Date() >= askAgainAt
        else { return }
        let id = Self.identifierPrefix + UUID().uuidString.prefix(8).lowercased()
        let registered = BGTaskScheduler.shared.register(forTaskWithIdentifier: id, using: .main) { [weak self] task in
            guard let self, let task = task as? BGContinuedProcessingTask else {
                task.setTaskCompleted(success: false)
                return
            }
            self.launched(task)
        }
        guard registered else {
            notPermitted = true
            BackgroundLog.add("continued task: the name \(id) was not accepted")
            return
        }
        shownSubtitle = subtitle()
        let request = BGContinuedProcessingTaskRequest(identifier: id, title: Self.title, subtitle: shownSubtitle)
        request.strategy = .queue
        requested = (id, Date())
        Self.submit(request) { [weak self] error in
            guard let self, let error, self.requested?.id == id else { return }
            self.requested = nil
            self.refusals += 1
            self.askAgainAt = Date().addingTimeInterval(15)
            if (error as? BGTaskScheduler.Error)?.code == .notPermitted { self.notPermitted = true }
            BackgroundLog.add("continued task refused: \(Self.reason(error))")
        }
    }

    private static var title: String { UiText.of("Agent 正在执行任务", "Agent is running a task") }

    private func subtitle() -> String {
        let words = TaskActivities.doing(tool).0
        return String((preview.isEmpty ? words : "\(words) · \(preview)").prefix(80))
    }

    /// `done` on the main queue, with the error when the system refused.
    @available(iOS 26.0, *)
    private static func submit(_ request: BGContinuedProcessingTaskRequest, done: @escaping (Error?) -> Void) {
        if #available(iOS 27.0, *) {
            DispatchQueue.global(qos: .userInitiated).async {
                BGTaskScheduler.shared.submitTaskRequest(request) { error in
                    DispatchQueue.main.async { done(error) }
                }
            }
        } else {
            do {
                try BGTaskScheduler.shared.submit(request)
                done(nil)
            } catch {
                done(error)
            }
        }
    }

    private static func reason(_ error: Error) -> String {
        let refresh: String
        switch UIApplication.shared.backgroundRefreshStatus {
        case .available: refresh = "on"
        case .denied: refresh = "off"
        case .restricted: refresh = "restricted"
        @unknown default: refresh = "unknown"
        }
        return "\((error as NSError).domain) \((error as NSError).code), \(error.localizedDescription); background app refresh \(refresh)"
    }

    @available(iOS 26.0, *)
    private func launched(_ task: BGContinuedProcessingTask) {
        guard active, continued == nil, requested?.id == task.identifier else {
            // Given up meanwhile, or its work is done.
            task.progress.totalUnitCount = 1
            task.progress.completedUnitCount = 1
            task.setTaskCompleted(success: true)
            return
        }
        requested = nil
        refusals = 0
        continued = task
        launchedAt = Date()
        stepsAtLaunch = steps
        completed = 0
        task.progress.totalUnitCount = Self.units
        task.expirationHandler = { [weak self] in
            if Thread.isMainThread { self?.expired(task) } else { DispatchQueue.main.async { self?.expired(task) } }
        }
        advance()
        releaseTime()
        if !inFront { BackgroundLog.add("continued task started after the app was left") }
    }

    /// The user stopped it in the system's display, or the system did; iOS does not say which.
    @available(iOS 26.0, *)
    private func expired(_ task: BGContinuedProcessingTask) {
        guard continued === task else { return } // already completed
        continued = nil
        defer { task.setTaskCompleted(success: false) }
        let place = inFront ? "app in front" : "app away for \(leftAt.map { seconds(since: $0) } ?? 0) s"
        BackgroundLog.add("continued task ended by the system or the user after \(seconds(since: launchedAt)) s, "
            + "\(place), progress \(completed * 100 / Self.units) %")
        if inFront {
            // Not at once again: the user may just have dismissed it. Leaving the app asks in any case.
            askAgainAt = Date().addingTimeInterval(60)
            return
        }
        holdTime()
        if active, time == .invalid || UIApplication.shared.backgroundTimeRemaining < 5 { tellPaused() }
    }

    /// How many steps are left is not known: the bar nears the end ever more slowly, with the time
    /// and the steps taken, and moves at every beat. A bar that stands still counts as stuck.
    static func fraction(seconds: Double, steps: Int) -> Double {
        let work = max(0, seconds) + Double(max(0, steps)) * 15
        return 0.95 * work / (work + 240)
    }

    private func advance() {
        guard #available(iOS 26.0, *), let task = continued as? BGContinuedProcessingTask else { return }
        let share = Self.fraction(seconds: Date().timeIntervalSince(launchedAt), steps: steps - stepsAtLaunch)
        completed = min(max(completed + 1, Int64(share * Double(Self.units))), Self.units - 1)
        task.progress.completedUnitCount = completed
        let text = subtitle()
        if text != shownSubtitle {
            shownSubtitle = text
            task.updateTitle(Self.title, subtitle: text)
        }
    }

    private func seconds(since date: Date) -> Int { Int(Date().timeIntervalSince(date)) }

    // MARK: Self-check

    /// Off the main queue (NativeSelfCheck): whether the system starts a continued task when asked.
    static func check() -> (started: Bool, report: [String: Any]) {
        guard #available(iOS 26.0, *) else {
            return (true, ["available": false, "reason": "before iOS 26 an app gets about 30 s in the background"])
        }
        let id = identifierPrefix + "check-" + UUID().uuidString.prefix(8).lowercased()
        let done = DispatchSemaphore(value: 0)
        let asked = Date()
        var after: Double?
        var problem: String?
        DispatchQueue.main.async {
            let registered = BGTaskScheduler.shared.register(forTaskWithIdentifier: id, using: .main) { task in
                after = (Date().timeIntervalSince(asked) * 10).rounded() / 10
                if let task = task as? BGContinuedProcessingTask {
                    task.progress.totalUnitCount = 1
                    task.progress.completedUnitCount = 1
                }
                task.setTaskCompleted(success: true)
                done.signal()
            }
            guard registered else {
                problem = "the name \(id) was not accepted"
                done.signal()
                return
            }
            let request = BGContinuedProcessingTaskRequest(identifier: id, title: UiText.of("后台运行自检", "Background check"),
                                                           subtitle: "Agent Workspace")
            request.strategy = .queue
            submit(request) { error in
                guard let error else { return }
                problem = reason(error)
                done.signal()
            }
        }
        if done.wait(timeout: .now() + 20) == .timedOut { problem = "asked for, not started within 20 s" }
        if let after { return (true, ["available": true, "started_after": after]) }
        BGTaskScheduler.shared.cancel(taskRequestWithIdentifier: id)
        return (false, ["available": true, "problem": problem ?? "unknown"])
    }
}

/// What happened to tasks while the app was away, newest last (diagnostics/background.log).
enum BackgroundLog {
    static let name = "background.log"
    private static let limit = 64 * 1024
    private static let queue = DispatchQueue(label: "background-log")

    static func add(_ line: String) {
        NSLog("[background] %@", line)
        let at = Date()
        queue.async {
            let format = DateFormatter()
            format.locale = Locale(identifier: "en_US_POSIX")
            format.dateFormat = "yyyy-MM-dd HH:mm:ss"
            let file = AppPaths.diagnosticsDir.appendingPathComponent(name)
            var text = (try? String(contentsOf: file, encoding: .utf8)) ?? ""
            if text.utf8.count > limit { text = String(text.suffix(limit / 2)) }
            text += "\(format.string(from: at)) \(line)\n"
            try? Data(text.utf8).write(to: file, options: .atomic)
        }
    }
}

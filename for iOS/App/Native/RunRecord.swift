import UIKit

/// How the app's last run ended. iOS ends a suspended app without telling it, mostly to free memory:
/// the engine's logs just stop, and MetricKit counts such exits a day later. So the app notes where
/// it is while it runs. The next launch reads the note, writes it to diagnostics/background.log, and
/// has the engine take up the tasks that were cut off (ios_adapter/background.py) when the user had
/// left the app. After an end in front (a crash), or one the app was told of (swiped away in the app
/// switcher while it still ran), the tasks wait for 恢复任务. Main queue only.
final class RunRecord: NSObject {
    static let shared = RunRecord()

    struct Run: Codable {
        var app: String
        var process: Int32
        var started: Date
        /// The app has been in front at all: a Shortcuts automation or the watch starts it behind.
        var shown = false
        var left: Date?
        /// The last sign of life, at each change and every 30 s while a task runs.
        var seen: Date
        var task = false
        var memory = 0
        var warnings = 0
        var closed = false

        var cutOff: Bool { !closed && (left != nil || !shown) }
    }

    private static var file: URL { AppPaths.diagnosticsDir.appendingPathComponent("last-run.json") }
    private var run: Run?

    /// At launch: whether iOS ended the last run while the user was elsewhere.
    func begin() -> Bool {
        dispatchPrecondition(condition: .onQueue(.main))
        guard run == nil else { return false }
        let last = Self.saved()
        if let last { BackgroundLog.add(Self.words(last)) }
        let now = Date()
        run = Run(app: Diagnostics.appVersion(), process: getpid(), started: now, seen: now, memory: Self.megabytes())
        save()
        let center = NotificationCenter.default
        center.addObserver(self, selector: #selector(inFront), name: UIApplication.didBecomeActiveNotification, object: nil)
        center.addObserver(self, selector: #selector(left), name: UIApplication.didEnterBackgroundNotification, object: nil)
        center.addObserver(self, selector: #selector(closing), name: UIApplication.willTerminateNotification, object: nil)
        center.addObserver(self, selector: #selector(warned), name: UIApplication.didReceiveMemoryWarningNotification, object: nil)
        return last?.cutOff ?? false
    }

    /// BackgroundRun: whether a task runs; also called while one does.
    func note(task: Bool) {
        guard let current = run, current.task != task || Date().timeIntervalSince(current.seen) >= 30 else { return }
        change { $0.task = task }
    }

    @objc private func inFront() {
        guard let current = run, !current.shown || current.left != nil else { return }
        change { $0.shown = true; $0.left = nil }
    }

    @objc private func left() { change { $0.left = Date() } }
    @objc private func closing() { change { $0.closed = true } }
    @objc private func warned() { change { $0.warnings += 1 } }

    private func change(_ body: (inout Run) -> Void) {
        guard var next = run else { return }
        body(&next)
        next.seen = Date()
        next.memory = Self.megabytes()
        run = next
        save()
    }

    static func saved() -> Run? {
        (try? Data(contentsOf: file)).flatMap { try? JSONDecoder().decode(Run.self, from: $0) }
    }

    private func save() {
        guard let run, let data = try? JSONEncoder().encode(run) else { return }
        try? AppPaths.writeAtomically(data, to: Self.file)
    }

    /// The memory iOS counts against the app, in MB (what Xcode shows as its footprint).
    static func megabytes() -> Int {
        var info = task_vm_info_data_t()
        var count = mach_msg_type_number_t(MemoryLayout<task_vm_info_data_t>.size / MemoryLayout<natural_t>.size)
        let result = withUnsafeMutablePointer(to: &info) { pointer in
            pointer.withMemoryRebound(to: integer_t.self, capacity: Int(count)) {
                task_info(mach_task_self_, task_flavor_t(TASK_VM_INFO), $0, &count)
            }
        }
        return result == KERN_SUCCESS ? Int(info.phys_footprint / 1_048_576) : 0
    }

    /// One line for background.log, in English like the other logs.
    static func words(_ run: Run) -> String {
        let time = DateFormatter()
        time.locale = Locale(identifier: "en_US_POSIX")
        time.dateFormat = "yyyy-MM-dd HH:mm:ss"
        let how: String
        if run.closed {
            how = "was closed"
        } else if let left = run.left {
            how = "was ended by iOS after the app was left at \(time.string(from: left))"
        } else {
            how = run.shown ? "ended in front without a word (a crash, an update or a restart of the phone)"
                : "was ended by iOS; it had only run in the background"
        }
        return "the last run (\(run.app), process \(run.process)) \(how); last seen \(time.string(from: run.seen)), "
            + "\(run.task ? "a task was running" : "no task was running"), \(run.memory) MB in use, "
            + "\(run.warnings) memory warnings"
    }
}

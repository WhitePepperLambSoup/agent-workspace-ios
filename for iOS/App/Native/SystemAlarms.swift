import ActivityKit
import AlarmKit
import Foundation
import SwiftUI

/// Alarms and timers the agent sets, as the system's own alarms (iOS 26, AlarmKit): they ring in
/// silent mode and through a Focus, and fill the Lock Screen like the Clock app's. They are not
/// listed in the Clock app, so the agent lists and removes them itself (list_alarms, cancel_alarm).
/// Before iOS 26, or when the user turned alarms off for the app, ClockCalendar falls back to a
/// notification at the time.
@available(iOS 26.0, *)
enum SystemAlarms {
    enum Outcome {
        case scheduled(String)
        case notAllowed
        case failed(String)
    }

    private static let recordsKey = "agent-system-alarms"
    private static let lock = NSLock()

    /// Foundation's weekday numbers (Sunday = 1) as AlarmKit's weekdays.
    static func weekdays(_ days: [Int]) -> [Locale.Weekday] {
        let all: [Locale.Weekday] = [.sunday, .monday, .tuesday, .wednesday, .thursday, .friday, .saturday]
        return Array(Set(days)).sorted().compactMap { (1...7).contains($0) ? all[$0 - 1] : nil }
    }

    /// Whether the app may set alarms; asks the first time (the prompt shows while the app is open).
    static func allowed() -> Bool {
        let manager = AlarmManager.shared
        switch manager.authorizationState {
        case .authorized:
            return true
        case .notDetermined:
            let state = wait { try? await manager.requestAuthorization() }
            return state.flatMap { $0 } == .authorized
        default:
            return false
        }
    }

    /// Schedules an alert-only alarm (no countdown screen, so no Live Activity is needed).
    static func schedule(_ schedule: Alarm.Schedule, title: String, record: [String: Any]) -> Outcome {
        guard allowed() else { return .notAllowed }
        let stop = AlarmButton(text: LocalizedStringResource(stringLiteral: UiText.of("停止", "Stop")),
                               textColor: .white, systemImageName: "stop.fill")
        let alert = AlarmPresentation.Alert(title: LocalizedStringResource(stringLiteral: title),
                                            stopButton: stop, secondaryButton: nil, secondaryButtonBehavior: nil)
        let attributes = AlarmAttributes<AgentAlarmMetadata>(presentation: AlarmPresentation(alert: alert, countdown: nil, paused: nil),
                                                             metadata: AgentAlarmMetadata(),
                                                             tintColor: Color(red: 0.05, green: 0.46, blue: 0.42))
        let configuration = AlarmManager.AlarmConfiguration<AgentAlarmMetadata>.alarm(
            schedule: schedule, attributes: attributes, stopIntent: nil, secondaryIntent: nil, sound: .default)
        return add(configuration, title: title, record: record)
    }

    /// A timer with the system's countdown on the Lock Screen and in the Dynamic Island (the
    /// widget extension's AgentTimerLiveActivity lays it out), with pause and resume.
    static func scheduleTimer(seconds: Int, title: String, label: String, record: [String: Any]) -> Outcome {
        guard allowed() else { return .notAllowed }
        func button(_ chinese: String, _ english: String, _ symbol: String) -> AlarmButton {
            AlarmButton(text: LocalizedStringResource(stringLiteral: UiText.of(chinese, english)),
                        textColor: .white, systemImageName: symbol)
        }
        let alert = AlarmPresentation.Alert(title: LocalizedStringResource(stringLiteral: title),
                                            stopButton: button("停止", "Stop", "stop.fill"),
                                            secondaryButton: nil, secondaryButtonBehavior: nil)
        let countdown = AlarmPresentation.Countdown(title: LocalizedStringResource(stringLiteral: title),
                                                    pauseButton: button("暂停", "Pause", "pause.fill"))
        let paused = AlarmPresentation.Paused(title: LocalizedStringResource(stringLiteral: UiText.of("已暂停", "Paused")),
                                              resumeButton: button("继续", "Resume", "play.fill"))
        let attributes = AlarmAttributes<AgentAlarmMetadata>(
            presentation: AlarmPresentation(alert: alert, countdown: countdown, paused: paused),
            metadata: AgentAlarmMetadata(label: String(label.prefix(40))), tintColor: Color(red: 0.05, green: 0.46, blue: 0.42))
        let configuration = AlarmManager.AlarmConfiguration<AgentAlarmMetadata>.timer(
            duration: TimeInterval(seconds), attributes: attributes, stopIntent: nil, secondaryIntent: nil, sound: .default)
        return add(configuration, title: title, record: record)
    }

    private static func add(_ configuration: AlarmManager.AlarmConfiguration<AgentAlarmMetadata>, title: String,
                            record: [String: Any]) -> Outcome {
        let id = UUID()
        let problem = wait { () async -> String in
            do {
                _ = try await AlarmManager.shared.schedule(id: id, configuration: configuration)
                return ""
            } catch {
                return error.localizedDescription
            }
        }
        guard let problem else { return .failed("the system did not answer") }
        guard problem.isEmpty else { return .failed(problem) }
        var entry = record
        entry["title"] = title
        entry["created"] = Int(Date().timeIntervalSince1970)
        update { $0[id.uuidString] = entry }
        return .scheduled(id.uuidString)
    }

    /// The alarms this app set that the system still has, with what the agent asked for.
    static func list() -> [[String: Any]] {
        let alarms = (try? AlarmManager.shared.alarms) ?? []
        let present = Set(alarms.map { $0.id.uuidString })
        var records: [String: [String: Any]] = [:]
        update { stored in
            stored = stored.filter { present.contains($0.key) }
            records = stored
        }
        return alarms.map { alarm in
            var item = records[alarm.id.uuidString] ?? ["title": ""]
            item["id"] = alarm.id.uuidString
            item["state"] = String(describing: alarm.state)
            return item
        }
    }

    /// Removes one; an error message, or nil when it is gone.
    static func cancel(_ id: String) -> String? {
        guard let uuid = UUID(uuidString: id) else { return "There is no alarm with that id; list_alarms gives the ids" }
        do {
            try AlarmManager.shared.cancel(id: uuid)
        } catch {
            return error.localizedDescription
        }
        update { $0[id] = nil }
        return nil
    }

    private static func update(_ change: (inout [String: [String: Any]]) -> Void) {
        lock.lock()
        defer { lock.unlock() }
        var stored = (UserDefaults.standard.dictionary(forKey: recordsKey) as? [String: [String: Any]]) ?? [:]
        change(&stored)
        UserDefaults.standard.set(stored, forKey: recordsKey)
    }

    /// Runs async work from a bridge call (never on the main queue) and waits for it.
    private static func wait<T>(_ timeout: TimeInterval = 60, _ work: @escaping @Sendable () async -> T) -> T? {
        let box = WaitBox<T>()
        Task.detached {
            box.value = await work()
            box.done.signal()
        }
        return box.done.wait(timeout: .now() + timeout) == .success ? box.value : nil
    }
}

/// A result handed from async work to a waiting bridge thread.
final class WaitBox<T>: @unchecked Sendable {
    let done = DispatchSemaphore(value: 0)
    var value: T?
}

/// list_alarms and cancel_alarm (ios_adapter/ios_tools.py).
enum IosAlarms {
    static func register(_ registry: NativeRegistry) {
        registry.register("IosAlarms", [
            "available": { _ in
                if #available(iOS 26.0, *) { return true }
                return false
            },
            "list": { _ in
                guard #available(iOS 26.0, *) else { return JSON.string(["ok": true, "alarms": [] as [Any]]) }
                return JSON.string(["ok": true, "alarms": SystemAlarms.list()])
            },
            "cancel": { args in
                guard #available(iOS 26.0, *) else { return JSON.string(["ok": false, "error": "Needs iOS 26"]) }
                let id = JSON.object(try args.string(0))?.string("id") ?? ""
                if let problem = SystemAlarms.cancel(id) { return JSON.string(["ok": false, "error": problem]) }
                return JSON.string(["ok": true, "id": id])
            },
        ])
    }
}

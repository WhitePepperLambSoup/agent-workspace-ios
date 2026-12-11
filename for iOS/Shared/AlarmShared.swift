#if canImport(AlarmKit)
import AlarmKit
import AppIntents
import Foundation

// Timers the agent sets count down on the Lock Screen and in the Dynamic Island (iOS 26). The
// system draws and runs the clock, so it keeps going while the app is suspended or closed; the
// extension (Widgets/) only lays it out from the alarm's attributes.

/// What the system keeps with each alarm: a timer's name for its countdown (the app's own list
/// has the rest).
@available(iOS 26.0, *)
struct AgentAlarmMetadata: AlarmMetadata {
    var label: String = ""
}

/// The countdown's pause button; it runs in the app.
@available(iOS 26.0, *)
struct PauseAgentTimerIntent: LiveActivityIntent {
    static let title: LocalizedStringResource = "暂停计时"
    static let isDiscoverable = false

    @Parameter(title: "计时")
    var alarmId: String

    init() {}

    init(alarmId: String) {
        self.alarmId = alarmId
    }

    func perform() async throws -> some IntentResult {
        #if AGENT_APP
        if let id = UUID(uuidString: alarmId) { try AlarmManager.shared.pause(id: id) }
        #endif
        return .result()
    }
}

/// The paused countdown's resume button.
@available(iOS 26.0, *)
struct ResumeAgentTimerIntent: LiveActivityIntent {
    static let title: LocalizedStringResource = "继续计时"
    static let isDiscoverable = false

    @Parameter(title: "计时")
    var alarmId: String

    init() {}

    init(alarmId: String) {
        self.alarmId = alarmId
    }

    func perform() async throws -> some IntentResult {
        #if AGENT_APP
        if let id = UUID(uuidString: alarmId) { try AlarmManager.shared.resume(id: id) }
        #endif
        return .result()
    }
}

/// Removes the timer before it rings.
@available(iOS 26.0, *)
struct CancelAgentTimerIntent: LiveActivityIntent {
    static let title: LocalizedStringResource = "取消计时"
    static let isDiscoverable = false

    @Parameter(title: "计时")
    var alarmId: String

    init() {}

    init(alarmId: String) {
        self.alarmId = alarmId
    }

    func perform() async throws -> some IntentResult {
        #if AGENT_APP
        if let id = UUID(uuidString: alarmId) { try AlarmManager.shared.cancel(id: id) }
        #endif
        return .result()
    }
}
#endif

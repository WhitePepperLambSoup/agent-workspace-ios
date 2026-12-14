import Foundation

/// What the phone app and the watch app send each other over WatchConnectivity (the phone's side
/// is App/Native/WatchLink.swift, the watch's is Watch/).
///
/// The phone keeps the watch's list current with the application context: a `WatchState` as JSON
/// under `stateKey`. The watch asks with messages, `[actionKey: Action.rawValue, ...]`, and the
/// phone answers `["ok": Bool, "error": String, stateKey: Data]`.
enum WatchProtocol {
    static let stateKey = "state"
    static let actionKey = "action"
    static let textKey = "text"
    static let sessionKey = "session_id"
    static let taskKey = "task_id"
    static let approvalKey = "approval_id"
    static let allowedKey = "allowed"

    /// The longest message the watch sends (dictation runs long when nobody stops it).
    static let maxText = 2000

    enum Action: String {
        /// `text`: a new conversation that starts with it.
        case ask
        /// `session_id`, `text`: the conversation goes on.
        case reply
        /// `task_id`, `approval_id`, `allowed`: one approval, for this time only.
        case resolve
        /// The phone's list now.
        case refresh
    }
}

struct WatchState: Codable, Equatable {
    var tasks: [WatchTask] = []
    /// The phone's app lock is on: no conversation text leaves the phone, and approvals wait for it.
    var locked = false
    /// The phone's engine answered when this list was made.
    var engineRunning = false
    var updatedAt = Date()

    static func decode(_ data: Data?) -> WatchState? {
        guard let data else { return nil }
        return try? JSONDecoder().decode(WatchState.self, from: data)
    }

    func encoded() -> Data? { try? JSONEncoder().encode(self) }

    /// The same list, whenever it was made.
    func sameContent(as other: WatchState) -> Bool {
        tasks == other.tasks && locked == other.locked && engineRunning == other.engineRunning
    }
}

struct WatchTask: Codable, Equatable, Identifiable {
    static let finishedStates: Set<String> = ["succeeded", "failed", "cancelled", "interrupted"]

    var id: String
    var sessionId: String
    /// queued, running, waiting_approval, succeeded, failed, cancelled or interrupted.
    var state: String
    /// The start of what was asked ("" while the app lock is on).
    var prompt: String
    /// The start of the reply, once it succeeded.
    var answer: String?
    /// Why it failed.
    var error: String?
    /// What it waits for.
    var approval: WatchApproval?
    var createdAt: Date?
    /// Tools started so far, and the one running now ("" between steps).
    var steps: Int
    var tool: String

    var finished: Bool { Self.finishedStates.contains(state) }
}

struct WatchApproval: Codable, Equatable {
    /// The approval's request id.
    var id: String
    /// "Tool: …" or "Send to …".
    var title: String
    /// Its arguments, or what would be sent.
    var detail: String
    /// The task read outside content with instructions for an AI in it.
    var warning: String?
}

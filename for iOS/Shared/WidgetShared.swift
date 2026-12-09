import ActivityKit
import AppIntents
import Foundation

// What the app and its widget extension share (compiled into both; AGENT_APP is set in the app).
// The app writes (App/Native/Widgets.swift), the widgets read (Widgets/).

/// Links into the app: agentworkspace://quick?mode=text&text=… and agentworkspace://session?id=….
enum AgentLinks {
    static let scheme = "agentworkspace"

    static func quick(_ mode: String, text: String? = nil) -> URL {
        var parts = URLComponents()
        parts.scheme = scheme
        parts.host = "quick"
        var query = [URLQueryItem(name: "mode", value: mode)]
        if let text { query.append(URLQueryItem(name: "text", value: text)) }
        parts.queryItems = query
        return parts.url ?? URL(string: "agentworkspace://quick")!
    }

    static func session(_ id: String) -> URL {
        var parts = URLComponents()
        parts.scheme = scheme
        parts.host = "session"
        parts.queryItems = [URLQueryItem(name: "id", value: id)]
        return parts.url ?? URL(string: "agentworkspace://quick")!
    }
}

/// What the task, schedule and AI card widgets show.
struct WidgetState: Codable, Equatable {
    struct Tasks: Codable, Equatable {
        var active: Int
        var waiting: Int
        var preview: String
        var sessionId: String
    }

    struct Schedule: Codable, Equatable {
        var title: String
        var due: Date
    }

    struct Card: Codable, Equatable {
        var title: String
        var text: String
        var sessionId: String
        var at: Date
    }

    struct QuickTask: Codable, Equatable {
        var title: String
        var detail: String
        var prompt: String
    }

    var tasks: Tasks?
    var nextSchedule: Schedule?
    var card: Card?
    var quickTasks: [QuickTask]?
}

/// The App Group container the app and the widgets both reach, when the signature the app was
/// installed with has one (the IPA with widget data asks for it; see the README).
enum WidgetStore {
    static let defaultGroup = "group.io.github.whitepepperlambsoup.agentworkspace"

    static var container: URL? {
        // AltStore and SideStore give app groups a name of the signing team's and list it here.
        var groups = (Bundle.main.object(forInfoDictionaryKey: "ALTAppGroups") as? [String]) ?? []
        groups.append(defaultGroup)
        for group in groups {
            if let url = FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: group) { return url }
        }
        return nil
    }

    static var available: Bool { container != nil }

    private static var file: URL? { container?.appendingPathComponent("widget-state.json") }

    static func read() -> WidgetState? {
        guard let file, let data = try? Data(contentsOf: file) else { return nil }
        let decoder = JSONDecoder()
        decoder.dateDecodingStrategy = .secondsSince1970
        return try? decoder.decode(WidgetState.self, from: data)
    }

    @discardableResult
    static func write(_ state: WidgetState) -> Bool {
        guard let file else { return false }
        let encoder = JSONEncoder()
        encoder.dateEncodingStrategy = .secondsSince1970
        guard let data = try? encoder.encode(state) else { return false }
        return (try? data.write(to: file, options: .atomic)) != nil
    }
}

/// A running task on the Lock Screen and in the Dynamic Island.
struct AgentTaskAttributes: ActivityAttributes {
    struct ContentState: Codable, Hashable {
        var waiting: Bool
        var detail: String
        var startedAt: Date
    }

    var taskId: String
    var sessionId: String
}

/// The Live Activity's stop button; it runs in the app.
struct StopAgentTaskIntent: LiveActivityIntent {
    static let title: LocalizedStringResource = "停止 Agent 任务"
    static let isDiscoverable = false

    @Parameter(title: "任务")
    var taskId: String

    init() {}

    init(taskId: String) {
        self.taskId = taskId
    }

    func perform() async throws -> some IntentResult {
        #if AGENT_APP
        try await AgentTaskControl.stop(taskId)
        #endif
        return .result()
    }
}

enum AgentEntryMode: String, AppEnum {
    case text
    case voice
    case camera
    case note

    static let typeDisplayRepresentation: TypeDisplayRepresentation = "方式"
    static let caseDisplayRepresentations: [AgentEntryMode: DisplayRepresentation] = [
        .text: "新对话",
        .voice: "语音提问",
        .camera: "拍照提问",
        .note: "录音速记",
    ]
}

/// Control Center's buttons: open the app in one of the quick-entry modes.
struct OpenAgentIntent: AppIntent {
    static let title: LocalizedStringResource = "打开 Agent Workspace"
    static let isDiscoverable = false
    static let openAppWhenRun = true

    @Parameter(title: "方式")
    var mode: AgentEntryMode

    init() {}

    init(mode: AgentEntryMode) {
        self.mode = mode
    }

    @MainActor
    func perform() async throws -> some IntentResult {
        #if AGENT_APP
        QuickEntry.open(mode: mode.rawValue)
        #endif
        return .result()
    }
}

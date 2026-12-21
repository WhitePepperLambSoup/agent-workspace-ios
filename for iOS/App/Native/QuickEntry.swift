import AppIntents
import UIKit

/// Ways into a fresh conversation from outside the app (Android: QuickEntry's launcher shortcuts):
/// the app icon's long-press menu and the Shortcuts app / Siri. Each opens the app and starts a new
/// conversation — typed, spoken, about a photo — or the voice note recorder. Nothing is sent
/// without the user.
enum QuickEntry {
    private static let modes = ["quick-ask": "text", "quick-voice": "voice", "quick-camera": "camera", "voice-note": "note"]
    // Main queue only: an entry that arrived before the page's screen existed.
    private static var pending: (mode: String, text: String?, batch: String?)?
    private static var screenShown = false

    /// The app icon's long-press menu, in the app's current language.
    static func publish() {
        func item(_ type: String, _ zh: String, _ en: String, _ symbol: String) -> UIApplicationShortcutItem {
            UIApplicationShortcutItem(type: type, localizedTitle: UiText.of(zh, en), localizedSubtitle: nil,
                                      icon: UIApplicationShortcutIcon(systemImageName: symbol), userInfo: nil)
        }
        UIApplication.shared.shortcutItems = [
            item("quick-ask", "新对话", "New chat", "square.and.pencil"),
            item("quick-voice", "语音提问", "Ask by voice", "mic"),
            item("quick-camera", "拍照提问", "Ask about a photo", "camera"),
            item("voice-note", "录音速记", "Voice note", "waveform"),
        ]
    }

    /// A tapped item of the long-press menu; false when it is not one of these.
    @discardableResult
    static func perform(_ item: UIApplicationShortcutItem) -> Bool {
        guard let mode = modes[item.type] else { return false }
        open(mode: mode)
        return true
    }

    /// "text", "voice", "camera" or "note"; `text` is put in the message box, not sent; `batch` is
    /// a share-inbox batch the new conversation takes as attachments.
    static func open(mode: String, text: String? = nil, batch: String? = nil) {
        guard screenShown, let main = ShareInbox.shared.main else {
            pending = (mode, text, batch)
            return
        }
        deliver(mode, text, batch, main)
    }

    /// The page's screen is on screen: an entry that started the app can be shown now.
    static func screenAppeared(_ main: MainViewController) {
        screenShown = true
        guard let entry = pending else { return }
        pending = nil
        deliver(entry.mode, entry.text, entry.batch, main)
    }

    /// agentworkspace://quick?mode=…&text=… and agentworkspace://session?id=… (widgets, Live
    /// Activity); false for other links.
    @discardableResult
    static func openLink(_ url: URL) -> Bool {
        guard url.scheme == AgentLinks.scheme, let parts = URLComponents(url: url, resolvingAgainstBaseURL: false) else { return false }
        let query = Dictionary((parts.queryItems ?? []).map { ($0.name, $0.value ?? "") }, uniquingKeysWith: { first, _ in first })
        switch parts.host {
        case "quick":
            let mode = query["mode"] ?? "text"
            open(mode: ["text", "voice", "camera", "note"].contains(mode) ? mode : "text", text: query["text"])
        case "session":
            guard let id = query["id"], !id.isEmpty, id.count <= 128 else { return false }
            open(mode: "session", text: id)
        case "shortcut":
            // The Shortcuts app coming back from run_shortcut.
            return ShortcutRunner.shared.finish(url)
        default:
            return false
        }
        return true
    }

    private static func deliver(_ mode: String, _ text: String?, _ batch: String?, _ main: MainViewController) {
        if mode == "session" {
            if let text { NotificationCenter.default.post(name: .openSessionRequested, object: nil, userInfo: ["session_id": text]) }
            return
        }
        if mode == "note" {
            ShareInbox.shared.startVoiceNote()
            return
        }
        var options: [String: Any] = ["mode": mode]
        if let text = text?.trimmingCharacters(in: .whitespacesAndNewlines), !text.isEmpty { options["text"] = String(text.prefix(8000)) }
        if let batch { options["share_batch"] = batch }
        main.quickAsk(options)
    }
}

// MARK: - Shortcuts and Siri

struct AskAgentIntent: AppIntent {
    static let title: LocalizedStringResource = "问 Agent"
    static let description: IntentDescription? = IntentDescription("在 Agent Workspace 里开一个新对话，可以先填好要问的话（不会自动发送）。")
    static let openAppWhenRun = true

    @Parameter(title: "要问的话")
    var question: String?

    @MainActor
    func perform() async throws -> some IntentResult {
        QuickEntry.open(mode: "text", text: question)
        return .result()
    }
}

struct AskByVoiceIntent: AppIntent {
    static let title: LocalizedStringResource = "语音提问"
    static let description: IntentDescription? = IntentDescription("在 Agent Workspace 里开一个新对话并开始语音输入。")
    static let openAppWhenRun = true

    @MainActor
    func perform() async throws -> some IntentResult {
        QuickEntry.open(mode: "voice")
        return .result()
    }
}

struct AskAboutPhotoIntent: AppIntent {
    static let title: LocalizedStringResource = "拍照提问"
    static let description: IntentDescription? = IntentDescription("在 Agent Workspace 里开一个新对话并打开相机。")
    static let openAppWhenRun = true

    @MainActor
    func perform() async throws -> some IntentResult {
        QuickEntry.open(mode: "camera")
        return .result()
    }
}

struct VoiceNoteIntent: AppIntent {
    static let title: LocalizedStringResource = "录音速记"
    static let description: IntentDescription? = IntentDescription("开始录音；录完在手机上转写并整理成纪要。")
    static let openAppWhenRun = true

    @MainActor
    func perform() async throws -> some IntentResult {
        QuickEntry.open(mode: "note")
        return .result()
    }
}

/// Pictures, screenshots or files from the Shortcuts app into a new conversation, for example
/// "Take Screenshot → Send to Agent" on Back Tap or the Action button.
struct SendToAgentIntent: AppIntent {
    static let title: LocalizedStringResource = "交给 Agent"
    static let description: IntentDescription? = IntentDescription("把图片、截屏或文件放进一个新对话，可以先填好要问的话（不会自动发送）。和「截屏」一起放进快捷指令，再设为辅助功能里的「轻点背面」或操作按钮，就能截屏后直接问 Agent。")
    static let openAppWhenRun = true

    @Parameter(title: "文件")
    var files: [IntentFile]

    @Parameter(title: "要问的话")
    var question: String?

    @MainActor
    func perform() async throws -> some IntentResult {
        let batch = ShareInbox.newId()
        let folder = FileManager.default.temporaryDirectory.appendingPathComponent("send-\(batch)", isDirectory: true)
        try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        var incoming: [ShareInbox.Incoming] = []
        for (index, file) in files.prefix(20).enumerated() {
            let cleaned = file.filename.replacingOccurrences(of: "/", with: "_").trimmingCharacters(in: CharacterSet(charactersIn: ". "))
            let name = String((cleaned.isEmpty ? "file-\(index + 1)" : cleaned).prefix(120))
            let target = folder.appendingPathComponent("\(index)-\(name)")
            if let source = file.fileURL {
                // Copied, not read into memory: a shortcut can hand over a long video.
                let scoped = source.startAccessingSecurityScopedResource()
                defer { if scoped { source.stopAccessingSecurityScopedResource() } }
                try FileManager.default.copyItem(at: source, to: target)
            } else {
                try file.data.write(to: target)
            }
            incoming.append(ShareInbox.Incoming(url: target, name: name))
        }
        if !incoming.isEmpty { ShareInbox.shared.capture(incoming, batch: batch) }
        QuickEntry.open(mode: "text", text: question, batch: incoming.isEmpty ? nil : batch)
        return .result()
    }
}

struct AgentShortcuts: AppShortcutsProvider {
    static var appShortcuts: [AppShortcut] {
        AppShortcut(intent: AskAgentIntent(), phrases: ["用\(.applicationName)提问", "Ask \(.applicationName)"],
                    shortTitle: "问 Agent", systemImageName: "square.and.pencil")
        AppShortcut(intent: AskByVoiceIntent(), phrases: ["用\(.applicationName)语音提问", "Ask \(.applicationName) by voice"],
                    shortTitle: "语音提问", systemImageName: "mic")
        AppShortcut(intent: AskAboutPhotoIntent(), phrases: ["用\(.applicationName)拍照提问", "Ask \(.applicationName) about a photo"],
                    shortTitle: "拍照提问", systemImageName: "camera")
        AppShortcut(intent: VoiceNoteIntent(), phrases: ["用\(.applicationName)录音速记", "Start a voice note in \(.applicationName)"],
                    shortTitle: "录音速记", systemImageName: "waveform")
        // Siri asks what to do, then waits for the reply; the app stays closed.
        AppShortcut(intent: RunAgentTaskIntent(), phrases: ["让\(.applicationName)做一件事", "Have \(.applicationName) do a task"],
                    shortTitle: "让 Agent 完成任务", systemImageName: "checklist")
    }
}

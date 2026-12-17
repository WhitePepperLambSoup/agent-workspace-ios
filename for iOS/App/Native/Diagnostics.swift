import OSLog
import UIKit

/// One text file a user can send when the engine misbehaves (Android: DiagnosticReport): app and
/// device versions, engine status, how far the last start got, the engine's own logs and this
/// app's recent system log. The engine token and every stored API key are masked first.
enum Diagnostics {
    private static let issuesPage = "https://github.com/WhitePepperLambSoup/agent-workspace-ios/issues/new"
    private static let logTailBytes = 192 * 1024
    private static let systemLogBytes = 384 * 1024
    private static let issueBodyCharacters = 5000
    private static let engineLogs = [
        "engine-startup.log.1", "engine-startup.log", "engine-restarts.log", "engine-stalls.log", "engine-stalls.log.1",
        "gateway-errors.log", "gateway-errors.log.1",
    ]

    private static var logsDir: URL { AppPaths.dataDir.appendingPathComponent("logs", isDirectory: true) }

    static func appVersion() -> String {
        let info = Bundle.main.infoDictionary
        return "\(info?["CFBundleShortVersionString"] as? String ?? "?") (\(info?["CFBundleVersion"] as? String ?? "?"))"
    }

    static func device() -> String {
        var system = utsname()
        uname(&system)
        let machine = withUnsafeBytes(of: &system.machine) { raw in
            String(decoding: raw.prefix(while: { $0 != 0 }), as: UTF8.self)
        }
        return "\(machine), \(UIDevice.current.systemName) \(UIDevice.current.systemVersion)"
    }

    /// For the page's doctor summary (Android: EngineLifecycleState.statusJson).
    static func engineStatus() -> String {
        let engine = EngineController.shared
        return JSON.string([
            "state": engine.state.rawValue, "reason": jsonValue(engine.lastError.map { String($0.suffix(400)) }),
            "manually_stopped": false, "requires_user_launch": false, "recovery_attempts": 0,
        ])
    }

    /// Off the main queue: writes the report and returns its file.
    static func write(engineState: String, engineError: String?) throws -> URL {
        var report = "Agent Workspace diagnostics (iOS)\n"
        report += "Generated: \(stamp("yyyy-MM-dd HH:mm:ss Z"))\n"
        report += "App: \(appVersion())\n"
        report += "Device: \(device())\n"
        section(&report, "Engine status") {
            "state: \(engineState)" + (engineError.map { "\nlast error:\n\($0)" } ?? "")
        }
        // selfcheck.json: the last 运行自检 on 设备与工具 (NativeSelfCheck). background.log: tasks
        // while the app was away (BackgroundRun).
        for name in ["startup.json", "selfcheck.json", BackgroundLog.name, "page-errors.log"] {
            let file = AppPaths.diagnosticsDir.appendingPathComponent(name)
            if FileManager.default.fileExists(atPath: file.path) { section(&report, name) { try tail(file, logTailBytes) } }
        }
        var anyLog = false
        for name in engineLogs {
            let file = logsDir.appendingPathComponent(name)
            guard FileManager.default.fileExists(atPath: file.path) else { continue }
            anyLog = true
            section(&report, name) { try tail(file, logTailBytes) }
        }
        if !anyLog { section(&report, "Engine logs") { "No engine restarts, stalls or request errors recorded." } }
        if let exits = ExitReports.summary() {
            section(&report, "Exits reported by iOS (crashes, hangs, daily exit counts)") { exits }
        }
        section(&report, "App system log (this app only, most recent)") { try systemLog() }

        let folder = AppPaths.filesDir.deletingLastPathComponent()
            .appendingPathComponent("cache/generated-files/0d1a6000-0000-4000-8000-000000000001", isDirectory: true)
        try? FileManager.default.removeItem(at: folder) // keep only the newest report
        try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        let file = folder.appendingPathComponent("agent-diagnostics-\(stamp("yyyyMMdd-HHmmss")).txt")
        try Data(redact(report).utf8).write(to: file, options: .atomic)
        return file
    }

    /// Builds the report and opens the share sheet (Save to Files is one of its choices).
    static func share(from main: MainViewController) {
        let engine = EngineController.shared
        let state = engine.state.rawValue
        let error = engine.lastError
        DispatchQueue.global(qos: .userInitiated).async {
            let result = Result { try write(engineState: state, engineError: error) }
            DispatchQueue.main.async {
                switch result {
                case .success(let file):
                    let sheet = UIActivityViewController(activityItems: [file], applicationActivities: nil)
                    anchor(sheet, in: main)
                    main.topPresenter().present(sheet, animated: true)
                case .failure:
                    main.showToast(UiText.of("诊断日志生成失败", "Could not create the diagnostics file"))
                }
            }
        }
    }

    /// Share or save the report, or open a prefilled issue on GitHub (the user reviews and submits it).
    static func export(from main: MainViewController) {
        let sheet = UIAlertController(title: UiText.of("导出诊断日志", "Export diagnostics"),
                                      message: UiText.of("日志里的密钥和令牌已隐去。", "Keys and tokens in the logs are masked."),
                                      preferredStyle: .actionSheet)
        sheet.addAction(UIAlertAction(title: UiText.of("分享或保存到文件", "Share or save to Files"), style: .default) { _ in
            share(from: main)
        })
        sheet.addAction(UIAlertAction(title: UiText.of("在 GitHub 提交问题", "Report on GitHub"), style: .default) { _ in
            let engine = EngineController.shared
            let state = engine.state.rawValue
            DispatchQueue.global(qos: .userInitiated).async {
                let url = issueURL(engineState: state)
                DispatchQueue.main.async { if let url { UIApplication.shared.open(url) } }
            }
        })
        sheet.addAction(UIAlertAction(title: UiText.of("取消", "Cancel"), style: .cancel))
        anchor(sheet, in: main)
        main.topPresenter().present(sheet, animated: true)
    }

    private static func anchor(_ controller: UIViewController, in main: MainViewController) {
        if let popover = controller.popoverPresentationController {
            popover.sourceView = main.view
            popover.sourceRect = CGRect(x: main.view.bounds.midX, y: main.view.bounds.midY, width: 1, height: 1)
            popover.permittedArrowDirections = []
        }
    }

    private static func issueURL(engineState: String) -> URL? {
        var body = "**What happened**\n\n(Describe what you did before the problem / 请描述出现问题前的操作)\n\n"
        body += "**Environment**\n```\nApp: \(appVersion())\nDevice: \(device())\nEngine: \(engineState)\n```\n"
        for (name, lines) in [("engine-startup.log", 30), ("engine-restarts.log", 10), ("engine-stalls.log", 40), ("gateway-errors.log", 10)] {
            let file = logsDir.appendingPathComponent(name)
            guard let text = try? tail(file, 16 * 1024) else { continue }
            let recent = text.split(separator: "\n").filter { !$0.trimmingCharacters(in: .whitespaces).isEmpty }.suffix(lines)
            body += "\n**\(name)**\n```\n" + recent.map { String($0.prefix(240)) }.joined(separator: "\n") + "\n```\n"
        }
        body += "\n<!-- The full diagnostic report can be exported from the app and attached here. -->\n"
        var masked = redact(body)
        if masked.count > issueBodyCharacters { masked = String(masked.prefix(issueBodyCharacters)) + "\n```\n(truncated)" }
        var components = URLComponents(string: issuesPage)
        components?.queryItems = [
            URLQueryItem(name: "title", value: "[Diagnostics] \(appVersion()) on \(device())"),
            URLQueryItem(name: "body", value: masked),
        ]
        return components?.url
    }

    // MARK: Pieces

    /// Values that must never leave the phone: the engine token and every stored credential.
    private static func secrets() -> [String] {
        var values: [String] = []
        if let token = try? String(contentsOf: AppPaths.serveToken, encoding: .utf8) {
            values.append(token.trimmingCharacters(in: .whitespacesAndNewlines))
        }
        if let token = EngineController.shared.token { values.append(token) }
        values += EmbeddedSecrets.listCredentials().compactMap { EmbeddedSecrets.getCredential($0) }
        return Array(Set(values.filter { $0.count >= 6 })).sorted { $0.count > $1.count }
    }

    static func redact(_ text: String) -> String {
        var result = text
        for secret in secrets() { result = result.replacingOccurrences(of: secret, with: "[redacted]") }
        let patterns = [
            ("(?i)(Bearer\\s+)[A-Za-z0-9._~+/=-]{8,}", "$1[redacted]"),
            ("(?i)([?&](?:token|api_key|key)=)[^&\\s\"']+", "$1[redacted]"),
            ("\\bsk-[A-Za-z0-9_-]{12,}", "sk-[redacted]"),
        ]
        for (pattern, template) in patterns {
            guard let regex = try? NSRegularExpression(pattern: pattern) else { continue }
            result = regex.stringByReplacingMatches(in: result, range: NSRange(result.startIndex..., in: result), withTemplate: template)
        }
        return result
    }

    private static func section(_ report: inout String, _ title: String, _ body: () throws -> String) {
        let text: String
        do { text = try body() } catch { text = "(unavailable: \(error.localizedDescription))" }
        report += "\n===== \(title) =====\n"
        report += text.trimmingCharacters(in: .whitespacesAndNewlines) + "\n"
    }

    private static func tail(_ file: URL, _ limit: Int) throws -> String {
        let handle = try FileHandle(forReadingFrom: file)
        defer { try? handle.close() }
        let size = try handle.seekToEnd()
        let start = size > UInt64(limit) ? size - UInt64(limit) : 0
        try handle.seek(toOffset: start)
        let data = try handle.readToEnd() ?? Data()
        return (start > 0 ? "… (earlier lines omitted)\n" : "") + String(decoding: data, as: UTF8.self)
    }

    /// System parts that log every touch, request and socket; their errors are still kept.
    private static let chattySubsystems: Set<String> = [
        "com.apple.UIKit", "com.apple.WebKit", "com.apple.network", "com.apple.CFNetwork",
        "com.apple.coreaudio", "com.apple.corehaptics", "com.apple.KeyboardArbiter", "com.apple.xpc",
        "com.apple.runningboard", "com.apple.CoreAnalytics", "com.apple.BackBoard", "com.apple.RemoteTextInput",
    ]

    /// This process's own log entries from the last hour (iOS lets an app read only its own).
    private static func systemLog() throws -> String {
        let store = try OSLogStore(scope: .currentProcessIdentifier)
        let since = store.position(date: Date().addingTimeInterval(-3600))
        let format = DateFormatter()
        format.dateFormat = "MM-dd HH:mm:ss.SSS"
        var lines: [String] = []
        var last: String?
        var repeats = 0
        for case let entry as OSLogEntryLog in try store.getEntries(at: since) {
            // The app's own lines (the engine's output, NSLog) all; the system's only when they
            // matter. Touch dispatch, page loads and sockets filled the file before: it covered
            // the last 40 seconds and none of the app's own lines.
            let own = entry.subsystem.isEmpty || !entry.subsystem.hasPrefix("com.apple.")
            let serious = entry.level == .error || entry.level == .fault
            if !own, !serious, entry.level == .debug || Self.chattySubsystems.contains(entry.subsystem) { continue }
            let message = entry.composedMessage
            if message == last { repeats += 1; continue }
            if repeats > 0 { lines.append("    (the line above repeated \(repeats) more times)"); repeats = 0 }
            last = message
            lines.append("\(format.string(from: entry.date)) \(entry.subsystem.isEmpty ? entry.process : entry.subsystem): \(message)")
        }
        if repeats > 0 { lines.append("    (the line above repeated \(repeats) more times)") }
        // The most recent lines that fit.
        var size = 0
        var first = lines.count
        while first > 0, size + lines[first - 1].utf8.count + 1 <= systemLogBytes {
            first -= 1
            size += lines[first].utf8.count + 1
        }
        if lines.isEmpty { return "No log lines." }
        return (first > 0 ? "… (earlier lines omitted)\n" : "") + lines[first...].joined(separator: "\n")
    }

    private static func stamp(_ pattern: String) -> String {
        let format = DateFormatter()
        format.locale = Locale(identifier: "en_US_POSIX")
        format.dateFormat = pattern
        return format.string(from: Date())
    }
}

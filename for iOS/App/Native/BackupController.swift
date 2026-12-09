import UIKit
import UniformTypeIdentifiers

/// Backup and restore from Settings (Android: BackupController, same events and archive). The
/// engine writes and checks the archive (it owns the databases); this side adds the app's own
/// settings, lets the user pick where the file goes or comes from, and restarts the engine after a
/// restore. API keys are never part of a backup. With a passphrase the zip is locked
/// (BackupCrypto, the Android format). Progress reaches the page as `agent-backup` events.
///
/// The engine only stages a restore until this side confirms it (mobile_backup.CONFIRMED_MARKER).
final class BackupController: NSObject, UIDocumentPickerDelegate {
    static let shared = BackupController()

    weak var main: MainViewController?
    private let work = DispatchQueue(label: "backup")
    /// The archive in the save sheet (main queue only).
    private var saving: URL?
    /// A locked backup waiting for its passphrase (`work` queue only).
    private var pendingLocked: URL?

    /// mobile_management._app_file reads and writes backups only under <app>/cache.
    private static var cacheDir: URL {
        AppPaths.filesDir.deletingLastPathComponent().appendingPathComponent("cache", isDirectory: true)
    }

    private static var staging: URL { AppPaths.file("restore-staging") }
    private static let providerPreferences = "agent-workspace-provider"
    private static let profilePreferences = "agent-workspace-provider-profiles"
    private static let profilesKey = "provider_profiles"
    /// Apps an Android backup blocked the agent from: kept so a later restore on Android keeps them.
    private static let blockedAppsKey = "backup_blocked_apps"

    private func dispatch(_ detail: [String: Any]) {
        DispatchQueue.main.async { self.main?.dispatchPageEvent("agent-backup", detail: detail) }
    }

    private func failed(_ error: Error) {
        dispatch(["state": "failed", "error": error.localizedDescription])
    }

    // MARK: Create

    func create(web: String, passphrase: String) -> String {
        guard web.utf8.count <= 4 * 1024 * 1024 else { return JSON.failure("界面设置太大") }
        guard passphrase.count <= 200 else { return JSON.failure("passphrase is too long") }
        let webSettings = JSON.object(web) ?? [:]
        dispatch(["state": "creating"])
        work.async {
            do {
                let (archive, summary) = try self.makeArchive(webSettings, passphrase: passphrase)
                self.dispatch(["state": "saving", "summary": summary])
                DispatchQueue.main.async { self.presentSave(archive) }
            } catch {
                self.failed(error)
            }
        }
        return JSON.ok()
    }

    private func makeArchive(_ web: [String: Any], passphrase: String) throws -> (URL, [String: Any]) {
        let folder = Self.cacheDir.appendingPathComponent("generated-files/\(UUID().uuidString)", isDirectory: true)
        try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        let stamp = DateFormatter()
        stamp.locale = Locale(identifier: "en_US_POSIX")
        stamp.dateFormat = "yyyyMMdd-HHmm"
        let output = folder.appendingPathComponent("agent-workspace-backup-\(stamp.string(from: Date())).zip")
        let (status, started) = try HTTP.engine("POST", "/mobile/backup/create", body: [
            "output": output.path, "app_settings": Self.appSettings(), "web_settings": web,
        ])
        guard status == 202 || status == 200, let job = started.string("job_id") else {
            throw UserFacingError(started.string("error") ?? "The backup could not start")
        }
        let deadline = Date().addingTimeInterval(30 * 60)
        var summary: [String: Any] = [:]
        while true {
            Thread.sleep(forTimeInterval: 0.5)
            let query = job.addingPercentEncoding(withAllowedCharacters: .alphanumerics) ?? job
            let (code, body) = try HTTP.engine("GET", "/mobile/backup/status?job_id=\(query)")
            guard code == 200 else { throw UserFacingError(body.string("error") ?? "The backup failed") }
            if body.string("state") == "done" { summary = body; break }
            if body.string("state") == "failed" { throw UserFacingError(body.string("error") ?? "The backup failed") }
            guard Date() < deadline else { throw UserFacingError("The backup took too long") }
        }
        guard !passphrase.isEmpty else { return (output, summary) }
        let locked = output.deletingPathExtension().appendingPathExtension("awbackup")
        defer { try? FileManager.default.removeItem(at: output) }
        try BackupCrypto.encrypt(output, to: locked, passphrase: passphrase)
        let size = (try? FileManager.default.attributesOfItem(atPath: locked.path)[.size] as? NSNumber) ?? 0
        summary["size"] = size
        summary["locked"] = true
        return (locked, summary)
    }

    private func presentSave(_ archive: URL) {
        guard let main else { return }
        saving = archive
        let picker = UIDocumentPickerViewController(forExporting: [archive], asCopy: true)
        picker.delegate = self
        main.topPresenter().present(picker, animated: true)
    }

    // MARK: Restore

    func restore() -> String {
        DispatchQueue.main.async {
            guard let main = self.main else { return }
            let types = [UTType.zip, UTType(filenameExtension: "awbackup") ?? .data, .data]
            let picker = UIDocumentPickerViewController(forOpeningContentTypes: types, asCopy: true)
            picker.delegate = self
            main.topPresenter().present(picker, animated: true)
        }
        return JSON.ok()
    }

    private func received(_ source: URL) {
        dispatch(["state": "restoring"])
        work.async {
            self.pendingLocked = nil
            do {
                let folder = Self.cacheDir.appendingPathComponent("backup-restore", isDirectory: true)
                try? FileManager.default.removeItem(at: folder)
                try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
                let copy = folder.appendingPathComponent("incoming.bin")
                try FileManager.default.copyItem(at: source, to: copy)
                try? FileManager.default.removeItem(at: source)
                if BackupCrypto.isEncrypted(copy) {
                    // Locked: the page asks for the passphrase (restoreWithPassphrase).
                    self.pendingLocked = copy
                    self.dispatch(["state": "passphrase_required"])
                    return
                }
                self.finishRestore(copy)
            } catch {
                self.failed(error)
            }
        }
    }

    func restoreWithPassphrase(_ passphrase: String) -> String {
        guard !passphrase.isEmpty, passphrase.count <= 200 else { return JSON.failure("passphrase is required") }
        dispatch(["state": "restoring"])
        work.async {
            guard let locked = self.pendingLocked else {
                self.dispatch(["state": "failed", "error": "Pick the backup again"])
                return
            }
            let plain = locked.deletingLastPathComponent().appendingPathComponent("incoming.zip")
            do {
                try BackupCrypto.decrypt(locked, to: plain, passphrase: passphrase)
                self.pendingLocked = nil
                try? FileManager.default.removeItem(at: locked)
                self.finishRestore(plain)
            } catch {
                try? FileManager.default.removeItem(at: plain)
                self.dispatch(["state": error is BackupCrypto.WrongPassphrase ? "passphrase_wrong" : "failed",
                               "error": error.localizedDescription])
            }
        }
        return JSON.ok()
    }

    /// On the backup queue: the engine stages the archive, the app's settings go back, then a restart.
    private func finishRestore(_ archive: URL) {
        do {
            let (status, reply) = try HTTP.engine("POST", "/mobile/backup/restore", body: ["path": archive.path], timeout: 600)
            try? FileManager.default.removeItem(at: archive)
            guard status == 200 else { throw UserFacingError(reply.string("error") ?? "The backup could not be restored") }
            let settings = reply["settings"] as? [String: Any] ?? [:]
            let restored = Self.restoreAppSettings(settings["app"] as? [String: Any])
            try Self.confirmStaged()
            dispatch(["state": "restored", "web": settings["web"] as? [String: Any] ?? [:],
                      "skipped_settings": restored.skipped, "lowered_settings": restored.lowered])
            // A moment for the page to keep its settings, then the restart swaps the data in.
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.8) {
                EngineController.shared.restart(reason: "restoring a backup")
            }
        } catch {
            failed(error)
        }
    }

    // MARK: The app's own settings in a backup (settings/app.json)

    /// In the Android app's layout: its provider settings are strings under the same names.
    static func appSettings() -> [String: Any] {
        let provider = ProviderSettings.readStored()
        let profiles = UserDefaults.standard.string(forKey: profilesKey)
        var preferences: [String: Any] = [providerPreferences: provider]
        var types: [String: Any] = [providerPreferences: provider.mapValues { _ in "string" }]
        if let profiles {
            preferences[profilePreferences] = ["profiles": profiles]
            types[profilePreferences] = ["profiles": "string"]
        }
        let version = Bundle.main.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String ?? ""
        let blocked = UserDefaults.standard.stringArray(forKey: blockedAppsKey) ?? []
        return ["version": 1, "app_version": version, "platform": "ios", "preferences": preferences, "types": types,
                "blocked_apps": blocked.sorted()]
    }

    /// What was put back: settings left as they were (`skipped`) and risky ones set to their safe
    /// value (`lowered`: full access, plain HTTP to the local network). A backup can come from anywhere.
    static func restoreAppSettings(_ settings: [String: Any]?) -> (skipped: [String], lowered: [String]) {
        if let blocked = settings?["blocked_apps"] as? [Any] {
            // Only added to, as on Android: a restore never unblocks an app.
            let current = Set(UserDefaults.standard.stringArray(forKey: blockedAppsKey) ?? [])
            let restored = blocked.prefix(500).compactMap { $0 as? String }.filter { $0.count <= 255 && $0.contains(".") }
            UserDefaults.standard.set(Array(current.union(restored)).sorted(), forKey: blockedAppsKey)
        }
        guard let preferences = settings?["preferences"] as? [String: Any] else { return ([], []) }
        var skipped: [String] = []
        var lowered: [String] = []
        if var provider = (preferences[providerPreferences] as? [String: Any])?.compactMapValues({ value -> String? in
            if let text = value as? String { return text }
            if let number = value as? NSNumber { return number.stringValue }
            return nil
        }) {
            if provider["autonomy"] == "full_access" { provider["autonomy"] = "workspace"; lowered.append("full_access") }
            if provider["allow_lan_http"] == "true" { provider["allow_lan_http"] = "false"; lowered.append("allow_lan_http") }
            if acceptable(provider) {
                try? ProviderSettings.writeStored(provider)
            } else {
                skipped.append(providerPreferences)
            }
        }
        if let raw = (preferences[profilePreferences] as? [String: Any])?["profiles"] as? String,
           var profiles = JSON.parse(raw) as? [[String: Any]] {
            var changed = false
            for index in profiles.indices where (profiles[index]["allow_lan_http"] as? Bool) == true {
                profiles[index]["allow_lan_http"] = false
                changed = true
            }
            if changed && !lowered.contains("allow_lan_http") { lowered.append("allow_lan_http") }
            UserDefaults.standard.set(JSON.string(profiles), forKey: profilesKey)
        }
        return (skipped, lowered)
    }

    /// Whether restored provider settings pass the checks a save makes (ProviderSettings.save).
    private static func acceptable(_ values: [String: String]) -> Bool {
        let protocolName = values["protocol"] ?? "openai-compatible"
        let baseUrl = values["base_url"] ?? "https://api.openai.com/v1"
        let model = values["model"] ?? "gpt-6-sol"
        let autonomy = values["autonomy"] ?? "workspace"
        guard let lanHttp = Bool(values["allow_lan_http"] ?? "false"),
              ProviderSettings.protocols.contains(protocolName), ProviderSettings.autonomies.contains(autonomy),
              !model.trimmingCharacters(in: .whitespaces).isEmpty, model.count <= 256,
              // On-device models are not on iOS yet: a backup that used one keeps this phone's choice.
              !ProviderSettings.isEmbedded(baseUrl),
              let url = URL(string: baseUrl), let scheme = url.scheme, ["http", "https"].contains(scheme),
              let host = url.host, !host.isEmpty, url.user == nil, url.password == nil, url.query == nil, url.fragment == nil
        else { return false }
        return ProviderSettings.endpointAllowed(scheme: scheme, host: host, allowLanHttp: lanHttp)
    }

    /// From here on the next engine start swaps the backup in.
    private static func confirmStaged() throws {
        try FileManager.default.createDirectory(at: staging, withIntermediateDirectories: true)
        try Data(String(Int(Date().timeIntervalSince1970 * 1000)).utf8).write(to: staging.appendingPathComponent("CONFIRMED"))
    }

    /// A restore the app was closed in the middle of, before the engine starts: finished when it
    /// was asked for in the last 15 minutes, dropped otherwise (Android: finishInterrupted).
    static func finishInterrupted() {
        let ready = staging.appendingPathComponent("READY")
        let fileManager = FileManager.default
        guard fileManager.fileExists(atPath: ready.path),
              !fileManager.fileExists(atPath: staging.appendingPathComponent("CONFIRMED").path)
        else { return }
        let made = (try? fileManager.attributesOfItem(atPath: ready.path)[.modificationDate] as? Date) ?? .distantPast
        guard Date().timeIntervalSince(made) <= 15 * 60 else {
            try? fileManager.removeItem(at: staging)
            return
        }
        let app = (try? Data(contentsOf: staging.appendingPathComponent("settings/app.json")))
            .flatMap { try? JSONSerialization.jsonObject(with: $0) as? [String: Any] }
        _ = restoreAppSettings(app)
        try? confirmStaged()
    }

    // MARK: UIDocumentPickerDelegate

    func documentPicker(_ controller: UIDocumentPickerViewController, didPickDocumentsAt urls: [URL]) {
        if let archive = saving {
            saving = nil
            let size = (try? FileManager.default.attributesOfItem(atPath: archive.path)[.size] as? NSNumber) ?? 0
            try? FileManager.default.removeItem(at: archive.deletingLastPathComponent())
            dispatch(["state": "saved", "size": size])
        } else if let source = urls.first {
            received(source)
        }
    }

    func documentPickerWasCancelled(_ controller: UIDocumentPickerViewController) {
        if let archive = saving {
            saving = nil
            try? FileManager.default.removeItem(at: archive.deletingLastPathComponent())
        }
        dispatch(["state": "cancelled"])
    }
}

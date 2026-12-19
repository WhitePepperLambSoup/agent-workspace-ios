import CryptoKit
import Foundation
import UIKit

/// Conversations kept the same on the user's iPhone and iPad through iCloud: the switch, the app's
/// iCloud container and what iCloud downloads for it. The engine reads and writes the conversation
/// files (ios_adapter/cloud_sync.py); this side finds the folder, keeps iCloud downloading what the
/// other devices wrote, and tells the engine and the page when something came.
///
/// Only the App Store and TestFlight builds carry the iCloud entitlement (scripts/store.entitlements):
/// in an IPA signed at home there is no container, and the page says so.
final class CloudSync: NSObject {
    static let shared = CloudSync()

    private static let enabledKey = "agent-cloud-sync-enabled-v1"
    private static let identityKey = "agent-cloud-sync-identity-v1"
    private static let pausedKey = "agent-cloud-sync-paused-v1"
    private static let reportKey = "agent-cloud-sync-report-v1"
    /// Folder of the engine's files in the container (cloud_sync.FOLDER).
    static let folderName = "conversations-v1"

    private let defaults = UserDefaults.standard
    private let lock = NSLock()
    private var container: URL?
    private var lookedUp = false
    private var looking = false
    private var query: NSMetadataQuery?
    private var lastNudge = Date.distantPast
    private var report: [String: Any] = [:]
    private var device: (name: String, kind: String) = ("", "")

    static func register(_ registry: NativeRegistry) {
        _ = shared // made here, on the main queue: the engine calls from its own threads
        registry.register("CloudSync", [
            "status": { _ in shared.engineStatus() },
            "report": { args in shared.keep(args.optionalString(0) ?? "{}"); return nil },
            "changed": { args in shared.changed(args.optionalString(0) ?? "{}"); return nil },
            "download": { args in shared.download(args.optionalString(0) ?? "[]"); return nil },
        ])
    }

    private override init() {
        super.init()
        let idiom = UIDevice.current.userInterfaceIdiom
        device = (UIDevice.current.model, idiom == .pad ? "ipad" : idiom == .phone ? "iphone" : "other")
        if let text = defaults.string(forKey: Self.reportKey), let value = JSON.object(text) { report = value }
        NotificationCenter.default.addObserver(self, selector: #selector(identityChanged),
                                               name: .NSUbiquityIdentityDidChange, object: nil)
        checkAccount()
        if enabled { lookUp() }
    }

    var enabled: Bool { defaults.bool(forKey: Self.enabledKey) }

    // MARK: The engine

    /// Whether to sync, and where: the engine asks before every round.
    func engineStatus() -> [String: Any] {
        checkAccount()
        lock.lock()
        let url = container, looked = lookedUp, device = self.device
        lock.unlock()
        var result: [String: Any] = ["enabled": false, "device": device.name, "kind": device.kind]
        if !enabled {
            result["reason"] = defaults.string(forKey: Self.pausedKey) ?? "off"
        } else if FileManager.default.ubiquityIdentityToken == nil {
            result["reason"] = "no_account"
        } else if let url {
            result["enabled"] = true
            result["folder"] = AppPaths.realPath(url.path) ?? url.path
        } else {
            result["reason"] = looked ? "no_container" : "looking"
            if !looked { lookUp() }
        }
        return result
    }

    private func keep(_ text: String) {
        guard text.utf8.count <= 64 * 1024, let value = JSON.object(text) else { return }
        lock.lock()
        report = value
        lock.unlock()
        defaults.set(text, forKey: Self.reportKey)
    }

    /// Conversations the engine added to or changed: the page reads them again.
    private func changed(_ text: String) {
        let ids = (JSON.object(text)?["session_ids"] as? [String] ?? []).filter { $0.count <= 100 }
        DispatchQueue.main.async {
            NotificationCenter.default.post(name: .conversationsSynced, object: nil, userInfo: ["session_ids": ids])
        }
    }

    /// Files the engine found not yet downloaded (".name.json.icloud" beside where they belong).
    private func download(_ text: String) {
        lock.lock()
        let url = container
        lock.unlock()
        guard let url, let paths = JSON.parse(text) as? [String] else { return }
        let roots = [url.path, AppPaths.realPath(url.path) ?? url.path].map { $0.hasSuffix("/") ? $0 : $0 + "/" }
        for path in paths.prefix(200) {
            let placeholder = URL(fileURLWithPath: path)
            let name = placeholder.lastPathComponent
            guard roots.contains(where: { path.hasPrefix($0) }), !path.contains("/../"),
                  name.hasPrefix("."), name.hasSuffix(".icloud") else { continue }
            let real = placeholder.deletingLastPathComponent()
                .appendingPathComponent(String(name.dropFirst().dropLast(".icloud".count)))
            try? FileManager.default.startDownloadingUbiquitousItem(at: real)
        }
    }

    private func nudgeEngine(force: Bool) {
        lock.lock()
        let now = Date()
        let due = force || now.timeIntervalSince(lastNudge) > 3
        if due { lastNudge = now }
        lock.unlock()
        if due, PythonEngine.isRunning() { PythonEngine.postEvent("engine.cloud_sync", payload: "null") }
    }

    // MARK: The page (备份与恢复 → iCloud 同步, ios-bridge.js)

    func pageStatus() -> String {
        var status = engineStatus()
        status.removeValue(forKey: "folder")
        status["on"] = enabled
        lock.lock()
        status["report"] = report
        lock.unlock()
        return JSON.string(status)
    }

    func setEnabled(_ on: Bool) -> String {
        defaults.set(on, forKey: Self.enabledKey)
        defaults.removeObject(forKey: Self.pausedKey)
        if on {
            defaults.set(Self.identity(), forKey: Self.identityKey)
            lookUp()
        } else {
            DispatchQueue.main.async { self.stopQuery() }
        }
        nudgeEngine(force: true)
        return pageStatus()
    }

    // MARK: The iCloud account

    /// A short fingerprint of the signed-in iCloud account, never the account itself.
    private static func identity() -> String? {
        guard let token = FileManager.default.ubiquityIdentityToken,
              let data = try? NSKeyedArchiver.archivedData(withRootObject: token, requiringSecureCoding: false) else { return nil }
        return SHA256.hash(data: data).prefix(16).map { String(format: "%02x", $0) }.joined()
    }

    /// Signed in with another Apple Account than when sync was turned on: this device's
    /// conversations are not sent to it until the user turns sync on again.
    private func checkAccount() {
        guard enabled, let saved = defaults.string(forKey: Self.identityKey), let current = Self.identity(),
              current != saved else { return }
        defaults.set(false, forKey: Self.enabledKey)
        defaults.set("account_changed", forKey: Self.pausedKey)
        DispatchQueue.main.async { self.stopQuery() }
    }

    @objc private func identityChanged() {
        checkAccount()
        lock.lock()
        lookedUp = false
        container = nil
        lock.unlock()
        DispatchQueue.main.async { self.stopQuery() }
        if enabled { lookUp() }
        nudgeEngine(force: true)
    }

    // MARK: The container and its downloads

    /// The container lookup may take a while (Apple's documentation: never on the main queue).
    private func lookUp() {
        lock.lock()
        if looking {
            lock.unlock()
            return
        }
        looking = true
        lock.unlock()
        DispatchQueue.global(qos: .utility).async {
            let url = FileManager.default.url(forUbiquityContainerIdentifier: nil)
            if let url {
                try? FileManager.default.createDirectory(at: url.appendingPathComponent(Self.folderName),
                                                         withIntermediateDirectories: true)
            }
            self.lock.lock()
            self.container = url
            self.lookedUp = true
            self.looking = false
            self.lock.unlock()
            print("[cloud-sync] container \(url == nil ? "unavailable" : "found")")
            DispatchQueue.main.async {
                if url != nil, self.enabled { self.startQuery() }
                self.nudgeEngine(force: true)
            }
        }
    }

    /// Watches the container while the app runs: what another device wrote is downloaded as soon
    /// as iCloud lists it, and the engine looks at once.
    private func startQuery() {
        guard query == nil else { return }
        let query = NSMetadataQuery()
        query.searchScopes = [NSMetadataQueryUbiquitousDataScope]
        query.predicate = NSPredicate(format: "%K LIKE %@", NSMetadataItemFSNameKey, "*.json")
        let center = NotificationCenter.default
        center.addObserver(self, selector: #selector(queryChanged), name: .NSMetadataQueryDidFinishGathering, object: query)
        center.addObserver(self, selector: #selector(queryChanged), name: .NSMetadataQueryDidUpdate, object: query)
        self.query = query
        query.start()
    }

    private func stopQuery() {
        guard let query else { return }
        query.stop()
        NotificationCenter.default.removeObserver(self, name: .NSMetadataQueryDidFinishGathering, object: query)
        NotificationCenter.default.removeObserver(self, name: .NSMetadataQueryDidUpdate, object: query)
        self.query = nil
    }

    @objc private func queryChanged(_ note: Notification) {
        guard let query else { return }
        query.disableUpdates()
        for index in 0..<query.resultCount {
            guard let item = query.result(at: index) as? NSMetadataItem,
                  let url = item.value(forAttribute: NSMetadataItemURLKey) as? URL else { continue }
            let state = item.value(forAttribute: NSMetadataUbiquitousItemDownloadingStatusKey) as? String
            if state != NSMetadataUbiquitousItemDownloadingStatusCurrent {
                try? FileManager.default.startDownloadingUbiquitousItem(at: url)
            }
        }
        query.enableUpdates()
        nudgeEngine(force: false)
    }

    // MARK: Self-check

    /// What the self-check records: whether sync can run here and, when it is on, that the folder
    /// takes a file (written and removed again at once).
    func check() throws -> [String: Any] {
        var status = engineStatus()
        let folder = status.removeValue(forKey: "folder") as? String
        lock.lock()
        status["report"] = report
        lock.unlock()
        guard let folder else {
            status["skipped"] = "sync is off or iCloud is not available here"
            return status
        }
        let probe = URL(fileURLWithPath: folder).appendingPathComponent(Self.folderName)
            .appendingPathComponent(".probe-\(UUID().uuidString).nosync")
        try Data("probe".utf8).write(to: probe)
        try FileManager.default.removeItem(at: probe)
        status["folder_writable"] = true
        return status
    }
}

extension Notification.Name {
    static let conversationsSynced = Notification.Name("AgentWorkspaceConversationsSynced")
}

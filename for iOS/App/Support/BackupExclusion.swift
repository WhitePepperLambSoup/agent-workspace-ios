import Foundation

/// Keeps what can be downloaded or made again out of iCloud and computer backups (Apple's data
/// storage rules): on-device models are gigabytes, and a backup full of them fills the user's
/// iCloud. Conversations, settings and the workspace stay in the backup. Excluding a folder
/// excludes everything put in it later, so this runs at launch and again once the engine (which
/// creates some of these folders) is up.
enum BackupExclusion {
    static var folders: [URL] {
        [
            AppPaths.dataDir.appendingPathComponent("local-models", isDirectory: true),  // LocalModels
            AppPaths.filesDir.appendingPathComponent("tmp", isDirectory: true),  // the engine's scratch
            AppPaths.file("provider-models"),  // model lists cached per service (ProviderCatalog)
            AppPaths.file("restore-staging"),  // a backup being restored (BackupController)
            AppPaths.diagnosticsDir,
        ]
    }

    static func apply() {
        for folder in folders {
            try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
            var url = folder
            var values = URLResourceValues()
            values.isExcludedFromBackup = true
            try? url.setResourceValues(values)
        }
    }

    /// For the self-check and diagnostics: each folder and whether backups skip it.
    static func status() -> [[String: Any]] {
        folders.map { folder in
            let excluded = (try? folder.resourceValues(forKeys: [.isExcludedFromBackupKey]))?.isExcludedFromBackup
            return ["folder": folder.lastPathComponent, "excluded": excluded ?? false]
        }
    }
}

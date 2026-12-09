import Foundation

/// Where the app keeps its data. `filesDir` plays the part of Android's `Context.filesDir`: the
/// engine creates `home`, `agent-data`, `workspace` and `tmp` in it (mobile_embedded.py).
enum AppPaths {
    static let filesDir: URL = {
        let base = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        let url = base.appendingPathComponent("AgentWorkspace", isDirectory: true)
        try? FileManager.default.createDirectory(at: url, withIntermediateDirectories: true)
        return url
    }()

    static var diagnosticsDir: URL {
        let url = filesDir.appendingPathComponent("diagnostics", isDirectory: true)
        try? FileManager.default.createDirectory(at: url, withIntermediateDirectories: true)
        return url
    }

    static var serveToken: URL { filesDir.appendingPathComponent("serve.token") }
    static var servePort: URL { filesDir.appendingPathComponent("serve.port") }
    static var dataDir: URL { filesDir.appendingPathComponent("agent-data", isDirectory: true) }
    static var workspaceDir: URL { filesDir.appendingPathComponent("workspace", isDirectory: true) }

    static func file(_ name: String) -> URL { filesDir.appendingPathComponent(name) }

    /// Writes `data` through a temporary file and a rename, so readers never see half of it.
    static func writeAtomically(_ data: Data, to url: URL) throws {
        try data.write(to: url, options: [.atomic])
    }
}

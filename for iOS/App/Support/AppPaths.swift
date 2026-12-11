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

    /// The path as the kernel resolves it (realpath: "/private/var/mobile/…" on a device), or nil
    /// when nothing is there. Foundation's resolvingSymlinksInPath and standardizedFileURL drop the
    /// "/private", while the engine (Python's Path.resolve) and the folder walks keep it, and the
    /// engine's path checks refuse "/var/…" because /var is a link. Paths that go to the engine, or
    /// are compared with paths from it, use this.
    static func realPath(_ path: String) -> String? {
        guard let pointer = realpath(path, nil) else { return nil }
        defer { free(pointer) }
        return String(cString: pointer)
    }

    /// Writes `data` through a temporary file and a rename, so readers never see half of it.
    static func writeAtomically(_ data: Data, to url: URL) throws {
        try data.write(to: url, options: [.atomic])
    }
}

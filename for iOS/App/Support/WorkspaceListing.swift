import Foundation

/// Workspace paths for run_python's sandbox (PythonSandbox.swift): what is copied in, and whether a
/// path the worker names stays in the workspace. Foundation only, so CI checks it on the Mac
/// (scripts/check_workspace_listing.swift), whose /var is a link to /private/var as on the phone.
enum WorkspaceListing {
    // Copied in per run: files up to 32 MB, 128 MB and 5000 files in all.
    static let fileLimit: Int64 = 32 * 1024 * 1024
    static let totalLimit: Int64 = 128 * 1024 * 1024
    static let entryLimit = 5000
    static let skippedFolders: Set<String> = ["node_modules", "__pycache__", "venv"]

    /// The workspace folder as a real path, or nil when it is not a folder. The engine sends
    /// "/private/var/mobile/…" (Python's Path.resolve); Foundation's resolvingSymlinksInPath turns
    /// that into "/var/mobile/…", while the folder walk reports "/private/var/…" again, so no file
    /// matched the root and nothing was copied in.
    static func root(_ path: String) -> URL? {
        var isDirectory: ObjCBool = false
        guard let real = AppPaths.realPath(path),
              FileManager.default.fileExists(atPath: real, isDirectory: &isDirectory), isDirectory.boolValue
        else { return nil }
        return URL(fileURLWithPath: real, isDirectory: true)
    }

    /// A path under `root` (from `root(_:)`) that the worker names, or nil when it is absolute,
    /// climbs out with "..", or leads out of the workspace through a link, also one in a folder on
    /// the way to a file not written yet.
    static func contained(_ root: URL, _ relative: String) -> URL? {
        let segments = relative.split(separator: "/").filter { $0 != "." }.map(String.init)
        guard !relative.hasPrefix("/"), !segments.isEmpty, !segments.contains("..") else { return nil }
        let base = root.path.hasSuffix("/") ? root.path : root.path + "/"
        let candidate = base + segments.joined(separator: "/")
        // The deepest part that is there, as the kernel resolves it, and the rest as named.
        var existing = candidate
        var rest: [String] = []
        var resolved: String?
        while true {
            if let real = AppPaths.realPath(existing) {
                resolved = ([real] + rest.reversed()).joined(separator: "/")
                break
            }
            guard existing.count > base.count else { break }
            rest.append((existing as NSString).lastPathComponent)
            existing = (existing as NSString).deletingLastPathComponent
        }
        guard let whole = resolved, whole.hasPrefix(base) else { return nil }
        return URL(fileURLWithPath: candidate)
    }

    /// What is copied in: [path, size, mtime ms] per file and [path, -1, 0] per folder; shallow files
    /// first, within the limits above. Links, hidden folders (.git and the like), node_modules and
    /// __pycache__ stay out.
    static func listing(_ root: URL) -> (entries: [[Any]], leftOut: [String]) {
        let keys: [URLResourceKey] = [.isDirectoryKey, .isRegularFileKey, .isSymbolicLinkKey, .fileSizeKey, .contentModificationDateKey]
        guard let walker = FileManager.default.enumerator(at: root, includingPropertiesForKeys: keys, options: [], errorHandler: { _, _ in true }) else {
            return ([], [])
        }
        var files: [(path: String, depth: Int, size: Int64, mtime: Int64)] = []
        var folders: [[Any]] = []
        var leftOut: [String] = []
        // The walk may name the folder either way ("/private/var/…" or "/var/…").
        let bases = Self.spellings(of: root.path)
        for case let url as URL in walker {
            guard files.count + folders.count < entryLimit * 2 else {
                leftOut.append("(more files)")
                break
            }
            guard let base = bases.first(where: { url.path.hasPrefix($0) }) else { continue }
            let values = try? url.resourceValues(forKeys: Set(keys))
            let name = url.lastPathComponent
            let path = String(url.path.dropFirst(base.count))
            if values?.isSymbolicLink == true { continue }
            if values?.isDirectory == true {
                if name.hasPrefix(".") || skippedFolders.contains(name) {
                    walker.skipDescendants()
                    continue
                }
                folders.append([path, -1, 0])
                continue
            }
            guard values?.isRegularFile == true, !name.hasSuffix(".icloud") else { continue }
            let size = Int64(values?.fileSize ?? 0)
            let mtime = Int64(((values?.contentModificationDate ?? Date()).timeIntervalSince1970 * 1000).rounded())
            files.append((path, path.split(separator: "/").count, size, mtime))
        }
        files.sort { $0.depth != $1.depth ? $0.depth < $1.depth : $0.path < $1.path }
        var entries = folders
        var total: Int64 = 0
        var count = 0
        for file in files {
            if file.size > fileLimit || total + file.size > totalLimit || count >= entryLimit {
                leftOut.append(file.path)
                continue
            }
            total += file.size
            count += 1
            entries.append([file.path, file.size, file.mtime])
        }
        return (entries, leftOut)
    }

    /// The folder's path with a trailing slash, with and without "/private".
    private static func spellings(of path: String) -> [String] {
        let base = path.hasSuffix("/") ? path : path + "/"
        if base.hasPrefix("/private/") { return [base, String(base.dropFirst("/private".count))] }
        return [base, "/private" + base]
    }
}

import Foundation

/// What the share extension (ShareExtension/) leaves in the App Group for the app: one folder per
/// share under share-handoff/, holding the shared files and item.json (their names, and any text
/// or link). The app takes them when it next comes to the front (App/Native/ShareInbox.swift):
/// files into the attachment inbox, text and links into the message box. Foundation only, so the
/// extension can build it on its own.
enum ShareHandoff {
    struct Item: Codable {
        var created: Double
        var files: [String]
        var text: String?
    }

    private static let defaultGroup = "group.io.github.whitepepperlambsoup.agentworkspace"
    private static let folderName = "share-handoff"
    private static let itemName = "item.json"

    /// The App Group container, as WidgetStore finds it; nil without one (the plain IPA).
    static let container: URL? = {
        // AltStore and SideStore give app groups a name of the signing team's and list it here.
        var groups = (Bundle.main.object(forInfoDictionaryKey: "ALTAppGroups") as? [String]) ?? []
        groups.append(defaultGroup)
        for group in groups {
            if let url = FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: group) { return url }
        }
        return nil
    }()

    static var root: URL? { container?.appendingPathComponent(folderName, isDirectory: true) }

    // MARK: The extension

    /// A new folder for one share; its item.json is written last, so the app never takes half of one.
    static func newFolder() throws -> URL {
        guard let root else { throw CocoaError(.fileNoSuchFile) }
        let folder = root.appendingPathComponent(UUID().uuidString.lowercased(), isDirectory: true)
        try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        return folder
    }

    static func finish(_ folder: URL, files: [String], text: String?) throws {
        let item = Item(created: Date().timeIntervalSince1970, files: files, text: text)
        try JSONEncoder().encode(item).write(to: folder.appendingPathComponent(itemName), options: .atomic)
    }

    /// A name that stays inside the folder: no path separators, not hidden, at most 120 characters.
    static func safeName(_ raw: String, fallback: String) -> String {
        var name = raw.replacingOccurrences(of: "/", with: "_").replacingOccurrences(of: ":", with: "_")
            .trimmingCharacters(in: .whitespacesAndNewlines)
        while name.hasPrefix(".") { name.removeFirst() }
        if name.isEmpty || name == itemName { name = fallback }
        if name.count > 120 {
            let ext = (name as NSString).pathExtension
            let stem = String((name as NSString).deletingPathExtension.prefix(ext.isEmpty ? 120 : 110))
            name = ext.isEmpty ? stem : "\(stem).\(ext)"
        }
        return name
    }

    // MARK: The app

    /// Finished shares, oldest first. A folder without item.json a day after it was made was left
    /// by an extension that stopped; it is removed.
    static func pending() -> [(folder: URL, item: Item)] {
        guard let root else { return [] }
        let folders = (try? FileManager.default.contentsOfDirectory(at: root, includingPropertiesForKeys: [.creationDateKey])) ?? []
        var found: [(folder: URL, item: Item)] = []
        for folder in folders {
            let file = folder.appendingPathComponent(itemName)
            if let data = try? Data(contentsOf: file), let item = try? JSONDecoder().decode(Item.self, from: data) {
                found.append((folder: folder, item: item))
            } else {
                let made = (try? folder.resourceValues(forKeys: [.creationDateKey]).creationDate) ?? .distantPast
                if made < Date().addingTimeInterval(-24 * 3600) { try? FileManager.default.removeItem(at: folder) }
            }
        }
        return found.sorted { $0.item.created < $1.item.created }
    }

    static func remove(_ folder: URL) {
        try? FileManager.default.removeItem(at: folder)
    }
}

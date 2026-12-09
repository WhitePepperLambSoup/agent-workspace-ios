import UIKit
import UniformTypeIdentifiers

/// Workspaces the Files app can see (Android: WorkspaceDocumentsAccess, pickWorkspaceFolder): a
/// suggested folder under On My iPhone › Agent Workspace (this app's Documents), or any folder the
/// user picks in Files, iCloud Drive included. A picked folder stays reachable through a bookmark
/// whose access is taken again at every launch, before the engine starts. The default workspace
/// stays inside the app.
enum WorkspaceFolders {
    private static let bookmarksKey = "agent-workspace.folder-bookmarks"
    private static let maxBookmarks = 30
    // Main queue only.
    private static var reached: [URL] = []
    private static var picker: FolderPick?

    static var documents: URL {
        FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]
    }

    /// At launch, before the engine starts.
    static func restoreAccess() {
        let stored = UserDefaults.standard.array(forKey: bookmarksKey) as? [Data] ?? []
        var kept: [Data] = []
        for data in stored {
            var stale = false
            // A folder that was deleted or whose drive is gone is forgotten.
            guard let url = try? URL(resolvingBookmarkData: data, options: [], relativeTo: nil, bookmarkDataIsStale: &stale) else { continue }
            if url.startAccessingSecurityScopedResource() { reached.append(url) }
            kept.append(stale ? ((try? url.bookmarkData(options: [], includingResourceValuesForKeys: nil, relativeTo: nil)) ?? data) : data)
        }
        UserDefaults.standard.set(kept, forKey: bookmarksKey)
    }

    /// A new folder under On My iPhone › Agent Workspace for the form (not created yet).
    static func recommended(_ name: String) -> String {
        let trimmed = name.trimmingCharacters(in: .whitespacesAndNewlines)
        let folder = ShareInbox.safeName(trimmed.isEmpty ? UiText.of("项目", "Project") : trimmed)
        return JSON.ok(["path": documents.appendingPathComponent(folder, isDirectory: true).path])
    }

    /// Lets the user choose a folder in Files; the page gets agent-workspace-folder-selected.
    static func pick(from main: MainViewController) {
        guard picker == nil else { return }
        let pick = FolderPick { [weak main] url in
            WorkspaceFolders.picker = nil
            guard let url else {
                main?.dispatchPageEvent("agent-workspace-folder-selected", detail: [String: Any]())
                return
            }
            main?.dispatchPageEvent("agent-workspace-folder-selected", detail: WorkspaceFolders.remember(url))
        }
        picker = pick
        let controller = UIDocumentPickerViewController(forOpeningContentTypes: [.folder])
        controller.delegate = pick
        main.topPresenter().present(controller, animated: true)
        controller.presentationController?.delegate = pick
    }

    private static func remember(_ url: URL) -> [String: Any] {
        guard url.startAccessingSecurityScopedResource() else {
            return ["ok": false, "error": UiText.of("无法访问这个文件夹", "This folder cannot be opened")]
        }
        do {
            let bookmark = try url.bookmarkData(options: [], includingResourceValuesForKeys: nil, relativeTo: nil)
            var stored = UserDefaults.standard.array(forKey: bookmarksKey) as? [Data] ?? []
            stored.append(bookmark)
            UserDefaults.standard.set(Array(stored.suffix(maxBookmarks)), forKey: bookmarksKey)
            reached.append(url)
            return ["ok": true, "path": url.path]
        } catch {
            url.stopAccessingSecurityScopedResource()
            return ["ok": false, "error": UiText.of("无法记住这个文件夹：", "This folder cannot be remembered: ") + error.localizedDescription]
        }
    }

    /// Opens the workspace in the Files app; one inside the app is not visible there.
    static func open(_ workspaceId: String) -> String {
        let listed: (Int, [String: Any])
        do { listed = try HTTP.engine("GET", "/mobile/workspaces") } catch { return JSON.failure(UiText.of("引擎尚未就绪", "The engine is not ready")) }
        guard let workspace = (listed.1["workspaces"] as? [[String: Any]])?.first(where: { $0["id"] as? String == workspaceId }),
              let path = workspace["path"] as? String
        else { return JSON.failure(UiText.of("找不到这个工作区", "This workspace was not found")) }
        func plain(_ value: String) -> String { value.hasPrefix("/private/") ? String(value.dropFirst("/private".count)) : value }
        let inside = plain(AppPaths.filesDir.resolvingSymlinksInPath().path)
        let target = plain(URL(fileURLWithPath: path).resolvingSymlinksInPath().path)
        if target == inside || target.hasPrefix(inside + "/") {
            return JSON.failure(UiText.of("这个工作区在应用内部，「文件」App 看不到。新建工作区时点「放到「文件」App 里」或选一个文件夹。",
                                          "This workspace is inside the app, where the Files app cannot see it. Create a workspace in the Files app instead."))
        }
        guard let encoded = target.addingPercentEncoding(withAllowedCharacters: .urlPathAllowed),
              let url = URL(string: "shareddocuments://" + encoded)
        else { return JSON.failure(UiText.of("无法打开「文件」App", "The Files app could not be opened")) }
        DispatchQueue.main.async {
            UIApplication.shared.open(url) { opened in
                if !opened { ShareInbox.shared.main?.showToast(UiText.of("无法打开「文件」App", "The Files app could not be opened")) }
            }
        }
        return JSON.ok()
    }
}

/// The folder picker's delegate, alive until the user chose or dismissed it.
private final class FolderPick: NSObject, UIDocumentPickerDelegate, UIAdaptivePresentationControllerDelegate {
    private var done: ((URL?) -> Void)?

    init(_ done: @escaping (URL?) -> Void) {
        self.done = done
    }

    private func finish(_ url: URL?) {
        guard let done else { return }
        self.done = nil
        DispatchQueue.main.async { done(url) }
    }

    func documentPicker(_ controller: UIDocumentPickerViewController, didPickDocumentsAt urls: [URL]) { finish(urls.first) }
    func documentPickerWasCancelled(_ controller: UIDocumentPickerViewController) { finish(nil) }
    func presentationControllerDidDismiss(_ presentationController: UIPresentationController) { finish(nil) }
}

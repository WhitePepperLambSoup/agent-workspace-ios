import CryptoKit
import QuickLook
import UIKit

/// Opens, shares and saves workspace files for the page (Android: WorkspaceFileActionController).
///
/// The file is downloaded from the engine (`/mobile/workspace/download`) into a private cache, checked
/// against the digest the page listed, and handed to Quick Look, the share sheet or the Files
/// export picker. The outcome reaches the page as an `agent-workspace-file-action` event.
final class WorkspaceFiles: NSObject {
    struct Request {
        let requestId: String
        let action: String
        let path: String
        let sha256: String?
        let workspaceId: String?

        var filename: String { String(path.split(separator: "/").last ?? "file") }

        func result(_ ok: Bool, error: String? = nil, cancelled: Bool = false) -> [String: Any] {
            var value: [String: Any] = ["request_id": requestId, "ok": ok, "action": action, "path": path]
            if let workspaceId { value["workspace_id"] = workspaceId }
            if let error { value["error"] = error }
            if cancelled { value["cancelled"] = true }
            return value
        }
    }

    private struct Cached {
        let url: URL
        var folder: URL { url.deletingLastPathComponent() }
    }

    weak var controller: MainViewController?
    private let lock = NSLock()
    private var running: Set<String> = []
    private var pickerBusy = false
    private var preview: (request: Request, file: Cached)?
    private var saving: (request: Request, file: Cached)?

    private static let fields: Set<String> = ["request_id", "action", "path", "sha256", "mime_type", "workspace_id"]
    private static let privateSegments: Set<String> = [".agent", ".agent-workspace", ".git", "uploads"]
    private static let cacheRoot: URL = {
        let base = FileManager.default.urls(for: .cachesDirectory, in: .userDomainMask)[0]
        return base.appendingPathComponent("workspace-files", isDirectory: true)
    }()

    static func parse(_ json: String) throws -> Request {
        guard json.utf8.count <= 8192 else { throw UserFacingError("The file action request is too large") }
        guard let payload = JSON.object(json) else { throw UserFacingError("The file action request must be JSON") }
        guard Set(payload.keys).isSubset(of: fields) else { throw UserFacingError("Unsupported file action fields") }
        func matches(_ text: String, _ pattern: String) -> Bool {
            text.range(of: "^\(pattern)$", options: .regularExpression) != nil
        }
        guard let requestId = payload.string("request_id"), matches(requestId, "[A-Za-z0-9._:-]{1,128}") else {
            throw UserFacingError("Invalid file action request_id")
        }
        guard let action = payload.string("action"), ["open", "share", "save", "home_tool"].contains(action) else {
            throw UserFacingError("Unsupported file action")
        }
        guard action != "home_tool" else {
            throw UserFacingError(UiText.of("iOS 版不能把网页放到主屏幕", "Home-screen tools are not available on iOS"))
        }
        var workspaceId: String?
        if let value = payload["workspace_id"], !(value is NSNull) {
            guard let text = value as? String, matches(text, "[A-Za-z0-9._:-]{1,128}") else { throw UserFacingError("Invalid workspace_id") }
            workspaceId = text
        }
        guard let path = payload.string("path"), !path.trimmingCharacters(in: .whitespaces).isEmpty, path.count <= 2048,
              !path.hasPrefix("/") else {
            throw UserFacingError("A relative workspace file path is required")
        }
        guard !path.unicodeScalars.contains(where: { CharacterSet.controlCharacters.contains($0) || $0 == "\\" || $0 == ":" }) else {
            throw UserFacingError("Invalid workspace file path")
        }
        let segments = path.split(separator: "/", omittingEmptySubsequences: false).map(String.init)
        guard segments.allSatisfy({ !$0.isEmpty && $0 != "." && $0 != ".." && !privateSegments.contains($0.lowercased()) }) else {
            throw UserFacingError("The file path cannot access private or parent directories")
        }
        var sha: String?
        if let value = payload["sha256"], !(value is NSNull) {
            guard let text = value as? String, matches(text, "[a-fA-F0-9]{64}") else { throw UserFacingError("Invalid file SHA-256 digest") }
            sha = text.lowercased()
        }
        return Request(requestId: requestId, action: action, path: path, sha256: sha, workspaceId: workspaceId)
    }

    /// The bridge call: starts the action and answers at once; the outcome comes as an event.
    func queue(_ json: String) -> String {
        let request: Request
        do { request = try Self.parse(json) } catch { return JSON.failure(error.localizedDescription) }
        lock.lock()
        defer { lock.unlock() }
        if running.contains(request.requestId) { return JSON.failure("This file request is already running") }
        if pickerBusy { return JSON.failure("Finish the current system file action before starting another") }
        if running.count >= 4 { return JSON.failure("Several file actions are running; wait for one to finish") }
        running.insert(request.requestId)
        pickerBusy = true
        DispatchQueue.global(qos: .userInitiated).async { self.run(request) }
        return JSON.ok()
    }

    private func run(_ request: Request) {
        let file: Cached
        do {
            file = try download(request)
        } catch {
            finish(request, request.result(false, error: error.localizedDescription), discard: nil)
            return
        }
        DispatchQueue.main.async {
            guard let controller = self.controller else {
                self.finish(request, request.result(false, error: "The workspace page is not open"), discard: file)
                return
            }
            switch request.action {
            case "open": self.present(request, file, from: controller)
            case "share": self.share(request, file, from: controller)
            default: self.save(request, file, from: controller)
            }
        }
    }

    // MARK: Download

    private func download(_ request: Request) throws -> Cached {
        guard let base = EngineController.shared.baseURL, let token = EngineController.shared.token,
              var components = URLComponents(string: base + "/mobile/workspace/download")
        else { throw UserFacingError("The local engine is not ready; try again when it is running") }
        var query = [URLQueryItem(name: "path", value: request.path)]
        if let sha = request.sha256 { query.append(URLQueryItem(name: "sha256", value: sha)) }
        if let workspaceId = request.workspaceId { query.append(URLQueryItem(name: "workspace_id", value: workspaceId)) }
        components.queryItems = query
        // "+" is a space to the server's query parser.
        components.percentEncodedQuery = components.percentEncodedQuery?.replacingOccurrences(of: "+", with: "%2B")
        guard let url = components.url else { throw UserFacingError("Invalid workspace file path") }
        var urlRequest = URLRequest(url: url, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 30)
        urlRequest.setValue("Bearer \(token)", forHTTPHeaderField: "Authorization")
        urlRequest.setValue("identity", forHTTPHeaderField: "Accept-Encoding")

        Self.pruneCache()
        let folder = Self.cacheRoot.appendingPathComponent(UUID().uuidString, isDirectory: true)
        try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        do {
            let (status, temporary) = try Self.downloadToFile(urlRequest)
            defer { try? FileManager.default.removeItem(at: temporary) }
            switch status {
            case 200: break
            case 404: throw UserFacingError("This file no longer exists; refresh the task files")
            case 409: throw UserFacingError("This file changed; refresh the task files before exporting it")
            case 401, 403: throw UserFacingError("The local engine session expired; try again when it is ready")
            default: throw UserFacingError("The local engine could not download this file")
            }
            let digest = try Self.sha256(of: temporary)
            if let expected = request.sha256, expected != digest {
                throw UserFacingError("This file changed; refresh the task files before exporting it")
            }
            let target = folder.appendingPathComponent(Self.safeFilename(request.filename))
            try FileManager.default.moveItem(at: temporary, to: target)
            return Cached(url: target)
        } catch {
            try? FileManager.default.removeItem(at: folder)
            throw error
        }
    }

    private static func downloadToFile(_ request: URLRequest) throws -> (Int, URL) {
        let done = DispatchSemaphore(value: 0)
        var outcome: Result<(Int, URL), Error> = .failure(UserFacingError("The file transfer failed; try again"))
        let configuration = URLSessionConfiguration.ephemeral
        configuration.connectionProxyDictionary = [:]
        let session = URLSession(configuration: configuration)
        let task = session.downloadTask(with: request) { location, response, error in
            if let error {
                outcome = .failure(error)
            } else if let location {
                // The system removes `location` when this returns: keep it under another name.
                let kept = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString)
                do {
                    try FileManager.default.moveItem(at: location, to: kept)
                    outcome = .success(((response as? HTTPURLResponse)?.statusCode ?? 0, kept))
                } catch {
                    outcome = .failure(error)
                }
            }
            done.signal()
        }
        task.resume()
        done.wait()
        session.finishTasksAndInvalidate()
        return try outcome.get()
    }

    private static func sha256(of url: URL) throws -> String {
        let handle = try FileHandle(forReadingFrom: url)
        defer { try? handle.close() }
        var hasher = SHA256()
        while let chunk = try handle.read(upToCount: 1 << 16), !chunk.isEmpty {
            hasher.update(data: chunk)
        }
        return hasher.finalize().map { String(format: "%02x", $0) }.joined()
    }

    static func safeFilename(_ name: String) -> String {
        let cleaned = name.unicodeScalars.filter { !CharacterSet.controlCharacters.contains($0) && $0 != "/" && $0 != "\\" && $0 != ":" }
        let text = String(String.UnicodeScalarView(cleaned)).trimmingCharacters(in: .whitespaces)
        let trimmed = text.isEmpty || text.hasPrefix(".") ? "file" + text : text
        return String(trimmed.prefix(180))
    }

    /// Leftovers from earlier runs (a share sheet the system ended with the app, for example).
    private static func pruneCache() {
        let manager = FileManager.default
        guard let folders = try? manager.contentsOfDirectory(at: cacheRoot, includingPropertiesForKeys: [.contentModificationDateKey]) else { return }
        let cutoff = Date().addingTimeInterval(-24 * 3600)
        for folder in folders {
            let modified = (try? folder.resourceValues(forKeys: [.contentModificationDateKey]))?.contentModificationDate ?? .distantPast
            if modified < cutoff { try? manager.removeItem(at: folder) }
        }
    }

    // MARK: The system's file screens (main queue)

    private func present(_ request: Request, _ file: Cached, from controller: MainViewController) {
        // Pages and small tools the agent wrote run in the app's isolated preview (Quick Look would
        // show them without their scripts).
        if ["html", "htm"].contains(file.url.pathExtension.lowercased()) {
            preview = (request, file)
            HtmlPreviewController.present(file: file.url, from: controller.topPresenter()) { [weak self] in self?.previewClosed() }
            releasePicker()
            report(request.result(true))
            return
        }
        guard QLPreviewController.canPreview(file.url as NSURL) else {
            // No built-in viewer: the share sheet lists apps that can open it.
            share(request, file, from: controller)
            return
        }
        preview = (request, file)
        let viewer = QLPreviewController()
        viewer.dataSource = self
        viewer.delegate = self
        controller.topPresenter().present(viewer, animated: true)
        releasePicker()
        report(request.result(true))
    }

    private func share(_ request: Request, _ file: Cached, from controller: MainViewController) {
        let sheet = UIActivityViewController(activityItems: [file.url], applicationActivities: nil)
        sheet.popoverPresentationController?.sourceView = controller.view
        sheet.popoverPresentationController?.sourceRect = CGRect(x: controller.view.bounds.midX, y: controller.view.bounds.maxY - 80, width: 1, height: 1)
        sheet.completionWithItemsHandler = { [weak self] _, completed, _, error in
            let result: [String: Any]
            if completed {
                result = request.result(true)
            } else if let error {
                result = request.result(false, error: error.localizedDescription)
            } else {
                result = request.result(false, error: "Sharing was cancelled", cancelled: true)
            }
            self?.finish(request, result, discard: file)
        }
        controller.topPresenter().present(sheet, animated: true)
    }

    private func save(_ request: Request, _ file: Cached, from controller: MainViewController) {
        saving = (request, file)
        let picker = UIDocumentPickerViewController(forExporting: [file.url], asCopy: true)
        picker.delegate = self
        controller.topPresenter().present(picker, animated: true)
    }

    private func releasePicker() {
        lock.lock()
        pickerBusy = false
        lock.unlock()
    }

    private func finish(_ request: Request, _ result: [String: Any], discard file: Cached?) {
        if let file { try? FileManager.default.removeItem(at: file.folder) }
        lock.lock()
        running.remove(request.requestId)
        pickerBusy = false
        lock.unlock()
        report(result)
    }

    private func report(_ result: [String: Any]) {
        DispatchQueue.main.async { self.controller?.dispatchPageEvent("agent-workspace-file-action", detail: result) }
    }
}

extension WorkspaceFiles: QLPreviewControllerDataSource, QLPreviewControllerDelegate {
    func numberOfPreviewItems(in controller: QLPreviewController) -> Int { preview == nil ? 0 : 1 }

    func previewController(_ controller: QLPreviewController, previewItemAt index: Int) -> QLPreviewItem {
        (preview?.file.url ?? URL(fileURLWithPath: "/dev/null")) as NSURL
    }

    func previewControllerDidDismiss(_ controller: QLPreviewController) {
        previewClosed()
    }

    // Markup: the system's pen tools, Apple Pencil included, on pictures and PDFs. The marked-up
    // copy goes to the share inbox, from where it is added to a conversation like a shared file (the
    // AI sees ink on a PDF when it looks at the page: PDFKit draws annotations); the workspace file
    // stays as it was.
    static let markable: Set<String> = ["pdf", "png", "jpg", "jpeg", "heic", "heif", "gif", "tif", "tiff", "bmp"]

    func previewController(_ controller: QLPreviewController, editingModeFor previewItem: QLPreviewItem) -> QLPreviewItemEditingMode {
        guard let url = previewItem.previewItemURL, Self.markable.contains(url.pathExtension.lowercased()) else { return .disabled }
        return .createCopy
    }

    func previewController(_ controller: QLPreviewController, didSaveEditedCopyOf previewItem: QLPreviewItem, at modifiedContentsURL: URL) {
        guard let original = previewItem.previewItemURL else { return }
        let ext = modifiedContentsURL.pathExtension.isEmpty ? original.pathExtension : modifiedContentsURL.pathExtension
        let stem = original.deletingPathExtension().lastPathComponent
        let name = Self.safeFilename("\(stem)\(UiText.of("（批注）", " (marked up)")).\(ext)")
        // The share inbox moves the file in; Quick Look keeps its own copy.
        let kept = FileManager.default.temporaryDirectory.appendingPathComponent("markup-\(UUID().uuidString).\(ext)")
        do {
            try FileManager.default.copyItem(at: modifiedContentsURL, to: kept)
            ShareInbox.shared.capture([ShareInbox.Incoming(url: kept, name: name)])
        } catch {
            NSLog("markup copy: %@", error.localizedDescription)
        }
    }

    fileprivate func previewClosed() {
        guard let current = preview else { return }
        preview = nil
        try? FileManager.default.removeItem(at: current.file.folder)
        lock.lock()
        running.remove(current.request.requestId)
        lock.unlock()
    }
}

extension WorkspaceFiles: UIDocumentPickerDelegate {
    func documentPicker(_ controller: UIDocumentPickerViewController, didPickDocumentsAt urls: [URL]) {
        guard let current = saving else { return }
        saving = nil
        finish(current.request, current.request.result(true), discard: current.file)
    }

    func documentPickerWasCancelled(_ controller: UIDocumentPickerViewController) {
        guard let current = saving else { return }
        saving = nil
        finish(current.request, current.request.result(false, error: "Saving was cancelled", cancelled: true), discard: current.file)
    }
}

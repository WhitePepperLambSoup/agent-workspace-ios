import AVFoundation
import CryptoKit
import ImageIO
import PDFKit
import PhotosUI
import UIKit
import UniformTypeIdentifiers
import VisionKit

/// Files given to the app from elsewhere before they reach a conversation (Android:
/// ShareInboxController, ShareInboxStore, ShareInboxUpload): files opened in the app from another
/// app's share sheet, files, photos and camera pictures picked from the message box, and voice notes.
/// Each is copied into files/share-inbox-v1 and listed for the page (getShareInbox); once the page
/// names a conversation (confirmShareInbox) it is uploaded to the engine, and the page acknowledges
/// it after attaching it (ackShareInbox). The record (inbox.json) is the same as Android's.
final class ShareInbox {
    static let shared = ShareInbox()
    static let maxMetadataBytes = 4 * 1024 * 1024
    weak var main: MainViewController?

    struct Item {
        let id: String
        let batchId: String
        var name: String
        let kind: String
        var state: String
        var mediaType: String
        var size: Int64 = -1
        var sha256 = ""
        var text: String?
        var workspaceId: String?
        var sessionId: String?
        var confirmationId: String?
        var attachment: [String: Any]?
        var error: String?
        var uncertain = false

        var uploadRequestId: String { "share-\(id)" }

        func json() -> [String: Any] {
            var value: [String: Any] = ["id": id, "batch_id": batchId, "name": name, "kind": kind, "state": state,
                                        "media_type": mediaType, "size": size, "sha256": sha256]
            if let text { value["text"] = text }
            if let workspaceId { value["workspace_id"] = workspaceId }
            if let sessionId { value["session_id"] = sessionId }
            if let workspaceId, let sessionId { value["target"] = ["workspace_id": workspaceId, "session_id": sessionId] }
            if let confirmationId { value["request_id"] = confirmationId }
            if let attachment { value["attachment"] = attachment }
            if let error { value["error"] = error }
            if uncertain { value["uncertain"] = true }
            return value
        }
    }

    /// A file arriving: `move` when this app owns the copy (a picker's or the system's inbox copy, a
    /// recording), `scoped` when it is another app's file opened in place.
    struct Incoming {
        let url: URL
        let name: String
        var move = true
        var scoped = false
    }

    private struct TransferFailure: Error {
        let message: String
        var uncertain = false
    }

    private let queue = DispatchQueue(label: "agent-workspace.share-inbox")
    private let staging = DispatchQueue(label: "agent-workspace.share-inbox-staging")
    private let transfers = DispatchQueue(label: "agent-workspace.share-inbox-transfers")
    // On `queue`.
    private var items: [Item] = []
    private var batches: [String] = []
    private var loaded = false
    private var storageWarning: String?
    private var captureFailure: String?

    static var root: URL { AppPaths.filesDir.appendingPathComponent("share-inbox-v1", isDirectory: true) }
    private var metadata: URL { Self.root.appendingPathComponent("inbox.json") }
    private func file(_ id: String) -> URL { Self.root.appendingPathComponent("\(id).file") }
    private func partial(_ id: String) -> URL { Self.root.appendingPathComponent("\(id).partial") }

    static func validId(_ id: String) -> Bool {
        id.range(of: "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$", options: .regularExpression) != nil
    }

    static func newId() -> String { UUID().uuidString.lowercased() }

    // MARK: Record

    /// On `queue`. Interrupted work is marked as such: a file still arriving is gone with the app,
    /// and an import may or may not have reached the engine.
    private func load() throws {
        guard !loaded else { return }
        try FileManager.default.createDirectory(at: Self.root, withIntermediateDirectories: true)
        if FileManager.default.fileExists(atPath: metadata.path) {
            let data = try Data(contentsOf: metadata)
            guard data.count <= Self.maxMetadataBytes,
                  let document = try JSONSerialization.jsonObject(with: data) as? [String: Any],
                  (document["version"] as? NSNumber)?.intValue == 1,
                  let values = document["items"] as? [[String: Any]]
            else { throw UserFacingError(UiText.of("分享收件箱记录不可用", "The share inbox record is unreadable")) }
            var seen = Set<String>()
            items = values.compactMap(Self.parse).filter { seen.insert($0.id).inserted }
            batches = (document["batches"] as? [String] ?? []).filter(Self.validId)
            let recovered = items.map { item -> Item in
                var value = item
                switch item.state {
                case "staging":
                    value.state = "error"
                    value.error = UiText.of("文件接收曾被中断，请重新分享", "Receiving this file was interrupted; share it again")
                case "importing":
                    value.state = "error"
                    value.uncertain = item.kind == "file"
                    value.error = UiText.of("导入曾被中断，请重试以核实结果", "The import was interrupted; retry to check the result")
                default:
                    break
                }
                return value
            }
            do {
                try commit(recovered, batches)
            } catch {
                items = recovered
                storageWarning = UiText.of("收件恢复状态暂未保存；文件和记录已保留，请释放设备存储空间后重试",
                                           "The inbox could not save its state; files are kept. Free up storage and try again.")
            }
        }
        loaded = true
    }

    private static func parse(_ value: [String: Any]) -> Item? {
        guard let id = value["id"] as? String, validId(id), let batch = value["batch_id"] as? String, validId(batch),
              let kind = value["kind"] as? String, ["file", "text"].contains(kind),
              let state = value["state"] as? String, ["staging", "pending", "importing", "ready", "error"].contains(state),
              let name = value["name"] as? String, name == safeName(name), let mediaType = value["media_type"] as? String
        else { return nil }
        let sha = value["sha256"] as? String ?? ""
        guard sha.isEmpty || sha.range(of: "^[0-9a-f]{64}$", options: .regularExpression) != nil else { return nil }
        return Item(id: id, batchId: batch, name: name, kind: kind, state: state, mediaType: mediaType,
                    size: (value["size"] as? NSNumber)?.int64Value ?? -1, sha256: sha, text: value["text"] as? String,
                    workspaceId: value["workspace_id"] as? String, sessionId: value["session_id"] as? String,
                    confirmationId: value["request_id"] as? String, attachment: value["attachment"] as? [String: Any],
                    error: value["error"] as? String, uncertain: (value["uncertain"] as? NSNumber)?.boolValue ?? false)
    }

    /// On `queue`.
    private func commit(_ next: [Item], _ nextBatches: [String], reserve: Bool = false) throws {
        let document: [String: Any] = ["version": 1, "items": next.map { $0.json() }, "batches": nextBatches]
        let data = try JSONSerialization.data(withJSONObject: document)
        let reserved = reserve ? 128 * 1024 + 4096 * next.filter { $0.state != "ready" }.count : 0
        guard data.count + reserved <= Self.maxMetadataBytes else {
            throw UserFacingError(UiText.of("收件箱记录已满，请处理待确认文件后重试", "The inbox is full; deal with the waiting files and try again"))
        }
        try data.write(to: metadata, options: .atomic)
        items = next
        batches = nextBatches
        storageWarning = nil
    }

    /// Not on `queue`.
    private func update(_ id: String, _ change: (inout Item) -> Void) {
        queue.sync {
            guard let index = items.firstIndex(where: { $0.id == id }) else { return }
            var next = items
            change(&next[index])
            do {
                try commit(next, batches)
            } catch {
                items = next
                captureFailure = UiText.of("无法保存收件状态；文件已保留，请释放存储空间后重试",
                                           "The inbox could not save its state; files are kept. Free up storage and try again.")
            }
        }
    }

    private func changed() {
        DispatchQueue.main.async { self.main?.dispatchPageEvent("agent-share-inbox-changed", detail: [String: Any]()) }
    }

    private static func failure(_ message: String) -> String { JSON.string(["ok": false, "error": message]) }

    private static func message(_ error: Error) -> String {
        (error as? UserFacingError)?.message ?? UiText.of("无法保存收件箱记录，请稍后重试", "The inbox record could not be saved; try again later")
    }

    // MARK: The page

    func snapshot() -> String {
        queue.sync { () -> String in
            do { try load() } catch {
                return Self.failure(UiText.of("无法读取分享收件箱；现有记录已保留", "The share inbox could not be read; its records are kept"))
            }
            var result: [String: Any] = ["ok": true, "version": 1, "items": items.map { $0.json() }]
            if let warning = captureFailure ?? storageWarning { result["capture_error"] = warning }
            return JSON.string(result)
        }
    }

    func confirm(_ raw: String) -> String {
        let jobs: [Item]
        let requestId: String
        do {
            guard raw.utf8.count <= Self.maxMetadataBytes, let payload = JSON.object(raw),
                  payload.keys.allSatisfy({ ["request_id", "workspace_id", "session_id", "item_ids"].contains($0) })
            else { throw UserFacingError(UiText.of("收件确认请求无效", "Invalid inbox confirmation")) }
            func identity(_ key: String) throws -> String {
                guard let value = payload[key] as? String else { throw UserFacingError("缺少 \(key)") }
                guard value.range(of: "^[A-Za-z0-9._:-]{1,256}$", options: .regularExpression) != nil else { throw UserFacingError("无效的 \(key)") }
                return value
            }
            requestId = try identity("request_id")
            guard requestId.range(of: "^[A-Za-z0-9._-]{1,128}$", options: .regularExpression) != nil else { throw UserFacingError("无效的 request_id") }
            let workspace = try identity("workspace_id")
            let session = try identity("session_id")
            let ids = try Self.itemIds(payload)
            jobs = try queue.sync { () throws -> [Item] in
                try load()
                var chosen: [Item] = []
                for id in ids {
                    guard let item = items.first(where: { $0.id == id }) else {
                        throw UserFacingError(UiText.of("收件项不存在或已处理", "This item is gone or was already handled"))
                    }
                    guard item.state != "staging" else { throw UserFacingError(UiText.of("请等待文件接收完成", "Wait until the file has arrived")) }
                    guard item.workspaceId == nil || (item.workspaceId == workspace && item.sessionId == session) else {
                        throw UserFacingError(UiText.of("已确认的收件项必须重试原工作区和会话", "A confirmed item can only be retried for its conversation"))
                    }
                    chosen.append(item)
                }
                let runnable = Set(chosen.filter { !["ready", "importing"].contains($0.state) }.map(\.id))
                let next = items.map { item -> Item in
                    guard runnable.contains(item.id) else { return item }
                    var bound = item
                    bound.state = "importing"
                    bound.workspaceId = workspace
                    bound.sessionId = session
                    bound.confirmationId = requestId
                    bound.error = nil
                    return bound
                }
                try commit(next, batches)
                return next.filter { runnable.contains($0.id) }
            }
        } catch {
            return Self.failure((error as? UserFacingError)?.message ?? UiText.of("无法保存收件确认，请检查设备存储空间", "The confirmation could not be saved; check the storage"))
        }
        changed()
        if !jobs.isEmpty { transfers.async { for job in jobs { self.transfer(job.id) } } }
        return JSON.ok(["queued": true, "request_id": requestId])
    }

    func discard(_ raw: String) -> String { remove(raw, acknowledge: false) }
    func acknowledge(_ raw: String) -> String { remove(raw, acknowledge: true) }

    private func remove(_ raw: String, acknowledge: Bool) -> String {
        do {
            guard raw.utf8.count <= Self.maxMetadataBytes, let payload = JSON.object(raw), payload.keys.allSatisfy({ $0 == "item_ids" }) else {
                throw UserFacingError(UiText.of("收件请求无效", "Invalid inbox request"))
            }
            let ids = try Self.itemIds(payload)
            try queue.sync {
                try load()
                let selected = items.filter { ids.contains($0.id) }
                guard !selected.contains(where: { ["staging", "importing"].contains($0.state) }) else {
                    throw UserFacingError(UiText.of("请等待当前收件操作完成", "Wait until the current transfer has finished"))
                }
                if acknowledge, !selected.allSatisfy({ $0.state == "ready" }) {
                    throw UserFacingError(UiText.of("只有已导入并追加的收件项可以确认完成", "Only imported items can be marked done"))
                }
                try commit(items.filter { !ids.contains($0.id) }, batches)
                for item in selected {
                    try? FileManager.default.removeItem(at: file(item.id))
                    try? FileManager.default.removeItem(at: partial(item.id))
                }
            }
        } catch {
            return Self.failure(Self.message(error))
        }
        changed()
        return JSON.ok()
    }

    private static func itemIds(_ payload: [String: Any]) throws -> Set<String> {
        guard let values = payload["item_ids"] as? [Any], !values.isEmpty else {
            throw UserFacingError(UiText.of("请选择收件项", "Choose the items first"))
        }
        var ids = Set<String>()
        for value in values {
            guard let id = value as? String, validId(id) else { throw UserFacingError(UiText.of("收件项无效", "Invalid inbox item")) }
            ids.insert(id)
        }
        return ids
    }

    // MARK: Arrivals

    /// Records the files (and text) of one share as `batch`, then copies each file in.
    func capture(_ files: [Incoming], text: String? = nil, batch: String = ShareInbox.newId(), warning: String? = nil) {
        queue.async {
            var fileItems: [Item] = []
            do {
                try self.load()
                guard !self.batches.contains(batch) else { return }
                var additions: [Item] = []
                if let text = Self.cleanText(text) {
                    additions.append(Item(id: Self.newId(), batchId: batch, name: Self.safeName(UiText.of("分享的文字.txt", "shared text.txt")),
                                          kind: "text", state: "pending", mediaType: "text/plain", size: Int64(text.utf8.count), text: text))
                }
                for incoming in files {
                    let name = Self.safeName(incoming.name)
                    additions.append(Item(id: Self.newId(), batchId: batch, name: name, kind: "file", state: "staging",
                                          mediaType: Self.mediaType(of: name), size: Self.size(of: incoming.url)))
                }
                guard !additions.isEmpty else { throw UserFacingError("nothing shared") }
                try self.commit(self.items + additions, Array((self.batches + [batch]).suffix(500)), reserve: true)
                fileItems = additions.filter { $0.kind == "file" }
                self.captureFailure = warning
            } catch {
                self.captureFailure = UiText.of("分享内容未能保存，请检查存储空间后重新分享", "What was shared could not be saved; check the storage and share it again")
                for incoming in files where incoming.move { TemporaryPick.discard(incoming.url) }
            }
            self.changed()
            for (item, incoming) in zip(fileItems, files) {
                self.staging.async { self.stage(item, from: incoming) }
            }
        }
    }

    private func stage(_ item: Item, from source: Incoming) {
        let target = file(item.id), scratch = partial(item.id)
        do {
            try? FileManager.default.removeItem(at: scratch)
            let scoped = source.scoped && source.url.startAccessingSecurityScopedResource()
            defer { if scoped { source.url.stopAccessingSecurityScopedResource() } }
            if source.move {
                try FileManager.default.moveItem(at: source.url, to: scratch)
                TemporaryPick.discard(source.url)
            } else {
                try FileManager.default.copyItem(at: source.url, to: scratch)
            }
            let fitted = ShareInboxImages.fit(scratch, name: item.name, mediaType: item.mediaType)
            let (size, sha) = try Self.digest(scratch)
            try FileManager.default.moveItem(at: scratch, to: target)
            update(item.id) {
                $0.state = "pending"
                $0.size = size
                $0.sha256 = sha
                $0.name = fitted?.name ?? $0.name
                $0.mediaType = fitted?.mediaType ?? $0.mediaType
                $0.error = nil
            }
        } catch {
            try? FileManager.default.removeItem(at: scratch)
            if source.move { TemporaryPick.discard(source.url) }
            update(item.id) {
                $0.state = "error"
                $0.error = UiText.of("无法接收或保存此文件，请检查存储空间后重试", "This file could not be received; check the storage and try again")
            }
        }
        changed()
    }

    // MARK: Into a conversation

    private func transfer(_ id: String) {
        guard let selected = queue.sync(execute: { items.first { $0.id == id && $0.state == "importing" } }) else { return }
        var imported = false
        do {
            guard let workspace = selected.workspaceId, let session = selected.sessionId else {
                throw TransferFailure(message: UiText.of("所选工作区或会话无效，请检查目标后重试", "The chosen conversation is not valid; check it and retry"))
            }
            try validateTarget(workspace: workspace, session: session)
            var attachment: [String: Any]?
            if selected.kind == "file" {
                let staged = file(id)
                guard selected.sha256.count == 64, FileManager.default.fileExists(atPath: staged.path) else {
                    throw TransferFailure(message: UiText.of("需要重新分享此文件", "Share this file again"))
                }
                let (size, sha) = try Self.digest(staged)
                guard size == selected.size, sha == selected.sha256 else {
                    throw TransferFailure(message: UiText.of("待导入文件已变化，请重新分享", "The file changed; share it again"))
                }
                attachment = try upload(selected, staged)
                imported = true
            }
            update(id) {
                $0.state = "ready"
                $0.attachment = attachment
                $0.error = nil
                $0.uncertain = false
            }
        } catch {
            let failure = error as? TransferFailure
            let uncertain = selected.uncertain || imported || failure?.uncertain == true
            let message = failure?.message ?? (uncertain
                ? UiText.of("导入结果尚未确认，重试会核实同一次请求", "The import was not confirmed; retrying checks the same request")
                : UiText.of("文件导入失败，请检查服务或存储空间后重试", "The import failed; check the engine or storage and retry"))
            update(id) {
                $0.state = "error"
                $0.error = message
                $0.uncertain = uncertain
            }
        }
        changed()
    }

    private static func query(_ items: [URLQueryItem]) -> String {
        var components = URLComponents()
        components.queryItems = items
        // "+" is a space to the server's query parser.
        return (components.percentEncodedQuery ?? "").replacingOccurrences(of: "+", with: "%2B")
    }

    private func validateTarget(workspace: String, session: String) throws {
        let answer: (Int, [String: Any])
        do {
            answer = try HTTP.engine("GET", "/sessions?" + Self.query([URLQueryItem(name: "workspace_id", value: workspace)]))
        } catch {
            throw TransferFailure(message: UiText.of("无法连接本地服务，请稍后重试", "The engine cannot be reached; try again later"))
        }
        guard answer.0 == 200 else {
            throw TransferFailure(message: UiText.of("无法核实所选工作区和会话", "The chosen conversation could not be checked"))
        }
        let sessions = answer.1["sessions"] as? [[String: Any]] ?? []
        guard sessions.contains(where: { $0["id"] as? String == session && $0["workspace_id"] as? String == workspace }) else {
            throw TransferFailure(message: UiText.of("所选会话不属于此工作区，请重新选择", "That conversation is not in this workspace; choose again"))
        }
    }

    private static let uploads: URLSession = {
        let configuration = URLSessionConfiguration.ephemeral
        configuration.timeoutIntervalForRequest = 120
        configuration.connectionProxyDictionary = [:]
        return URLSession(configuration: configuration)
    }()

    private func upload(_ item: Item, _ staged: URL) throws -> [String: Any] {
        let address = DispatchQueue.main.sync { (EngineController.shared.baseURL, EngineController.shared.token) }
        guard let base = address.0, let token = address.1, let workspace = item.workspaceId, let session = item.sessionId,
              let url = URL(string: base + "/mobile/attachments/upload?" + Self.query([
                URLQueryItem(name: "session_id", value: session), URLQueryItem(name: "workspace_id", value: workspace),
                URLQueryItem(name: "filename", value: item.name), URLQueryItem(name: "media_type", value: item.mediaType),
                URLQueryItem(name: "request_id", value: item.uploadRequestId)]))
        else { throw TransferFailure(message: UiText.of("本地服务尚未就绪", "The engine is not ready")) }
        var request = URLRequest(url: url, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 120)
        request.httpMethod = "POST"
        request.setValue("Bearer \(token)", forHTTPHeaderField: "Authorization")
        request.setValue(item.mediaType, forHTTPHeaderField: "Content-Type")
        let done = DispatchSemaphore(value: 0)
        var outcome: Result<(Int, Data), Error> = .failure(URLError(.unknown))
        Self.uploads.uploadTask(with: request, fromFile: staged) { data, response, error in
            if let error {
                outcome = .failure(error)
            } else {
                outcome = .success(((response as? HTTPURLResponse)?.statusCode ?? 0, data ?? Data()))
            }
            done.signal()
        }.resume()
        done.wait()
        let status: Int
        let body: Data
        switch outcome {
        case .success(let value):
            status = value.0
            body = value.1
        case .failure(let error):
            // Refused before anything was sent: the engine is not running.
            let refused: [URLError.Code] = [.cannotConnectToHost, .cannotFindHost, .notConnectedToInternet]
            let notSent = (error as? URLError).map { refused.contains($0.code) } ?? false
            throw TransferFailure(message: notSent ? UiText.of("无法连接本地服务，请稍后重试", "The engine cannot be reached; try again later")
                                  : UiText.of("导入结果尚未确认，重试会核实同一次请求", "The import was not confirmed; retrying checks the same request"),
                                  uncertain: !notSent)
        }
        guard status == 201 else {
            let explicit = (400...499).contains(status) || status == 507
            let message: String
            switch status {
            case 401: message = UiText.of("本地服务凭据失效，请等待服务恢复后重试", "The engine's credentials expired; retry when it is back")
            case 404: message = UiText.of("所选工作区或会话已不存在", "That conversation no longer exists")
            case 409: message = UiText.of("导入请求与原文件不一致，请保留此项并重新分享文件", "The import does not match the file; share the file again")
            case 507: message = UiText.of("工作区存储空间不足", "The workspace is out of storage")
            default: message = UiText.of("本地服务未能确认文件导入，请重试", "The engine did not confirm the import; retry")
            }
            throw TransferFailure(message: message, uncertain: !explicit)
        }
        guard body.count <= 64 * 1024, let receipt = try? JSONSerialization.jsonObject(with: body) as? [String: Any],
              receipt["name"] as? String == item.name, (receipt["size"] as? NSNumber)?.int64Value == item.size,
              receipt["sha256"] as? String == item.sha256, receipt["request_id"] as? String == item.uploadRequestId,
              let mediaType = receipt["media_type"] as? String, mediaType.count <= 128,
              mediaType.range(of: "^[a-z0-9!#$&^_.+-]+/[a-z0-9!#$&^_.+-]+$", options: .regularExpression) != nil,
              let path = receipt["path"] as? String, path.count <= 2048, path.hasPrefix("uploads/"),
              !path.contains("\\"), !path.contains(":"),
              path.split(separator: "/", omittingEmptySubsequences: false).allSatisfy({ !$0.isEmpty && $0 != "." && $0 != ".." }),
              path.split(separator: "/").last.map(String.init) == item.name
        else {
            throw TransferFailure(message: UiText.of("文件导入回执与原文件不一致", "The import receipt does not match the file"), uncertain: true)
        }
        return ["name": item.name, "path": path, "size": item.size, "sha256": item.sha256, "media_type": mediaType]
    }

    // MARK: Pickers, voice notes, other apps

    /// "files", "photos", "camera" or "scan" from the message box; the page attaches the batch it gets back
    /// to the open conversation once its files arrive.
    func pick(_ kind: String) -> String {
        let batch = Self.newId()
        DispatchQueue.main.async {
            guard let presenter = self.main?.topPresenter(),
                  TemporaryPick.present(kind, from: presenter, completion: { sources, errors in
                      guard let sources, !sources.isEmpty else { return }
                      let warning = errors.isEmpty ? nil : UiText.of("部分文件无法读取：", "Some files could not be read: ") + errors.joined(separator: "；")
                      self.capture(sources.map { Incoming(url: $0.url, name: $0.name) }, batch: batch, warning: warning)
                  })
            else {
                self.main?.showToast(UiText.of("这台设备没有可用的相机", "No camera is available"))
                return
            }
        }
        return JSON.ok(["queued": true, "batch_id": batch])
    }

    /// Records until the user is done; the recording goes to a new conversation that turns it into minutes.
    func startVoiceNote() {
        guard let main else { return }
        VoiceNoteController.present(from: main.topPresenter()) { url, name in self.voiceNoteRecorded(url, name) }
    }

    private func voiceNoteRecorded(_ url: URL, _ name: String) {
        let batch = Self.newId()
        capture([Incoming(url: url, name: name)], batch: batch)
        main?.quickAsk(["mode": "note", "share_batch": batch])
    }

    /// Files another app's share sheet or Files opened in this app.
    func receive(_ contexts: Set<UIOpenURLContext>) {
        let files = contexts.filter { $0.url.isFileURL }.map { context -> Incoming in
            // Not open in place: the system made a copy for this app (Documents/Inbox).
            Incoming(url: context.url, name: context.url.lastPathComponent, move: !context.options.openInPlace, scoped: context.options.openInPlace)
        }
        guard !files.isEmpty else { return }
        capture(files)
        DispatchQueue.main.async {
            self.main?.showToast(UiText.of("已收到，在「附件收件箱」里选择要加入的对话", "Received: choose a conversation for it in the attachment inbox"))
        }
    }

    private static let handoffQueue = DispatchQueue(label: "agentworkspace.share-handoff", qos: .utility)

    /// What the share extension left in the App Group (Shared/ShareHandoff.swift): files into the
    /// inbox, text and links into the message box, or into the inbox when the page cannot take it.
    /// One at a time, so a share is never taken twice.
    func takeHandoffs() {
        Self.handoffQueue.async {
            for (folder, item) in ShareHandoff.pending() {
                var files: [Incoming] = []
                for name in item.files {
                    let source = folder.appendingPathComponent(name)
                    guard FileManager.default.fileExists(atPath: source.path) else { continue }
                    // Each in a "pick-" folder of its own, which goes once the inbox has the file.
                    let holder = FileManager.default.temporaryDirectory.appendingPathComponent("pick-\(UUID().uuidString)", isDirectory: true)
                    do {
                        try FileManager.default.createDirectory(at: holder, withIntermediateDirectories: true)
                        let moved = holder.appendingPathComponent(Self.safeName(name))
                        try FileManager.default.moveItem(at: source, to: moved)
                        files.append(Incoming(url: moved, name: moved.lastPathComponent))
                    } catch {
                        try? FileManager.default.removeItem(at: holder)
                    }
                }
                ShareHandoff.remove(folder)
                if !files.isEmpty {
                    self.capture(files)
                    DispatchQueue.main.async {
                        self.main?.showToast(UiText.of("已收到分享的文件，在「附件收件箱」里选择要加入的对话",
                                                       "Shared files received: choose a conversation for them in the attachment inbox"))
                    }
                }
                if let text = Self.cleanText(item.text) {
                    DispatchQueue.main.async {
                        guard let main = self.main else { return self.capture([], text: text) }
                        main.deliverSharedText(text) { taken in
                            if !taken { self.capture([], text: text) }
                        }
                    }
                }
            }
        }
    }

    /// Copies the system left in Documents/Inbox that never reached the inbox (the app stopped first).
    static func sweepSystemInbox() {
        guard let documents = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask).first else { return }
        let inbox = documents.appendingPathComponent("Inbox", isDirectory: true)
        let cutoff = Date().addingTimeInterval(-24 * 3600)
        for file in (try? FileManager.default.contentsOfDirectory(at: inbox, includingPropertiesForKeys: [.contentModificationDateKey])) ?? [] {
            let modified = (try? file.resourceValues(forKeys: [.contentModificationDateKey]).contentModificationDate) ?? .distantPast
            if modified < cutoff { try? FileManager.default.removeItem(at: file) }
        }
    }

    // MARK: Helpers

    static func cleanText(_ raw: String?) -> String? {
        guard let raw else { return nil }
        let unified = raw.replacingOccurrences(of: "\r\n", with: "\n").replacingOccurrences(of: "\r", with: "\n")
        let kept = unified.unicodeScalars.filter { $0 == "\n" || $0 == "\t" || !CharacterSet.controlCharacters.contains($0) }
        let cleaned = String(String.UnicodeScalarView(kept))
        return cleaned.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty ? nil : cleaned
    }

    static func mediaType(of name: String) -> String {
        let ext = (name as NSString).pathExtension
        guard !ext.isEmpty, let type = UTType(filenameExtension: ext)?.preferredMIMEType?.lowercased(), type.count <= 128,
              type.range(of: "^[a-z0-9!#$&^_.+-]+/[a-z0-9!#$&^_.+-]+$", options: .regularExpression) != nil
        else { return "application/octet-stream" }
        return type
    }

    static func size(of url: URL) -> Int64 {
        Int64((try? url.resourceValues(forKeys: [.fileSizeKey]).fileSize) ?? -1)
    }

    static func digest(_ url: URL) throws -> (Int64, String) {
        let handle = try FileHandle(forReadingFrom: url)
        defer { try? handle.close() }
        var hasher = SHA256()
        var size: Int64 = 0
        while let chunk = try handle.read(upToCount: 64 * 1024), !chunk.isEmpty {
            hasher.update(data: chunk)
            size += Int64(chunk.count)
        }
        return (size, hasher.finalize().map { String(format: "%02x", $0) }.joined())
    }

    private static let reservedNames: Set<String> = Set(["CON", "PRN", "AUX", "NUL"] + (1...9).flatMap { ["COM\($0)", "LPT\($0)"] })

    /// The same file name rules as Android's ShareInboxFiles.safeName (the record is shared).
    static func safeName(_ raw: String) -> String {
        let afterSlash = raw.components(separatedBy: "/").last ?? raw
        let afterBackslash = afterSlash.components(separatedBy: "\\").last ?? afterSlash
        let trimmed = afterBackslash.trimmingCharacters(in: .whitespacesAndNewlines)
        let forbidden = "<>:\"/\\|?*".unicodeScalars
        let scalars = trimmed.unicodeScalars.filter { scalar in
            let control = scalar.value < 0x20 || (0x7F...0x9F).contains(scalar.value)
            return !control && !forbidden.contains(scalar)
        }
        var base = String(String.UnicodeScalarView(scalars))
        while let last = base.last, last == "." || last == " " { base.removeLast() }
        if base.isEmpty { base = "shared-file" }
        let dot = base.lastIndex(of: ".")
        var stem = dot.map { String(base[..<$0]) } ?? base
        if stem.isEmpty { stem = "shared-file" }
        let rawExtension = dot.map { String(base[base.index(after: $0)...]) } ?? ""
        let suffix = !rawExtension.isEmpty && rawExtension.count <= 32 ? ".\(rawExtension)" : ""
        let firstPart = stem.components(separatedBy: ".").first ?? stem
        let safeStem = reservedNames.contains(firstPart.uppercased()) ? "file-\(stem)" : stem
        let name = safeStem + suffix
        if name.utf8.count <= 255 && name.unicodeScalars.count <= 180 { return name }
        let digest = SHA256.hash(data: Data(raw.utf8)).map { String(format: "%02x", $0) }.joined().prefix(16)
        let byteLimit = max(8, 255 - suffix.utf8.count - digest.count - 1)
        let scalarLimit = 180 - suffix.unicodeScalars.count - digest.count - 1
        var kept = String.UnicodeScalarView()
        var bytes = 0
        for scalar in safeStem.unicodeScalars {
            let length = String(scalar).utf8.count
            if bytes + length > byteLimit || kept.count + 1 > scalarLimit { break }
            kept.append(scalar)
            bytes += length
        }
        let start = kept.isEmpty ? "shared" : String(kept)
        return "\(start)-\(digest)\(suffix)"
    }
}

// MARK: - Pictures made ready to send

/// Pictures are made ready to send on the way in, the way chat apps prepare photos (Android:
/// ShareInboxImages): anything over the engine's 4 MiB image limit, in a format providers refuse
/// (such as HEIC, the iPhone camera's), larger than about 2560 × 1920 or turned by an EXIF tag is
/// re-encoded upright. A picture that does not decode is left as it is.
enum ShareInboxImages {
    static let sendLimit = 3_500_000
    static let pixelBudget = 2560 * 1920
    static let maxEdge = 8000
    private static let sendableTypes: Set<String> = ["image/png", "image/jpeg", "image/gif", "image/webp"]
    private static let sendableExtensions: Set<String> = ["png", "jpg", "jpeg", "jfif", "gif", "webp"]
    private static let imageExtensions = sendableExtensions.union(["heic", "heif", "hif", "avif", "bmp", "dib", "dng", "tif", "tiff"])

    /// Re-encodes `file` in place and returns its new name and type; nil when it is sent as it is.
    static func fit(_ file: URL, name: String, mediaType: String) -> (name: String, mediaType: String)? {
        let ext = (name as NSString).pathExtension.lowercased()
        guard mediaType.hasPrefix("image/") || imageExtensions.contains(ext) else { return nil }
        let sendable = mediaType.hasPrefix("image/") ? sendableTypes.contains(mediaType) : sendableExtensions.contains(ext)
        guard let source = CGImageSourceCreateWithURL(file as CFURL, nil),
              let properties = CGImageSourceCopyPropertiesAtIndex(source, 0, nil) as? [CFString: Any],
              let width = (properties[kCGImagePropertyPixelWidth] as? NSNumber)?.intValue,
              let height = (properties[kCGImagePropertyPixelHeight] as? NSNumber)?.intValue, width > 0, height > 0
        else { return nil }
        let orientation = (properties[kCGImagePropertyOrientation] as? NSNumber)?.intValue ?? 1
        let bytes = Int((try? file.resourceValues(forKeys: [.fileSizeKey]).fileSize) ?? 0)
        let fits = bytes <= sendLimit && max(width, height) <= maxEdge && width * height <= pixelBudget
        if sendable && fits && orientation == 1 { return nil }
        // An animation that can be sent keeps its frames.
        if sendable && fits && CGImageSourceGetCount(source) > 1 { return nil }
        let alpha = (properties[kCGImagePropertyHasAlpha] as? NSNumber)?.boolValue ?? false
        let scale = min(1, (Double(pixelBudget) / Double(width * height)).squareRoot())
        var edge = min(maxEdge, max(1, Int(Double(max(width, height)) * scale)))
        for _ in 0..<4 {
            let options: [CFString: Any] = [kCGImageSourceCreateThumbnailFromImageAlways: true,
                                            kCGImageSourceCreateThumbnailWithTransform: true,
                                            kCGImageSourceShouldCacheImmediately: true,
                                            kCGImageSourceThumbnailMaxPixelSize: edge]
            guard let picture = CGImageSourceCreateThumbnailAtIndex(source, 0, options as CFDictionary) else { return nil }
            var candidates: [(Data, Bool)] = []
            if alpha, let png = encode(picture, type: .png, quality: nil) { candidates.append((png, true)) }
            let opaque = alpha ? flatten(picture) : picture
            for quality in [0.86, 0.74, 0.6] {
                if let opaque, let jpeg = encode(opaque, type: .jpeg, quality: quality) { candidates.append((jpeg, false)) }
            }
            if case let (data, png)? = candidates.first(where: { $0.0.count <= sendLimit }) {
                do { try data.write(to: file, options: .atomic) } catch { return nil }
                let stem = (name as NSString).deletingPathExtension
                return (ShareInbox.safeName(stem + (png ? ".png" : ".jpg")), png ? "image/png" : "image/jpeg")
            }
            edge = max(1, edge * 3 / 4)
        }
        return nil
    }

    // MARK: Pictures for a PDF (pdf_tools images_to_pdf; ios_adapter/adjustments.py)

    static func register(_ registry: NativeRegistry) {
        registry.register("IosPictures", [
            "toJpeg": { args in
                let source = URL(fileURLWithPath: try args.string(0))
                let target = URL(fileURLWithPath: try args.string(1))
                guard let data = jpeg(of: source) else { return false }
                try data.write(to: target, options: .atomic)
                return true
            },
        ])
    }

    /// Any picture iOS reads (PNG, HEIC, WebP, GIF, TIFF …) as a JPEG: upright, on white, at most
    /// 4096 pixels on its longer side, which prints an A4 page at 350 dpi.
    static func jpeg(of file: URL) -> Data? {
        let options: [CFString: Any] = [kCGImageSourceCreateThumbnailFromImageAlways: true,
                                        kCGImageSourceCreateThumbnailWithTransform: true,
                                        kCGImageSourceShouldCacheImmediately: true,
                                        kCGImageSourceThumbnailMaxPixelSize: 4096]
        guard let source = CGImageSourceCreateWithURL(file as CFURL, nil),
              let picture = CGImageSourceCreateThumbnailAtIndex(source, 0, options as CFDictionary),
              let opaque = flatten(picture)
        else { return nil }
        return encode(opaque, type: .jpeg, quality: 0.9)
    }

    private static func encode(_ image: CGImage, type: UTType, quality: Double?) -> Data? {
        let data = NSMutableData()
        guard let destination = CGImageDestinationCreateWithData(data, type.identifier as CFString, 1, nil) else { return nil }
        var options: [CFString: Any] = [:]
        if let quality { options[kCGImageDestinationLossyCompressionQuality] = quality }
        CGImageDestinationAddImage(destination, image, options as CFDictionary)
        return CGImageDestinationFinalize(destination) ? data as Data : nil
    }

    /// Transparent parts on white, for JPEG.
    private static func flatten(_ image: CGImage) -> CGImage? {
        guard let context = CGContext(data: nil, width: image.width, height: image.height, bitsPerComponent: 8, bytesPerRow: 0,
                                      space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)
        else { return nil }
        context.setFillColor(UIColor.white.cgColor)
        context.fill(CGRect(x: 0, y: 0, width: image.width, height: image.height))
        context.draw(image, in: CGRect(x: 0, y: 0, width: image.width, height: image.height))
        return context.makeImage()
    }
}

// MARK: - System pickers

/// One system picker (files, photos and videos, one picture, or the camera) whose picks come back
/// as temporary copies this app owns, each in its own "pick-" folder; nil when the user cancelled.
final class TemporaryPick: NSObject, UIAdaptivePresentationControllerDelegate {
    typealias Source = (url: URL, name: String)
    typealias Completion = (_ sources: [Source]?, _ errors: [String]) -> Void

    // Main queue only: a picker's delegate must outlive the call that showed it.
    private static var active: [ObjectIdentifier: TemporaryPick] = [:]
    private let completion: Completion
    private var finished = false

    private init(_ completion: @escaping Completion) {
        self.completion = completion
    }

    /// kind: "files", "photos" (up to 20 photos and videos), "images" (one picture) or "camera". Main
    /// queue; false when there is no camera.
    @discardableResult
    static func present(_ kind: String, from presenter: UIViewController, completion: @escaping Completion) -> Bool {
        let pick = TemporaryPick(completion)
        let controller: UIViewController
        switch kind {
        case "scan":
            // Paper scanned with the system's document camera (edges found, straightened, cleaned).
            guard VNDocumentCameraViewController.isSupported else { return false }
            let scanner = VNDocumentCameraViewController()
            scanner.delegate = pick
            controller = scanner
        case "camera":
            guard UIImagePickerController.isSourceTypeAvailable(.camera) else { return false }
            let camera = UIImagePickerController()
            camera.sourceType = .camera
            camera.mediaTypes = [UTType.image.identifier]
            camera.delegate = pick
            controller = camera
        case "photos", "images":
            var configuration = PHPickerConfiguration()
            configuration.filter = kind == "images" ? .images : .any(of: [.images, .videos])
            configuration.selectionLimit = kind == "images" ? 1 : 20
            configuration.preferredAssetRepresentationMode = .current
            let picker = PHPickerViewController(configuration: configuration)
            picker.delegate = pick
            controller = picker
        default:
            let picker = UIDocumentPickerViewController(forOpeningContentTypes: [.item], asCopy: true)
            picker.allowsMultipleSelection = true
            picker.delegate = pick
            controller = picker
        }
        active[ObjectIdentifier(pick)] = pick
        presenter.present(controller, animated: true)
        // Swiped away without a choice.
        controller.presentationController?.delegate = pick
        return true
    }

    func presentationControllerDidDismiss(_ presentationController: UIPresentationController) {
        finish(nil)
    }

    private func finish(_ sources: [Source]?, _ errors: [String] = []) {
        DispatchQueue.main.async {
            guard !self.finished else {
                sources?.forEach { TemporaryPick.discard($0.url) }
                return
            }
            self.finished = true
            TemporaryPick.active[ObjectIdentifier(self)] = nil
            self.completion(sources, errors)
        }
    }

    /// A copy of `url` in a new "pick-" folder.
    static func temporaryCopy(of url: URL, name: String) throws -> URL {
        let folder = FileManager.default.temporaryDirectory.appendingPathComponent("pick-\(UUID().uuidString)", isDirectory: true)
        try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        let target = folder.appendingPathComponent(ShareInbox.safeName(name))
        try FileManager.default.copyItem(at: url, to: target)
        return target
    }

    /// Removes a temporary pick (and its "pick-" folder) once it was moved or is no longer wanted.
    static func discard(_ url: URL) {
        try? FileManager.default.removeItem(at: url)
        let folder = url.deletingLastPathComponent()
        if folder.lastPathComponent.hasPrefix("pick-") { try? FileManager.default.removeItem(at: folder) }
    }

    private static func stamp() -> String {
        let format = DateFormatter()
        format.locale = Locale(identifier: "en_US_POSIX")
        format.dateFormat = "yyyyMMdd-HHmmss"
        return format.string(from: Date())
    }
}

extension TemporaryPick: PHPickerViewControllerDelegate {
    func picker(_ picker: PHPickerViewController, didFinishPicking results: [PHPickerResult]) {
        picker.dismiss(animated: true)
        guard !results.isEmpty else { return finish(nil) }
        // Each item as the file it is (a photo's HEIC or JPEG, a video), copied while the system lends it.
        let group = DispatchGroup()
        let lock = NSLock()
        var sources: [Source] = []
        var errors: [String] = []
        for (index, result) in results.enumerated() {
            let provider = result.itemProvider
            guard let type = provider.registeredTypeIdentifiers.first(where: {
                UTType($0)?.conforms(to: .image) == true || UTType($0)?.conforms(to: .movie) == true
            }) else { continue }
            group.enter()
            provider.loadFileRepresentation(forTypeIdentifier: type) { url, _ in
                defer { group.leave() }
                let ext = url?.pathExtension.isEmpty == false ? url!.pathExtension : (UTType(type)?.preferredFilenameExtension ?? "")
                let fallback = (UTType(type)?.conforms(to: .movie) == true ? "video-" : "photo-") + TemporaryPick.stamp()
                    + (index > 0 ? "-\(index + 1)" : "")
                let base = provider.suggestedName.flatMap { $0.isEmpty ? nil : $0 } ?? fallback
                let name = ext.isEmpty || base.lowercased().hasSuffix(".\(ext.lowercased())") ? base : "\(base).\(ext)"
                lock.lock()
                defer { lock.unlock() }
                if let url, let copy = try? TemporaryPick.temporaryCopy(of: url, name: name) {
                    sources.append((url: copy, name: name))
                } else {
                    errors.append(ShareInbox.safeName(name))
                }
            }
        }
        group.notify(queue: .main) { self.finish(sources, errors) }
    }
}

extension TemporaryPick: UIDocumentPickerDelegate {
    func documentPicker(_ controller: UIDocumentPickerViewController, didPickDocumentsAt urls: [URL]) {
        // asCopy: the system already copied them for this app.
        finish(urls.map { (url: $0, name: $0.lastPathComponent) })
    }

    func documentPickerWasCancelled(_ controller: UIDocumentPickerViewController) {
        finish(nil)
    }
}

extension TemporaryPick: UIImagePickerControllerDelegate, UINavigationControllerDelegate {
    func imagePickerController(_ picker: UIImagePickerController, didFinishPickingMediaWithInfo info: [UIImagePickerController.InfoKey: Any]) {
        picker.dismiss(animated: true)
        let name = "photo-\(TemporaryPick.stamp()).jpg"
        guard let image = info[.originalImage] as? UIImage, let data = image.jpegData(compressionQuality: 0.9) else {
            return finish([], [name])
        }
        do {
            let folder = FileManager.default.temporaryDirectory.appendingPathComponent("pick-\(UUID().uuidString)", isDirectory: true)
            try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
            let url = folder.appendingPathComponent(name)
            try data.write(to: url)
            finish([(url: url, name: name)])
        } catch {
            finish([], [name])
        }
    }

    func imagePickerControllerDidCancel(_ picker: UIImagePickerController) {
        picker.dismiss(animated: true)
        finish(nil)
    }
}

extension TemporaryPick: VNDocumentCameraViewControllerDelegate {
    /// The scanned pages as one PDF; read_document recognizes its text on the phone.
    func documentCameraViewController(_ controller: VNDocumentCameraViewController, didFinishWith scan: VNDocumentCameraScan) {
        controller.dismiss(animated: true)
        let name = "scan-\(TemporaryPick.stamp()).pdf"
        guard scan.pageCount > 0 else { return finish(nil) }
        DispatchQueue.global(qos: .userInitiated).async {
            let document = PDFDocument()
            for index in 0..<scan.pageCount {
                // Full size scans run to several megabytes a page; 2000 px on the long side reads fine.
                let page = TemporaryPick.scaled(scan.imageOfPage(at: index), longSide: 2000)
                if let pdfPage = PDFPage(image: page) { document.insert(pdfPage, at: document.pageCount) }
            }
            do {
                let folder = FileManager.default.temporaryDirectory.appendingPathComponent("pick-\(UUID().uuidString)", isDirectory: true)
                try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
                let url = folder.appendingPathComponent(name)
                guard document.pageCount > 0, document.write(to: url) else { throw CocoaError(.fileWriteUnknown) }
                self.finish([(url: url, name: name)])
            } catch {
                self.finish([], [name])
            }
        }
    }

    func documentCameraViewControllerDidCancel(_ controller: VNDocumentCameraViewController) {
        controller.dismiss(animated: true)
        finish(nil)
    }

    func documentCameraViewController(_ controller: VNDocumentCameraViewController, didFailWithError error: Error) {
        controller.dismiss(animated: true)
        finish([], ["scan-\(TemporaryPick.stamp()).pdf"])
    }

    static func scaled(_ image: UIImage, longSide: CGFloat) -> UIImage {
        let long = max(image.size.width, image.size.height)
        guard long > longSide else { return image }
        let factor = longSide / long
        let size = CGSize(width: (image.size.width * factor).rounded(), height: (image.size.height * factor).rounded())
        let format = UIGraphicsImageRendererFormat()
        format.scale = 1
        return UIGraphicsImageRenderer(size: size, format: format).image { _ in image.draw(in: CGRect(origin: .zero, size: size)) }
    }
}

// MARK: - Voice note

/// Records until the user taps Done (Android: VoiceNoteActivity), then hands the recording over;
/// the conversation it goes to transcribes it on the phone and writes minutes. Leaving the app keeps
/// what was recorded: iOS stops the microphone for apps in the background.
final class VoiceNoteController: UIViewController, AVAudioRecorderDelegate {
    private static let minimumSeconds = 1.5
    private static let maximumSeconds: TimeInterval = 3600

    private var recorder: AVAudioRecorder?
    private var output: URL?
    private var startedAt: Date?
    private var handedOff = false
    private var timer: Timer?
    private var done: ((URL, String) -> Void)?
    private let elapsed = UILabel()
    private let status = UILabel()
    private let doneButton = UIButton(type: .system)

    static func present(from presenter: UIViewController, done: @escaping (URL, String) -> Void) {
        let controller = VoiceNoteController()
        controller.done = done
        controller.modalPresentationStyle = .overFullScreen
        controller.modalTransitionStyle = .crossDissolve
        presenter.present(controller, animated: true)
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        // A tap beside the card does nothing: it must not end the recording.
        view.backgroundColor = UIColor.black.withAlphaComponent(0.6)
        let card = UIStackView()
        card.axis = .vertical
        card.alignment = .center
        card.spacing = 12
        card.isLayoutMarginsRelativeArrangement = true
        card.directionalLayoutMargins = NSDirectionalEdgeInsets(top: 22, leading: 24, bottom: 18, trailing: 24)
        card.backgroundColor = .secondarySystemGroupedBackground
        card.layer.cornerRadius = 24
        card.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(card)

        let title = UILabel()
        title.text = UiText.of("录音速记", "Voice note")
        title.font = .preferredFont(forTextStyle: .headline)
        elapsed.text = Self.clock(0)
        elapsed.font = .monospacedDigitSystemFont(ofSize: 40, weight: .regular)
        elapsed.textColor = .systemRed
        status.font = .preferredFont(forTextStyle: .subheadline)
        status.textColor = .secondaryLabel
        status.numberOfLines = 0
        status.textAlignment = .center

        let cancel = UIButton(type: .system)
        cancel.setTitle(UiText.of("取消", "Cancel"), for: .normal)
        cancel.addTarget(self, action: #selector(cancelTapped), for: .touchUpInside)
        doneButton.setTitle(UiText.of("完成", "Done"), for: .normal)
        doneButton.titleLabel?.font = .preferredFont(forTextStyle: .headline)
        doneButton.addTarget(self, action: #selector(doneTapped), for: .touchUpInside)
        let buttons = UIStackView(arrangedSubviews: [cancel, doneButton])
        buttons.spacing = 40

        for item in [title, elapsed, status, buttons] { card.addArrangedSubview(item) }
        NSLayoutConstraint.activate([
            card.centerXAnchor.constraint(equalTo: view.centerXAnchor),
            card.centerYAnchor.constraint(equalTo: view.centerYAnchor),
            card.widthAnchor.constraint(equalToConstant: 320),
            status.widthAnchor.constraint(equalToConstant: 272),
        ])

        NotificationCenter.default.addObserver(self, selector: #selector(leaving), name: UIApplication.didEnterBackgroundNotification, object: nil)
        NotificationCenter.default.addObserver(self, selector: #selector(interrupted(_:)), name: AVAudioSession.interruptionNotification, object: nil)
        AVAudioApplication.requestRecordPermission { granted in
            DispatchQueue.main.async {
                if granted {
                    self.start()
                } else {
                    self.status.text = UiText.of("需要麦克风权限才能录音：在系统设置里允许 Agent Workspace 使用麦克风。",
                                                 "Recording needs microphone access: allow it for Agent Workspace in Settings.")
                }
            }
        }
    }

    private func start() {
        guard recorder == nil, !handedOff else { return }
        let folder = FileManager.default.temporaryDirectory.appendingPathComponent("pick-\(UUID().uuidString)", isDirectory: true)
        let format = DateFormatter()
        format.locale = Locale(identifier: "en_US_POSIX")
        format.dateFormat = "yyyyMMdd-HHmmss"
        let name = UiText.of("录音速记-\(format.string(from: Date())).m4a", "voice-note-\(format.string(from: Date())).m4a")
        let file = folder.appendingPathComponent(name)
        // 16 kHz mono speech: what the recognizer needs, about 15 MB an hour.
        let settings: [String: Any] = [AVFormatIDKey: kAudioFormatMPEG4AAC, AVSampleRateKey: 16000,
                                       AVNumberOfChannelsKey: 1, AVEncoderBitRateKey: 32000]
        do {
            try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
            let session = AVAudioSession.sharedInstance()
            try session.setCategory(.record, mode: .default)
            try session.setActive(true)
            let media = try AVAudioRecorder(url: file, settings: settings)
            media.delegate = self
            guard media.record(forDuration: Self.maximumSeconds) else { throw UserFacingError("the recorder did not start") }
            recorder = media
            output = file
            startedAt = Date()
        } catch {
            TemporaryPick.discard(file)
            status.text = UiText.of("无法开始录音：", "Could not start recording: ") + error.localizedDescription
            return
        }
        // The screen going off would stop the recording with the app.
        UIApplication.shared.isIdleTimerDisabled = true
        timer = Timer.scheduledTimer(withTimeInterval: 0.5, repeats: true) { [weak self] _ in
            guard let self, let startedAt = self.startedAt else { return }
            self.elapsed.text = Self.clock(Date().timeIntervalSince(startedAt))
        }
        status.text = UiText.of("正在录音。说完点「完成」，会在手机上转写并整理成纪要。",
                                "Recording. Tap Done when finished; it is transcribed on the phone and turned into minutes.")
    }

    private static func clock(_ seconds: TimeInterval) -> String {
        let whole = Int(seconds)
        return String(format: "%02d:%02d", whole / 60, whole % 60)
    }

    /// Stops the recorder; the recorded length, or nil when nothing was recording.
    private func stopRecorder() -> TimeInterval? {
        guard let media = recorder else { return nil }
        recorder = nil
        let length = startedAt.map { Date().timeIntervalSince($0) } ?? 0
        media.delegate = nil
        media.stop()
        timer?.invalidate()
        timer = nil
        UIApplication.shared.isIdleTimerDisabled = false
        try? AVAudioSession.sharedInstance().setActive(false, options: .notifyOthersOnDeactivation)
        return length
    }

    @objc private func doneTapped() { finish() }

    @objc private func leaving() { if recorder != nil { finish() } }

    @objc private func interrupted(_ note: Notification) {
        guard let raw = note.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt,
              AVAudioSession.InterruptionType(rawValue: raw) == .began, recorder != nil else { return }
        finish()
    }

    func audioRecorderDidFinishRecording(_ recorder: AVAudioRecorder, successfully flag: Bool) {
        // An hour went by.
        DispatchQueue.main.async { if self.recorder === recorder { self.finish() } }
    }

    private func finish() {
        guard !handedOff else { return }
        guard let length = stopRecorder() else {
            handedOff = true
            dismiss(animated: true)
            return
        }
        handedOff = true
        guard let file = output, length >= Self.minimumSeconds, FileManager.default.fileExists(atPath: file.path) else {
            if let output { TemporaryPick.discard(output) }
            let main = ShareInbox.shared.main
            dismiss(animated: true) { main?.showToast(UiText.of("录音太短，没有保存", "Too short; nothing was saved")) }
            return
        }
        let handOff = done
        dismiss(animated: true) { handOff?(file, file.lastPathComponent) }
    }

    @objc private func cancelTapped() {
        handedOff = true
        _ = stopRecorder()
        if let output { TemporaryPick.discard(output) }
        dismiss(animated: true)
    }

    deinit {
        NotificationCenter.default.removeObserver(self)
        if !handedOff, let output {
            recorder?.stop()
            TemporaryPick.discard(output)
            UIApplication.shared.isIdleTimerDisabled = false
        }
    }
}

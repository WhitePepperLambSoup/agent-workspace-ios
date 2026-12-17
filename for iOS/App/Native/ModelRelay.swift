import Network
import UIKit

/// Requests to the model that iOS itself carries on while the app is stopped (ios_adapter/relay.py).
///
/// A background URLSession belongs to the system: a transfer in it goes on when iOS has stopped the
/// app, also when iOS ended the app to free memory, and once it is over iOS wakes (or starts) the
/// app for about 30 s. A task that waits for the model gets one step further that way without the user.
/// It is for when the app has no time of its own left (BackgroundRun.outOfTime):
/// - the answer comes as one file, not word by word;
/// - a transfer asked for in the time iOS woke the app for is put off, by a minute at first and twice
///   as long after each further wake. One asked for in time of the app's own (beginBackgroundTask),
///   after iOS was told that its news was taken in, starts at once: hence the order in `woken`;
/// - while the app is stopped, iOS gives a transfer up that brings less than 1 KB a second (2 KB after
///   a minute, 4 KB after five), or nothing for about a minute, and tries it again later by itself. A
///   reply being written brings more; a model that thinks in silence for long does not come through;
/// - a transfer ends when the user closes the app in the app switcher.
///
/// Each request has three files in Caches/model-relay: `<id>.request` (its body, written by the
/// engine), `<id>.json` (this class's note, without the headers sent: they hold the key) and
/// `<id>.reply`. They go as soon as the engine has the answer, at the latest after a day.
final class ModelRelay: NSObject {
    static let shared = ModelRelay()

    private struct Item: Codable {
        var id: String
        var url: String
        var made = Date()
        /// "sent", "done" or "failed"
        var state = "sent"
        var status = 0
        var headers: [String: String] = [:]
        var error = ""
        /// iOS does not take requests to this address at all (plain HTTP).
        var refused = false
    }

    static let sessionName = (Bundle.main.bundleIdentifier ?? "agentworkspace") + ".model-relay"
    private static let keep: TimeInterval = 86400
    /// A server may stay silent while its model thinks; after this long iOS asks again.
    private static let silence: TimeInterval = 600
    /// With the tries iOS makes by itself, each of which the user may pay for.
    private static let longest: TimeInterval = 900

    private let lock = NSLock()
    private var items: [String: Item] = [:]
    private var tasks: [String: URLSessionDownloadTask] = [:]
    private var received: [String: Int64] = [:]
    private var loaded = false
    private var made: URLSession?
    /// When iOS had listed the transfers it still has from an earlier run.
    private var listed: Date?
    /// iOS woke the app for a transfer that is over, and its news is not all in yet.
    private var wokenAt: Date?
    /// Main queue only: iOS waits for this once the app has been woken for a transfer.
    private var wakeDone: (() -> Void)?

    private let delegateQueue: OperationQueue = {
        let queue = OperationQueue()
        queue.name = "model-relay"
        queue.maxConcurrentOperationCount = 1
        return queue
    }()

    /// Made at the first use; the transfers of an earlier run then report here.
    private func session() -> URLSession {
        load()
        lock.lock()
        defer { lock.unlock() }
        if let made { return made }
        let configuration = URLSessionConfiguration.background(withIdentifier: Self.sessionName)
        configuration.isDiscretionary = false
        configuration.sessionSendsLaunchEvents = true
        configuration.timeoutIntervalForRequest = Self.silence
        configuration.timeoutIntervalForResource = Self.longest
        configuration.httpShouldSetCookies = false
        configuration.httpCookieAcceptPolicy = .never
        configuration.urlCache = nil
        let session = URLSession(configuration: configuration, delegate: self, delegateQueue: delegateQueue)
        made = session
        session.getAllTasks { running in
            self.locked {
                for case let task as URLSessionDownloadTask in running {
                    if let id = task.taskDescription, self.items[id] != nil, self.tasks[id] == nil { self.tasks[id] = task }
                }
                self.listed = Date()
            }
        }
        return session
    }

    private static let folder: URL = {
        let base = FileManager.default.urls(for: .cachesDirectory, in: .userDomainMask)[0]
        return base.appendingPathComponent("model-relay", isDirectory: true)
    }()

    private static func file(_ id: String, _ kind: String) -> URL { folder.appendingPathComponent("\(id).\(kind)") }

    private func locked<T>(_ body: () -> T) -> T {
        lock.lock()
        defer { lock.unlock() }
        return body()
    }

    static func register(_ registry: NativeRegistry) {
        registry.register("ModelRelay", [
            "folder": { _ in
                try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
                return folder.path
            },
            "through": { _ in DispatchQueue.main.sync { BackgroundRun.shared.outOfTime } },
            "send": { args in
                try shared.send(try args.string(0), url: try args.string(1), headers: try args.string(2))
                return true
            },
            "state": { args in shared.state(try args.string(0)) },
            "kept": { _ in shared.kept() },
            "cancel": { args in
                shared.cancel(try args.string(0))
                return true
            },
        ])
    }

    // MARK: From the app

    /// At launch: transfers of an earlier run report to this one. Nothing is started without any.
    func start() {
        DispatchQueue.global(qos: .utility).async {
            self.load()
            if self.locked({ !self.items.isEmpty }) { _ = self.session() }
        }
    }

    /// iOS woke the app, or started it, because a transfer is over. `done` is called once the news
    /// is in; the app's own time in the background (BackgroundRun) lets the task go on after that.
    func woken(_ identifier: String, done: @escaping () -> Void) {
        dispatchPrecondition(condition: .onQueue(.main))
        guard identifier == Self.sessionName else { return done() }
        wakeDone = done
        locked { wokenAt = Date() }
        BackgroundRun.shared.woken("the model's answer is there")
        DispatchQueue.global(qos: .userInitiated).async { _ = self.session() }
        // Whatever happens, iOS gets its answer before its patience ends.
        DispatchQueue.main.asyncAfter(deadline: .now() + 20) { self.wakeOver() }
    }

    private func wakeOver() {
        dispatchPrecondition(condition: .onQueue(.main))
        let done = wakeDone
        wakeDone = nil
        locked { wokenAt = nil }
        done?()
    }

    /// A request is with iOS, or its answer waits for the engine.
    var busy: Bool { locked { items.values.contains { $0.state != "failed" } } }

    // MARK: From the engine

    private func send(_ id: String, url: String, headers: String) throws {
        guard let address = URL(string: url) else { throw UserFacingError("invalid address") }
        let body = try Data(contentsOf: Self.file(id, "request"))
        var request = URLRequest(url: address, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: Self.silence)
        request.httpMethod = "POST"
        for (name, value) in JSON.object(headers) ?? [:] {
            if let value = value as? String { request.setValue(value, forHTTPHeaderField: name) }
        }
        // Compressed, a reply would look slower than iOS puts up with.
        request.setValue("identity", forHTTPHeaderField: "Accept-Encoding")
        request.httpBody = body
        // A download, not an upload: iOS gives the app no answer to an upload made in the background.
        let task = session().downloadTask(with: request)
        task.taskDescription = id
        task.countOfBytesClientExpectsToSend = Int64(body.count) + 2048
        task.countOfBytesClientExpectsToReceive = 512 * 1024
        task.priority = URLSessionTask.highPriority
        let item = Item(id: id, url: url)
        locked {
            items[id] = item
            tasks[id] = task
            received[id] = 0
        }
        save(item)
        task.resume()
        if !id.hasPrefix("check-") {
            BackgroundLog.add("a request to the model (\(body.count / 1024) KB) goes on without the app")
        }
    }

    private func state(_ id: String) -> [String: Any] {
        _ = session()
        guard let item = locked({ items[id] }) else { return ["state": "failed", "error": "not known any more"] }
        let count: Int64 = locked { max(received[id] ?? 0, tasks[id]?.countOfBytesReceived ?? 0) }
        var hearing = false
        if item.state == "sent", locked({ tasks[id] == nil }) {
            // From an earlier run and over already: iOS is about to say how it ended. Not cancelled
            // meanwhile, as one that has not begun would be.
            let since = locked { listed }
            if let since, Date().timeIntervalSince(since) > 10 {
                return ["state": "failed", "error": "iOS has no such transfer any more"]
            }
            hearing = true
        }
        // The answer is there, and the engine hears of it in a moment: not to be taken back now.
        if item.state == "sent", locked({ wokenAt != nil }) { hearing = true }
        return ["state": item.state, "status": item.status, "headers": item.headers, "error": item.error,
                "refused": item.refused, "received": NSNumber(value: count), "hearing": hearing]
    }

    /// What an earlier run left: the engine looks whether a request continues one of these.
    private func kept() -> [[String: Any]] {
        load()
        if locked({ items.isEmpty }) { return [] }
        _ = session()
        return locked { items.values.filter { $0.state != "failed" }.map { ["id": $0.id, "url": $0.url, "state": $0.state] } }
    }

    private func cancel(_ id: String) {
        let task = locked { () -> URLSessionDownloadTask? in
            items[id] = nil
            received[id] = nil
            return tasks.removeValue(forKey: id)
        }
        task?.cancel()
        for kind in ["request", "json", "reply"] { try? FileManager.default.removeItem(at: Self.file(id, kind)) }
    }

    // MARK: Files

    /// Once per run: the notes of earlier runs, without those older than a day.
    private func load() {
        lock.lock()
        defer { lock.unlock() }
        guard !loaded else { return }
        loaded = true
        let files = (try? FileManager.default.contentsOfDirectory(at: Self.folder, includingPropertiesForKeys: nil)) ?? []
        for file in files where file.pathExtension == "json" {
            guard let data = try? Data(contentsOf: file), let item = try? JSONDecoder().decode(Item.self, from: data),
                  Date().timeIntervalSince(item.made) < Self.keep, item.state != "failed" else { continue }
            items[item.id] = item
        }
        for file in files where items[file.deletingPathExtension().lastPathComponent] == nil {
            let made = (try? FileManager.default.attributesOfItem(atPath: file.path))?[.creationDate] as? Date
            // A body written a moment ago belongs to a request that is being made.
            if made.map({ Date().timeIntervalSince($0) > 60 }) ?? true { try? FileManager.default.removeItem(at: file) }
        }
    }

    private func save(_ item: Item) {
        guard let data = try? JSONEncoder().encode(item) else { return }
        try? AppPaths.writeAtomically(data, to: Self.file(item.id, "json"))
    }

    private func change(_ id: String, _ body: (inout Item) -> Void) {
        let item = locked { () -> Item? in
            guard var item = items[id] else { return nil }
            body(&item)
            items[id] = item
            return item
        }
        if let item { save(item) }
    }

    // MARK: Self-check

    /// Off the main queue (NativeSelfCheck): a POST of 2 MB through the background session, to a
    /// listener of its own on this device that answers with what it received.
    func check() throws -> [String: Any] {
        let server = try EchoServer()
        defer { server.stop() }
        let id = "check-" + UUID().uuidString.prefix(8).lowercased()
        defer { cancel(id) }
        try FileManager.default.createDirectory(at: Self.folder, withIntermediateDirectories: true)
        let body = Data(repeating: 0x61, count: 2 * 1024 * 1024)
        try body.write(to: Self.file(id, "request"))
        let began = Date()
        try send(id, url: "http://127.0.0.1:\(server.port)/v1/chat/completions",
                 headers: JSON.string(["Authorization": "Bearer check", "Content-Type": "application/json"]))
        while Date().timeIntervalSince(began) < 60 {
            let now = state(id)
            let kind = now["state"] as? String ?? ""
            if kind == "failed" { throw UserFacingError("the request failed: \(now["error"] ?? "")") }
            if kind == "done" {
                let reply = (try? Data(contentsOf: Self.file(id, "reply"))) ?? Data()
                let said = String(decoding: reply.prefix(200), as: UTF8.self)
                guard now["status"] as? Int == 200, said == "POST Bearer check \(body.count)" else {
                    throw UserFacingError("the answer differs: \(now["status"] ?? "") \(said)")
                }
                return ["sent_bytes": body.count, "seconds": (Date().timeIntervalSince(began) * 100).rounded() / 100]
            }
            Thread.sleep(forTimeInterval: 0.1)
        }
        throw UserFacingError("no answer within 60 s")
    }
}

extension ModelRelay: URLSessionDownloadDelegate {
    func urlSession(_ session: URLSession, downloadTask: URLSessionDownloadTask, didWriteData bytesWritten: Int64,
                    totalBytesWritten: Int64, totalBytesExpectedToWrite: Int64) {
        guard let id = downloadTask.taskDescription else { return }
        locked { if items[id] != nil { received[id] = totalBytesWritten } }
    }

    func urlSession(_ session: URLSession, downloadTask: URLSessionDownloadTask, didFinishDownloadingTo location: URL) {
        guard let id = downloadTask.taskDescription, locked({ items[id] != nil }) else { return }
        let target = Self.file(id, "reply")
        do {
            try? FileManager.default.removeItem(at: target)
            try FileManager.default.moveItem(at: location, to: target)
        } catch {
            change(id) { $0.state = "failed"; $0.error = error.localizedDescription }
        }
    }

    func urlSession(_ session: URLSession, task: URLSessionTask, didCompleteWithError error: Error?) {
        guard let id = task.taskDescription else { return }
        let response = task.response as? HTTPURLResponse
        change(id) { item in
            guard item.state == "sent" else { return }
            if let error {
                item.state = "failed"
                item.error = error.localizedDescription
                item.refused = (error as? URLError)?.code == .appTransportSecurityRequiresSecureConnection
            } else {
                item.state = "done"
                item.status = response?.statusCode ?? 0
                for (name, value) in response?.allHeaderFields ?? [:] { item.headers["\(name)"] = "\(value)" }
            }
        }
        locked { _ = tasks.removeValue(forKey: id) }
        if !id.hasPrefix("check-"), let item = locked({ items[id] }) {
            let size = received(id)
            BackgroundLog.add(item.state == "done"
                ? "the model answered without the app: \(item.status), \(size / 1024) KB, \(Int(Date().timeIntervalSince(item.made))) s after it was asked"
                : "no answer from the model without the app: \(item.error)")
        }
    }

    func urlSessionDidFinishEvents(forBackgroundURLSession session: URLSession) {
        DispatchQueue.main.async { self.wakeOver() }
    }

    private func received(_ id: String) -> Int {
        let attributes = try? FileManager.default.attributesOfItem(atPath: Self.file(id, "reply").path)
        return (attributes?[.size] as? NSNumber)?.intValue ?? 0
    }
}

/// For the check: answers one HTTP request with its method, its key and the size of its body.
private final class EchoServer {
    private let listener: NWListener
    private let queue = DispatchQueue(label: "relay-check")
    private(set) var port: UInt16 = 0

    init() throws {
        let parameters = NWParameters.tcp
        parameters.requiredLocalEndpoint = .hostPort(host: "127.0.0.1", port: .any)
        listener = try NWListener(using: parameters)
        let ready = DispatchSemaphore(value: 0)
        listener.stateUpdateHandler = { state in
            switch state {
            case .ready, .failed: ready.signal()
            default: break
            }
        }
        listener.newConnectionHandler = { [queue] connection in
            connection.start(queue: queue)
            Self.read(connection, Data())
        }
        listener.start(queue: queue)
        _ = ready.wait(timeout: .now() + 10)
        guard let port = listener.port?.rawValue, port > 0 else { throw UserFacingError("the check's listener did not start") }
        self.port = port
    }

    func stop() { listener.cancel() }

    private static func read(_ connection: NWConnection, _ earlier: Data) {
        connection.receive(minimumIncompleteLength: 1, maximumLength: 256 * 1024) { data, _, over, error in
            var all = earlier
            if let data { all.append(data) }
            if let end = all.range(of: Data("\r\n\r\n".utf8)) {
                let head = String(decoding: all[..<end.lowerBound], as: UTF8.self).components(separatedBy: "\r\n")
                func field(_ name: String) -> String {
                    let line = head.first { $0.lowercased().hasPrefix(name + ":") }
                    return line.map { String($0.dropFirst(name.count + 1)).trimmingCharacters(in: .whitespaces) } ?? ""
                }
                let length = Int(field("content-length")) ?? 0
                let size = all.distance(from: end.upperBound, to: all.endIndex)
                if size >= length {
                    let method = head.first?.split(separator: " ").first.map(String.init) ?? ""
                    let text = "\(method) \(field("authorization")) \(size)"
                    let answer = "HTTP/1.1 200 OK\r\nContent-Type: text/event-stream\r\nContent-Length: \(text.utf8.count)\r\n"
                        + "Connection: close\r\n\r\n\(text)"
                    connection.send(content: Data(answer.utf8), completion: .contentProcessed { _ in connection.cancel() })
                    return
                }
            }
            guard !over, error == nil else { return connection.cancel() }
            read(connection, all)
        }
    }
}

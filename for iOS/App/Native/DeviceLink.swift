import AVFoundation
import Network
import PhotosUI
import UIKit
import UniformTypeIdentifiers
import UserNotifications
import Vision

// MARK: - Notices

/// What a paired computer sent or finished (Android: DeviceLinkNotices; mobile_management and
/// mobile_link give the facts, the wording is the app's): quiet notifications. Those that wait for the
/// user (an approval, a request to do something on this phone) may break through a Focus summary.
enum DeviceLinkNotices {
    static let textCategory = "agent-device-link-text"
    static let linkCategory = "agent-device-link-link"
    static let copyAction = "agent-device-link-copy"
    static let openAction = "agent-device-link-open"

    static func register(_ registry: NativeRegistry) {
        registry.register("DeviceLinkNotices", ["execute": { args in DeviceLinkNotices.execute(try args.string(0)) }])
        let copy = UNNotificationAction(identifier: copyAction, title: UiText.of("复制", "Copy"), options: [])
        let open = UNNotificationAction(identifier: openAction, title: UiText.of("打开", "Open"), options: [.foreground])
        NotificationCategories.add([
            UNNotificationCategory(identifier: textCategory, actions: [copy], intentIdentifiers: [], options: []),
            UNNotificationCategory(identifier: linkCategory, actions: [copy, open], intentIdentifiers: [], options: []),
        ])
    }

    static func execute(_ raw: String) -> String {
        guard let request = JSON.object(raw) else { return fail("invalid_arguments", "The notice is not JSON") }
        let action = request.string("action") ?? ""
        switch action {
        case "cancel":
            let tag = request.string("tag") ?? ""
            if !tag.trimmingCharacters(in: .whitespaces).isEmpty {
                UNUserNotificationCenter.current().removeDeliveredNotifications(withIdentifiers: ["agent-device-link:\(tag)"])
            }
            return JSON.ok()
        case "notify", "approval", "turn", "run", "file", "text", "conversation", "job", "online", "moved", "handoff":
            return notify(action, request)
        case "queue":
            return queue(request)
        default:
            return fail("invalid_arguments", "Unknown action")
        }
    }

    /// Tasks queued to start later are all done (mobile_task_queue): one quiet notice for the run,
    /// with each task's first line and the start of its result. Tapping it opens the conversation
    /// when the run had one, else the task center.
    private static func queue(_ request: [String: Any]) -> String {
        let done = request.int("done") ?? 0
        let failed = request.int("failed") ?? 0
        let stopped = request.int("stopped") ?? 0
        let heading = UiText.of(
            "队列完成：\(done) 个完成" + (failed > 0 ? "，\(failed) 个失败" : "") + (stopped > 0 ? "，\(stopped) 个已停止" : ""),
            "Queue finished: \(done) done" + (failed > 0 ? ", \(failed) failed" : "") + (stopped > 0 ? ", \(stopped) stopped" : ""))
        let tasks = (request["tasks"] as? [[String: Any]]) ?? []
        let body = tasks.map { task -> String in
            var outcome = String((task.string("result") ?? "").prefix(160))
            if outcome.trimmingCharacters(in: .whitespaces).isEmpty {
                switch task.string("state") {
                case "succeeded": outcome = UiText.of("已完成", "Done")
                case "failed": outcome = UiText.of("失败", "Failed")
                default: outcome = UiText.of("已停止", "Stopped")
                }
            }
            return "\(String((task.string("title") ?? "").prefix(80)))：\(outcome)"
        }.joined(separator: "\n")
        let content = UNMutableNotificationContent()
        content.title = heading
        content.body = body
        content.sound = nil
        content.threadIdentifier = "agent-task-queue"
        content.interruptionLevel = .passive
        let session = String((request.string("session_id") ?? "").prefix(256))
        content.userInfo = session.isEmpty
            ? ["device_link": "queue", "page": "btnTasksPage"]
            : ["device_link": "queue", "session_id": session]
        let id = String((request.string("id") ?? "").prefix(64))
        UNUserNotificationCenter.current().add(
            UNNotificationRequest(identifier: "agent-task-queue:\(id)", content: content, trigger: nil))
        return JSON.ok(["posted": true])
    }

    private static func fail(_ code: String, _ message: String) -> String {
        JSON.string(["ok": false, "code": code, "error": message])
    }

    private static func notify(_ action: String, _ request: [String: Any]) -> String {
        func field(_ key: String, _ limit: Int) -> String { String((request.string(key) ?? "").prefix(limit)) }
        let named = String(field("host", 200).trimmingCharacters(in: .whitespacesAndNewlines).prefix(60))
        let host = named.isEmpty ? UiText.of("电脑", "your computer") : named
        // "E2E-Desk 上的…" with a space after a name, "电脑上的…" without.
        let place = named.isEmpty ? host : "\(host) "
        let hostId = field("host_id", 128)
        let id = field("id", 128)
        let title = String(field("title", 400).trimmingCharacters(in: .whitespacesAndNewlines).prefix(120))
        // Shown up to 2000 characters; Copy takes all of it (a text from the computer is at most 64 KiB).
        let fullText = field("text", 65536)
        let text = String(fullText.prefix(2000))
        let finished = request.bool("finished") ?? false
        // A phone task that was to go on on the computer when the user left the app (mobile_away).
        let handoff = field("state", 20)
        let link = request.bool("link") ?? false
        let name = field("name", 80)
        let address = field("url", 80)
        // Finished turns and scheduled results from one computer replace each other (its page lists
        // them all); the rest are one notification each.
        let tag: String
        switch action {
        case "notify": tag = id.isEmpty ? String(text.prefix(40)) : id
        case "turn", "run", "online", "moved": tag = "\(action):\(hostId)"
        default: tag = "\(action):\(id.isEmpty ? hostId : id)"
        }
        let heading: String
        switch action {
        case "approval": heading = UiText.of("\(place)上的任务等你审批", "A task on \(host) needs your approval")
        case "run":
            heading = finished ? UiText.of("定时任务「\(title)」有结果了", "Scheduled task “\(title)” has a result")
                : UiText.of("定时任务「\(title)」没有完成", "Scheduled task “\(title)” did not finish")
        case "file": heading = UiText.of("收到 \(host) 发来的 \(name)", "Received \(name) from \(host)")
        case "text": heading = link ? UiText.of("\(host) 发来的链接", "Link from \(host)") : UiText.of("\(host) 发来的文字", "Text from \(host)")
        case "conversation": heading = UiText.of("\(host) 发来了对话「\(title)」", "Conversation “\(title)” from \(host)")
        case "job": heading = UiText.of("\(host) 想在这台手机上做事", "\(host) asks to do something on this phone")
        case "online": heading = UiText.of("\(host) 已上线", "\(host) is back online")
        case "moved": heading = UiText.of("在 \(address) 找到了 \(host)", "Found \(host) at \(address)")
        case "handoff":
            heading = handoff == "held" ? UiText.of("任务没有交给电脑", "The task was not handed to your computer")
                : handoff == "returned" ? UiText.of("电脑上的任务完成了", "The task finished on your computer")
                : UiText.of("电脑上的任务没有完成", "The task did not finish on your computer")
        default:
            heading = finished ? UiText.of("\(place)上的任务完成了", "Task finished on \(host)")
                : UiText.of("\(place)上的任务没有完成", "Task did not finish on \(host)")
        }
        let body: String
        switch action {
        case "turn": body = !title.isEmpty && !text.isEmpty ? "\(title)：\(text)" : (title.isEmpty ? text : title)
        case "file":
            let folder = field("folder", 60).isEmpty ? "来自电脑" : field("folder", 60)
            body = UiText.of("存在工作区的「\(folder)」文件夹", "Saved in your workspace, folder \(folder)")
        case "conversation": body = UiText.of("点开在手机上继续", "Tap to continue it on the phone")
        case "moved": body = UiText.of("点开选择是否换到这个地址", "Tap to choose whether to use this address")
        case "online": body = UiText.of("现在可以把任务交给它了", "You can hand tasks to it now")
        case "handoff":
            body = handoff == "held" ? UiText.of("需要你先在手机上确认", "Confirm it on the phone first")
                : (text.isEmpty ? UiText.of("点开查看对话", "Tap to open the conversation") : text)
        default: body = text
        }

        let settled = DispatchSemaphore(value: 0)
        var allowed = false
        UNUserNotificationCenter.current().getNotificationSettings { settings in
            allowed = [UNAuthorizationStatus.authorized, .provisional, .ephemeral].contains(settings.authorizationStatus)
            settled.signal()
        }
        _ = settled.wait(timeout: .now() + 3)
        guard allowed else { return JSON.ok(["posted": false]) }

        let content = UNMutableNotificationContent()
        content.title = heading
        content.body = body
        content.sound = nil
        content.threadIdentifier = "agent-device-link"
        // Silent on purpose: none of it is urgent enough to ring.
        content.interruptionLevel = action == "approval" || action == "job" || (action == "handoff" && handoff == "held")
            ? .active : .passive
        var info: [String: Any] = ["device_link": action, "host_id": hostId]
        switch action {
        case "notify": info["page"] = "btnOutboxPage"
        case "conversation", "handoff": info["session_id"] = field("session_id", 256)
        case "approval": info["section"] = "approvals"
        case "job": info["section"] = "jobs"
        case "file", "text", "run", "turn": info["section"] = "inbox"
        default: info["section"] = ""
        }
        let trimmed = text.trimmingCharacters(in: .whitespacesAndNewlines)
        if action == "text" && !trimmed.isEmpty {
            info["text"] = fullText
            content.categoryIdentifier = textCategory
            if link, let url = URL(string: trimmed), ["http", "https"].contains(url.scheme?.lowercased() ?? ""),
               url.host?.isEmpty == false {
                info["url"] = url.absoluteString
                content.categoryIdentifier = linkCategory
            }
        }
        content.userInfo = info
        let notice = UNNotificationRequest(identifier: "agent-device-link:\(tag)", content: content, trigger: nil)
        UNUserNotificationCenter.current().add(notice)
        return JSON.ok(["posted": true])
    }

    /// A device link notice the user acted on (TaskMonitor hands it over): Copy, Open, or its page.
    static func handle(_ response: UNNotificationResponse) -> Bool {
        let info = response.notification.request.content.userInfo
        guard info["device_link"] is String else { return false }
        switch response.actionIdentifier {
        case copyAction:
            if let text = info["text"] as? String { DispatchQueue.main.async { UIPasteboard.general.string = text } }
            UNUserNotificationCenter.current().removeDeliveredNotifications(withIdentifiers: [response.notification.request.identifier])
        case openAction:
            if let address = info["url"] as? String, let url = URL(string: address) {
                DispatchQueue.main.async { UIApplication.shared.open(url) }
            }
        default:
            var target: [String: Any] = [:]
            for key in ["session_id", "host_id", "section", "page"] {
                if let value = info[key] as? String { target[key] = value }
            }
            NotificationCenter.default.post(name: .deviceLinkNoticeOpened, object: nil, userInfo: target)
        }
        return true
    }
}

extension Notification.Name {
    static let deviceLinkNoticeOpened = Notification.Name("AgentWorkspaceDeviceLinkNoticeOpened")
}

// MARK: - Discovery

/// Computers on this network with the phone connection turned on (Android: ComputerDiscovery):
/// Agent Workspace announces `_agentworkspace._tcp` with its desktop id, whether it uses HTTPS, its
/// certificate fingerprint and whether it is showing a pairing code. What an announcement says proves
/// nothing, so a found computer only fills in the address; the user still compares the fingerprint or
/// scans the code. The first search asks the user for local network access.
enum ComputerDiscovery {
    struct Found {
        let name: String
        let url: String
        let tls: Bool
        let fingerprint: String?
        let id: String?
        let pairing: Bool

        var json: [String: Any] {
            ["name": name, "url": url, "tls": tls, "fingerprint": jsonValue(fingerprint), "id": jsonValue(id), "pairing": pairing]
        }
    }

    private static let serviceType = "_agentworkspace._tcp"
    fileprivate static let queue = DispatchQueue(label: "agent-workspace.computer-discovery")

    static func register(_ registry: NativeRegistry) {
        registry.register("ComputerDiscovery", ["discoverJson": { args in
            let timeout = TimeInterval(min(max(args.int(0, default: 5000), 1000), 15000)) / 1000
            let done = DispatchSemaphore(value: 0)
            var result: [Found] = []
            ComputerDiscovery.discover(timeout: timeout) { found in
                result = found
                done.signal()
            }
            _ = done.wait(timeout: .now() + timeout + 3)
            return JSON.string(result.map(\.json))
        }])
    }

    /// Looks for `timeout` seconds, then hands back what was found, computers waiting to pair first.
    static func discover(timeout: TimeInterval, done: @escaping ([Found]) -> Void) {
        queue.async { Search(done: done).start(timeout: timeout) }
    }

    /// One search, on `queue`: browses, and connects to each announced service once to learn its
    /// address (Bonjour gives a name; the page needs a host and port).
    private final class Search {
        private let browser = NWBrowser(for: .bonjourWithTXTRecord(type: ComputerDiscovery.serviceType, domain: nil), using: NWParameters())
        private var seen: Set<String> = []
        private var found: [String: Found] = [:]
        private var connections: [NWConnection] = []
        private var finished = false
        private let done: ([Found]) -> Void

        init(done: @escaping ([Found]) -> Void) {
            self.done = done
        }

        func start(timeout: TimeInterval) {
            browser.browseResultsChangedHandler = { [self] results, _ in
                for result in results { resolve(result) }
            }
            browser.stateUpdateHandler = { [self] state in
                if case .failed = state { finish() }
            }
            browser.start(queue: ComputerDiscovery.queue)
            ComputerDiscovery.queue.asyncAfter(deadline: .now() + timeout) { [self] in finish() }
        }

        private func resolve(_ result: NWBrowser.Result) {
            guard !finished, connections.count < 32, case .service(let name, _, _, _) = result.endpoint,
                  case .bonjour(let txt) = result.metadata, !seen.contains(name)
            else { return }
            seen.insert(name)
            let values = txt.dictionary
            guard values["v"] == "1" else { return }
            let parameters = NWParameters.tcp
            // The desktop listens on IPv4 as well; an IPv6 link-local address would need its interface.
            (parameters.defaultProtocolStack.internetProtocol as? NWProtocolIP.Options)?.version = .v4
            let connection = NWConnection(to: result.endpoint, using: parameters)
            connections.append(connection)
            connection.stateUpdateHandler = { [self] state in
                switch state {
                case .ready:
                    if case .hostPort(let host, let port)? = connection.currentPath?.remoteEndpoint {
                        record(name: name, host: host, port: port.rawValue, values: values)
                    }
                    connection.cancel()
                case .failed, .waiting:
                    connection.cancel()
                default:
                    break
                }
            }
            connection.start(queue: ComputerDiscovery.queue)
        }

        private func record(name: String, host: NWEndpoint.Host, port: UInt16, values: [String: String]) {
            let address: String
            switch host {
            case .ipv4(let value):
                guard !value.isLoopback, !value.isMulticast else { return }
                address = String(String(describing: value).split(separator: "%").first ?? "")
            case .ipv6(let value):
                guard !value.isLoopback, !value.isMulticast else { return }
                address = "[\(String(describing: value).split(separator: "%").first ?? "")]"
            default:
                return
            }
            guard !address.isEmpty, port > 0 else { return }
            func text(_ key: String) -> String? {
                let value = values[key]?.trimmingCharacters(in: .whitespaces) ?? ""
                return value.isEmpty ? nil : value
            }
            let tls = text("tls") == "1"
            let fingerprint = text("fp")?.lowercased()
            let goodFingerprint = fingerprint.flatMap { $0.range(of: "^[0-9a-f]{64}$", options: .regularExpression) != nil ? $0 : nil }
            if tls && goodFingerprint == nil { return }
            let id = text("id").flatMap { $0.range(of: "^[A-Za-z0-9._:-]{1,128}$", options: .regularExpression) != nil ? $0 : nil }
            let item = Found(name: String(name.prefix(100)), url: "\(tls ? "https" : "http")://\(address):\(port)", tls: tls,
                             fingerprint: tls ? goodFingerprint : nil, id: id, pairing: text("pair") == "1")
            found[id ?? item.url] = item
        }

        private func finish() {
            guard !finished else { return }
            finished = true
            browser.browseResultsChangedHandler = nil
            browser.stateUpdateHandler = nil
            browser.cancel()
            for connection in connections {
                connection.stateUpdateHandler = nil
                connection.cancel()
            }
            done(found.values.sorted { ($0.pairing ? 0 : 1, $0.name) < ($1.pairing ? 0 : 1, $1.name) })
        }
    }
}

// MARK: - Files for a computer

/// Files picked, photographed or shared for a paired computer (Android: ComputerSend): copied into
/// files/to-computer under a random name (the original name goes with it to the page), where the
/// engine (mobile_link) sends them from and deletes them once sent.
enum ComputerSend {
    static let maxFileBytes = 100 * 1024 * 1024
    private static let maxFiles = 50

    static var folder: URL {
        let url = AppPaths.filesDir.appendingPathComponent("to-computer", isDirectory: true)
        try? FileManager.default.createDirectory(at: url, withIntermediateDirectories: true)
        return url
    }

    /// A file name without folders or characters other systems refuse.
    static func safeName(_ raw: String?) -> String {
        let last = (raw ?? "").replacingOccurrences(of: "\\", with: "/").split(separator: "/").last.map(String.init) ?? ""
        let kept = last.unicodeScalars.filter { $0.value >= 32 && !"<>:\"|?*".unicodeScalars.contains($0) }
        var name = String(String.UnicodeScalarView(kept)).trimmingCharacters(in: .whitespaces)
        while name.hasPrefix(".") { name.removeFirst() }
        return name.isEmpty ? "file" : String(name.prefix(180))
    }

    private static func stagedName(_ name: String) -> String {
        var bytes = [UInt8](repeating: 0, count: 8)
        _ = SecRandomCopyBytes(kSecRandomDefault, bytes.count, &bytes)
        let random = bytes.map { String(format: "%02x", $0) }.joined()
        let ext = String((name as NSString).pathExtension.filter { $0.isASCII && ($0.isLetter || $0.isNumber) }.prefix(10))
        return ext.isEmpty ? random : "\(random).\(ext)"
    }

    /// Staged files left by a send that never happened are removed after a day.
    static func sweep() {
        let cutoff = Date().addingTimeInterval(-24 * 3600)
        let files = (try? FileManager.default.contentsOfDirectory(at: folder, includingPropertiesForKeys: [.contentModificationDateKey])) ?? []
        for file in files {
            let modified = (try? file.resourceValues(forKeys: [.contentModificationDateKey]).contentModificationDate) ?? .distantPast
            if modified < cutoff { try? FileManager.default.removeItem(at: file) }
        }
    }

    /// Moves `sources` (temporary copies the app owns) into the staging folder: {"ok", "files", "errors"}.
    static func stage(_ sources: [(url: URL, name: String)], moreErrors: [String] = []) -> [String: Any] {
        sweep()
        var files: [[String: Any]] = []
        var errors = moreErrors
        for source in sources.prefix(maxFiles) {
            let name = safeName(source.name)
            let size = (try? source.url.resourceValues(forKeys: [.fileSizeKey]).fileSize) ?? 0
            guard size <= maxFileBytes else {
                errors.append("\(name): > 100 MiB")
                TemporaryPick.discard(source.url)
                continue
            }
            let target = folder.appendingPathComponent(stagedName(name))
            do {
                try FileManager.default.moveItem(at: source.url, to: target)
                files.append(["staged": target.lastPathComponent, "name": name, "size": size])
            } catch {
                errors.append("\(name): unreadable")
            }
            // The "pick-" folder a picked item was copied into.
            TemporaryPick.discard(source.url)
        }
        if sources.count > maxFiles {
            sources.dropFirst(maxFiles).forEach { TemporaryPick.discard($0.url) }
            errors.append("only the first \(maxFiles) files")
        }
        return ["ok": !files.isEmpty, "files": files, "errors": errors]
    }

    /// Removes staged files the user took out of a send before sending.
    static func discard(_ namesJson: String) -> String {
        guard let names = JSON.parse(String(namesJson.prefix(20000))) as? [Any] else { return JSON.string(["ok": false]) }
        for case let name as String in names.prefix(50)
        where name.range(of: "^[A-Za-z0-9._-]{1,200}$", options: .regularExpression) != nil {
            try? FileManager.default.removeItem(at: folder.appendingPathComponent(name))
        }
        return JSON.ok()
    }
}

// MARK: - Pickers and the pairing code scanner

/// The Device connections page's native parts (Android: WebUiActivity's pairing scan, computer
/// picks and discovery). Results reach the page as events: agent-pairing-scan, agent-computer-files,
/// agent-computers-found.
final class DeviceLinkPickers {
    static let shared = DeviceLinkPickers()
    weak var main: MainViewController?

    private let lock = NSLock()
    private var scanning = false
    private var picking = false

    private func claim(_ flag: ReferenceWritableKeyPath<DeviceLinkPickers, Bool>) -> Bool {
        lock.lock()
        defer { lock.unlock() }
        if self[keyPath: flag] { return false }
        self[keyPath: flag] = true
        return true
    }

    private func release(_ flag: ReferenceWritableKeyPath<DeviceLinkPickers, Bool>) {
        lock.lock()
        self[keyPath: flag] = false
        lock.unlock()
    }

    private func send(_ event: String, _ detail: [String: Any]) {
        DispatchQueue.main.async { self.main?.dispatchPageEvent(event, detail: detail) }
    }

    // MARK: Pairing code

    /// Reads a computer's pairing QR code with the camera or from a picture; the page confirms
    /// before anything is sent.
    func scanPairingQr(camera: Bool) -> String {
        guard claim(\.scanning) else { return JSON.failure("A scan is already open") }
        DispatchQueue.main.async {
            guard let presenter = self.main?.topPresenter() else {
                return self.scanFinished(nil, camera: camera, cancelled: true)
            }
            if camera {
                QrScannerController.present(from: presenter) { text in self.scanFinished(text, camera: true, cancelled: text == nil) }
                return
            }
            TemporaryPick.present("images", from: presenter) { sources, _ in
                guard let source = sources?.first else {
                    return self.scanFinished(nil, camera: false, cancelled: sources?.isEmpty ?? true)
                }
                DispatchQueue.global(qos: .userInitiated).async {
                    let text = UIImage(contentsOfFile: source.url.path).flatMap(DeviceLinkPickers.decodeQr)
                    sources?.forEach { TemporaryPick.discard($0.url) }
                    self.scanFinished(text, camera: false, cancelled: false)
                }
            }
        }
        return JSON.ok()
    }

    private func scanFinished(_ text: String?, camera: Bool, cancelled: Bool) {
        release(\.scanning)
        if let text {
            send("agent-pairing-scan", ["ok": true, "text": String(text.prefix(4096))])
        } else if cancelled {
            send("agent-pairing-scan", ["ok": false, "cancelled": true])
        } else {
            send("agent-pairing-scan", ["ok": false, "camera": camera])
        }
    }

    /// The text of a QR code in a picture, also light on dark (a dark-mode screen), or nil.
    static func decodeQr(_ image: UIImage) -> String? {
        guard let base = image.cgImage ?? CIImage(image: image).flatMap({ CIContext().createCGImage($0, from: $0.extent) }) else { return nil }
        var candidates = [base]
        if let filter = CIFilter(name: "CIColorInvert") {
            filter.setValue(CIImage(cgImage: base), forKey: kCIInputImageKey)
            if let output = filter.outputImage, let inverted = CIContext().createCGImage(output, from: output.extent) {
                candidates.append(inverted)
            }
        }
        for candidate in candidates {
            let request = VNDetectBarcodesRequest()
            request.symbologies = [.qr]
            try? VNImageRequestHandler(cgImage: candidate, options: [:]).perform([request])
            if let text = request.results?.compactMap(\.payloadStringValue).first(where: { !$0.isEmpty }) { return text }
        }
        // Core Image's detector where Vision finds nothing (the Simulator, some older devices).
        let detector = CIDetector(ofType: CIDetectorTypeQRCode, context: nil, options: [CIDetectorAccuracy: CIDetectorAccuracyHigh])
        for candidate in candidates {
            let features = detector?.features(in: CIImage(cgImage: candidate)) ?? []
            if let text = features.compactMap({ ($0 as? CIQRCodeFeature)?.messageString }).first(where: { !$0.isEmpty }) { return text }
        }
        return nil
    }

    // MARK: Files for a computer

    /// Picks files ("files"), photos and videos ("photos") or takes a photo ("camera").
    func pickForComputer(_ kind: String) -> String {
        guard claim(\.picking) else { return JSON.failure("A picker is already open") }
        DispatchQueue.main.async {
            guard let presenter = self.main?.topPresenter(),
                  TemporaryPick.present(kind, from: presenter, completion: { sources, errors in self.picked(sources, errors: errors) })
            else {
                if kind == "camera" { self.main?.showToast(UiText.of("这台设备没有可用的相机", "No camera is available")) }
                return self.picked(nil)
            }
        }
        return JSON.ok()
    }

    /// nil: cancelled.
    private func picked(_ sources: [TemporaryPick.Source]?, errors: [String] = []) {
        guard let sources, !sources.isEmpty || !errors.isEmpty else {
            release(\.picking)
            send("agent-computer-files", ["ok": false, "cancelled": true])
            return
        }
        DispatchQueue.global(qos: .userInitiated).async {
            let staged = ComputerSend.stage(sources, moreErrors: errors.map { "\($0): unreadable" })
            self.release(\.picking)
            self.send("agent-computer-files", staged)
        }
    }

    // MARK: Discovery

    func discoverComputers() -> String {
        ComputerDiscovery.discover(timeout: 5) { found in
            self.send("agent-computers-found", ["computers": found.map(\.json)])
        }
        return JSON.ok()
    }
}

/// The camera, full screen, until it sees a QR code (the desktop's pairing code) or the user cancels.
final class QrScannerController: UIViewController, AVCaptureMetadataOutputObjectsDelegate {
    private let session = AVCaptureSession()
    private let sessionQueue = DispatchQueue(label: "agent-workspace.qr-scanner")
    private var completion: ((String?) -> Void)?
    private let message = UILabel()

    static func present(from presenter: UIViewController, completion: @escaping (String?) -> Void) {
        let scanner = QrScannerController()
        scanner.completion = completion
        let navigation = UINavigationController(rootViewController: scanner)
        navigation.modalPresentationStyle = .fullScreen
        presenter.present(navigation, animated: true)
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .black
        title = UiText.of("扫描电脑上的配对码", "Scan the code on your computer")
        navigationItem.leftBarButtonItem = UIBarButtonItem(barButtonSystemItem: .cancel, target: self, action: #selector(cancel))
        message.textColor = .white
        message.numberOfLines = 0
        message.textAlignment = .center
        message.font = .preferredFont(forTextStyle: .body)
        message.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(message)
        NSLayoutConstraint.activate([
            message.leadingAnchor.constraint(equalTo: view.safeAreaLayoutGuide.leadingAnchor, constant: 24),
            message.trailingAnchor.constraint(equalTo: view.safeAreaLayoutGuide.trailingAnchor, constant: -24),
            message.bottomAnchor.constraint(equalTo: view.safeAreaLayoutGuide.bottomAnchor, constant: -32),
        ])
        message.text = UiText.of("把电脑上「手机连接」里的二维码放进画面", "Point the camera at the QR code under Phone connection on your computer")
        switch AVCaptureDevice.authorizationStatus(for: .video) {
        case .authorized: configure()
        case .notDetermined:
            AVCaptureDevice.requestAccess(for: .video) { granted in
                DispatchQueue.main.async { granted ? self.configure() : self.denied() }
            }
        default: denied()
        }
    }

    private func denied() {
        message.text = UiText.of("相机权限未开启：在系统设置里允许 Agent Workspace 使用相机，或改用「从图片识别」。",
                                 "Camera access is off: allow it for Agent Workspace in Settings, or read the code from a picture instead.")
        navigationItem.rightBarButtonItem = UIBarButtonItem(title: UiText.of("去设置", "Settings"), style: .plain, target: self, action: #selector(openSettings))
    }

    @objc private func openSettings() {
        if let url = URL(string: UIApplication.openSettingsURLString) { UIApplication.shared.open(url) }
    }

    private func configure() {
        guard let device = AVCaptureDevice.default(for: .video), let input = try? AVCaptureDeviceInput(device: device),
              session.canAddInput(input) else {
            message.text = UiText.of("这台设备没有可用的相机", "No camera is available on this device")
            return
        }
        session.addInput(input)
        let output = AVCaptureMetadataOutput()
        guard session.canAddOutput(output) else { return }
        session.addOutput(output)
        output.setMetadataObjectsDelegate(self, queue: .main)
        output.metadataObjectTypes = [.qr]
        let preview = AVCaptureVideoPreviewLayer(session: session)
        preview.videoGravity = .resizeAspectFill
        preview.frame = view.layer.bounds
        view.layer.insertSublayer(preview, at: 0)
        sessionQueue.async { self.session.startRunning() }
    }

    override func viewDidLayoutSubviews() {
        super.viewDidLayoutSubviews()
        view.layer.sublayers?.compactMap { $0 as? AVCaptureVideoPreviewLayer }.forEach { $0.frame = view.layer.bounds }
    }

    func metadataOutput(_ output: AVCaptureMetadataOutput, didOutput objects: [AVMetadataObject], from connection: AVCaptureConnection) {
        guard completion != nil,
              let text = objects.compactMap({ ($0 as? AVMetadataMachineReadableCodeObject)?.stringValue }).first(where: { !$0.isEmpty })
        else { return }
        UIImpactFeedbackGenerator(style: .light).impactOccurred()
        finish(text)
    }

    @objc private func cancel() { finish(nil) }

    private func finish(_ text: String?) {
        guard let completion else { return }
        self.completion = nil
        sessionQueue.async { if self.session.isRunning { self.session.stopRunning() } }
        dismiss(animated: true) { completion(text) }
    }
}

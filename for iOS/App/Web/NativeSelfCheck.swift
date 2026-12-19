import ActivityKit
import AlarmKit
import CoreImage
import UIKit

/// A test of the native tools the engine calls: writes a PDF as text and as Markdown with math,
/// renders a page with text recognition, makes a long picture, checks a page, drives the in-app
/// browser, reads a pairing code from a picture, stages a file for a computer, looks for computers,
/// takes in a large picture, posts a device link notice, plans schedule notices, then the widgets,
/// alarms, automations, the on-device model engine and the Python sandbox. Started by 运行自检 on
/// 设备与工具 (Resources/ios-bridge.js); the CI start check's page walk presses it (--smoke-walk).
/// Each result goes to diagnostics/selfcheck.json, which the diagnostics report includes.
enum NativeSelfCheck {
    /// The checks in the order they run (the page shows progress against this list).
    static let checks = [
        "create_pdf text", "create_pdf markdown", "render_pdf with text recognition", "long_image", "read_image_text",
        "check_page", "browser",
        "pairing code from a picture", "files for a computer", "computers nearby", "share inbox", "device link notice",
        "schedule notices", "widgets", "system alarms", "trigger from an automation", "local models", "python sandbox",
        "python packages from the network", "python network", "apple model", "apple watch", "health", "speech language",
        "voice options", "store readiness", "icloud sync",
        "background run", "requests without the app",
    ]

    /// On someone's phone a check leaves their data alone; the start check's simulator has none.
    private enum Origin: String {
        case startCheck = "start check"
        case user = "button"
    }

    private static let stateLock = NSLock()
    private static var running = false
    private static var current: String?
    private static var completed = 0

    private static func locked<T>(_ body: () -> T) -> T {
        stateLock.lock()
        defer { stateLock.unlock() }
        return body()
    }

    static var isRunning: Bool { locked { running } }

    /// Off the main queue (a bridge call). Refused while a task runs: the checks use the agent's
    /// browser and Python sandbox, which the task may be using.
    static func start() -> String {
        let reply: (Int, [String: Any])
        do {
            reply = try HTTP.engine("GET", "/mobile/tasks?active=1", timeout: 3)
        } catch {
            return JSON.failure(UiText.of("引擎还没有启动好，请稍后再试", "The engine is not ready yet; try again shortly"))
        }
        guard (200..<300).contains(reply.0), let tasks = reply.1["tasks"] as? [[String: Any]] else {
            return JSON.failure(UiText.of("引擎还没有启动好，请稍后再试", "The engine is not ready yet; try again shortly"))
        }
        if tasks.contains(where: { ["running", "queued", "waiting_approval"].contains($0["state"] as? String ?? "") }) {
            return JSON.failure(UiText.of("有任务正在进行，结束后再运行自检", "A task is in progress; run the self-check after it ends"))
        }
        let fresh = locked { () -> Bool in
            guard !running else { return false }
            running = true
            current = nil
            completed = 0
            return true
        }
        guard fresh else { return JSON.ok(["running": true]) }
        let origin: Origin = ProcessInfo.processInfo.arguments.contains("--smoke-walk") ? .startCheck : .user
        DispatchQueue.global(qos: .userInitiated).async { run(origin) }
        return JSON.ok(["started": true])
    }

    /// Whether a check is running, which one, and the last record (also after a restart of the app).
    static func status() -> String {
        let (isRunning, step, done) = locked { (running, current, completed) }
        let file = AppPaths.diagnosticsDir.appendingPathComponent("selfcheck.json")
        let report = (try? String(contentsOf: file, encoding: .utf8)).flatMap { JSON.object($0) }
        return JSON.string(["running": isRunning, "current": jsonValue(step), "completed": done, "total": checks.count,
                            "report": jsonValue(report)])
    }

    private static func run(_ origin: Origin) {
        defer { locked { () -> Void in running = false; current = nil } }
        let header: [String: Any] = ["origin": origin.rawValue, "started_at": ISO8601DateFormatter().string(from: Date()),
                                     "app": Diagnostics.appVersion(), "device": Diagnostics.device()]
        var results: [[String: Any]] = []
        func record(_ name: String, _ body: () throws -> [String: Any]) {
            locked { current = name }
            let started = Date()
            var entry: [String: Any] = ["name": name]
            do {
                entry.merge(try body()) { _, new in new }
                entry["ok"] = entry["ok"] ?? true
            } catch {
                entry["ok"] = false
                entry["error"] = String(describing: error)
            }
            entry["seconds"] = (Date().timeIntervalSince(started) * 10).rounded() / 10
            results.append(entry)
            locked { completed = results.count }
            save(results, done: false, header: header)
        }

        var pdf: URL?
        record("create_pdf text") {
            let output = try job { root, id in
                try call(["action": "create_pdf", "request_id": id, "title": "自检 Self check",
                          "content": "第一行 first line\n第二行 second line\n" + String(repeating: "长文本 long text ", count: 400)])
                return root.appendingPathComponent("output.pdf")
            }
            pdf = output
            return ["bytes": size(output)]
        }
        record("create_pdf markdown") {
            try job { _, id in
                let answer = try call(["action": "create_pdf", "request_id": id, "format": "markdown", "title": "公式",
                                       "content": "## 二次方程\n\n$$x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}$$\n\n| a | b |\n|---|---|\n| 1 | 2 |"])
                return ["pages": jsonValue(answer["total_pages"]), "math_errors": jsonValue(answer["math_errors"])]
            }
        }
        record("render_pdf with text recognition") {
            guard let pdf else { throw Failure("no PDF from the first step") }
            return try job { root, id in
                try FileManager.default.copyItem(at: pdf, to: root.appendingPathComponent("input.pdf"))
                let answer = try call(["action": "render_pdf", "request_id": id, "pages": [1], "ocr": true])
                let page = (answer["outputs"] as? [[String: Any]])?.first ?? [:]
                let text = page["ocr_text"] as? String ?? ""
                guard text.contains("first line") || text.contains("第一行") else { throw Failure("recognized: \(text.prefix(120))") }
                return ["width": jsonValue(page["width"]), "height": jsonValue(page["height"]), "text": String(text.prefix(80))]
            }
        }
        record("long_image") {
            guard let pdf else { throw Failure("no PDF from the first step") }
            return try job { root, id in
                try FileManager.default.copyItem(at: pdf, to: root.appendingPathComponent("input.pdf"))
                let answer = try call(["action": "long_image", "request_id": id, "width": 1080])
                let outputs = answer["outputs"] as? [[String: Any]] ?? []
                return ["pictures": outputs.count, "height": jsonValue(outputs.first?["height"])]
            }
        }
        record("read_image_text") {
            // A picture with two lines of text and a QR code, as read_image_text reads a workspace picture.
            let folder = FileManager.default.temporaryDirectory.appendingPathComponent("selfcheck-\(UUID().uuidString)", isDirectory: true)
            try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
            defer { try? FileManager.default.removeItem(at: folder) }
            let picture = folder.appendingPathComponent("sign.png")
            let link = "https://example.com/selfcheck"
            guard let code = CIFilter(name: "CIQRCodeGenerator", parameters: ["inputMessage": Data(link.utf8)])?.outputImage?
                    .transformed(by: CGAffineTransform(scaleX: 10, y: 10)),
                  let codeImage = CIContext().createCGImage(code, from: code.extent)
            else { throw Failure("no QR code picture") }
            let format = UIGraphicsImageRendererFormat()
            format.scale = 1
            format.opaque = true
            try UIGraphicsImageRenderer(size: CGSize(width: 1200, height: 700), format: format).pngData { context in
                UIColor.white.setFill()
                context.fill(CGRect(x: 0, y: 0, width: 1200, height: 700))
                let style: [NSAttributedString.Key: Any] = [.font: UIFont.systemFont(ofSize: 56, weight: .semibold), .foregroundColor: UIColor.black]
                ("第一行 first line" as NSString).draw(at: CGPoint(x: 60, y: 80), withAttributes: style)
                ("合计 ¥42.00" as NSString).draw(at: CGPoint(x: 60, y: 200), withAttributes: style)
                UIImage(cgImage: codeImage).draw(in: CGRect(x: 820, y: 330, width: 330, height: 330))
            }.write(to: picture)
            let answer = try PhoneVision.recognize(["path": picture.path])
            let text = answer["text"] as? String ?? ""
            let codes = (answer["barcodes"] as? [[String: Any]])?.compactMap { $0["value"] as? String } ?? []
            guard text.contains("first line") || text.contains("第一行") else { throw Failure("recognized: \(text.prefix(120))") }
            guard codes.contains(link) else { throw Failure("codes: \(codes)") }
            // The same picture as pdf_tools puts it into a PDF.
            guard let jpeg = ShareInboxImages.jpeg(of: picture), jpeg.starts(with: [0xFF, 0xD8]),
                  let size = UIImage(data: jpeg)?.size, size == CGSize(width: 1200, height: 700)
            else { throw Failure("the picture was not converted to JPEG") }
            return ["text": String(text.prefix(80)), "codes": codes.count, "languages": jsonValue(answer["languages"])]
        }

        let folder = FileManager.default.temporaryDirectory.appendingPathComponent("selfcheck-\(UUID().uuidString)", isDirectory: true)
        let page = folder.appendingPathComponent("index.html")
        record("check_page") {
            // Isolated pages are kept offline twice: by their policy and by these rules.
            let compiled = DispatchSemaphore(value: 0)
            var rules = false
            DispatchQueue.main.async {
                IsolatedHtml.rules { list in
                    rules = list != nil
                    compiled.signal()
                }
            }
            _ = compiled.wait(timeout: .now() + 10)
            guard rules else { throw Failure("the rules that block the network did not compile") }
            try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
            let html = "<!doctype html><title>Self check</title><h1 id=t>页面自检</h1><img src=\"https://example.com/x.png\">"
                + "<script>document.getElementById('t').textContent += ' ok'; localStorage.setItem('k', '1');"
                + " console.error('deliberate error ' + localStorage.getItem('k'));</script>"
            try Data(html.utf8).write(to: page)
            let report = PageCheck.run(root: folder.path, path: "index.html")
            guard report["ok"] as? Bool == true else { throw Failure(JSON.string(report)) }
            let console = report["console"] as? [[String: Any]] ?? []
            guard let shown = report["page"] as? [String: Any], (shown["text"] as? Int ?? 0) > 0 else {
                throw Failure("no page report: \(JSON.string(report))")
            }
            guard console.contains(where: { ($0["text"] as? String)?.contains("deliberate error 1") == true }) else {
                throw Failure("the page's error was not reported: \(JSON.string(console))")
            }
            let refused = console.contains(where: { ($0["text"] as? String)?.contains("Content Security Policy") == true })
            return ["page": shown, "console": console.count, "refused": refused, "rules": rules]
        }
        record("browser") {
            let opened = try browser(["action": "open_file", "root": folder.path, "path": "index.html"])
            let value = try browser(["action": "evaluate", "script": "document.getElementById('t').textContent"])
            let text = value["value"] as? String ?? ""
            guard text.contains("页面自检 ok") else { throw Failure("page value: \(text)") }
            let shot = try browser(["action": "screenshot"])
            let picture = shot["screenshot"] as? [String: Any] ?? [:]
            let blocked = try browser(["action": "navigate", "url": "file:///etc/hosts"])
            // One heading of the page, enlarged; a script that fails says why; what asks for a new
            // window opens here; the computer version of a site.
            let part = try browser(["action": "screenshot", "rect": ["x": 0, "y": 0, "width": 1, "height": 0.25]])["screenshot"] as? [String: Any] ?? [:]
            guard let wide = part["width"] as? Int, let high = part["height"] as? Int, wide > high else { throw Failure("a part of the page: \(JSON.string(part))") }
            let wrong = try browser(["action": "evaluate", "script": "nothing.here"])
            guard (wrong["script_error"] as? String)?.contains("nothing") == true else { throw Failure("script error: \(JSON.string(wrong))") }
            try Data("<!doctype html><title>Second page</title><p id=t>second</p>".utf8).write(to: folder.appendingPathComponent("second.html"))
            _ = try browser(["action": "evaluate", "script": "{ const a = document.createElement('a'); a.href = 'second.html'; a.target = '_blank'; document.body.append(a); a.click(); } 1"])
            Thread.sleep(forTimeInterval: 0.5)
            let next = try browser(["action": "settle", "max_ms": 8000])
            guard next["title"] as? String == "Second page" else { throw Failure("a link to a new window: \(JSON.string(next))") }
            // A page may not lead to the app's own port (the delegate's answer, not only navigate's).
            if let port = EngineController.shared.baseURL.flatMap({ URL(string: $0)?.port }) {
                // The note comes once, with whichever answer is the first after the refusal.
                var kept = try browser(["action": "evaluate", "script": "location.href = 'http://127.0.0.1:\(port)/'; 1"])
                var told = kept["blocked_navigation"] != nil
                for _ in 0..<10 {
                    Thread.sleep(forTimeInterval: 0.5)
                    kept = try browser(["action": "settle", "max_ms": 8000])
                    told = told || kept["blocked_navigation"] != nil
                    if told { break }
                }
                guard kept["title"] as? String == "Second page", told else { throw Failure("the app's own port: \(JSON.string(kept))") }
            }
            // What the tools run inside pages, on this device's WebKit (android_adapter/browser.py: self_test).
            let (status, tested) = try HTTP.engine("POST", "/mobile/browser/test-page", body: [:], timeout: 60)
            guard status == 200 else { throw Failure("page scripts: \(status) \(JSON.string(tested))") }
            _ = try? browser(["action": "close"])
            return ["title": jsonValue(opened["title"]), "blank": jsonValue(picture["blank"]), "part": "\(wide)x\(high)",
                    "file_url_refused": blocked["ok"] as? Bool == false]
        }
        try? FileManager.default.removeItem(at: folder)

        record("pairing code from a picture") {
            let link = "agentworkspace://pair?host=selfcheck&code=123456"
            var found: [String: Any] = [:]
            for (name, inverted) in [("dark on light", false), ("light on dark", true)] {
                guard let picture = qrPicture(link, inverted: inverted) else { throw Failure("could not draw a code") }
                let text = DeviceLinkPickers.decodeQr(picture)
                guard text == link else { throw Failure("\(name): read \(text ?? "nothing")") }
                found[name] = true
            }
            return found
        }
        record("files for a computer") {
            let picked = FileManager.default.temporaryDirectory.appendingPathComponent("pick-\(UUID().uuidString)", isDirectory: true)
            try FileManager.default.createDirectory(at: picked, withIntermediateDirectories: true)
            let source = picked.appendingPathComponent("报告 report.txt")
            try Data("self check".utf8).write(to: source)
            let staged = ComputerSend.stage([(url: source, name: "../报告 report.txt")])
            guard let file = (staged["files"] as? [[String: Any]])?.first, let name = file["staged"] as? String else {
                throw Failure(JSON.string(staged))
            }
            let target = ComputerSend.folder.appendingPathComponent(name)
            guard FileManager.default.fileExists(atPath: target.path), !FileManager.default.fileExists(atPath: picked.path) else {
                throw Failure("not moved: \(JSON.string(staged))")
            }
            _ = ComputerSend.discard(JSON.string([name, "../agent-data"]))
            guard !FileManager.default.fileExists(atPath: target.path) else { throw Failure("discard left \(name)") }
            return ["file": jsonValue(file["name"]), "staged": name]
        }
        record("computers nearby") {
            let done = DispatchSemaphore(value: 0)
            var found: [ComputerDiscovery.Found]?
            ComputerDiscovery.discover(timeout: 2) { result in
                found = result
                done.signal()
            }
            guard done.wait(timeout: .now() + 6) == .success, let found else { throw Failure("the search never finished") }
            return ["found": found.count]
        }
        record("share inbox") {
            // A picture over the pixel budget: shrunk to JPEG on the way in. The start check then uploads
            // it to a conversation; on someone's phone it is discarded, so no conversation of theirs gets it.
            var target: (session: String, workspace: String)?
            if origin == .startCheck {
                let (status, listed) = try HTTP.engine("GET", "/sessions")
                guard status == 200, let session = (listed["sessions"] as? [[String: Any]])?.first,
                      let sessionId = session["id"] as? String, let workspaceId = session["workspace_id"] as? String
                else { throw Failure("no conversation to import into (\(status))") }
                target = (sessionId, workspaceId)
            }
            let folder = FileManager.default.temporaryDirectory.appendingPathComponent("pick-\(UUID().uuidString)", isDirectory: true)
            try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
            let picture = folder.appendingPathComponent("selfcheck.png")
            let renderer = UIGraphicsImageRenderer(size: CGSize(width: 3000, height: 2400), format: {
                let format = UIGraphicsImageRendererFormat()
                format.scale = 1
                format.opaque = true
                return format
            }())
            try renderer.pngData { context in
                UIColor.systemTeal.setFill()
                context.fill(CGRect(x: 0, y: 0, width: 3000, height: 2400))
                UIColor.white.setFill()
                context.fill(CGRect(x: 300, y: 300, width: 1200, height: 900))
            }.write(to: picture)
            let batch = ShareInbox.newId()
            ShareInbox.shared.capture([ShareInbox.Incoming(url: picture, name: "selfcheck.png")], batch: batch)
            func mine() -> [[String: Any]] {
                let snapshot = JSON.object(ShareInbox.shared.snapshot()) ?? [:]
                return (snapshot["items"] as? [[String: Any]] ?? []).filter { $0["batch_id"] as? String == batch }
            }
            var arrived: [String: Any]?
            for _ in 0..<100 where arrived == nil {
                if let item = mine().first, item["state"] as? String != "staging" { arrived = item } else { Thread.sleep(forTimeInterval: 0.1) }
            }
            try? FileManager.default.removeItem(at: folder)
            guard let item = arrived, item["state"] as? String == "pending", let id = item["id"] as? String else {
                throw Failure("did not arrive: \(JSON.string(mine()))")
            }
            let fitted = ["name": jsonValue(item["name"]), "media_type": jsonValue(item["media_type"]), "size": jsonValue(item["size"])]
            guard item["media_type"] as? String == "image/jpeg", item["name"] as? String == "selfcheck.jpg" else {
                _ = ShareInbox.shared.discard(JSON.string(["item_ids": [id]]))
                throw Failure("not shrunk: \(JSON.string(fitted))")
            }
            guard let target else {
                let removed = JSON.object(ShareInbox.shared.discard(JSON.string(["item_ids": [id]]))) ?? [:]
                guard removed["ok"] as? Bool == true, mine().isEmpty else { throw Failure("not discarded: \(JSON.string(removed))") }
                return ["fitted": fitted, "outcome": "discarded"]
            }
            let confirmed = JSON.object(ShareInbox.shared.confirm(JSON.string(["request_id": "selfcheck-\(UUID().uuidString)",
                "workspace_id": target.workspace, "session_id": target.session, "item_ids": [id]]))) ?? [:]
            guard confirmed["ok"] as? Bool == true else { throw Failure(JSON.string(confirmed)) }
            // The page attaches a ready item to its conversation and acknowledges it, which removes it.
            var outcome = "importing"
            var attachment: Any = NSNull()
            for _ in 0..<300 {
                guard let current = mine().first else { outcome = "attached by the page"; break }
                outcome = current["state"] as? String ?? "?"
                if outcome == "ready" {
                    attachment = jsonValue(current["attachment"])
                    _ = ShareInbox.shared.acknowledge(JSON.string(["item_ids": [id]]))
                    break
                }
                if outcome == "error" { throw Failure("import failed: \(JSON.string(current))") }
                Thread.sleep(forTimeInterval: 0.1)
            }
            guard outcome == "ready" || outcome == "attached by the page" else { throw Failure("still \(outcome)") }
            return ["fitted": fitted, "outcome": outcome, "attachment": attachment]
        }
        record("device link notice") {
            let answer = JSON.object(DeviceLinkNotices.execute(JSON.string(
                ["action": "text", "host": "Self check", "host_id": "selfcheck", "text": "https://example.com/", "link": true]))) ?? [:]
            guard answer["ok"] as? Bool == true else { throw Failure(JSON.string(answer)) }
            _ = DeviceLinkNotices.execute(JSON.string(["action": "cancel", "tag": "text:selfcheck"]))
            return ["posted": jsonValue(answer["posted"])]
        }
        record("schedule notices") {
            let now = Date()
            let stamp = ISO8601DateFormatter()
            let items: [[String: Any]] = [
                ["schedule_id": "every-hour", "enabled": true, "title": "每小时", "session_id": "s",
                 "next_due_at": stamp.string(from: now.addingTimeInterval(-90)), "repeat_seconds": 3600, "last_status": "submitted"],
                ["schedule_id": "once", "enabled": true, "title": "一次", "session_id": "s",
                 "next_due_at": "2099-01-02T03:04:05.123456+00:00", "repeat_seconds": NSNull(), "last_status": "scheduled"],
                ["schedule_id": "past", "enabled": true, "next_due_at": stamp.string(from: now.addingTimeInterval(-60)), "last_status": "scheduled"],
                ["schedule_id": "off", "enabled": false, "next_due_at": "2099-01-01T00:00:00+00:00"],
            ]
            let notices = ScheduleNotices.plan(items, now: now)
            let hourly = notices.filter { $0.scheduleId == "every-hour" }
            guard hourly.count == ScheduleNotices.perSchedule,
                  let first = hourly.first, abs(first.due.timeIntervalSince(now) - 3510) < 2 else {
                throw Failure("hourly: \(hourly.map { $0.due.timeIntervalSince(now) })")
            }
            guard let once = notices.first(where: { $0.scheduleId == "once" }),
                  abs(once.due.timeIntervalSince1970 - 4_071_006_245.123456) < 0.01 else { throw Failure("once missing or wrong time") }
            guard !notices.contains(where: { ["past", "off"].contains($0.scheduleId) }) else { throw Failure("past or disabled schedule planned") }
            return ["notices": notices.count]
        }
        record("widgets") {
            let prompt = "总结下面的内容 & list?\n"
            let link = AgentLinks.quick("text", text: prompt)
            let query = URLComponents(url: link, resolvingAgainstBaseURL: false)?.queryItems ?? []
            guard link.scheme == "agentworkspace", query.first(where: { $0.name == "text" })?.value == prompt else {
                throw Failure("link: \(link.absoluteString)")
            }
            let state = WidgetState(tasks: WidgetState.Tasks(active: 1, waiting: 0, preview: "p", sessionId: "s"),
                                    nextSchedule: WidgetState.Schedule(title: "t", due: Date(timeIntervalSince1970: 1_800_000_000)),
                                    card: nil, quickTasks: [WidgetState.QuickTask(title: "a", detail: "b", prompt: "c")])
            let encoder = JSONEncoder()
            encoder.dateEncodingStrategy = .secondsSince1970
            let decoder = JSONDecoder()
            decoder.dateDecodingStrategy = .secondsSince1970
            guard try decoder.decode(WidgetState.self, from: try encoder.encode(state)) == state else { throw Failure("state round trip") }
            let encoded = AgentLinks.query([("t", "a+b&c=d 中")])
            guard encoded == "t=a%2Bb%26c%3Dd%20%E4%B8%AD" else { throw Failure("query: \(encoded)") }
            guard let back = URL(string: "agentworkspace://shortcut/success/no-such-run?result=a%2Bb"),
                  ShortcutRunner.shared.finish(back) else { throw Failure("shortcut callback not recognized") }
            let embedded = Bundle.main.builtInPlugInsURL?.appendingPathComponent("AgentWidgets.appex")
            guard let embedded, FileManager.default.fileExists(atPath: embedded.path) else { throw Failure("no widget extension in the app") }
            return ["app_group": WidgetStore.available, "live_activities": ActivityAuthorizationInfo().areActivitiesEnabled]
        }
        record("system alarms") {
            // Reads only: setting one would wait for the permission prompt.
            guard #available(iOS 26.0, *) else { return ["available": false] }
            return ["available": true, "authorization": String(describing: AlarmManager.shared.authorizationState),
                    "listed": SystemAlarms.list().count]
        }
        record("trigger from an automation") {
            // The route the "Run Agent rule" intent posts to, with an event no rule starts from it (calendar
            // triggers fire from the engine's own clock), so none of the phone owner's rules runs.
            let (status, answer) = try HTTP.engine("POST", "/mobile/triggers/fire", body: ["kind": "calendar", "value": "", "previous": ""])
            guard status == 200, let started = answer["started"] as? [Any], started.isEmpty else {
                throw Failure("HTTP \(status): \(JSON.string(answer))")
            }
            return ["online": TriggerEvents.shared.isOnline]
        }
        record("local models") {
            // The engine library loads and takes the private model folder; no model is installed here.
            var seconds: [String: Double] = [:]
            var mark = Date()
            func lap(_ name: String) {
                seconds[name] = (Date().timeIntervalSince(mark) * 10).rounded() / 10
                mark = Date()
            }
            LocalModels.initialize()
            lap("start")
            let status = JSON.object(LocalModels.status()) ?? [:]
            lap("status")
            guard (status["available"] as? NSNumber)?.boolValue == true else {
                throw Failure("engine not available: \(JSON.string(status))")
            }
            guard (status["engine_revision"] as? String) == LocalModels.engineRevision else {
                throw Failure("engine revision \(status["engine_revision"] ?? "none")")
            }
            let plan = JSON.object(LocalModels.contextPlan("qwen3.5-0.8b-q4-k-m")) ?? [:]
            let planCode = ((plan["error"] as? [String: Any])?["code"] as? String) ?? ""
            guard planCode == "model_not_installed" else { throw Failure("context plan without a model: \(JSON.string(plan))") }
            lap("context_plan")
            // Vectors: one unit vector against itself and its opposite.
            let query = Data([127, 0, 0, 0]).base64EncodedString()
            let matrix = Data([127, 0, 0, 0, 129, 0, 0, 0]).base64EncodedString()
            let scores = try LocalModels.similaritiesBase64(query, matrix, 4)
            guard scores.count == 2, abs(scores[0] - 1) < 0.001, abs(scores[1] + 1) < 0.001 else {
                throw Failure("similarities \(scores)")
            }
            lap("similarities")
            var embedRefused = false
            do { _ = try LocalModels.embedBase64("embeddinggemma-300m-q8-0", "[\"a\"]", 256) } catch { embedRefused = true }
            guard embedRefused else { throw Failure("embedding without an installed model") }
            lap("embed_refused")
            let accelerator = LocalModels.acceleratorStatus()
            lap("accelerator")
            // How much memory iOS gives the app here: which larger models it offers (larger_models.py).
            let memory = LocalModels.memoryLimit()
            guard let limit = memory["limit"] as? Int, limit > 0 else { throw Failure("memory limit \(memory)") }
            let larger = ["qwen3.5-4b-q4-k-m", "qwen3.5-9b-q4-k-m", LocalModelContext.gemmaE4B].map { id -> [String: Any] in
                let plan = JSON.object(LocalModels.contextPlan(id)) ?? [:]
                return ["id": id, "answer": ((plan["error"] as? [String: Any])?["code"] as? String) ?? "plan"]
            }
            guard larger.allSatisfy({ ($0["answer"] as? String) == "model_not_installed" }) else {
                throw Failure("larger models not taken: \(larger)")
            }
            lap("memory")
            return ["model_root": status["model_root"] ?? NSNull(), "gpu_build": status["gpu_build"] ?? NSNull(),
                    "accelerator": accelerator, "memory_limit_mb": limit / 1_048_576,
                    "physical_memory_mb": (memory["physical"] as? Int ?? 0) / 1_048_576, "steps": seconds]
        }
        pythonChecks(record)
        // Apple's on-device model (AppleModel.swift): why it cannot run here, or a short answer and a
        // tool call when it can. Simulators and CI machines have no Apple Intelligence.
        record("apple model") {
            let status = AppleModel.status()
            guard status["available"] as? Bool == true else { return ["available": false, "reason": jsonValue(status["reason"])] }
            let answer = JSON.object(AppleModel.respond(JSON.string([
                "request_id": UUID().uuidString, "instructions": "Answer in one short sentence.",
                "prompt": "What is 2 + 3?", "max_output_tokens": 60,
            ]))) ?? [:]
            #if targetEnvironment(simulator)
            // The Simulator reports the model as available whenever the OS supports it, but answers
            // come from the Mac it runs on; a build machine without Apple Intelligence cannot answer.
            if answer["ok"] as? Bool != true {
                return ["available": true, "answered": false,
                        "skipped": "the Mac running the Simulator has no usable on-device model",
                        "error": String(JSON.string(answer).prefix(300))]
            }
            #endif
            guard answer["ok"] as? Bool == true, (answer["text"] as? String ?? "").contains("5") else {
                throw Failure("answer: \(JSON.string(answer).prefix(300))")
            }
            let parameters: [String: Any] = [
                "type": "object", "required": ["title"],
                "properties": ["title": ["type": "string"], "due": ["type": "string", "description": "YYYY-MM-DDTHH:MM"]],
            ]
            let reminder: [String: Any] = ["name": "add_reminder", "description": "Add a reminder to the Reminders app.",
                                           "parameters": parameters]
            let tool = JSON.object(AppleModel.respond(JSON.string([
                "request_id": UUID().uuidString, "instructions": "Use the tools when the task needs them.",
                "prompt": "Remind me to buy milk tomorrow at 9.", "tools": [reminder],
            ]))) ?? [:]
            let calls = tool["tool_calls"] as? [[String: Any]] ?? []
            return ["available": true, "answer": String((answer["text"] as? String ?? "").prefix(80)),
                    "tool_call": jsonValue(calls.first?["name"]), "tool_arguments": jsonValue(calls.first?["arguments"])]
        }
        // The watch app in the bundle (Watch/, WatchLink.swift); the simulator has no watch paired.
        // A signing tool may leave it out or rename the app, so only the start check insists.
        record("apple watch") {
            let info = NSDictionary(contentsOf: Bundle.main.bundleURL.appendingPathComponent("Watch/AgentWatch.app/Info.plist")) as? [String: Any]
            let companion = info?["WKCompanionAppBundleIdentifier"] as? String
            if origin == .startCheck {
                guard info != nil else { throw Failure("no Watch/AgentWatch.app in the app") }
                guard companion == Bundle.main.bundleIdentifier else { throw Failure("companion app: \(companion ?? "none")") }
            }
            var result = WatchLink.shared.status()
            result["embedded"] = info != nil
            result["companion_matches"] = companion == Bundle.main.bundleIdentifier
            result["watch_bundle"] = jsonValue(info?["CFBundleIdentifier"])
            result["list"] = try WatchLink.shared.check()
            return result
        }
        // Workouts and the rest from the Health app (HealthReader): how many records, not what they say.
        record("health") { try HealthReader.check() }
        record("speech language") { try speechLanguage() }
        record("voice options") { try voiceOptions() }
        record("store readiness") { try storeReadiness() }
        // iCloud sync of conversations (CloudSync): whether it can run here; the Simulator has no
        // iCloud account and the IPAs signed at home no container.
        record("icloud sync") { try CloudSync.shared.check() }
        // Whether the system lets a task go on after the user leaves the app (BackgroundRun), and
        // whether the next launch could tell how this run ended (RunRecord).
        record("background run") {
            guard let run = RunRecord.saved(), run.process == getpid(), run.memory > 0 else {
                throw Failure("no note about this run for the next launch")
            }
            let (started, answer) = BackgroundRun.check()
            let report = answer.merging(["memory_mb": run.memory]) { $1 }
            #if targetEnvironment(simulator)
            if !started { return report.merging(["skipped": "the Simulator does not run continued tasks"]) { $1 } }
            #endif
            guard started else { throw Failure("\(report["problem"] ?? "not started")") }
            return report
        }
        // Whether iOS carries out a request to the model on its own (ModelRelay).
        record("requests without the app") { try ModelRelay.shared.check() }
        var finished = header
        finished["finished_at"] = ISO8601DateFormatter().string(from: Date())
        save(results, done: true, header: finished)
    }

    /// run_python's sandbox (App/Native/PythonSandbox.swift) in a folder of its own: a cold start with
    /// a chart, a warm run, a run past its time and the one after it, a script with arguments and
    /// input, then packages that are not in the app (Pyodide's CDN, PyPI). The chart is kept as
    /// diagnostics/python-chart.png.
    private static func pythonChecks(_ record: (String, () throws -> [String: Any]) -> Void) {
        let sandbox = PythonSandbox.shared
        let root = FileManager.default.temporaryDirectory.appendingPathComponent("python-\(UUID().uuidString)", isDirectory: true)
        func python(_ request: [String: Any], timeout: TimeInterval) throws -> (result: [String: Any], seconds: Double) {
            var request = request
            request["root"] = root.path
            let started = Date()
            let result = sandbox.runToEnd(request, timeout: timeout)
            if let error = result["error"] as? String { throw Failure(error) }
            return (result, (Date().timeIntervalSince(started) * 100).rounded() / 100)
        }
        func timings(_ result: [String: Any], _ seconds: Double) -> [String: Any] {
            ["seconds": seconds, "startup": jsonValue(result["startup"]), "sync_ms": jsonValue(result["sync_ms"]),
             "prepare_ms": jsonValue(result["prepare_ms"]), "run_ms": jsonValue(result["run_ms"])]
        }
        func exists(_ path: String) -> Bool { FileManager.default.fileExists(atPath: root.appendingPathComponent(path).path) }
        // The page shows the first 240 characters of a failure: the exit code, the end of stderr
        // (the exception) and the files copied in come first, the whole result after. On a phone the
        // chart run once failed as a cut-off JSON that never reached its stderr.
        func runFailure(_ label: String, _ result: [String: Any]) -> Failure {
            let stderr = (result["stderr"] as? String ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
            let files = result["files"] as? [String: Any]
            var parts = ["exit \(result["exit_code"].map { "\($0)" } ?? "none")"]
            if let error = result["error"], !(error is NSNull) { parts.append("error \(JSON.string(error).prefix(200))") }
            if !stderr.isEmpty { parts.append("stderr …\(stderr.suffix(160))") }
            if let copied = files?["copied"] { parts.append("files copied in \(copied)") }
            return Failure("\(label): \(parts.joined(separator: "; ")) | \(JSON.string(result).prefix(1200))")
        }

        record("python sandbox") {
            guard PythonSandbox.available else { throw Failure("Pyodide is not in the app") }
            try FileManager.default.createDirectory(at: root.appendingPathComponent("sub"), withIntermediateDirectories: true)
            try Data("month,sales\n一月,10\n二月,14\n三月,9\n".utf8).write(to: root.appendingPathComponent("data.csv"))
            try Data("def double(x):\n    return x * 2\n".utf8).write(to: root.appendingPathComponent("helper.py"))
            try Data("to be deleted\n".utf8).write(to: root.appendingPathComponent("sub/old.txt"))
            try Data("import sys\nname = input()\nprint(__name__, sys.argv[1:], name)\nsys.exit(3)\n".utf8)
                .write(to: root.appendingPathComponent("sub/main.py"))
            var steps: [String: Any] = [:]

            let chartCode = """
            import csv, os
            import numpy as np
            import matplotlib.pyplot as plt
            from helper import double
            rows = list(csv.DictReader(open("data.csv", encoding="utf-8")))
            values = np.array([double(int(r["sales"])) for r in rows])
            print("rows", len(rows), "total", values.sum())
            plt.figure(figsize=(4, 3))
            plt.bar([r["month"] for r in rows], values)
            plt.title("季度销量 · 第一季度")
            plt.savefig("chart.png", dpi=100)
            os.remove("sub/old.txt")
            """
            let (cold, coldSeconds) = try python(["mode": "code", "code": chartCode, "timeout_seconds": 60], timeout: 240)
            let coldOut = cold["stdout"] as? String ?? ""
            guard cold["exit_code"] as? Int == 0, coldOut.contains("rows 3 total 66") else {
                throw runFailure("chart run", cold)
            }
            guard exists("chart.png"), !exists("sub/old.txt"),
                  let picture = UIImage(contentsOfFile: root.appendingPathComponent("chart.png").path), picture.size.width >= 300
            else { throw Failure("chart.png missing or old.txt kept: \(JSON.string(cold["files"]).prefix(800))") }
            try? FileManager.default.removeItem(at: AppPaths.diagnosticsDir.appendingPathComponent("python-chart.png"))
            try? FileManager.default.copyItem(at: root.appendingPathComponent("chart.png"),
                                              to: AppPaths.diagnosticsDir.appendingPathComponent("python-chart.png"))
            steps["cold_chart"] = timings(cold, coldSeconds)
            steps["cold_stderr"] = String((cold["stderr"] as? String ?? "").prefix(300))
            let status = sandbox.status()
            steps["boot_ms"] = jsonValue(status["boot_ms"])
            steps["version"] = jsonValue(status["version"])

            let (warm, warmSeconds) = try python(["mode": "code", "code": "import sys\nprint(sys.version.split()[0])", "timeout_seconds": 30], timeout: 60)
            guard warm["exit_code"] as? Int == 0, warm["startup"] as? String == "warm" else { throw runFailure("warm run", warm) }
            steps["warm_print"] = timings(warm, warmSeconds)
            steps["python"] = (warm["stdout"] as? String ?? "").trimmingCharacters(in: .whitespacesAndNewlines)

            let (warmChart, warmChartSeconds) = try python(["mode": "code", "code": chartCode.replacingOccurrences(of: "os.remove(\"sub/old.txt\")", with: ""),
                                                            "timeout_seconds": 30], timeout: 60)
            guard warmChart["exit_code"] as? Int == 0 else { throw runFailure("warm chart", warmChart) }
            steps["warm_chart"] = timings(warmChart, warmChartSeconds)
            steps["warm_chart_copied"] = jsonValue((warmChart["files"] as? [String: Any])?["copied"])

            // Pillow comes with matplotlib; named in packages it was reported "could not be loaded".
            let (pil, _) = try python(["mode": "code", "code": "from PIL import Image\nprint(Image.new('RGB', (2, 3)).size)",
                                       "packages": ["pillow"], "timeout_seconds": 30], timeout: 120)
            let pilFailed = ((pil["files"] as? [String: Any])?["packages"] as? [String: Any])?["failed"] as? [Any] ?? []
            guard pil["exit_code"] as? Int == 0, (pil["stdout"] as? String ?? "").contains("(2, 3)"), pilFailed.isEmpty else {
                throw runFailure("pillow named in packages", pil)
            }

            let (late, lateSeconds) = try python(["mode": "code", "code": "print('start', flush=True)\nwhile True:\n    pass", "timeout_seconds": 3], timeout: 60)
            guard late["timed_out"] as? Bool == true, (late["stdout"] as? String ?? "").contains("start") else {
                throw Failure("endless loop: \(JSON.string(late).prefix(800))")
            }
            steps["timeout"] = ["seconds": lateSeconds]

            let (script, scriptSeconds) = try python(["mode": "script", "script": "sub/main.py", "args": ["a", "b"], "input": "小王\n",
                                                      "timeout_seconds": 30], timeout: 120)
            guard script["exit_code"] as? Int == 3, (script["stdout"] as? String ?? "").contains("__main__ ['a', 'b'] 小王") else {
                throw runFailure("script after the timeout", script)
            }
            steps["after_timeout_script"] = timings(script, scriptSeconds)
            return steps
        }
        record("python packages from the network") {
            guard PythonSandbox.available else { throw Failure("Pyodide is not in the app") }
            let code = """
            import pandas as pd
            df = pd.DataFrame({"月份": ["一月", "二月"], "销量": [10, 14]})
            df.to_excel("out.xlsx", index=False)
            print(pd.__version__, len(df))
            """
            let (first, firstSeconds) = try python(["mode": "code", "code": code, "packages": ["openpyxl"], "timeout_seconds": 60], timeout: 300)
            let packages = (first["files"] as? [String: Any])?["packages"] as? [String: Any] ?? [:]
            guard first["exit_code"] as? Int == 0, exists("out.xlsx") else {
                throw Failure("pandas + openpyxl: failed \(JSON.string(packages["failed"]).prefix(800)); "
                    + "stderr …\((first["stderr"] as? String ?? "").suffix(500)); \(JSON.string(first["error"]).prefix(300))")
            }
            let (again, againSeconds) = try python(["mode": "code", "code": code, "timeout_seconds": 60], timeout: 120)
            guard again["exit_code"] as? Int == 0 else { throw runFailure("second run", again) }
            return ["first": timings(first, firstSeconds), "loaded": jsonValue(packages["loaded"]),
                    "second": timings(again, againSeconds)]
        }
        // network_hosts (SandboxNetwork.swift): urllib and requests reach the approved host, another
        // host is refused, a local name is not taken, and a run without hosts reaches nothing.
        record("python network") {
            guard PythonSandbox.available else { throw Failure("Pyodide is not in the app") }
            let code = """
            import json, urllib.request, urllib.error
            with urllib.request.urlopen("https://pypi.org/pypi/micropip/json", timeout=30) as answer:
                print("urllib", answer.status, json.load(answer)["info"]["name"])
            try:
                urllib.request.urlopen("https://example.com/", timeout=30)
                print("other host reached")
            except urllib.error.HTTPError as error:
                print("other host", error.code)
            import requests
            answer = requests.get("https://pypi.org/pypi/micropip/json", timeout=30)
            print("requests", answer.status_code, answer.json()["info"]["name"])
            """
            let (online, seconds) = try python(["mode": "code", "code": code, "network_hosts": ["pypi.org"], "timeout_seconds": 90],
                                               timeout: 300)
            let out = online["stdout"] as? String ?? ""
            guard out.contains("urllib 200 micropip"), out.contains("other host 403") else { throw runFailure("urllib", online) }
            guard out.contains("requests 200 micropip") else { throw runFailure("requests", online) }
            let local = sandbox.runToEnd(["root": root.path, "mode": "code", "code": "1", "network_hosts": ["localhost"]], timeout: 30)
            guard local["error"] != nil else { throw Failure("localhost was taken: \(JSON.string(local).prefix(300))") }
            let (offline, _) = try python(["mode": "code", "timeout_seconds": 30, "code": """
            import urllib.request
            try:
                urllib.request.urlopen("https://pypi.org/", timeout=10)
                print("reached")
            except Exception as error:
                print("refused", type(error).__name__)
            """], timeout: 120)
            guard (offline["stdout"] as? String ?? "").contains("refused") else { throw runFailure("run without hosts", offline) }
            try? FileManager.default.removeItem(at: root)
            return ["online": timings(online, seconds), "stdout": String(out.prefix(300)),
                    "offline": String((offline["stdout"] as? String ?? "").prefix(120))]
        }
        try? FileManager.default.removeItem(at: root)
    }

    /// What App Review looks at that the app itself can see: folders that can be fetched again stay
    /// out of backups, both privacy manifests are in the bundle, and where updates come from.
    /// Which language voice input listens in and replies are read in; changes nothing.
    private static func speechLanguage() throws -> [String: Any] {
        let names = ["zh-Hans-AU": "zh-CN", "zh-Hans-CN": "zh-CN", "zh-Hant-TW": "zh-TW", "zh-Hant-HK": "zh-HK",
                     "zh-Hant": "zh-TW", "yue-Hant-HK": "zh-HK", "en-AU": "en-AU", "ja-JP": "ja-JP"]
        for (system, expected) in names where SpeechLanguage.recognizerName(system) != expected {
            throw Failure("\(system) became \(SpeechLanguage.recognizerName(system)), not \(expected)")
        }
        guard SpeechLanguage.isSupported("zh-CN") else { throw Failure("no recognizer for zh-CN") }
        let chinese = SpeechLanguage.voiceLanguage(for: "帮我把这周的跑步记录整理成表格，按日期排好。")
        let english = SpeechLanguage.voiceLanguage(for: "Put this week's runs in a table, sorted by date.")
        guard chinese.hasPrefix("zh") else { throw Failure("a Chinese reply would be read as \(chinese)") }
        guard english.hasPrefix("en") else { throw Failure("an English reply would be read as \(english)") }
        return ["listens_in": SpeechLanguage.current(), "tried": SpeechLanguage.candidates(),
                "offered": SpeechLanguage.choices(), "chinese_voice": chinese, "english_voice": english]
    }

    /// What the page opens voice input with (VoiceOptions): phrases to expect and when listening
    /// ends; reads a sample, opens nothing.
    private static func voiceOptions() throws -> [String: Any] {
        let long = String(repeating: "x", count: 61)
        let sample = #"{"hints":["handleJump"," useEffect ","handleJump","","\#(long)"],"pause":"manual"}"#
        let options = VoiceOptions.parse(sample)
        guard options.hints == ["handleJump", "useEffect"] else { throw Failure("hints read as \(options.hints)") }
        guard options.endSilence == nil, options.longest == 300 else { throw Failure("manual pause read as \(options.pause)") }
        let plain = VoiceOptions.parse(nil)
        guard plain.endSilence == 1.8, plain.longest == 60, VoiceOptions.parse("not json") == plain else {
            throw Failure("voice input without options does not listen as before")
        }
        guard VoiceOptions.parse(#"{"pause":"long"}"#).endSilence == 4 else { throw Failure("long pause is not 4 s") }
        let many = (1...150).map { "\"w\($0)\"" }.joined(separator: ",")
        guard VoiceOptions.parse("{\"hints\":[\(many)]}").hints.count == 100 else { throw Failure("more than 100 hints kept") }
        let joined = [VoiceOptions.joined("把 handleJump", "改成三段跳"), VoiceOptions.joined("rename it", "to jumpTwice")]
        guard joined == ["把 handleJump改成三段跳", "rename it to jumpTwice"] else { throw Failure("joined as \(joined)") }
        return ["hints": options.hints.count, "pause": options.pause, "joined": joined]
    }

    private static func storeReadiness() throws -> [String: Any] {
        BackupExclusion.apply()
        let folders = BackupExclusion.status()
        let backedUp = folders.filter { $0["excluded"] as? Bool != true }.compactMap { $0["folder"] as? String }
        let appManifest = Bundle.main.url(forResource: "PrivacyInfo", withExtension: "xcprivacy") != nil
        let extensions = (try? FileManager.default.contentsOfDirectory(
            at: Bundle.main.builtInPlugInsURL ?? Bundle.main.bundleURL.appendingPathComponent("PlugIns"),
            includingPropertiesForKeys: nil)) ?? []
        let withoutManifest = extensions.filter { $0.pathExtension == "appex" }
            .filter { !FileManager.default.fileExists(atPath: $0.appendingPathComponent("PrivacyInfo.xcprivacy").path) }
            .map { $0.lastPathComponent }
        let result: [String: Any] = [
            "backups_skip": folders, "privacy_manifest": appManifest, "extensions": extensions.map { $0.lastPathComponent },
            "distribution": UpdateCheck.fromAppStore ? "appstore" : "sideload",
            "ai_consent_services": AiConsent.agreedHosts().count,
        ]
        var problems: [String] = []
        if !backedUp.isEmpty { problems.append("backed up: " + backedUp.joined(separator: ", ")) }
        if !appManifest { problems.append("no PrivacyInfo.xcprivacy in the app") }
        if !withoutManifest.isEmpty { problems.append("no PrivacyInfo.xcprivacy in " + withoutManifest.joined(separator: ", ")) }
        guard problems.isEmpty else { throw Failure(problems.joined(separator: "; ") + " — " + JSON.string(result)) }
        return result
    }

    /// A QR code as a picture, as the desktop shows it (or as a dark-mode screenshot shows it).
    private static func qrPicture(_ text: String, inverted: Bool) -> UIImage? {
        guard let filter = CIFilter(name: "CIQRCodeGenerator") else { return nil }
        filter.setValue(Data(text.utf8), forKey: "inputMessage")
        filter.setValue("M", forKey: "inputCorrectionLevel")
        guard var image = filter.outputImage else { return nil }
        if inverted, let invert = CIFilter(name: "CIColorInvert") {
            invert.setValue(image, forKey: kCIInputImageKey)
            image = invert.outputImage ?? image
        }
        let scaled = image.transformed(by: CGAffineTransform(scaleX: 12, y: 12))
        // A quiet zone around it, in the background colour.
        let padded = scaled.transformed(by: CGAffineTransform(translationX: 48, y: 48))
            .composited(over: CIImage(color: inverted ? .black : .white).cropped(to: scaled.extent.insetBy(dx: -48, dy: -48).offsetBy(dx: 48, dy: 48)))
        guard let cgImage = CIContext().createCGImage(padded, from: padded.extent) else { return nil }
        return UIImage(cgImage: cgImage)
    }

    private struct Failure: Error, CustomStringConvertible {
        let description: String
        init(_ description: String) { self.description = description }
    }

    @discardableResult
    private static func call(_ request: [String: Any]) throws -> [String: Any] {
        let answer = JSON.object(DocumentBridge.execute(JSON.string(request))) ?? [:]
        guard answer["ok"] as? Bool == true else { throw Failure(JSON.string(answer)) }
        return answer
    }

    /// A document job, released afterwards whatever happens.
    private static func job<T>(_ body: (URL, String) throws -> T) throws -> T {
        let started = JSON.object(DocumentBridge.startJob()) ?? [:]
        guard let id = started["job_id"] as? String, let root = started["root"] as? String else { throw Failure(JSON.string(started)) }
        defer { _ = DocumentBridge.release(id) }
        let result = try body(URL(fileURLWithPath: root), id)
        if let url = result as? URL {
            // Kept for the steps after this one.
            let kept = FileManager.default.temporaryDirectory.appendingPathComponent("selfcheck-\(UUID().uuidString).pdf")
            try FileManager.default.copyItem(at: url, to: kept)
            return kept as! T
        }
        return result
    }

    private static func browser(_ request: [String: Any]) throws -> [String: Any] {
        let answer = JSON.object(AgentBrowser.shared.execute(JSON.string(request))) ?? [:]
        if request["action"] as? String == "navigate" { return answer }
        guard answer["ok"] as? Bool == true else { throw Failure(JSON.string(answer)) }
        return answer
    }

    private static func size(_ url: URL) -> Int {
        (try? url.resourceValues(forKeys: [.fileSizeKey]).fileSize) ?? 0
    }

    private static func save(_ results: [[String: Any]], done: Bool, header: [String: Any]) {
        let failed = results.filter { $0["ok"] as? Bool != true }.map { $0["name"] as? String ?? "" }
        var report = header
        report["done"] = done
        report["failed"] = failed
        report["results"] = results
        try? Data(JSON.string(report).utf8).write(to: AppPaths.diagnosticsDir.appendingPathComponent("selfcheck.json"), options: .atomic)
    }
}

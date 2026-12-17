import UIKit

extension Notification.Name {
    /// ProviderSettings.save wrote new provider settings (main queue).
    static let providerSettingsSaved = Notification.Name("AgentWorkspace.providerSettingsSaved")
}

/// Asks before the conversation goes to a cloud AI service, saying what is sent and to whom (App
/// Store guideline 5.1.2(i)). The answers live in ai-consent.json, which the engine reads before
/// every request to a model service (ios_adapter/ai_consent.py): nothing reaches a service the user
/// has not agreed to, whether the main model, a sub-agent's or a scheduled task's. The on-device
/// model and a computer on the local network are the user's own and are not asked about.
enum AiConsent {
    private static var file: URL { AppPaths.file("ai-consent.json") }
    private static let lock = NSLock()
    private static var presenting = false

    // MARK: Answers

    static func agreedHosts() -> [String: Any] {
        lock.lock()
        defer { lock.unlock() }
        guard let data = try? Data(contentsOf: file),
              let object = try? JSONSerialization.jsonObject(with: data) as? [String: Any]
        else { return [:] }
        return object["hosts"] as? [String: Any] ?? [:]
    }

    static func agree(_ host: String, name: String) {
        lock.lock()
        defer { lock.unlock() }
        var hosts: [String: Any] = [:]
        if let data = try? Data(contentsOf: file),
           let object = try? JSONSerialization.jsonObject(with: data) as? [String: Any] {
            hosts = object["hosts"] as? [String: Any] ?? [:]
        }
        hosts[host.lowercased()] = ["name": name, "at": Int(Date().timeIntervalSince1970 * 1000)]
        if let data = try? JSONSerialization.data(withJSONObject: ["hosts": hosts], options: [.sortedKeys]) {
            try? AppPaths.writeAtomically(data, to: file)
        }
    }

    static func withdraw(_ host: String) {
        lock.lock()
        defer { lock.unlock() }
        guard let data = try? Data(contentsOf: file),
              var object = try? JSONSerialization.jsonObject(with: data) as? [String: Any]
        else { return }
        var hosts = object["hosts"] as? [String: Any] ?? [:]
        hosts.removeValue(forKey: host.lowercased())
        object["hosts"] = hosts
        if let data = try? JSONSerialization.data(withJSONObject: object, options: [.sortedKeys]) {
            try? AppPaths.writeAtomically(data, to: file)
        }
    }

    /// For 隐私 on 关于与更新 (ios-bridge.js): the services agreed to, the latest first.
    static func listing() -> String {
        let services: [[String: Any]] = agreedHosts().map { host, answer in
            let answer = answer as? [String: Any] ?? [:]
            return ["host": host, "name": answer.string("name") ?? host, "at": answer["at"] as? Int ?? 0]
        }
        return JSON.ok(["services": services.sorted { ($0["at"] as? Int ?? 0) > ($1["at"] as? Int ?? 0) }])
    }

    // MARK: Which services are asked about

    static func host(of baseUrl: String) -> String? {
        URL(string: baseUrl)?.host?.trimmingCharacters(in: CharacterSet(charactersIn: "[]."))
            .lowercased()
    }

    /// This phone or the local network, as ai_consent.is_own_device decides.
    static func isOwnDevice(_ host: String) -> Bool {
        let host = host.lowercased()
        if host.isEmpty || host == "localhost" || host.hasSuffix(".local") || host.hasSuffix(".localhost")
            || host.hasSuffix(".home.arpa") {
            return true
        }
        if host.contains(":") {  // IPv6: loopback, link-local, unique local
            return host == "::1" || host.hasPrefix("fe80:") || host.hasPrefix("fc") || host.hasPrefix("fd")
        }
        let parts = host.split(separator: ".").compactMap { Int($0) }
        guard parts.count == 4, host.split(separator: ".").count == 4 else { return false }
        switch (parts[0], parts[1]) {
        case (127, _), (10, _), (192, 168), (169, 254): return true
        case (172, let second): return (16...31).contains(second)
        default: return false
        }
    }

    /// The display name of the service at this address: the preset's, or the host.
    static func serviceName(_ baseUrl: String) -> String {
        let plain = ProviderSettings.trimmed(baseUrl)
        if let preset = ProviderSettings.presets.first(where: { ($0.baseUrl).map(ProviderSettings.trimmed) == plain }) {
            return preset.name
        }
        return host(of: baseUrl) ?? baseUrl
    }

    /// The host the current settings would send to without consent, if any.
    static func pendingHost(_ settings: ProviderSettings = ProviderSettings.load()) -> String? {
        guard !ProviderSettings.isEmbedded(settings.baseUrl), let host = host(of: settings.baseUrl),
              !isOwnDevice(host), agreedHosts()[host] == nil
        else { return nil }
        // Nothing is sent before a key is saved (Ollama needs none).
        let ready = settings.protocolName == "ollama"
            || ProviderSettings.apiKeyFor(settings.protocolName, settings.baseUrl) != nil
        return ready ? host : nil
    }

    // MARK: Asking

    /// When the page is ready and after provider settings are saved.
    static func ensure(from main: MainViewController) {
        guard !ProcessInfo.processInfo.arguments.contains("--smoke-walk") else { return }
        let settings = ProviderSettings.load()
        guard let host = pendingHost(settings) else { return }
        present(host: host, name: serviceName(settings.baseUrl), from: main)
    }

    /// The engine asked (a request was held back): the host it was going to send to.
    static func register(_ registry: NativeRegistry) {
        registry.register("AiConsent", [
            "ask": { arguments in
                let host = try arguments.string(0).lowercased()
                guard !isOwnDevice(host), agreedHosts()[host] == nil else { return nil }
                let settings = ProviderSettings.load()
                let name = Self.host(of: settings.baseUrl) == host ? serviceName(settings.baseUrl) : host
                DispatchQueue.main.async {
                    guard let main = MainViewController.active else { return }
                    present(host: host, name: name, from: main)
                }
                return nil
            },
        ])
    }

    static func present(host: String, name: String, from main: MainViewController) {
        dispatchPrecondition(condition: .onQueue(.main))
        guard !presenting, agreedHosts()[host] == nil else { return }
        presenting = true
        let service = name == host ? host : "\(name)（\(host)）"
        let serviceEnglish = name == host ? host : "\(name) (\(host))"
        let alert = UIAlertController(
            title: UiText.of("把对话发给 \(name)？", "Send conversations to \(name)?"),
            message: UiText.of(
                """
                为了生成回复，Agent Workspace 会把下面这些内容发给 \(service)：
                • 你输入的消息和附件
                • AI 为完成任务读取的工作区文件、网页和工具结果
                • 你批准后 AI 查看的日历、联系人、位置、健康数据等个人信息
                • 同一对话里之前的消息

                \(name) 按它自己的隐私政策处理这些内容。不同意的话不会发送任何内容，也可以改用手机上的本地模型。
                """,
                """
                To write its replies, Agent Workspace sends the following to \(serviceEnglish):
                • the messages and attachments you send
                • workspace files, web pages and tool results the AI reads for the task
                • calendar, contacts, location, Health data and other personal details the AI looks at after you approve
                • earlier messages of the same conversation

                \(name) handles them under its own privacy policy. If you do not agree, nothing is sent; you can also use an on-device model instead.
                """),
            preferredStyle: .alert)
        alert.addAction(UIAlertAction(title: UiText.of("不同意", "Don't Agree"), style: .cancel) { _ in
            presenting = false
        })
        alert.addAction(UIAlertAction(title: UiText.of("同意", "Agree"), style: .default) { _ in
            presenting = false
            agree(host, name: name)
            main.showToast(UiText.of("已同意，可以发送了", "Agreed: you can send now"))
        })
        alert.preferredAction = alert.actions.last
        main.topPresenter().present(alert, animated: true)
    }
}

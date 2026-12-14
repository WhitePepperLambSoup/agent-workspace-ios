import CryptoKit
import Foundation

/// The model provider settings (Android: MobileProviderSettings), kept in provider-settings.json
/// with the API key in the Keychain, one key per provider address.
struct ProviderPreset {
    let name: String
    let protocolName: String
    let baseUrl: String?
    let models: [String]
}

struct ProviderSettings {
    var protocolName = "openai-compatible"
    var baseUrl = "https://api.openai.com/v1"
    var model = "gpt-6-sol"
    var apiKey: String?
    var reasoningEffort = "auto"
    var autonomy = "workspace"
    var localContextTokens = 0
    var localMemoryMode = "balanced"
    var localThreads = 0
    var localTimeoutSeconds = 0
    var contextSummaryEnabled = true
    var allowLanHttp = false

    static let protocols = ["openai-compatible", "anthropic", "gemini", "ollama"]
    static let autonomies = ["workspace", "yolo", "full_access"]
    static let localContextOptions = [0, 4096, 8192, 16384, 32768, 65536, 131072, 262144]
    static let localMemoryModes = ["balanced", "extended"]
    static let embeddedQwenBaseUrl = "http://127.0.0.1:8080/embedded-qwen/v1"
    static let maxLocalThreads = 16
    static let maxLocalTimeoutSeconds = 7200
    private static let thinkingLevels = ["low", "medium", "high", "xhigh", "max"]

    private static let openAiModels = ["gpt-6-sol", "gpt-6-luna", "gpt-6-astra", "gpt-5.6-sol", "gpt-5.6-terra", "gpt-5.6-luna"]
    private static let anthropicModels = ["claude-sonnet-5-5", "claude-opus-5-5", "claude-fable-5-1", "claude-opus-5", "claude-fable-5"]
    private static let geminiModels = ["gemini-3.8-flash", "gemini-3.7-flash"]
    private static let deepSeekModels = ["deepseek-flash", "deepseek-v4-pro"]
    private static let grokModels = ["grok-4.7", "grok-4.6"]
    private static let qwenModels = ["qwen3.8-max", "qwen3.8-max-0902", "qwen3.8-flash", "qwen3.7-plus"]
    private static let kimiModels = ["kimi-k3", "kimi-k2.7-code", "kimi-k2.7-code-highspeed", "kimi-k2.6"]
    private static let glmModels = ["glm-5.3", "glm-5.3-flash", "glm-5.3-flashx", "glm-5.2"]
    private static let miniMaxModels = [
        "MiniMax-M3", "MiniMax-M2.7", "MiniMax-M2.7-highspeed", "MiniMax-M2.5", "MiniMax-M2.5-highspeed",
        "MiniMax-M2.1", "MiniMax-M2.1-highspeed", "MiniMax-M2",
    ]
    private static let mistralModels = [
        "zai-glm-5-3", "zai-glm-5-2", "zai-glm-5", "zai-glm-latest", "mistral-medium-3-5", "mistral-medium-3",
        "mistral-medium-latest", "mistral-small-2603", "mistral-small-latest", "mistral-large-2512",
        "mistral-large-latest", "ministral-14b-2512", "ministral-8b-2512", "ministral-3b-2512",
        "ministral-14b-latest", "ministral-8b-latest", "ministral-3b-latest",
    ]
    private static let cohereModels = [
        "command-a-plus-05-2026", "command-a-03-2025", "command-a-reasoning-08-2025", "command-r7b-12-2024",
        "command-r-08-2024", "command-r-plus-08-2024",
    ]
    private static let ollamaModels = ["qwen3-coder:latest", "qwen3:latest", "deepseek-r1:latest", "gemma3:latest"]

    private static var cloudModels: [String] {
        var seen = Set<String>()
        return (openAiModels + anthropicModels + geminiModels + deepSeekModels + grokModels + qwenModels + kimiModels
            + glmModels + miniMaxModels + mistralModels + cohereModels + ["deepseek-v4-pro-0813"])
            .filter { seen.insert($0).inserted }
    }

    static func modelSuggestions(_ protocolName: String) -> [String] {
        switch protocolName {
        case "openai-compatible": return cloudModels
        case "anthropic": return anthropicModels
        case "gemini": return geminiModels
        case "ollama": return ollamaModels
        default: return []
        }
    }

    /// The Android list without its on-device entry: on-device models are chosen from the local
    /// model menu (selectLocalModel), not with an API key.
    static let presets: [ProviderPreset] = [
        ProviderPreset(name: "OpenAI", protocolName: "openai-compatible", baseUrl: "https://api.openai.com/v1", models: openAiModels),
        ProviderPreset(name: "DeepSeek", protocolName: "openai-compatible", baseUrl: "https://api.deepseek.com", models: deepSeekModels),
        ProviderPreset(name: "Anthropic", protocolName: "anthropic", baseUrl: "https://api.anthropic.com/v1", models: anthropicModels),
        ProviderPreset(name: "Gemini", protocolName: "gemini", baseUrl: "https://generativelanguage.googleapis.com/v1beta", models: geminiModels),
        ProviderPreset(name: "xAI", protocolName: "openai-compatible", baseUrl: "https://api.x.ai/v1", models: grokModels),
        ProviderPreset(name: "Qwen (China)", protocolName: "openai-compatible", baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1", models: qwenModels),
        ProviderPreset(name: "Qwen (International)", protocolName: "openai-compatible", baseUrl: "https://dashscope-intl.aliyuncs.com/compatible-mode/v1", models: qwenModels),
        ProviderPreset(name: "Kimi", protocolName: "openai-compatible", baseUrl: "https://api.moonshot.ai/v1", models: kimiModels),
        ProviderPreset(name: "GLM (Z.AI)", protocolName: "openai-compatible", baseUrl: "https://api.z.ai/api/paas/v4", models: glmModels),
        ProviderPreset(name: "GLM (China)", protocolName: "openai-compatible", baseUrl: "https://open.bigmodel.cn/api/paas/v4", models: glmModels),
        ProviderPreset(name: "MiniMax", protocolName: "openai-compatible", baseUrl: "https://api.minimax.io/v1", models: miniMaxModels),
        ProviderPreset(name: "Mistral", protocolName: "openai-compatible", baseUrl: "https://api.mistral.ai/v1", models: mistralModels),
        ProviderPreset(name: "Cohere", protocolName: "openai-compatible", baseUrl: "https://api.cohere.ai/compatibility/v1", models: cohereModels),
        ProviderPreset(name: "OpenRouter", protocolName: "openai-compatible", baseUrl: "https://openrouter.ai/api/v1", models: []),
        ProviderPreset(name: "硅基流动 SiliconFlow", protocolName: "openai-compatible", baseUrl: "https://api.siliconflow.cn/v1", models: []),
        ProviderPreset(name: "火山方舟 Volcengine Ark", protocolName: "openai-compatible", baseUrl: "https://ark.cn-beijing.volces.com/api/v3", models: []),
        ProviderPreset(name: "Ollama", protocolName: "ollama", baseUrl: "http://127.0.0.1:11434", models: ollamaModels),
        ProviderPreset(name: "Custom (OpenAI)", protocolName: "openai-compatible", baseUrl: nil, models: modelSuggestions("openai-compatible")),
        ProviderPreset(name: "Custom (Anthropic)", protocolName: "anthropic", baseUrl: nil, models: modelSuggestions("anthropic")),
        ProviderPreset(name: "Custom (Gemini)", protocolName: "gemini", baseUrl: nil, models: modelSuggestions("gemini")),
        ProviderPreset(name: "Custom (Ollama)", protocolName: "ollama", baseUrl: nil, models: modelSuggestions("ollama")),
    ]

    static func trimmed(_ url: String) -> String {
        var value = url
        while value.hasSuffix("/") { value.removeLast() }
        return value
    }

    static func isEmbedded(_ baseUrl: String) -> Bool { trimmed(baseUrl) == embeddedQwenBaseUrl }

    static func presetIndex(_ protocolName: String, _ baseUrl: String) -> Int {
        if let known = presets.firstIndex(where: {
            $0.protocolName == protocolName && $0.baseUrl.map { trimmed($0).lowercased() == trimmed(baseUrl).lowercased() } == true
        }) { return known }
        return presets.firstIndex(where: { $0.protocolName == protocolName && $0.baseUrl == nil }) ?? 0
    }

    static func reasoningEfforts(_ protocolName: String, _ baseUrl: String, _ model: String) -> [String] {
        let url = URL(string: baseUrl)
        let officialHttps = url?.scheme == "https" && (url?.port == nil || url?.port == 443)
        func matches(_ names: String...) -> Bool { names.contains { model == $0 || model.hasPrefix("\($0)-") } }
        if protocolName == "openai-compatible", officialHttps, url?.host == "api.openai.com" {
            if matches("gpt-6-astra") { return ["auto"] + thinkingLevels }
            if matches("gpt-6-sol", "gpt-6-luna", "gpt-5.6-sol", "gpt-5.6-terra", "gpt-5.6-luna") {
                return ["auto", "none"] + thinkingLevels
            }
        }
        if protocolName == "openai-compatible", officialHttps, url?.host == "api.deepseek.com",
           matches("deepseek-flash", "deepseek-v4-pro") {
            return ["auto", "none", "low", "high", "max"]
        }
        if protocolName == "anthropic", matches("claude-fable-5", "claude-opus-5", "claude-sonnet-5-5") {
            return ["auto"] + thinkingLevels
        }
        return ["auto"]
    }

    // MARK: Endpoints (ProviderEndpoints)

    static func isLoopbackHost(_ host: String?) -> Bool {
        guard let host = host?.lowercased() else { return false }
        return host == "localhost" || host == "127.0.0.1" || host == "::1" || host == "[::1]" || host.hasPrefix("127.")
    }

    static func isPrivateLanHost(_ host: String?) -> Bool {
        guard var host = host?.lowercased() else { return false }
        host = host.trimmingCharacters(in: CharacterSet(charactersIn: "[]"))
        let parts = host.split(separator: ".").compactMap { Int($0) }
        if parts.count == 4, host.split(separator: ".").count == 4, parts.allSatisfy({ (0...255).contains($0) }) {
            if parts[0] == 10 { return true }
            if parts[0] == 172, (16...31).contains(parts[1]) { return true }
            if parts[0] == 192, parts[1] == 168 { return true }
            if parts[0] == 169, parts[1] == 254 { return true }
            if parts[0] == 100, (64...127).contains(parts[1]) { return true }
            return false
        }
        if host.contains(":") {
            return host.hasPrefix("fc") || host.hasPrefix("fd") || host.hasPrefix("fe80")
        }
        return false
    }

    static func endpointAllowed(scheme: String?, host: String?, allowLanHttp: Bool) -> Bool {
        guard let host, !host.isEmpty else { return false }
        if scheme == "https" { return true }
        guard scheme == "http" else { return false }
        if isLoopbackHost(host) { return true }
        return allowLanHttp && isPrivateLanHost(host)
    }

    // MARK: Storage

    private static let lock = NSRecursiveLock()
    private static var file: URL { AppPaths.file("provider-settings.json") }

    static func readStored() -> [String: String] {
        guard let data = try? Data(contentsOf: file),
              let object = try? JSONSerialization.jsonObject(with: data) as? [String: Any]
        else { return [:] }
        return object.compactMapValues { $0 as? String }
    }

    static func writeStored(_ values: [String: String]) throws {
        let data = try JSONSerialization.data(withJSONObject: values, options: [.sortedKeys])
        try AppPaths.writeAtomically(data, to: file)
    }

    static func credentialTarget(_ protocolName: String, _ baseUrl: String) -> String {
        let url = URL(string: baseUrl)
        let scheme = url?.scheme ?? "https"
        let port = url?.port ?? (scheme == "https" ? 443 : 80)
        let origin = "\(scheme)://\((url?.host ?? "").lowercased()):\(port)"
        let digest = SHA256.hash(data: Data(origin.utf8)).map { String(format: "%02x", $0) }.joined()
        return "mobile-provider/\(protocolName)/\(digest)"
    }

    static func apiKeyFor(_ protocolName: String, _ baseUrl: String) -> String? {
        EmbeddedSecrets.getCredential(credentialTarget(protocolName, baseUrl))
    }

    static func load() -> ProviderSettings {
        lock.lock()
        defer { lock.unlock() }
        let stored = readStored()
        var settings = ProviderSettings()
        settings.protocolName = stored["protocol"] ?? settings.protocolName
        settings.baseUrl = stored["base_url"] ?? settings.baseUrl
        settings.model = stored["model"] ?? settings.model
        let efforts = reasoningEfforts(settings.protocolName, settings.baseUrl, settings.model)
        settings.reasoningEffort = stored["reasoning_effort"].flatMap { efforts.contains($0) ? $0 : nil } ?? "auto"
        settings.autonomy = stored["autonomy"].flatMap { autonomies.contains($0) ? $0 : nil } ?? "workspace"
        settings.localContextTokens = stored["local_context_tokens"].flatMap(Int.init).flatMap {
            $0 == 0 || (512...262144).contains($0) ? $0 : nil
        } ?? 0
        settings.localMemoryMode = stored["local_memory_mode"].flatMap { localMemoryModes.contains($0) ? $0 : nil } ?? "balanced"
        settings.localThreads = stored["local_threads"].flatMap(Int.init).flatMap { (0...maxLocalThreads).contains($0) ? $0 : nil } ?? 0
        settings.localTimeoutSeconds = stored["local_timeout_seconds"].flatMap(Int.init)
            .flatMap { (0...maxLocalTimeoutSeconds).contains($0) ? $0 : nil } ?? 0
        settings.contextSummaryEnabled = stored["context_summary_enabled"].flatMap { Bool($0) } ?? !isEmbedded(settings.baseUrl)
        settings.allowLanHttp = stored["allow_lan_http"].flatMap { Bool($0) } ?? false
        settings.apiKey = apiKeyFor(settings.protocolName, settings.baseUrl)
        return settings
    }

    /// Validates and saves a provider choice; `newApiKey` replaces the stored key for that address.
    static func save(protocolName: String, baseUrl: String, model: String, newApiKey: String?, deleteApiKey: Bool,
                     reasoningEffort: String? = nil, autonomy: String? = nil, localContextTokens: Int? = nil,
                     localMemoryMode: String? = nil, localThreads: Int? = nil, localTimeoutSeconds: Int? = nil,
                     contextSummaryEnabled: Bool? = nil, allowLanHttp: Bool? = nil) throws {
        lock.lock()
        defer { lock.unlock() }
        guard protocols.contains(protocolName) else { throw UserFacingError("Invalid provider protocol") }
        let model = model.trimmingCharacters(in: .whitespaces)
        guard !model.isEmpty, model.count <= 256 else { throw UserFacingError("Invalid model name") }
        var stored = readStored()
        if isEmbedded(baseUrl) {
            let contextTokens = localContextTokens ?? stored["local_context_tokens"].flatMap(Int.init).flatMap {
                $0 == 0 || (512...262144).contains($0) ? $0 : nil
            } ?? 0
            try LocalModelCatalog.validateContext(model, contextTokens)
            guard protocolName == "openai-compatible" else { throw UserFacingError("Select a supported downloaded local model") }
            try LocalModelCatalog.verifyWeights(model)
        }
        guard let url = URL(string: baseUrl), let scheme = url.scheme, ["http", "https"].contains(scheme),
              let host = url.host, !host.isEmpty
        else { throw UserFacingError("Use an absolute HTTP(S) endpoint") }
        guard url.user == nil, url.password == nil, url.query == nil, url.fragment == nil else {
            throw UserFacingError("Endpoint may not contain credentials, query parameters, or a fragment")
        }
        let lanHttp = allowLanHttp ?? stored["allow_lan_http"].flatMap { Bool($0) } ?? false
        guard endpointAllowed(scheme: scheme, host: host, allowLanHttp: lanHttp) else {
            if lanHttp || !isPrivateLanHost(host) {
                throw UserFacingError(UiText.of("远程地址需要 HTTPS。局域网里的电脑请填它的 IP 地址（如 192.168.1.5）",
                                                "Remote addresses need HTTPS. For a computer on your network, use its IP address (such as 192.168.1.5)"))
            }
            throw UserFacingError(UiText.of("这是局域网地址：勾选「允许局域网 HTTP」后才能用 http 连接",
                                            "This is a local network address: turn on Allow local network HTTP to connect over http"))
        }
        if let tokens = localContextTokens, !(tokens == 0 || (512...262144).contains(tokens)) {
            throw UserFacingError("Invalid local context size")
        }
        if let mode = localMemoryMode, !localMemoryModes.contains(mode) { throw UserFacingError("Invalid local memory mode") }
        if isEmbedded(baseUrl) {
            // Remembered for restorePreviousProvider.
            let previous = load()
            if !isEmbedded(previous.baseUrl) {
                stored["previous_remote"] = JSON.string([
                    "protocol": previous.protocolName, "base_url": previous.baseUrl, "model": previous.model,
                    "reasoning_effort": previous.reasoningEffort, "autonomy": previous.autonomy,
                    "allow_lan_http": previous.allowLanHttp,
                ])
            }
        }
        let supported = reasoningEfforts(protocolName, baseUrl, model)
        let effort = reasoningEffort ?? stored["reasoning_effort"].flatMap { supported.contains($0) ? $0 : nil } ?? "auto"
        guard supported.contains(effort) else { throw UserFacingError("Unsupported reasoning effort for this model") }
        let mode = autonomy ?? stored["autonomy"].flatMap { autonomies.contains($0) ? $0 : nil } ?? "workspace"
        guard autonomies.contains(mode) else { throw UserFacingError("Invalid execution mode") }
        let current = load()
        let target = credentialTarget(protocolName, baseUrl)
        if deleteApiKey {
            EmbeddedSecrets.deleteCredential(target)
        } else if let key = newApiKey?.trimmingCharacters(in: .whitespacesAndNewlines), !key.isEmpty {
            try EmbeddedSecrets.setCredential(target, key)
        }
        stored["protocol"] = protocolName
        stored["base_url"] = baseUrl
        stored["model"] = model
        stored["reasoning_effort"] = effort
        stored["autonomy"] = mode
        stored["local_context_tokens"] = String(localContextTokens ?? current.localContextTokens)
        stored["local_memory_mode"] = localMemoryMode ?? current.localMemoryMode
        stored["local_threads"] = String(localThreads ?? current.localThreads)
        stored["local_timeout_seconds"] = String(localTimeoutSeconds ?? current.localTimeoutSeconds)
        if let summary = contextSummaryEnabled { stored["context_summary_enabled"] = String(summary) }
        if let lan = allowLanHttp { stored["allow_lan_http"] = String(lan) }
        try writeStored(stored)
        // A cloud service the user has not agreed to yet is asked about now (AiConsent).
        DispatchQueue.main.async { NotificationCenter.default.post(name: .providerSettingsSaved, object: nil) }
    }

    /// Switches to a downloaded on-device model (Android: MobileProviderSettings.selectLocalModel);
    /// save checks its install record and the whole file first.
    static func selectLocalModel(_ modelId: String) throws {
        lock.lock()
        defer { lock.unlock() }
        let current = load()
        try save(protocolName: "openai-compatible", baseUrl: embeddedQwenBaseUrl, model: modelId, newApiKey: nil,
                 deleteApiKey: false, reasoningEffort: "auto", autonomy: current.autonomy)
    }

    /// Back to the provider used before the on-device model (Android: restorePreviousProvider).
    static func restorePreviousProvider() throws {
        lock.lock()
        defer { lock.unlock() }
        guard let text = readStored()["previous_remote"], let previous = JSON.object(text) else {
            throw UserFacingError(UiText.of("尚无原模型配置", "No earlier model settings are saved"))
        }
        guard let protocolName = previous.string("protocol"), let base = previous.string("base_url"),
              let model = previous.string("model"), !isEmbedded(base) else {
            throw UserFacingError(UiText.of("原模型配置无效", "The earlier model settings are not valid"))
        }
        try save(protocolName: protocolName, baseUrl: base, model: model, newApiKey: nil, deleteApiKey: false,
                 reasoningEffort: previous.string("reasoning_effort") ?? "auto",
                 autonomy: previous.string("autonomy") ?? "workspace",
                 allowLanHttp: previous.bool("allow_lan_http") ?? false)
    }

    /// The settings panel's changes of model, effort, execution mode and context summary.
    static func applyRuntimeSettings(_ settingsJson: String) throws -> ProviderSettings {
        guard settingsJson.count <= 4096, let update = JSON.object(settingsJson) else {
            throw UserFacingError("Settings payload is too large")
        }
        let allowed: Set<String> = ["model", "reasoning_effort", "autonomy", "local_context_tokens", "local_memory_mode",
                                    "local_threads", "local_timeout_seconds", "context_summary_enabled"]
        guard Set(update.keys).isSubset(of: allowed) else { throw UserFacingError("Unsupported settings field") }
        let current = load()
        func text(_ name: String, _ fallback: String) throws -> String {
            guard update[name] != nil else { return fallback }
            guard let value = update[name] as? String else { throw UserFacingError("Invalid settings value") }
            return value.trimmingCharacters(in: .whitespaces)
        }
        let model = try text("model", current.model)
        let supported = reasoningEfforts(current.protocolName, current.baseUrl, model)
        let effort = update["reasoning_effort"] != nil
            ? try text("reasoning_effort", current.reasoningEffort)
            : (supported.contains(current.reasoningEffort) ? current.reasoningEffort : "auto")
        try save(protocolName: current.protocolName, baseUrl: current.baseUrl, model: model, newApiKey: nil, deleteApiKey: false,
                 reasoningEffort: effort, autonomy: try text("autonomy", current.autonomy),
                 localContextTokens: update.int("local_context_tokens") ?? current.localContextTokens,
                 localMemoryMode: try text("local_memory_mode", current.localMemoryMode),
                 localThreads: update.int("local_threads") ?? current.localThreads,
                 localTimeoutSeconds: update.int("local_timeout_seconds") ?? current.localTimeoutSeconds,
                 contextSummaryEnabled: update.bool("context_summary_enabled"))
        return load()
    }

    // MARK: JSON

    /// What the engine receives at start (mobile_embedded.configure_environment).
    func engineJson() -> [String: Any] {
        var value: [String: Any] = [
            "id": protocolName, "protocol": protocolName, "base_url": baseUrl, "model": model,
            "reasoning_effort": reasoningEffort, "autonomy": autonomy, "local_context_tokens": localContextTokens,
            "local_memory_mode": localMemoryMode, "local_threads": localThreads,
            "local_timeout_seconds": localTimeoutSeconds, "context_summary_enabled": contextSummaryEnabled,
            "allow_lan_http": allowLanHttp,
        ]
        if let key = apiKey, !key.trimmingCharacters(in: .whitespaces).isEmpty { value["api_key"] = key }
        return value
    }

    /// What the page reads (getProviderSettings): no key, the model list and each model's efforts.
    func publicJson(catalog: ProviderCatalog.Listing? = nil) -> [String: Any] {
        let fetched = catalog?.models ?? []
        let listed = ProviderSettings.isEmbedded(baseUrl)
            ? LocalModelCatalog.ids : ProviderSettings.presets[ProviderSettings.presetIndex(protocolName, baseUrl)].models
        let base = fetched.isEmpty ? listed : fetched.map(\.id)
        var seen = Set<String>()
        let models = (base + [model]).filter { seen.insert($0).inserted }
        var efforts: [String: Any] = [:]
        for name in models { efforts[name] = ProviderSettings.reasoningEfforts(protocolName, baseUrl, name) }
        var value: [String: Any] = [
            "protocol": protocolName, "base_url": baseUrl, "model": model, "reasoning_effort": reasoningEffort,
            "autonomy": autonomy, "local_context_tokens": localContextTokens, "local_memory_mode": localMemoryMode,
            "local_threads": localThreads, "local_timeout_seconds": localTimeoutSeconds,
            "context_summary_enabled": contextSummaryEnabled,
            "context_summary_experimental": ProviderSettings.isEmbedded(baseUrl),
            "allow_lan_http": allowLanHttp, "local_context_min_tokens": 512, "local_context_max_tokens": 262144,
            "local_max_threads": ProviderSettings.maxLocalThreads,
            "local_max_timeout_seconds": ProviderSettings.maxLocalTimeoutSeconds,
            "local_context_options": ProviderSettings.localContextOptions,
            "local_memory_modes": ProviderSettings.localMemoryModes,
            "has_api_key": !(apiKey ?? "").trimmingCharacters(in: .whitespaces).isEmpty,
            "models": models, "model_efforts": efforts,
        ]
        if let catalog {
            value["model_catalog"] = fetched.map { $0.json() }
            value["model_catalog_fetched_at"] = catalog.fetchedAt
        }
        return value
    }
}

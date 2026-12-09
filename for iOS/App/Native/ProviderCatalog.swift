import Foundation

/// The models a provider offers, read from its own model list once the address and key are in
/// (Android: ProviderModelCatalog). Kept per provider address for the settings panel.
enum ProviderCatalog {
    struct Model {
        let id: String
        var name: String?
        var contextTokens: Int?
        var vision: Bool?
        var tools: Bool?
        var reasoning: Bool?
        var created: Int?

        func json() -> [String: Any] {
            var value: [String: Any] = ["id": id]
            if let name { value["name"] = name }
            if let contextTokens { value["context_tokens"] = contextTokens }
            if let vision { value["vision"] = vision }
            if let tools { value["tools"] = tools }
            if let reasoning { value["reasoning"] = reasoning }
            return value
        }

        init(id: String, name: String? = nil, contextTokens: Int? = nil, vision: Bool? = nil, tools: Bool? = nil,
             reasoning: Bool? = nil, created: Int? = nil) {
            self.id = id
            self.name = name
            self.contextTokens = contextTokens
            self.vision = vision
            self.tools = tools
            self.reasoning = reasoning
            self.created = created
        }

        init?(json: [String: Any]) {
            guard let id = json.string("id"), !id.isEmpty else { return nil }
            self.init(id: id, name: json.string("name"), contextTokens: json.int("context_tokens"),
                      vision: json.bool("vision"), tools: json.bool("tools"), reasoning: json.bool("reasoning"))
        }
    }

    struct Listing {
        let models: [Model]
        let fetchedAt: Int
    }

    private static let maxModels = 500
    private static let maxBytes = 4 * 1024 * 1024

    private static func cacheFile(_ protocolName: String, _ baseUrl: String) -> URL {
        let target = ProviderSettings.credentialTarget(protocolName, ProviderSettings.trimmed(baseUrl))
        let name = target.replacingOccurrences(of: "/", with: "_")
        let folder = AppPaths.file("provider-models")
        try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        return folder.appendingPathComponent("\(name).json")
    }

    static func cached(_ protocolName: String, _ baseUrl: String) -> Listing? {
        guard let data = try? Data(contentsOf: cacheFile(protocolName, baseUrl)),
              let value = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
              let list = value["models"] as? [[String: Any]]
        else { return nil }
        let models = list.compactMap(Model.init(json:))
        return models.isEmpty ? nil : Listing(models: models, fetchedAt: value.int("fetched_at") ?? 0)
    }

    private static func remember(_ protocolName: String, _ baseUrl: String, _ models: [Model]) {
        let value: [String: Any] = [
            "fetched_at": Int(Date().timeIntervalSince1970 * 1000),
            "models": models.map { $0.json() },
        ]
        if let data = try? JSONSerialization.data(withJSONObject: value) {
            try? AppPaths.writeAtomically(data, to: cacheFile(protocolName, baseUrl))
        }
    }

    private static func isChatModel(_ id: String) -> Bool {
        let lower = id.lowercased()
        let excluded = ["embed", "whisper", "tts", "dall-e", "moderation", "rerank", "transcribe", "speech",
                        "text-to-image", "image-generation", "imagen", "veo", "omni-moderation"]
        return !excluded.contains { lower.contains($0) }
    }

    /// Reads the provider's list (blocking; call off the main thread) and keeps it for next time.
    static func fetch(_ protocolName: String, _ baseUrl: String, apiKey: String?, allowLanHttp: Bool) throws -> [Model] {
        let base = ProviderSettings.trimmed(baseUrl.trimmingCharacters(in: .whitespaces))
        guard let url = URL(string: base), let scheme = url.scheme, ["http", "https"].contains(scheme),
              let host = url.host, !host.isEmpty, url.user == nil, url.query == nil, url.fragment == nil
        else { throw UserFacingError(UiText.of("请填写完整的 http(s) 地址", "Enter a full http(s) address")) }
        guard ProviderSettings.endpointAllowed(scheme: scheme, host: host, allowLanHttp: allowLanHttp) else {
            throw UserFacingError(ProviderSettings.isPrivateLanHost(host)
                ? UiText.of("这是局域网地址：勾选「允许局域网 HTTP」后才能用 http 连接", "This is a local network address: turn on Allow local network HTTP to connect over http")
                : UiText.of("远程地址需要 HTTPS", "Remote addresses need HTTPS"))
        }
        let key = apiKey?.trimmingCharacters(in: .whitespaces).nilIfEmpty ?? ProviderSettings.apiKeyFor(protocolName, base)
        var models: [Model]
        switch protocolName {
        case "anthropic":
            var headers = ["anthropic-version": "2023-06-01"]
            if let key { headers["x-api-key"] = key }
            let body = try get("\(base)/models?limit=1000", headers)
            guard let data = body["data"] as? [[String: Any]] else { throw unknownFormat }
            models = data.compactMap { item in
                item.string("id").map { Model(id: $0, name: item.string("display_name")) }
            }
        case "gemini":
            var headers: [String: String] = [:]
            if let key { headers["x-goog-api-key"] = key }
            let body = try get("\(base)/models?pageSize=1000", headers)
            guard let data = body["models"] as? [[String: Any]] else { throw unknownFormat }
            models = data.compactMap { item in
                let methods = item["supportedGenerationMethods"] as? [String] ?? []
                guard methods.isEmpty || methods.contains("generateContent"),
                      var id = item.string("name"), !id.isEmpty else { return nil }
                if id.hasPrefix("models/") { id.removeFirst("models/".count) }
                return Model(id: id, name: item.string("displayName"), contextTokens: item.int("inputTokenLimit"))
            }
        case "ollama":
            var root = base
            for suffix in ["/v1", "/api"] where root.hasSuffix(suffix) { root.removeLast(suffix.count) }
            let body = try get("\(root)/api/tags", [:])
            guard let data = body["models"] as? [[String: Any]] else { throw unknownFormat }
            models = data.compactMap { $0.string("name").map { Model(id: $0) } }
        default:
            var headers: [String: String] = [:]
            if let key { headers["Authorization"] = "Bearer \(key)" }
            let body = try get("\(base)/models", headers)
            guard let data = (body["data"] ?? body["models"]) as? [[String: Any]] else { throw unknownFormat }
            models = data.compactMap { item in
                guard let id = item.string("id")?.nilIfEmpty ?? item.string("name")?.nilIfEmpty, id.count <= 256 else { return nil }
                let modalities = (item["architecture"] as? [String: Any])?["input_modalities"] as? [String]
                let parameters = item["supported_parameters"] as? [String]
                let name = item.string("name").flatMap { $0.isEmpty || $0 == id ? nil : $0 }
                return Model(id: id, name: name, contextTokens: item.int("context_length").flatMap { $0 > 0 ? $0 : nil },
                             vision: modalities.map { $0.contains("image") }, tools: parameters.map { $0.contains("tools") },
                             reasoning: parameters.map { $0.contains("reasoning") || $0.contains("include_reasoning") },
                             created: item.int("created").flatMap { $0 > 0 ? $0 : nil })
            }
            if models.filter({ $0.created != nil }).count > models.count / 2 {
                models.sort { ($0.created ?? 0) > ($1.created ?? 0) }
            }
        }
        var seen = Set<String>()
        models = Array(models.filter { isChatModel($0.id) && seen.insert($0.id).inserted }.prefix(maxModels))
        guard !models.isEmpty else {
            throw UserFacingError(UiText.of("服务没有列出可用于对话的模型，请手动填写模型名称", "The service lists no chat models; type the model name"))
        }
        remember(protocolName, base, models)
        return models
    }

    private static var unknownFormat: UserFacingError {
        UserFacingError(UiText.of("服务返回的模型列表格式无法识别", "The service's model list is in an unknown format"))
    }

    private static func get(_ address: String, _ headers: [String: String]) throws -> [String: Any] {
        guard let url = URL(string: address) else { throw UserFacingError(UiText.of("地址无效", "Invalid address")) }
        var request = URLRequest(url: url, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 20)
        request.setValue("application/json", forHTTPHeaderField: "Accept")
        for (name, value) in headers { request.setValue(value, forHTTPHeaderField: name) }
        let (status, data) = try HTTP.send(request)
        guard data.count <= maxBytes else { throw UserFacingError(UiText.of("模型列表太大", "The model list is too large")) }
        switch status {
        case 200..<300: break
        case 401, 403:
            throw UserFacingError(UiText.of("API 密钥无效或没有权限（\(status)）", "The API key was refused (\(status))"))
        case 404:
            throw UserFacingError(UiText.of("这个地址没有模型列表（404），请检查地址", "This address has no model list (404); check the address"))
        default:
            throw UserFacingError(UiText.of("服务返回错误 \(status)", "The service answered with error \(status)"))
        }
        guard let object = try? JSONSerialization.jsonObject(with: data) as? [String: Any] else { throw unknownFormat }
        return object
    }
}

extension String {
    var nilIfEmpty: String? { isEmpty ? nil : self }
}

import Foundation

/// Saved model configurations to switch between (Android: ProviderProfiles). A profile never holds
/// an API key: keys stay in the Keychain under each provider address.
enum ProviderProfiles {
    private static let key = "provider_profiles"
    private static let maxProfiles = 20
    private static let lock = NSLock()

    private static func read() -> [[String: Any]] {
        guard let raw = UserDefaults.standard.string(forKey: key), let list = JSON.parse(raw) as? [[String: Any]] else { return [] }
        return list.filter {
            !($0.string("id") ?? "").isEmpty && ProviderSettings.protocols.contains($0.string("protocol") ?? "")
                && !($0.string("base_url") ?? "").isEmpty && !($0.string("model") ?? "").isEmpty
        }
    }

    private static func write(_ profiles: [[String: Any]]) {
        UserDefaults.standard.set(JSON.string(profiles), forKey: key)
    }

    private static func sameTarget(_ profile: [String: Any], _ settings: ProviderSettings) -> Bool {
        profile.string("protocol") == settings.protocolName
            && ProviderSettings.trimmed(profile.string("base_url") ?? "").lowercased() == ProviderSettings.trimmed(settings.baseUrl).lowercased()
            && profile.string("model") == settings.model
    }

    static func snapshot() -> String {
        let current = ProviderSettings.load()
        let profiles: [[String: Any]] = read().map { profile in
            var value = profile
            let protocolName = profile.string("protocol") ?? ""
            let baseUrl = profile.string("base_url") ?? ""
            value["has_api_key"] = !(ProviderSettings.apiKeyFor(protocolName, baseUrl) ?? "").isEmpty
            value["local"] = ProviderSettings.isEmbedded(baseUrl)
            value["active"] = sameTarget(profile, current)
            return value
        }
        return JSON.ok([
            "profiles": profiles,
            "max_profiles": maxProfiles,
            "current": ["protocol": current.protocolName, "base_url": current.baseUrl, "model": current.model,
                        "reasoning_effort": current.reasoningEffort],
        ])
    }

    static func saveCurrent(_ name: String) throws -> String {
        lock.lock()
        defer { lock.unlock() }
        let label = String(name.trimmingCharacters(in: .whitespacesAndNewlines).prefix(40))
        guard !label.isEmpty else { throw UserFacingError("Give the profile a name") }
        let current = ProviderSettings.load()
        var profiles = read()
        if let index = profiles.firstIndex(where: { sameTarget($0, current) }) {
            profiles[index]["name"] = label
            profiles[index]["reasoning_effort"] = current.reasoningEffort
            profiles[index]["allow_lan_http"] = current.allowLanHttp
        } else {
            guard profiles.count < maxProfiles else { throw UserFacingError("At most \(maxProfiles) model profiles can be saved") }
            profiles.append([
                "id": UUID().uuidString.lowercased(), "name": label, "protocol": current.protocolName,
                "base_url": current.baseUrl, "model": current.model, "reasoning_effort": current.reasoningEffort,
                "allow_lan_http": current.allowLanHttp,
            ])
        }
        write(profiles)
        return snapshot()
    }

    static func delete(_ id: String) -> String {
        lock.lock()
        write(read().filter { $0.string("id") != id })
        lock.unlock()
        return snapshot()
    }

    static func get(_ id: String) throws -> [String: Any] {
        guard let profile = read().first(where: { $0.string("id") == id }) else {
            throw UserFacingError("Unknown model profile")
        }
        return profile
    }
}

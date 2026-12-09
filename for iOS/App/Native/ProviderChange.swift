import Foundation

/// Applies a provider change to the engine (Android: ProviderSettingsChange): in place when only the
/// cloud model or key changes, otherwise saved and the engine restarted once no task is running.
enum ProviderChange {
    /// Hot switch through /mobile/provider/apply; false when the change needs a restart instead.
    static func applyWithoutRestart(protocolName: String, baseUrl: String, model: String, reasoningEffort: String,
                                    contextSummaryEnabled: Bool? = nil, allowLanHttp: Bool? = nil) throws -> Bool {
        let current = ProviderSettings.load()
        if ProviderSettings.isEmbedded(current.baseUrl) || ProviderSettings.isEmbedded(baseUrl) { return false }
        guard EngineController.shared.token != nil else { return false }
        let supported = ProviderSettings.reasoningEfforts(protocolName, baseUrl, model)
        let effort = supported.contains(reasoningEffort) ? reasoningEffort : "auto"
        let lanHttp = allowLanHttp ?? current.allowLanHttp
        func payload(_ protocolName: String, _ baseUrl: String, _ model: String, _ effort: String, _ summary: Bool?, _ lan: Bool) -> [String: Any] {
            var body: [String: Any] = ["protocol": protocolName, "base_url": baseUrl, "model": model,
                                       "reasoning_effort": effort, "allow_lan_http": lan]
            if let key = ProviderSettings.apiKeyFor(protocolName, baseUrl) { body["api_key"] = key }
            if let summary { body["context_summary_enabled"] = summary }
            return body
        }
        let reply: (Int, [String: Any])
        do {
            reply = try HTTP.engine("POST", "/mobile/provider/apply",
                                    body: payload(protocolName, baseUrl, model, effort, contextSummaryEnabled, lanHttp))
        } catch {
            return false
        }
        switch reply.0 {
        case 200: break
        case 400:
            let message = reply.1.string("error") ?? ""
            throw UserFacingError(message.contains("finish active")
                ? UiText.of("请先停止或等待正在运行和排队的任务结束，再切换模型", "Stop or wait for running and queued tasks before switching models")
                : (message.isEmpty ? UiText.of("无法切换模型", "Could not switch models") : message))
        default:
            return false
        }
        do {
            try ProviderSettings.save(protocolName: protocolName, baseUrl: baseUrl, model: model, newApiKey: nil, deleteApiKey: false,
                                      reasoningEffort: effort, contextSummaryEnabled: contextSummaryEnabled, allowLanHttp: lanHttp)
        } catch {
            // Keep the engine and the saved settings in agreement: put the engine back.
            _ = try? HTTP.engine("POST", "/mobile/provider/apply",
                                 body: payload(current.protocolName, current.baseUrl, current.model, current.reasoningEffort,
                                               current.contextSummaryEnabled, current.allowLanHttp))
            throw error
        }
        return true
    }

    /// Saves a change that needs a new engine and restarts it; the engine first confirms that no task
    /// is running or queued (/mobile/provider-change/prepare), as on Android.
    static func applyWithRestart(requireLocalEngine: Bool = false, save: () throws -> Void) throws {
        guard EngineController.shared.token != nil else {
            try save()
            LocalModels.providerChanged()
            DispatchQueue.main.async { EngineController.shared.restart(reason: "provider settings changed") }
            return
        }
        let (status, prepared) = try HTTP.engine("POST", "/mobile/provider-change/prepare",
                                                 body: ["require_local_engine": requireLocalEngine])
        guard status == 200, prepared.bool("ok") == true, let lease = prepared.string("lease_id") else {
            let message = prepared.string("error") ?? ""
            throw UserFacingError(message.contains("active") || message.contains("running")
                ? UiText.of("请先停止或等待正在运行和排队的任务结束，再更改模型设置", "Stop or wait for running and queued tasks before changing model settings")
                : (message.isEmpty ? UiText.of("引擎暂时无法更改设置", "The engine could not take the change now") : message))
        }
        do {
            try save()
        } catch {
            _ = try? HTTP.engine("POST", "/mobile/provider-change/abort", body: ["lease_id": lease])
            throw error
        }
        // Nothing runs under the reservation, so the on-device model can be freed now.
        LocalModels.providerChanged()
        _ = try? HTTP.engine("POST", "/mobile/provider-change/commit", body: ["lease_id": lease])
        DispatchQueue.main.async {
            EngineController.shared.restart(reason: "provider settings changed (model, key or local engine)")
        }
    }
}

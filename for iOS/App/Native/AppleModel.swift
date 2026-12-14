import Foundation
#if canImport(FoundationModels)
import FoundationModels
#endif

/// Apple's on-device model (Apple Intelligence, Foundation Models, iOS 26 and later) for
/// ios_adapter/apple_model.py. The model belongs to the system: the app downloads nothing and
/// nothing leaves the phone. It is offered as a built-in model profile (ProviderProfiles) while the
/// phone can run it.
///
/// A tool the model calls is not run here: the call ends the answer and goes back to the engine,
/// which asks the user where it should and runs the tool; its result comes in the next request.
enum AppleModel {
    static let baseUrl = "http://127.0.0.1:8080/apple-intelligence/v1"
    static let modelId = "apple-on-device"
    static let profileId = "apple-intelligence"
    private static let waitSeconds: TimeInterval = 170

    static func register(_ registry: NativeRegistry) {
        registry.register("IosAppleModel", [
            "status": { _ in JSON.ok(AppleModel.status()) },
            "respond": { args in AppleModel.respond(try args.string(0)) },
            "cancel": { args in
                AppleModel.cancel(args.optionalString(0) ?? "")
                return nil
            },
        ])
    }

    static func isSelected(_ baseUrl: String) -> Bool { ProviderSettings.trimmed(baseUrl) == Self.baseUrl }

    /// Whether the phone can run the model now, and why not.
    static func status() -> [String: Any] {
        #if canImport(FoundationModels)
        if #available(iOS 26.0, *) {
            switch SystemLanguageModel.default.availability {
            case .available:
                return ["available": true]
            case .unavailable(let reason):
                let code: String
                switch reason {
                case .deviceNotEligible: code = "device_not_eligible"
                case .appleIntelligenceNotEnabled: code = "apple_intelligence_off"
                case .modelNotReady: code = "model_not_ready"
                @unknown default: code = "unavailable"
                }
                return ["available": false, "reason": code]
            @unknown default:
                return ["available": false, "reason": "unavailable"]
            }
        }
        #endif
        return ["available": false, "reason": "needs_ios_26"]
    }

    static var available: Bool { status()["available"] as? Bool == true }

    static func failure(_ code: String, _ message: String) -> String {
        JSON.string(["ok": false, "code": code, "error": message])
    }

    // MARK: Answers

    private static let lock = NSLock()
    private static var running: [String: () -> Void] = [:]

    static func cancel(_ id: String) {
        lock.lock()
        let stop = running[id]
        lock.unlock()
        stop?()
    }

    /// Called on an engine thread: waits for the answer.
    static func respond(_ requestJson: String) -> String {
        guard let request = JSON.object(requestJson), let prompt = request.string("prompt"), !prompt.isEmpty else {
            return failure("invalid_request", "invalid request")
        }
        #if canImport(FoundationModels)
        if #available(iOS 26.0, *) {
            let id = request.string("request_id") ?? UUID().uuidString
            let box = WaitBox<String>()
            let task = Task.detached {
                box.value = await AppleModelGeneration.run(request, prompt: prompt)
                box.done.signal()
            }
            lock.lock()
            running[id] = { task.cancel() }
            lock.unlock()
            defer {
                lock.lock()
                running[id] = nil
                lock.unlock()
            }
            guard box.done.wait(timeout: .now() + waitSeconds) == .success else {
                task.cancel()
                return failure("timeout", "Apple's on-device model did not answer in time")
            }
            return box.value ?? failure("failed", "Apple's on-device model gave no answer")
        }
        #endif
        return failure("unavailable", UiText.of("Apple 端侧模型需要 iOS 26 和 Apple 智能",
                                                "Apple's on-device model needs iOS 26 and Apple Intelligence"))
    }
}

#if canImport(FoundationModels)
@available(iOS 26.0, *)
private enum AppleModelGeneration {
    /// How a tool call leaves the session: the tool throws it and respond(to:) stops there.
    struct ToolRequested: Error {
        let name: String
        let arguments: String
    }

    struct EngineTool: Tool {
        let name: String
        let description: String
        let parameters: GenerationSchema

        func call(arguments: GeneratedContent) async throws -> String {
            throw ToolRequested(name: name, arguments: arguments.jsonString)
        }
    }

    static func run(_ request: [String: Any], prompt: String) async -> String {
        let model = SystemLanguageModel.default
        guard case .available = model.availability else {
            return AppleModel.failure("unavailable", UiText.of(
                "Apple 端侧模型现在不能用：请确认这台设备支持并已打开 Apple 智能，模型已下载完成",
                "Apple's on-device model cannot run now: check that this device supports Apple Intelligence, that it is on and that its model has finished downloading"))
        }
        var tools: [any Tool] = []
        for entry in request["tools"] as? [[String: Any]] ?? [] {
            guard let name = entry["name"] as? String, !name.isEmpty,
                  let schema = try? GenerationSchema(root: dynamic(entry["parameters"] as? [String: Any] ?? [:], name: name),
                                                     dependencies: [])
            else { continue }
            tools.append(EngineTool(name: name, description: (entry["description"] as? String) ?? name, parameters: schema))
        }
        let instructions = (request["instructions"] as? String) ?? ""
        let session = LanguageModelSession(model: model, tools: tools, instructions: instructions)
        let temperature = (request["temperature"] as? NSNumber)?.doubleValue
        let limit = (request["max_output_tokens"] as? NSNumber)?.intValue
        let options = GenerationOptions(temperature: temperature, maximumResponseTokens: limit)
        let sent = instructions.count + prompt.count
        do {
            let response = try await session.respond(to: prompt, options: options)
            let text = response.content
            return JSON.string(["ok": true, "text": text, "input_tokens": sent / 3, "output_tokens": text.count / 3])
        } catch let error as LanguageModelSession.ToolCallError {
            guard let asked = error.underlyingError as? ToolRequested else {
                return AppleModel.failure("failed", error.localizedDescription)
            }
            return JSON.string(["ok": true, "text": "", "tool_calls": [["name": asked.name, "arguments": asked.arguments]],
                                "input_tokens": sent / 3, "output_tokens": asked.arguments.count / 3])
        } catch let error as LanguageModelSession.GenerationError {
            switch error {
            case .exceededContextWindowSize:
                return AppleModel.failure("context_exceeded", "The conversation is too long for Apple's on-device model")
            case .guardrailViolation:
                return AppleModel.failure("guardrail", UiText.of("Apple 端侧模型按它的安全规则拒绝回答这条内容",
                                                                 "Apple's on-device model declined this under its safety rules"))
            case .rateLimited:
                return AppleModel.failure("rate_limited", "Apple's on-device model is busy; try again in a moment")
            case .concurrentRequests:
                return AppleModel.failure("busy", "Apple's on-device model is answering another request")
            case .unsupportedLanguageOrLocale:
                return AppleModel.failure("unsupported_language", UiText.of("Apple 端侧模型不支持这种语言",
                                                                            "Apple's on-device model does not support this language"))
            case .assetsUnavailable:
                return AppleModel.failure("unavailable", "Apple's on-device model is not ready on this device yet")
            default:
                return AppleModel.failure("failed", error.localizedDescription)
            }
        } catch is CancellationError {
            return AppleModel.failure("cancelled", "cancelled")
        } catch {
            return AppleModel.failure("failed", error.localizedDescription)
        }
    }

    /// A tool's JSON Schema as Apple's dynamic schema. What it has no form for (unions, free-form
    /// objects) becomes text; the engine checks the arguments against the real schema anyway.
    static func dynamic(_ json: [String: Any], name: String) -> DynamicGenerationSchema {
        let description = json["description"] as? String
        if let choices = json["enum"] as? [String], !choices.isEmpty {
            return DynamicGenerationSchema(name: name, description: description, anyOf: choices)
        }
        var type = json["type"] as? String
        if type == nil, let types = json["type"] as? [String] { type = types.first { $0 != "null" } }
        if type == nil, json["properties"] is [String: Any] { type = "object" }
        switch type {
        case "object":
            let properties = json["properties"] as? [String: Any] ?? [:]
            let required = Set(json["required"] as? [String] ?? [])
            var list: [DynamicGenerationSchema.Property] = []
            for key in properties.keys.sorted() {
                guard let child = properties[key] as? [String: Any] else { continue }
                list.append(DynamicGenerationSchema.Property(name: key, description: child["description"] as? String,
                                                             schema: dynamic(child, name: "\(name)_\(key)"),
                                                             isOptional: !required.contains(key)))
            }
            return DynamicGenerationSchema(name: name, description: description, properties: list)
        case "array":
            let items = json["items"] as? [String: Any] ?? ["type": "string"]
            return DynamicGenerationSchema(arrayOf: dynamic(items, name: "\(name)_item"))
        case "integer":
            return DynamicGenerationSchema(type: Int.self)
        case "number":
            return DynamicGenerationSchema(type: Double.self)
        case "boolean":
            return DynamicGenerationSchema(type: Bool.self)
        default:
            return DynamicGenerationSchema(type: String.self)
        }
    }
}
#endif

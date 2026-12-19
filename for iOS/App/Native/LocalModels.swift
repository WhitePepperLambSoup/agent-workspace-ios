import Foundation
import Metal
import os

/// The on-device model engine (App/LocalModel, llama.cpp) behind the engine's
/// `jclass("...LocalModelBridge")` (Android: LocalModelBridge.kt): one private engine in this
/// process, on the CPU or Metal. It never starts an HTTP server.
enum LocalModels {
    static let engineRevision = "7fe450e19305b828c199d602c23a8337aaa1f03b"
    private static let supportedIds = Set(LocalModelCatalog.ids)

    private struct Projection {
        let id: String
        let bytes: Int
        let sha256: String
    }

    private static let smallVision = Projection(id: "qwen3.5-0.8b-vision-f16", bytes: 204987232,
                                                sha256: "56e4c6cfe73b0c82e3e82bc518d7591997e61d81f723fc41a586f4fa69ea2453")
    private static let mediumVision = Projection(id: "qwen3.5-2b-vision-f16", bytes: 668227264,
                                                 sha256: "7035e9cb8d7c6a9681d07eef9a364783e86ea4cd73faab2eabb4f43a101830c7")
    private static let largeVision = Projection(id: "qwen3.5-4b-vision-f16", bytes: 672423616,
                                                sha256: "cd88edcf8d031894960bb0c9c5b9b7e1fea6ebee02b9f7ce925a00d12891f864")
    private static let largestVision = Projection(id: "qwen3.5-9b-vision-f16", bytes: 918166080,
                                                  sha256: "f70dc3509053962b0d0d3ee8a7eacebf5d60aa560cad78254ae8698516ae029f")

    static func register(_ registry: NativeRegistry) {
        registry.register("LocalModelBridge", [
            "status": { _ in LocalModels.status() },
            "contextPlan": { args in
                LocalModels.contextPlan(try args.string(0), requestedTokens: args.int(1),
                                        memoryMode: args.optionalString(2) ?? "balanced", needsVision: args.bool(3))
            },
            "countPromptTokens": { args in LocalModels.countPromptTokens(try args.string(0), try args.string(1)) },
            "generate": { args in LocalModels.generate(try args.string(0)) },
            "cancelRequest": { args in
                LocalModels.cancelRequest(args.optionalString(0) ?? "")
                return nil
            },
            "cancel": { _ in
                LocalModels.cancel()
                return nil
            },
            "unload": { _ in
                LocalModels.unload()
                return nil
            },
            "configureRuntime": { args in
                try LocalModels.configureRuntime(try args.string(0))
                return nil
            },
            "acceleratorStatus": { _ in JSON.string(LocalModels.acceleratorStatus()) },
            "setAccelerator": { args in JSON.string(try LocalModels.setAccelerator(try args.string(0))) },
            "retryGpu": { _ in JSON.string(LocalModels.retryGpu()) },
            "memoryLimit": { _ in LocalModels.memoryLimit() },
            // Knowledge-base vectors as base64: the bridge carries JSON, which has no bytes.
            "embedBase64": { args in try LocalModels.embedBase64(try args.string(0), try args.string(1), args.int(2)) },
            "similaritiesBase64": { args in
                try LocalModels.similaritiesBase64(try args.string(0), try args.string(1), args.int(2))
            },
        ])
    }

    // MARK: Start

    private struct State {
        /// The model folder as realpath spells it, once checked.
        var root: String?
        /// The same folder as AppPaths spells it (Python builds its paths from that).
        var alias: String?
        /// aw_llm_initialize answered without an error (Android: libraryLoaded).
        var engineReady = false
        /// A start asked for by status() is on its way.
        var starting = false
        var error: String?
        var settings = LocalModelPerformance.Settings()
        var settingsGiven = false
    }

    private struct Paths {
        let root: String
        let alias: String
    }

    private static let lock = NSLock()
    /// Held while the engine starts, so a second caller waits for the first start instead of
    /// running it again; `lock` stays free for the state the other calls read meanwhile.
    private static let startLock = NSLock()
    private static var state = State()

    static var processorCount: Int { ProcessInfo.processInfo.activeProcessorCount }

    /// The private model folder, checked. Quick: it does not start the engine, so what only reads
    /// the folder (the settings page's plan and accelerator) does not wait for it.
    private static func folders() -> Paths? {
        lock.lock()
        defer { lock.unlock() }
        if let root = state.root, let alias = state.alias { return Paths(root: root, alias: alias) }
        do {
            let alias = AppPaths.dataDir.path + "/local-models"
            try FileManager.default.createDirectory(atPath: alias, withIntermediateDirectories: true)
            guard let files = LocalModelFiles.realPath(AppPaths.filesDir.path) else {
                throw LocalModelRequestError("engine_unavailable", "Private model directory is unavailable")
            }
            let root = files + "/agent-data/local-models"
            guard LocalModelFiles.realPath(root) == root, root.hasPrefix(files + "/") else {
                throw LocalModelRequestError("engine_unavailable", "Private model directory is outside app storage")
            }
            state.root = root
            state.alias = alias
            return Paths(root: root, alias: alias)
        } catch {
            state.error = "Private model storage is unavailable"
            return nil
        }
    }

    /// Starts the engine on first use; again after a failure. The first start is slow: llama.cpp's
    /// Metal backend compiles its kernels from source as it starts (seconds on an iPhone, most of a
    /// minute in the CI Simulator), so the saved on-device model starts it early (prepareIfSelected).
    @discardableResult
    static func initialize() -> Bool {
        if !settingsGiven { configureRuntime(from: ProviderSettings.load(), replacing: false) }
        guard let paths = folders() else { return false }
        startLock.lock()
        defer { startLock.unlock() }
        if started { return true }
        let began = Date()
        let answer = paths.root.withCString { LocalModels.take(aw_llm_initialize($0)) }
        NSLog("[local models] engine start took %.1f s", Date().timeIntervalSince(began))
        let ok = answer.flatMap { JSON.object($0) }.map { $0["error"] == nil } ?? false
        lock.lock()
        state.engineReady = ok
        state.error = ok ? nil : "Native inference initialization failed"
        lock.unlock()
        return ok
    }

    /// Starts the engine in the background when the saved provider is the on-device model, so the
    /// first message does not wait for the Metal kernels. Other providers never pay for it.
    static func prepareIfSelected(after delay: TimeInterval = 5) {
        guard ProviderSettings.isEmbedded(ProviderSettings.load().baseUrl) else { return }
        DispatchQueue.global(qos: .utility).asyncAfter(deadline: .now() + delay) {
            // Started behind for something else, the app has seconds and better uses for them.
            if !away { initialize() }
        }
    }

    /// Starts the engine without waiting for it.
    private static func startInBackground() {
        lock.lock()
        let begin = !state.starting && !state.engineReady
        if begin { state.starting = true }
        lock.unlock()
        guard begin else { return }
        DispatchQueue.global(qos: .userInitiated).async {
            initialize()
            lock.lock()
            state.starting = false
            lock.unlock()
        }
    }

    private static func ready() -> Paths? {
        initialize() ? folders() : nil
    }

    private static var unavailableMessage: String {
        lock.lock()
        defer { lock.unlock() }
        return state.error ?? "Native inference has not been initialized"
    }

    /// The engine is up. Until then nothing is loaded or generating, so cancel, unload and the
    /// idle releases return at once rather than wait on the engine during its first start.
    private static var started: Bool {
        lock.lock()
        defer { lock.unlock() }
        return state.engineReady
    }

    private static var settingsGiven: Bool {
        lock.lock()
        defer { lock.unlock() }
        return state.settingsGiven
    }

    private static var runtimeSettings: LocalModelPerformance.Settings {
        lock.lock()
        defer { lock.unlock() }
        return state.settings
    }

    /// The on-device run settings (local_context_tokens, local_threads, local_timeout_seconds), as
    /// Android's engine start passes them; they apply from the next generation.
    static func configureRuntime(_ settingsJson: String) throws {
        guard let value = JSON.object(settingsJson) else { throw UserFacingError("Invalid runtime settings") }
        let settings = try LocalModelPerformance.settings(value)
        lock.lock()
        state.settings = settings
        state.settingsGiven = true
        lock.unlock()
    }

    static func configureRuntime(from provider: ProviderSettings, replacing: Bool = true) {
        let settings = LocalModelPerformance.Settings(contextTokens: provider.localContextTokens,
                                                      threads: provider.localThreads,
                                                      timeoutSeconds: provider.localTimeoutSeconds)
        lock.lock()
        if replacing || !state.settingsGiven {
            state.settings = settings
            state.settingsGiven = true
        }
        lock.unlock()
    }

    /// What Android does as its engine starts (TermuxDaemonService): the saved run settings apply
    /// and the model is freed. Called after a saved provider change, before the engine restarts.
    static func providerChanged() {
        configureRuntime(from: ProviderSettings.load())
        unload()
        prepareIfSelected(after: 1)
    }

    // MARK: Engine answers

    private static func take(_ pointer: UnsafeMutablePointer<CChar>?) -> String? {
        guard let pointer else { return nil }
        defer { aw_llm_free(pointer) }
        return String(cString: pointer)
    }

    private static func failure(_ code: String, _ message: String) -> String {
        JSON.string(["error": ["code": code, "message": message]])
    }

    /// The engine's own status object.
    static func engineStatus() -> [String: Any] {
        take(aw_llm_status()).flatMap { JSON.object($0) } ?? [:]
    }

    /// Never waits for the engine: the engine's event loop asks this before every change of model, and
    /// the first start takes seconds. Until it runs, "starting" says that it is on its way (after a
    /// failed start the reason is given, and another start is tried).
    static func status() -> String {
        guard started, folders() != nil else {
            lock.lock()
            let failed = state.error
            lock.unlock()
            startInBackground()
            return JSON.string([
                "starting": failed == nil,
                "available": false, "engine": "llama.cpp", "engine_revision": engineRevision,
                "model_root": NSNull(), "loaded_model": NSNull(), "generating": false, "supports_vision": true,
                "context_size": 0, "last_generation": NSNull(), "last_error": failed ?? "The on-device engine is starting",
            ])
        }
        var value = engineStatus()
        value["accelerator"] = acceleratorStatus()
        return JSON.string(value)
    }

    // MARK: Accelerator (Metal)

    static let acceleratorModes = ["auto", "gpu", "cpu"]
    private static let acceleratorKey = "local_model_accelerator"
    private static let allLayers = 999

    private struct MetalDevice {
        let name: String
        let version: String
    }

    /// The GPU, asked once; none in the Simulator.
    private static let metalDevice: MetalDevice? = {
        #if targetEnvironment(simulator)
        return nil
        #else
        guard let device = MTLCreateSystemDefaultDevice() else { return nil }
        return MetalDevice(name: device.name, version: device.supportsFamily(.metal3) ? "Metal 3" : "Metal")
        #endif
    }()

    static var gpuName: String? { metalDevice?.name }

    private static var acceleratorMode: String {
        let saved = UserDefaults.standard.string(forKey: acceleratorKey) ?? "auto"
        return acceleratorModes.contains(saved) ? saved : "auto"
    }

    private static func gpuState() -> String {
        guard folders() != nil else { return "not_loaded" }
        return metalDevice == nil ? "no_supported_gpu" : "available"
    }

    private static func gpuLayers(_ mode: String, _ gpuState: String) -> Int {
        mode != "cpu" && gpuState == "available" ? allLayers : 0
    }

    // MARK: The app is left

    /// iOS refuses GPU work of an app that is not in front: what the model computed there failed, and
    /// with it the task. So the model runs on the CPU while the app is away, and an answer the GPU was
    /// writing when the app was left is made again there.
    private struct GpuRun {
        let id: String
        let over = DispatchSemaphore(value: 0)
        var stopped = false
        var cancelled = false
    }

    private static let runLock = NSLock()
    private static var isAway = false
    private static var gpuRun: GpuRun?

    private static func withRun<T>(_ body: () -> T) -> T {
        runLock.lock()
        defer { runLock.unlock() }
        return body()
    }

    private static var away: Bool { withRun { isAway } }

    /// Main queue, as the app is left: waits until the GPU is done, a fraction of a second.
    static func appLeft() {
        let run = withRun { () -> GpuRun? in
            isAway = true
            gpuRun?.stopped = true
            return gpuRun
        }
        guard let run else { return }
        run.id.withCString { aw_llm_cancel($0) }
        if run.over.wait(timeout: .now() + 3) == .timedOut {
            BackgroundLog.add("the on-device model was still on the GPU as the app was left")
        }
    }

    static func appBack() {
        let was = withRun { () -> Bool in
            defer { isAway = false }
            return isAway
        }
        if was, !started { prepareIfSelected(after: 2) }
    }

    /// The app was left with no task running: the model's memory, up to gigabytes, is what iOS would
    /// end the app for. Loading it again takes a second or two.
    static func releaseMemory() {
        DispatchQueue.global(qos: .utility).async {
            if started, (engineStatus()["generating"] as? NSNumber)?.boolValue != true {
                unload()
                aw_llm_embed_unload()
            }
            malloc_zone_pressure_relief(nil, 0)
        }
    }

    /// A generation on the GPU begins; false when the app has just been left.
    private static func beginGpuRun(_ id: String) -> Bool {
        withRun {
            guard !isAway else { return false }
            gpuRun = GpuRun(id: id)
            return true
        }
    }

    /// It is over; true when it ended because the app was left, and not because the user stopped it.
    private static func endGpuRun() -> Bool {
        withRun {
            guard let run = gpuRun else { return false }
            gpuRun = nil
            run.over.signal()
            return run.stopped && !run.cancelled
        }
    }

    /// What the settings page shows.
    static func acceleratorStatus() -> [String: Any] {
        let mode = acceleratorMode
        let gpu = gpuState()
        return [
            "mode": mode, "modes": acceleratorModes, "gpu_state": gpu,
            "gpu": jsonValue(metalDevice?.name), "gpu_description": jsonValue(metalDevice?.name),
            "gpu_version": jsonValue(metalDevice?.version), "uses_gpu": gpuLayers(mode, gpu) > 0,
            "failure": NSNull(), "library": "llama.cpp Metal",
        ]
    }

    /// Saves "auto", "gpu" or "cpu"; it applies to the next generation.
    static func setAccelerator(_ mode: String) throws -> [String: Any] {
        guard acceleratorModes.contains(mode) else { throw UserFacingError("Invalid local model accelerator") }
        UserDefaults.standard.set(mode, forKey: acceleratorKey)
        return acceleratorStatus()
    }

    /// Android forgets a failed GPU check here; Metal keeps no such record.
    static func retryGpu() -> [String: Any] {
        var value = acceleratorStatus()
        value["restart_required"] = false
        return value
    }

    // MARK: Device memory and heat

    private struct Memory {
        /// What this app may still allocate before the system stops it.
        let available: Int
        let total: Int
        /// Android's MemoryInfo.lowMemory: here below the headroom canLoad keeps free.
        let low: Bool
    }

    private static func currentMemory() -> Memory {
        let total = Int(clamping: ProcessInfo.processInfo.physicalMemory)
        var available = Int(os_proc_available_memory())
        // 0 where no app limit applies (the Simulator).
        if available <= 0 { available = total / 2 }
        return Memory(available: available, total: total, low: available < LocalModelMemory.ramHeadroomBytes)
    }

    /// What iOS lets the app use in all (what it may still allocate plus what it holds already) and
    /// the device's memory. The engine offers the larger models where they fit
    /// (ios_adapter/larger_models.py); the App Store build asks for the larger limit
    /// (com.apple.developer.kernel.increased-memory-limit in scripts/store.entitlements).
    static func memoryLimit() -> [String: Any] {
        let physical = Int(clamping: ProcessInfo.processInfo.physicalMemory)
        let available = Int(os_proc_available_memory())
        // 0 where no app limit applies (the Simulator).
        let limit = available > 0 ? available + RunRecord.megabytes() * 1_048_576 : physical / 2
        return ["limit": limit, "physical": physical]
    }

    /// The thermal state on Android's thermal status scale.
    private static func thermalStatus() -> Int {
        switch ProcessInfo.processInfo.thermalState {
        case .nominal: return 0
        case .fair: return LocalModelPerformance.thermalStatusModerate
        case .serious: return LocalModelPerformance.thermalStatusSevere
        case .critical: return 4
        @unknown default: return 0
        }
    }

    /// Inference threads for the phone's current heat (LocalModelPerformance.thermalThreads).
    private static func coolThreads(_ threads: Int) -> Int {
        LocalModelPerformance.thermalThreads(threads, status: thermalStatus())
    }

    // MARK: Model files

    private static func validRequestId(_ text: String) -> Bool {
        let bytes = Array(text.utf8)
        guard (1...80).contains(bytes.count) else { return false }
        return bytes.allSatisfy { byte in
            (65...90).contains(byte) || (97...122).contains(byte) || (48...57).contains(byte) || byte == 95 || byte == 45
        }
    }

    @discardableResult
    private static func boundedInteger(_ request: [String: Any], _ key: String, _ minimum: Int, _ maximum: Int) throws -> Int {
        guard let number = LocalJSON.integer(request[key]) else {
            throw LocalModelRequestError("invalid_request", "Invalid \(key)")
        }
        guard (minimum...maximum).contains(number) else {
            throw LocalModelRequestError("invalid_request", "\(key) is outside the supported phone limits")
        }
        return number
    }

    /// The SHA-256 the install record gives for these weights, when it matches their size.
    private static func installedDigest(_ weights: String, _ id: String) -> String? {
        let marker = (weights as NSString).deletingLastPathComponent + "/installed.json"
        guard let markerSize = LocalModelFiles.regularFileSize(marker), (1...8192).contains(markerSize),
              !LocalModelFiles.isSymlink(marker),
              let data = FileManager.default.contents(atPath: marker),
              let value = (try? JSONSerialization.jsonObject(with: data)) as? [String: Any],
              (value["model_id"] as? String) == id,
              let weightsSize = LocalModelFiles.regularFileSize(weights),
              LocalJSON.integer(value["size"]) == weightsSize,
              let digest = value["sha256"] as? String, digest.utf8.count == 64,
              digest.utf8.allSatisfy({ (48...57).contains($0) || (97...102).contains($0) })
        else { return nil }
        return digest
    }

    /// The canonical path of a model's weights. Python may spell the folder as AppPaths does or as
    /// realpath does (/private/var); only those two spellings are taken, and no link on the way.
    private static func privateModelPath(_ paths: Paths, _ id: String, _ path: Any?,
                                         _ code: String = "invalid_model_path") throws -> String {
        let expected = paths.root + "/" + id + "/model.gguf"
        let appAlias = paths.alias + "/" + id + "/model.gguf"
        let refused = LocalModelRequestError(code, "Local Qwen model files must stay in private app storage")
        guard let requested = path as? String, requested == expected || requested == appAlias else { throw refused }
        let expectedFolder = (expected as NSString).deletingLastPathComponent
        let requestedFolder = (requested as NSString).deletingLastPathComponent
        guard LocalModelFiles.canonicalPath(requested) == expected, LocalModelFiles.canonicalPath(expected) == expected,
              !LocalModelFiles.isSymlink(expected), !LocalModelFiles.isSymlink(expectedFolder),
              !LocalModelFiles.isSymlink(requested), !LocalModelFiles.isSymlink(requestedFolder)
        else { throw refused }
        return expected
    }

    private static func defaultModelPath(_ paths: Paths, _ id: String) -> String {
        paths.root + "/" + id + "/model.gguf"
    }

    private static func visionProjection(for modelId: String) -> Projection? {
        if modelId.hasPrefix("qwen3.5-0.8b-") { return smallVision }
        if modelId.hasPrefix("qwen3.5-2b-") { return mediumVision }
        if modelId.hasPrefix("qwen3.5-4b-") { return largeVision }
        if modelId.hasPrefix("qwen3.5-9b-") { return largestVision }
        return nil
    }

    private static func installedVisionProjectionBytes(_ paths: Paths, _ modelId: String) -> Int {
        guard let projection = visionProjection(for: modelId),
              let file = try? privateModelPath(paths, projection.id, defaultModelPath(paths, projection.id),
                                               "invalid_projection_path"),
              LocalModelFiles.regularFileSize(file) == projection.bytes,
              installedDigest(file, projection.id) == projection.sha256
        else { return 0 }
        return projection.bytes
    }

    // MARK: Context plan

    /// Text planning by default; image planning includes its projector allocation.
    static func contextPlan(_ modelId: String, requestedTokens: Int = 0, memoryMode: String = "balanced",
                            needsVision: Bool = false) -> String {
        // Planning reads files and memory only: no engine start.
        guard let paths = folders() else { return failure("engine_unavailable", unavailableMessage) }
        do {
            guard supportedIds.contains(modelId), memoryMode == "balanced" || memoryMode == "extended" else {
                throw LocalModelRequestError("invalid_request", "Invalid local model or memory mode")
            }
            let maximum = try LocalModelContext.modelMaximumTokens(modelId)
            if requestedTokens != 0 && !(LocalModelContext.minContextTokens...maximum).contains(requestedTokens) {
                throw LocalModelRequestError("invalid_request", "Configured context is outside the model limits")
            }
            let weights = try privateModelPath(paths, modelId, defaultModelPath(paths, modelId))
            // Planning only reads: a kept context's memory counts as usable, because generation
            // frees it before it allocates another.
            guard let weightsSize = LocalModelFiles.regularFileSize(weights), (16...(6 << 30)).contains(weightsSize) else {
                throw LocalModelRequestError("model_not_installed", "The selected local Qwen model is not installed")
            }
            let memory = currentMemory()
            let engine = engineStatus()
            var kept = 0
            if let cache = engine["prompt_cache"] as? [String: Any], let keptModel = cache["model_id"] as? String,
               supportedIds.contains(keptModel),
               let keptWeights = try? privateModelPath(paths, keptModel, defaultModelPath(paths, keptModel)),
               let keptSize = LocalModelFiles.regularFileSize(keptWeights) {
                kept = LocalModelMemory.keptContextBytes(keptModel, modelBytes: keptSize,
                                                         contextTokens: LocalJSON.int(cache["context_size"]),
                                                         installedSha256: installedDigest(keptWeights, keptModel))
            }
            // Installed vision support must not reduce text capacity; image generation budgets the
            // projector itself, and callers can ask for an image plan.
            if needsVision && !modelId.hasPrefix("qwen3.5-") {
                throw LocalModelRequestError("unsupported_vision", "Select Qwen3.5 to read local images")
            }
            let projectionBytes = needsVision ? installedVisionProjectionBytes(paths, modelId) : 0
            if needsVision && projectionBytes == 0 {
                throw LocalModelRequestError("projection_not_installed",
                                             "Install and verify the matching local Qwen vision projection to read images")
            }
            // The vocabulary read is cheap and only tries the engine lock; a busy engine keeps the
            // family range, and generation checks the real maximum again.
            let tokenMetadata = JSON.object(countPromptTokens(modelId, " ")) ?? [:]
            let declaredMaximum = LocalJSON.int(tokenMetadata["model_max_context_tokens"])
            let installedMaximum = declaredMaximum >= LocalModelContext.minContextTokens ? declaredMaximum : 0
            let usable = memory.available + kept
            let plan = try LocalModelContext.plan(
                modelId, modelBytes: weightsSize, installedSha256: installedDigest(weights, modelId),
                requestedTokens: requestedTokens, availableRamBytes: usable, availableSwapBytes: 0,
                lowMemory: memory.low, memoryMode: memoryMode, visionProjectionBytes: projectionBytes,
                installedModelMaximumTokens: installedMaximum, needsVision: needsVision)
            let measured = engineStatus()["last_generation"] as? [String: Any]
            var result: [String: Any] = [
                "context_size": plan.contextTokens,
                "configured_context_tokens": plan.configuredTokens,
                "model_max_context_tokens": plan.modelMaximumTokens,
                "recommended_context_tokens": plan.recommendedTokens,
                "available_ram_bytes": plan.availableRamBytes,
                "system_available_ram_bytes": memory.available,
                "reclaimable_ram_bytes": max(usable - memory.available, 0),
                "total_ram_bytes": memory.total,
                "available_swap_bytes": plan.availableSwapBytes,
                "required_ram_bytes": plan.requiredBytes,
                "ram_headroom_bytes": LocalModelMemory.ramHeadroomBytes,
                "vision_reserve_bytes": plan.visionReserveBytes,
                "planning_input_type": needsVision ? "images" : "text",
                "physical_compute_reserve_bytes": LocalModelMemory.textComputeReserveBytes
                    + (plan.visionReserveBytes > 0 ? LocalModelMemory.visionComputeReserveBytes : 0),
                "memory_mode": plan.memoryMode,
                "supported_context_tokens": plan.supportedContextTokens,
                "feasible": plan.feasible,
                "memory_estimate_advisory": requestedTokens > 0,
                "recommended_threads": LocalModelPerformance.threads(0, processors: processorCount),
                "recommended_timeout_seconds": LocalModelPerformance.timeoutSeconds(0, contextTokens: plan.contextTokens,
                                                                                    measured: measured),
                "recommendation_basis": "available_ram_and_model_limit; timeout projects measured rates when available",
                "automatic_recommendation_memory_mode": "balanced",
                "automatic_recommendation_uses_swap": false,
                "model_context_limit_source": installedMaximum > 0 ? "installed_gguf_metadata" : "declared_model_family",
            ]
            if requestedTokens > 0 && !plan.feasible {
                result["reason"] = "当前内存估算偏紧；将尝试所选上下文，实际分配失败时会明确提示。"
            }
            if requestedTokens == 0 && !plan.feasible {
                result["error"] = ["code": "insufficient_memory",
                                   "message": "Not enough available memory for a local model context"]
            }
            return JSON.string(result)
        } catch let refusal as LocalModelRequestError {
            return failure(refusal.code, refusal.message)
        } catch {
            return failure("invalid_request", "Local context planning is unavailable")
        }
    }

    // MARK: Tokenizer

    /// The installed GGUF vocabulary's count; never allocates an inference context.
    static func countPromptTokens(_ modelId: String, _ prompt: String) -> String {
        guard let paths = ready() else { return failure("engine_unavailable", "Native inference has not been initialized") }
        do {
            guard supportedIds.contains(modelId), !prompt.isEmpty,
                  prompt.utf8.count <= LocalModelContext.maxTokenizerPromptBytes else {
                throw LocalModelRequestError("invalid_request", "Invalid local tokenizer input")
            }
            let weights = try privateModelPath(paths, modelId, defaultModelPath(paths, modelId))
            guard LocalModelFiles.regularFileSize(weights) != nil,
                  installedDigest(weights, modelId) == LocalModelCatalog.expectedDigest(modelId) else {
                throw LocalModelRequestError("model_not_installed", "Install and verify the selected private Qwen model first")
            }
            let request = JSON.string(["model_id": modelId, "model_path": weights, "prompt": prompt])
            guard request != "null" else { throw LocalModelRequestError("invalid_request", "Local tokenizer request is invalid") }
            guard request.utf8.count <= LocalModelContext.maxTokenizerRequestBytes else {
                throw LocalModelRequestError("invalid_request", "Local tokenizer transport request is too large")
            }
            guard let answer = request.withCString({ LocalModels.take(aw_llm_count_prompt_tokens($0)) }) else {
                return failure("insufficient_memory", "Tokenizer allocation failed")
            }
            return answer
        } catch let refusal as LocalModelRequestError {
            return failure(refusal.code, refusal.message)
        } catch {
            return failure("invalid_request", "Local tokenizer request is invalid")
        }
    }

    // MARK: Generation

    // The engine keeps the last text context so the next agent step only evaluates new tokens.
    // Steps follow within seconds (or an approval); an idle context is freed.
    private static let promptCacheIdleSeconds = 120
    private static let thermalPollSeconds = 5
    private static let engineQueue = DispatchQueue(label: "local-model-engine")
    private static let scheduleLock = NSLock()
    private static var pendingPromptCacheRelease: DispatchWorkItem?

    static func generate(_ requestJson: String) -> String {
        cancelPromptCacheRelease()
        defer { schedulePromptCacheRelease() }
        return generateInternal(requestJson, benchmark: false) ?? {
            BackgroundLog.add("the on-device model goes on without the GPU: the app was left")
            return generateInternal(requestJson, benchmark: false) ?? failure("engine_unavailable", "The app was left")
        }()
    }

    /// The device test's generation: its own threads and accelerator, no kept context.
    static func generateBenchmark(_ requestJson: String) -> String {
        generateInternal(requestJson, benchmark: true)
            ?? failure("engine_unavailable", UiText.of("测试期间离开了应用", "The app was left during the test"))
    }

    private static func cancelPromptCacheRelease() {
        scheduleLock.lock()
        pendingPromptCacheRelease?.cancel()
        pendingPromptCacheRelease = nil
        scheduleLock.unlock()
    }

    private static func schedulePromptCacheRelease() {
        let release = DispatchWorkItem {
            // A generation that started meanwhile keeps the context; it schedules again when done.
            if LocalModels.started { _ = aw_llm_release_prompt_cache() }
        }
        scheduleLock.lock()
        pendingPromptCacheRelease?.cancel()
        pendingPromptCacheRelease = release
        scheduleLock.unlock()
        engineQueue.asyncAfter(deadline: .now() + .seconds(promptCacheIdleSeconds), execute: release)
    }

    /// A long generation can run for minutes; checking the heat only at its start let one
    /// write_file call take a phone from 37 to 51 °C. Re-check while it runs.
    private static func followThermalLimit(_ threads: Int, _ generation: () -> String) -> String {
        aw_llm_limit_threads(Int32(coolThreads(threads)))
        let poll = DispatchSource.makeTimerSource(queue: engineQueue)
        poll.schedule(deadline: .now() + .seconds(thermalPollSeconds), repeating: .seconds(thermalPollSeconds))
        poll.setEventHandler { aw_llm_limit_threads(Int32(LocalModels.coolThreads(threads))) }
        poll.resume()
        defer {
            poll.cancel()
            // After a poll that may already be running.
            engineQueue.sync { aw_llm_limit_threads(0) }
        }
        return generation()
    }

    private static func callGenerate(_ request: String, _ images: [Data]) -> String {
        var copies: [UnsafeMutablePointer<UInt8>] = []
        defer { for copy in copies { copy.deallocate() } }
        for image in images {
            let copy = UnsafeMutablePointer<UInt8>.allocate(capacity: max(image.count, 1))
            image.copyBytes(to: copy, count: image.count)
            copies.append(copy)
        }
        let pointers: [UnsafePointer<UInt8>?] = copies.map { UnsafePointer($0) }
        let sizes: [Int] = images.map { $0.count }
        let answer = request.withCString { text in
            pointers.withUnsafeBufferPointer { list in
                sizes.withUnsafeBufferPointer { counts in
                    LocalModels.take(aw_llm_generate(text, list.baseAddress, counts.baseAddress, images.count))
                }
            }
        }
        return answer ?? failure("insufficient_memory", "Not enough free memory for local Qwen generation")
    }

    /// nil when the app was left while this ran on the GPU: to be done again, on the CPU.
    private static func generateInternal(_ requestJson: String, benchmark: Bool) -> String? {
        guard let paths = ready() else { return failure("engine_unavailable", unavailableMessage) }
        do {
            guard requestJson.utf8.count <= 32 * 1024 * 1024 else {
                throw LocalModelRequestError("invalid_request", "Native inference request is too large")
            }
            guard var request = JSON.object(requestJson) else { throw UserFacingError("Invalid request") }
            try boundedInteger(request, "version", 1, 1)
            guard let id = request["model_id"] as? String, supportedIds.contains(id) else {
                throw LocalModelRequestError("invalid_request", "Select a supported small Qwen model")
            }
            guard let requestId = request["request_id"] as? String, validRequestId(requestId) else {
                throw LocalModelRequestError("invalid_request", "Invalid native inference request ID")
            }
            let nContext = try boundedInteger(request, "context_size", LocalModelContext.minContextTokens,
                                              try LocalModelContext.modelMaximumTokens(id))
            let nPredict = try boundedInteger(request, "max_output_tokens", 1, LocalModelContext.maxOutputTokens)
            let memoryModeValue: Any = request["memory_mode"] ?? "balanced"
            guard let memoryMode = memoryModeValue as? String, memoryMode == "balanced" || memoryMode == "extended" else {
                throw LocalModelRequestError("invalid_request", "Invalid local memory mode")
            }
            request["memory_mode"] = memoryMode
            if nPredict >= nContext {
                throw LocalModelRequestError("context_exceeded", "Local output allowance leaves no room for the prompt")
            }
            let settings = runtimeSettings
            if !benchmark {
                // Heat lowers the threads while the generation runs (followThermalLimit).
                request["threads"] = LocalModelPerformance.threads(settings.threads, processors: processorCount)
                let measured = engineStatus()["last_generation"] as? [String: Any]
                request["generation_timeout_ms"] = LocalModelPerformance.timeoutSeconds(
                    settings.timeoutSeconds, contextTokens: nContext, measured: measured) * 1000
            }
            let threads = try boundedInteger(request, "threads", 1, LocalModelPerformance.maxThreads)
            if request["generation_timeout_ms"] == nil { request["generation_timeout_ms"] = 180000 }
            try boundedInteger(request, "generation_timeout_ms", 1, LocalModelPerformance.maxTimeoutSeconds * 1000)
            // The device test may compare the CPU with the GPU; other requests follow the setting.
            let chosenValue: Any = request.removeValue(forKey: "accelerator") ?? acceleratorMode
            guard let chosen = chosenValue as? String, acceleratorModes.contains(chosen) else {
                throw LocalModelRequestError("invalid_request", "Invalid local model accelerator")
            }
            var layers = chosen == "cpu" || away ? 0 : gpuLayers(chosen, gpuState())
            request["gpu_layers"] = layers
            guard let prompt = request["prompt"] as? String, !prompt.isEmpty,
                  prompt.utf8.count <= LocalModelContext.maxPromptBytes else {
                throw LocalModelRequestError("invalid_request", "Local Qwen prompt is empty or too large")
            }
            guard let temperature = request["temperature"] as? NSNumber,
                  CFGetTypeID(temperature) != CFBooleanGetTypeID(),
                  temperature.doubleValue.isFinite, (0.0...2.0).contains(temperature.doubleValue) else {
                throw LocalModelRequestError("invalid_request", "Invalid local Qwen temperature")
            }
            let expected = try privateModelPath(paths, id, request["model_path"])
            request["model_path"] = expected
            guard let modelSize = LocalModelFiles.regularFileSize(expected), (16...(6 << 30)).contains(modelSize) else {
                throw LocalModelRequestError("model_not_installed", "The selected local Qwen model is not installed")
            }
            let engine = engineStatus()
            if (engine["generating"] as? NSNumber)?.boolValue == true {
                throw LocalModelRequestError("engine_busy", "Another local Qwen generation is running")
            }
            // Only weights matching their install record use the measured model shape; other files
            // keep the broad cache allowance. A model switch counts the new weights in full.
            var required = try LocalModelMemory.estimate(id, modelBytes: modelSize, contextTokens: nContext,
                                                         installedSha256: installedDigest(expected, id)).requiredBytes
            if request["images"] != nil {
                throw LocalModelRequestError("invalid_image", "Local image RGB metadata is internal to the bridge")
            }
            let imageCount: Int
            do {
                imageCount = try LocalModelImages.count(request)
            } catch {
                throw LocalModelRequestError("invalid_image", "Attach one to four supported local images")
            }
            if imageCount > 0 {
                guard let projection = visionProjection(for: id) else {
                    throw LocalModelRequestError("unsupported_vision", "Select Qwen3.5 to read local images")
                }
                let projectionFile = try privateModelPath(paths, projection.id, request["projection_path"],
                                                          "invalid_projection_path")
                guard LocalModelFiles.regularFileSize(projectionFile) == projection.bytes,
                      installedDigest(projectionFile, projection.id) == projection.sha256 else {
                    throw LocalModelRequestError("projection_not_installed",
                                                 "Install and verify the matching local Qwen vision projection to read images")
                }
                request["projection_path"] = projectionFile
                required = try LocalModelMemory.visionRequiredBytes(required, projectionBytes: projection.bytes)
            }
            // A kept context of this model and size is reused without allocating; any other kept
            // context is freed first so the memory reading below includes its memory.
            let cache = engine["prompt_cache"] as? [String: Any]
            var reusable = false
            if let cache, !benchmark, imageCount == 0 {
                reusable = (cache["model_id"] as? String) == id && LocalJSON.int(cache["context_size"]) == nContext
                    && LocalJSON.int(engine["loaded_gpu_layers"]) == layers
            }
            if cache != nil && !reusable { _ = aw_llm_release_prompt_cache() }
            request["reuse_prompt"] = !benchmark
            let memory = currentMemory()
            let physicalCompute = LocalModelMemory.textComputeReserveBytes
                + (imageCount > 0 ? LocalModelMemory.visionComputeReserveBytes : 0)
            let needed = required
            func fits(_ extra: Int) throws -> Bool {
                try LocalModelMemory.canLoad(lowMemory: memory.low, availableBytes: memory.available,
                                             requiredBytes: needed + extra, availableSwapBytes: 0,
                                             memoryMode: memoryMode, physicalComputeReserveBytes: physicalCompute)
            }
            // The GPU needs room for its own buffers; when that is short the CPU runs this one.
            if layers > 0 && !reusable {
                let gpuFits = try fits(LocalModelMemory.gpuReserveBytes)
                let cpuFits = try fits(0)
                if !gpuFits && cpuFits {
                    layers = 0
                    request["gpu_layers"] = 0
                }
            }
            var estimateFeasible = reusable
            if !estimateFeasible { estimateFeasible = try fits(layers > 0 ? LocalModelMemory.gpuReserveBytes : 0) }
            if !LocalModelPerformance.mayAttemptAllocation(manualContext: benchmark || settings.contextTokens > 0,
                                                           estimateFeasible: estimateFeasible) {
                throw LocalModelRequestError("insufficient_memory",
                                             "Not enough available memory for this model and context; choose a smaller context or model")
            }
            let images: [Data]
            do {
                images = try LocalModelImages.prepare(&request)
            } catch {
                throw LocalModelRequestError("invalid_image", "Local image file, format, encoding or dimensions are invalid")
            }
            let nativeRequest = JSON.string(request)
            guard nativeRequest != "null" else { throw UserFacingError("Invalid request") }
            guard nativeRequest.utf8.count <= LocalModelContext.maxRequestBytes else {
                throw LocalModelRequestError("invalid_request", "Native inference request is too large")
            }
            guard layers == 0 || beginGpuRun(requestId) else { return nil }
            let answer = benchmark ? callGenerate(nativeRequest, images)
                : followThermalLimit(threads) { LocalModels.callGenerate(nativeRequest, images) }
            if layers > 0, endGpuRun(), !finished(answer) { return nil }
            return answer
        } catch let refusal as LocalModelRequestError {
            return failure(refusal.code, refusal.message)
        } catch {
            return failure("invalid_request", "Local Qwen request or model file is invalid")
        }
    }

    /// The answer was complete before the app was left.
    private static func finished(_ answer: String) -> Bool {
        let value = JSON.object(answer) ?? [:]
        return value["error"] == nil && (value["cancelled"] as? NSNumber)?.boolValue != true
    }

    /// Request-scoped cancellation also remembers a cancellation that comes before the generation.
    static func cancelRequest(_ requestId: String) {
        guard started, validRequestId(requestId) else { return }
        withRun { if gpuRun?.id == requestId { gpuRun?.cancelled = true } }
        requestId.withCString { aw_llm_cancel($0) }
    }

    static func cancel() {
        guard started else { return }
        withRun { gpuRun?.cancelled = true }
        "".withCString { aw_llm_cancel($0) }
    }

    /// Call from a worker: cancels active work, waits for it to stop, then frees the weights.
    static func unload() {
        guard started else { return }
        cancel()
        aw_llm_unload()
    }

    // MARK: Knowledge-base search (mobile_semantic.py)

    private static let embeddingIdleSeconds = 180
    private static let embeddingQueue = DispatchQueue(label: "local-model-embedding")
    private static var pendingEmbeddingUnload: DispatchWorkItem?

    private static func cancelEmbeddingUnload() {
        scheduleLock.lock()
        pendingEmbeddingUnload?.cancel()
        pendingEmbeddingUnload = nil
        scheduleLock.unlock()
    }

    private static func scheduleEmbeddingUnload() {
        let release = DispatchWorkItem {
            if LocalModels.started { aw_llm_embed_unload() }
        }
        scheduleLock.lock()
        pendingEmbeddingUnload?.cancel()
        pendingEmbeddingUnload = release
        scheduleLock.unlock()
        embeddingQueue.asyncAfter(deadline: .now() + .seconds(embeddingIdleSeconds), execute: release)
    }

    /// `textsJson` (a JSON array of strings) as int8 unit vectors of `dims` values each, from the
    /// installed embedding model, in base64. The model stays loaded for a few minutes after the
    /// last call. Throws with the reason when it cannot.
    static func embedBase64(_ modelId: String, _ textsJson: String, _ dims: Int) throws -> String {
        initialize()
        lock.lock()
        let current = state
        lock.unlock()
        guard current.engineReady, current.error == nil else {
            throw UserFacingError(current.error ?? "Native inference is unavailable")
        }
        guard let root = current.root else { throw UserFacingError("Native inference has not been initialized") }
        guard let texts = JSON.parse(textsJson) as? [Any] else { throw UserFacingError("Invalid texts for embedding") }
        let request = JSON.string([
            "model_id": modelId, "model_path": root + "/" + modelId + "/model.gguf", "texts": texts,
            "dims": dims, "threads": min(4, processorCount),
        ])
        guard request != "null" else { throw UserFacingError("Invalid texts for embedding") }
        cancelEmbeddingUnload()
        defer { scheduleEmbeddingUnload() }
        var count = 0
        var message: UnsafeMutablePointer<CChar>?
        let vectors = request.withCString { aw_llm_embed($0, &count, &message) }
        guard let vectors else {
            let reason = message.map { String(cString: $0) } ?? "Embedding failed"
            if let message { aw_llm_free(message) }
            throw UserFacingError(reason)
        }
        defer { aw_llm_free(vectors) }
        if let message { aw_llm_free(message) }
        let bytes = KnowledgeVectors.quantize(UnsafeBufferPointer(start: UnsafePointer(vectors), count: count))
        return bytes.base64EncodedString()
    }

    /// Cosine similarities of one int8 vector with many (KnowledgeVectors.scores), both in base64.
    static func similaritiesBase64(_ queryBase64: String, _ matrixBase64: String, _ dims: Int) throws -> [Double] {
        guard let query = Data(base64Encoded: queryBase64),
              let matrix = matrixBase64.isEmpty ? Data() : Data(base64Encoded: matrixBase64)
        else { throw UserFacingError("Invalid vectors") }
        return try KnowledgeVectors.scores(query, matrix, dims: dims)
    }
}

/// The settings page's on-device model controls (Android: LocalModelControlProvider).
enum LocalModelControl {
    static func call(_ method: String, _ settings: String = "{}") -> String {
        do {
            guard settings.utf16.count <= 4096 else { throw UserFacingError("Settings payload is too large") }
            guard let options = JSON.object(settings) else { throw UserFacingError("Invalid settings") }
            let result: [String: Any]
            switch method {
            case "start":
                result = try LocalModelBenchmark.start(options)
            case "cancel":
                result = LocalModelBenchmark.cancel()
            case "set_accelerator":
                guard let mode = options["mode"] as? String else { throw UserFacingError("Invalid local model accelerator") }
                let accelerator = try LocalModels.setAccelerator(mode)
                result = ["ok": true, "accelerator": accelerator]
            case "retry_gpu":
                result = ["ok": true, "accelerator": LocalModels.retryGpu()]
            case "gpu_report":
                // Diagnostics: the phone, its chip, the GPU and how the last device test ran.
                result = ["ok": true, "device": deviceReport(), "cpu_build": NSNull(),
                          "accelerator": LocalModels.acceleratorStatus(), "benchmark": LocalModelBenchmark.status()]
            case "status":
                let model = (options["model_id"] as? String) ?? ""
                let configured = try LocalModelPerformance.integer(options, "context_tokens", maximum: 262144)
                let mode = (options["memory_mode"] as? String) ?? "balanced"
                let plan = JSON.object(LocalModels.contextPlan(model, requestedTokens: configured, memoryMode: mode)) ?? [:]
                let recommended = LocalJSON.int(plan["recommended_context_tokens"])
                let measured = LocalModels.engineStatus()["last_generation"] as? [String: Any]
                let recommendation: [String: Any] = [
                    "context_tokens": recommended,
                    "threads": LocalModelPerformance.threads(0, processors: LocalModels.processorCount),
                    "timeout_seconds": LocalModelPerformance.timeoutSeconds(0, contextTokens: recommended, measured: measured),
                ]
                result = ["ok": true, "context_plan": plan, "recommendation": recommendation,
                          "benchmark": LocalModelBenchmark.status(), "accelerator": LocalModels.acceleratorStatus()]
            default:
                throw UserFacingError("Unknown local model control operation")
            }
            return JSON.string(result)
        } catch {
            let message = error.localizedDescription
            return JSON.string(["ok": false,
                                "error": message.isEmpty ? UiText.of("本机设备设置不可用", "On-device settings are unavailable") : message])
        }
    }

    private static func deviceReport() -> [String: Any] {
        var system = utsname()
        _ = uname(&system)
        let machine = withUnsafeBytes(of: system.machine) { raw in
            String(decoding: raw.prefix(while: { $0 != 0 }), as: UTF8.self)
        }
        let version = ProcessInfo.processInfo.operatingSystemVersion
        #if arch(arm64)
        let abi = "arm64"
        #else
        let abi = "x86_64"
        #endif
        return [
            "manufacturer": "Apple", "model": machine,
            "soc": jsonValue(LocalModels.gpuName?.replacingOccurrences(of: " GPU", with: "")),
            "system": "iOS \(version.majorVersion).\(version.minorVersion).\(version.patchVersion)",
            "android": NSNull(), "sdk": NSNull(), "abi": abi,
        ]
    }
}

/// One optional, bounded device test in this process (Android: LocalModelBenchmark).
enum LocalModelBenchmark {
    private static let worker = DispatchQueue(label: "local-model-device-test")
    private static let samplerQueue = DispatchQueue(label: "local-model-device-test-memory")
    private static let lock = NSRecursiveLock()
    private static var activeId: String?
    private static var cancelled = false
    private static var report: String?
    private static var file: URL { AppPaths.file("local-model-device-test.json") }

    private typealias Reply = (state: String, restartRequired: Bool)

    private final class Peak {
        private let lock = NSLock()
        private var bytes = -1

        func record(_ value: Int?) {
            guard let value else { return }
            lock.lock()
            bytes = max(bytes, value)
            lock.unlock()
        }

        var value: Int? {
            lock.lock()
            defer { lock.unlock() }
            return bytes >= 0 ? bytes : nil
        }
    }

    private static func save(_ value: [String: Any]) {
        let text = JSON.string(value)
        lock.lock()
        report = text
        lock.unlock()
        try? AppPaths.writeAtomically(Data(text.utf8), to: file)
    }

    private static var isCancelled: Bool {
        lock.lock()
        defer { lock.unlock() }
        return cancelled
    }

    static func status() -> [String: Any] {
        lock.lock()
        let current = report
        let active = activeId
        lock.unlock()
        var value: [String: Any] = ["state": "idle"]
        if let current, let saved = JSON.object(current) {
            value = saved
        } else if let data = try? Data(contentsOf: file), data.count <= 65536,
                  let saved = (try? JSONSerialization.jsonObject(with: data)) as? [String: Any] {
            value = saved
        }
        if active == nil, let state = value["state"] as? String, ["queued", "running", "cancelling"].contains(state) {
            value["state"] = "interrupted"
            value["error"] = UiText.of("引擎曾中断；这次测试未完成", "The engine stopped; this test did not finish")
        }
        if active != nil {
            value["phase"] = (LocalModels.engineStatus()["generation_phase"] as? String) ?? "waiting"
        }
        return value
    }

    static func start(_ options: [String: Any]) throws -> [String: Any] {
        lock.lock()
        defer { lock.unlock() }
        guard activeId == nil else { throw UserFacingError(UiText.of("已有设备测试正在运行", "A device test is already running")) }
        let allowed: Set<String> = ["model_id", "context_tokens", "memory_mode", "threads", "timeout_seconds", "accelerator"]
        guard Set(options.keys).isSubset(of: allowed) else { throw UserFacingError("Unsupported device test field") }
        let acceleratorText = (options["accelerator"] as? String) ?? ""
        let accelerator: String? = acceleratorText.isEmpty ? nil : acceleratorText
        if let accelerator, !LocalModels.acceleratorModes.contains(accelerator) {
            throw UserFacingError("Invalid local model accelerator")
        }
        guard let model = options["model_id"] as? String else {
            throw UserFacingError(UiText.of("请选择本机模型", "Choose an on-device model"))
        }
        let maximum = try LocalModelContext.modelMaximumTokens(model)
        let configured = try LocalModelPerformance.integer(options, "context_tokens", maximum: maximum)
        guard configured == 0 || configured >= LocalModelContext.minContextTokens else {
            throw UserFacingError("Configured context is outside the model limits")
        }
        let memoryMode = options["memory_mode"] == nil ? "balanced" : ((options["memory_mode"] as? String) ?? "")
        guard memoryMode == "balanced" || memoryMode == "extended" else { throw UserFacingError("Invalid memory mode") }
        let threads = try LocalModelPerformance.integer(options, "threads", maximum: LocalModelPerformance.maxThreads)
        let timeout = try LocalModelPerformance.integer(options, "timeout_seconds",
                                                        maximum: LocalModelPerformance.maxTimeoutSeconds)
        let id = "bench_" + UUID().uuidString.replacingOccurrences(of: "-", with: "").lowercased()
        activeId = id
        cancelled = false
        let initial: [String: Any] = [
            "state": "queued", "request_id": id, "model_id": model, "selected_context_tokens": configured,
            "configured_threads": threads, "configured_timeout_seconds": timeout, "test_timeout_seconds": 90,
            "tested_full_context": false, "requested_accelerator": jsonValue(accelerator), "started_at_ms": nowMs(),
        ]
        save(initial)
        worker.async {
            LocalModelBenchmark.run(initial, model: model, configured: configured, memoryMode: memoryMode,
                                    requestedThreads: threads, accelerator: accelerator)
        }
        return ["ok": true, "benchmark": initial]
    }

    static func cancel() -> [String: Any] {
        lock.lock()
        if let id = activeId {
            cancelled = true
            LocalModels.cancelRequest(id)
            var value = status()
            value["state"] = "cancelling"
            save(value)
        }
        lock.unlock()
        return ["ok": true, "benchmark": status()]
    }

    private static func nowMs() -> Int {
        Int(Date().timeIntervalSince1970 * 1000)
    }

    /// Resident memory now and its peak over the process's life (Android: VmRSS, VmHWM).
    private static func memoryFields() -> (resident: Int?, peak: Int?) {
        var info = task_vm_info_data_t()
        var count = mach_msg_type_number_t(MemoryLayout<task_vm_info_data_t>.size / MemoryLayout<integer_t>.size)
        let result = withUnsafeMutablePointer(to: &info) { pointer in
            pointer.withMemoryRebound(to: integer_t.self, capacity: Int(count)) { raw in
                task_info(mach_task_self_, task_flavor_t(TASK_VM_INFO), raw, &count)
            }
        }
        guard result == KERN_SUCCESS else { return (nil, nil) }
        return (Int(info.resident_size), Int(info.resident_size_peak))
    }

    private static let prompt: String = {
        let tasks = (1...32).map { "Task \($0): review the notes, check the result and prepare the next step." }
        return "<|im_start|>system\nYou are a helpful assistant. Summarize text directly without using tools.<|im_end|>\n"
            + "<|im_start|>user\nSummarize this daily task list in a short paragraph.\n"
            + tasks.joined(separator: "\n")
            + "\nWrite a useful summary in about 100 words.<|im_end|>\n<|im_start|>assistant\n<think>\n\n</think>\n\n"
    }()

    private static func run(_ initial: [String: Any], model: String, configured: Int, memoryMode: String,
                            requestedThreads: Int, accelerator: String?) {
        var result = initial
        let requestId = (initial["request_id"] as? String) ?? ""
        let token = EngineController.shared.token
        var lease: String?
        var outcomeUnknown = false
        let peak = Peak()
        var sampler: DispatchSourceTimer?
        func sample() -> (resident: Int?, peak: Int?) {
            let fields = memoryFields()
            peak.record(fields.resident)
            return fields
        }
        do {
            guard let token, !token.isEmpty else {
                throw UserFacingError(UiText.of("请先启动并连接本地 Agent 引擎", "Start and connect the Agent engine first"))
            }
            let reply: (Int, [String: Any])
            do {
                reply = try HTTP.engine("POST", "/mobile/provider-change/prepare", body: ["require_local_engine": true])
            } catch let failure as URLError {
                // Only a refused connection proves the engine never got the request.
                outcomeUnknown = failure.code != .cannotConnectToHost && failure.code != .cannotFindHost
                throw failure
            }
            let (status, reservation) = reply
            guard status == 200, reservation.bool("ok") == true else {
                let message = reservation.string("error") ?? ""
                throw UserFacingError(message.isEmpty || message.contains("active") || message.contains("running")
                    ? UiText.of("请先完成当前及排队任务", "Finish the running and queued tasks first") : message)
            }
            guard let prepared = reservation.string("lease_id"), validLease(prepared) else {
                outcomeUnknown = true
                throw UserFacingError(UiText.of("资源预留成功，但未收到有效的预留编号",
                                                "The reservation was made, but no valid reservation number came back"))
            }
            lease = prepared
            if isCancelled {
                result["state"] = "cancelled"
            } else {
                let plan = JSON.object(LocalModels.contextPlan(model, requestedTokens: configured, memoryMode: memoryMode)) ?? [:]
                if plan["error"] != nil {
                    let message = (plan["error"] as? [String: Any])?.string("message")
                    throw UserFacingError(message ?? UiText.of("无法推荐上下文", "No context can be recommended"))
                }
                guard let contextTokens = LocalJSON.integer(plan["context_size"]) else {
                    throw UserFacingError(UiText.of("无法推荐上下文", "No context can be recommended"))
                }
                let cpuThreads = LocalModelPerformance.threads(requestedThreads, processors: LocalModels.processorCount)
                result["state"] = "running"
                result["planned_context_tokens"] = contextTokens
                result["actual_threads"] = cpuThreads
                result["memory_estimate_feasible"] = (plan["feasible"] as? NSNumber)?.boolValue ?? false
                let before = sample()
                result["rss_before_bytes"] = jsonValue(before.resident)
                result["process_vmhwm_before_bytes"] = jsonValue(before.peak)
                let timer = DispatchSource.makeTimerSource(queue: samplerQueue)
                timer.schedule(deadline: .now(), repeating: .milliseconds(50))
                timer.setEventHandler { peak.record(LocalModelBenchmark.memoryFields().resident) }
                timer.resume()
                sampler = timer
                save(result)
                var request: [String: Any] = [
                    "version": 1, "request_id": requestId, "model_id": model,
                    "model_path": AppPaths.dataDir.path + "/local-models/" + model + "/model.gguf",
                    "prompt": prompt, "context_size": contextTokens, "max_output_tokens": 64,
                    "memory_mode": memoryMode, "threads": cpuThreads, "temperature": 0,
                    "generation_timeout_ms": 90000,
                ]
                if let accelerator { request["accelerator"] = accelerator }
                let response = JSON.object(LocalModels.generateBenchmark(JSON.string(request))) ?? [:]
                var measured = LocalModels.engineStatus()["last_generation"] as? [String: Any]
                if (measured?["request_id"] as? String) != requestId { measured = nil }
                for key in ["prompt_tokens", "generated_tokens", "first_token_ms", "elapsed_ms", "finish_reason"] {
                    result[key] = response[key] ?? NSNull()
                }
                for key in ["actual_context_size", "prompt_evaluation_ms", "prompt_tokens_per_second", "tokens_per_second"] {
                    result[key] = measured?[key] ?? NSNull()
                }
                let gpuLayers = LocalJSON.int(measured?["gpu_layers"])
                result["accelerator"] = gpuLayers > 0 ? "gpu" : "cpu"
                result["gpu"] = jsonValue(gpuLayers > 0 ? LocalModels.gpuName : nil)
                let state: String
                if isCancelled || (response["cancelled"] as? NSNumber)?.boolValue == true {
                    state = "cancelled"
                } else if response["error"] != nil || LocalJSON.int(response["generated_tokens"]) <= 0 {
                    state = "failed"
                } else {
                    state = "completed"
                }
                result["state"] = state
                if let error = response["error"] as? [String: Any] {
                    result["error"] = error.string("message") ?? UiText.of("测试未完成", "The test did not finish")
                }
            }
        } catch {
            result["state"] = isCancelled ? "cancelled" : "failed"
            let message = error.localizedDescription
            result["error"] = message.isEmpty ? UiText.of("无法完成设备测试", "The device test could not finish") : message
            if lease == nil && outcomeUnknown {
                result["reservation_released"] = false
                result["recovery_required"] = true
                result["reservation_state"] = "unknown"
            }
        }
        sampler?.cancel()
        let after = sample()
        result["rss_after_bytes"] = jsonValue(after.resident)
        result["run_sampled_peak_rss_bytes"] = jsonValue(peak.value)
        result["process_vmhwm_after_bytes"] = jsonValue(after.peak)
        result["memory_sample_interval_ms"] = 50
        result["memory_peak_scope"] = "run_sampled_rss; VmHWM is process_lifetime"
        result["completed_at_ms"] = nowMs()
        result["preferences_changed"] = false
        if let lease, let token {
            func operation(_ name: String) throws -> Reply {
                let (status, reply) = try HTTP.engine("POST", "/mobile/provider-change/\(name)", body: ["lease_id": lease])
                guard status == 200, let state = reply.string("state") else {
                    throw UserFacingError("The engine gave no reservation state")
                }
                return (state, reply.bool("restart_required") ?? false)
            }
            let release = releaseTemporary(
                isCurrent: { EngineController.shared.token == token },
                abort: { try operation("abort") },
                status: { try operation("status") },
                restart: {
                    DispatchQueue.main.async {
                        // Only the engine that held the reservation.
                        guard EngineController.shared.token == token else { return }
                        EngineController.shared.restart(reason: "device test reservation could not be released")
                    }
                })
            result["reservation_released"] = release.released
            result["recovery_required"] = release.recoveryRequired
            result["restart_requested"] = release.restartRequested
        }
        lock.lock()
        save(result)
        activeId = nil
        lock.unlock()
    }

    private static func validLease(_ text: String) -> Bool {
        let bytes = Array(text.utf8)
        guard (1...80).contains(bytes.count) else { return false }
        return bytes.allSatisfy { byte in
            (65...90).contains(byte) || (97...122).contains(byte) || (48...57).contains(byte) || byte == 95 || byte == 45
        }
    }

    /// Releases the test's reservation (Android: ProviderChangeCoordinator.releaseTemporary); a lost
    /// abort reply is no reason to interrupt a new task.
    private static func releaseTemporary(isCurrent: () -> Bool, abort: () throws -> Reply, status: () throws -> Reply,
                                         restart: () -> Void) -> (released: Bool, recoveryRequired: Bool, restartRequested: Bool) {
        if !isCurrent() { return (true, false, false) }
        var reply: Reply?
        var attempts = 0
        while attempts < 3 && reply == nil {
            attempts += 1
            if !isCurrent() { return (true, false, false) }
            do {
                reply = try abort()
            } catch {
                reply = try? status()
            }
            if let state = reply?.state, !["aborted", "committed", "expired", "unknown"].contains(state) { reply = nil }
        }
        guard let reply else { return (false, true, false) }
        if reply.state == "aborted" { return (true, false, false) }
        if (reply.state == "committed" || reply.state == "expired") && reply.restartRequired {
            if !isCurrent() { return (true, false, false) }
            restart()
            return (false, true, true)
        }
        return (false, true, false)
    }
}

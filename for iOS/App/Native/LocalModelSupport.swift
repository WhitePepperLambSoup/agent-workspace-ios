import CoreGraphics
import CryptoKit
import Foundation
import ImageIO

// The Android app's on-device model helpers (com.agentworkspace.mobile.localmodels): the supported
// models, context and memory policy, run settings, image input and knowledge-base vectors. They hold
// no state; LocalModels.swift supplies the device's memory, heat and files.

/// A refusal with the engine's error code, answered as {"error": {"code", "message"}}.
struct LocalModelRequestError: LocalizedError {
    let code: String
    let message: String

    init(_ code: String, _ message: String) {
        self.code = code
        self.message = message
    }

    var errorDescription: String? { message }
}

/// JSON values read the way org.json reads them on Android.
enum LocalJSON {
    /// A whole number (org.json's Int or Long): not a boolean, a fraction or text.
    static func integer(_ value: Any?) -> Int? {
        guard let number = value as? NSNumber, CFGetTypeID(number) != CFBooleanGetTypeID() else { return nil }
        let double = number.doubleValue
        guard double.isFinite, double.rounded() == double, abs(double) <= 9_007_199_254_740_992 else { return nil }
        return Int(double)
    }

    /// optInt: a number's whole part, else 0.
    static func int(_ value: Any?) -> Int {
        guard let number = value as? NSNumber, CFGetTypeID(number) != CFBooleanGetTypeID() else { return 0 }
        return number.intValue
    }

    /// optDouble: a number, else NaN.
    static func double(_ value: Any?) -> Double {
        guard let number = value as? NSNumber, CFGetTypeID(number) != CFBooleanGetTypeID() else { return .nan }
        return number.doubleValue
    }
}

/// File checks for the private model folder (Java's File and Files on Android).
enum LocalModelFiles {
    /// The path with every link resolved (realpath: /var becomes /private/var), or nil.
    static func realPath(_ path: String) -> String? {
        guard let resolved = realpath(path, nil) else { return nil }
        defer { free(resolved) }
        return String(cString: resolved)
    }

    /// Java's canonicalFile: also for a file that does not exist yet (its folder resolved).
    static func canonicalPath(_ path: String) -> String? {
        if let resolved = realPath(path) { return resolved }
        let parent = (path as NSString).deletingLastPathComponent
        let name = (path as NSString).lastPathComponent
        guard !parent.isEmpty, parent != path, !name.isEmpty, name != ".", name != ".." else { return nil }
        guard let base = canonicalPath(parent) else { return nil }
        return (base as NSString).appendingPathComponent(name)
    }

    static func isSymlink(_ path: String) -> Bool {
        var info = stat()
        guard lstat(path, &info) == 0 else { return false }
        return (Int(info.st_mode) & Int(S_IFMT)) == Int(S_IFLNK)
    }

    /// The size of a regular file (links followed, as File.isFile and length do), or nil.
    static func regularFileSize(_ path: String) -> Int? {
        var info = stat()
        guard stat(path, &info) == 0, (Int(info.st_mode) & Int(S_IFMT)) == Int(S_IFREG) else { return nil }
        return Int(info.st_size)
    }
}

/// The trained tool model (Android: TrainedLocalModel, generated from the verified training artifact).
enum TrainedLocalModel {
    static let version = "v3"
    static let id = "qwen3.5-0.8b-agent-\(version)-q4-k-m"
    static let bytes = 541903296
    static let sha256 = "18aa0364bb3c936096ecd0f2de3351b8115de6588cb7c6343594f903106c4471"
}

/// The on-device models the app runs and their pinned weights (Android: MobileProviderSettings'
/// embeddedQwenModels and expectedLocalModelDigest, LocalModelBridge.supportedIds).
enum LocalModelCatalog {
    static let ids: [String] = [
        "qwen3.5-0.8b-q4-k-m", "qwen3.5-0.8b-q8-0",
        "qwen3.5-2b-q4-k-m", "qwen3.5-2b-q8-0",
        "qwen3-0.6b-q4-k-m", "qwen3-0.6b-q8-0",
        "qwen3-1.7b-q4-k-m", "qwen3-1.7b-q8-0",
        LocalModelContext.gemmaE2B,
        TrainedLocalModel.id,
        // iOS only, on devices with the memory for them (ios_adapter/larger_models.py).
        "qwen3.5-4b-q4-k-m", "qwen3.5-9b-q4-k-m", LocalModelContext.gemmaE4B,
    ]

    private static let digests: [String] = [
        "bd258782e35f7f458f8aced1adc053e6e92e89bc735ba3be89d38a06121dc517",
        "0ad885ffd4bb022fc4f0d33a3308fa108ef8613159d3b3a67e23abca056b7a6c",
        "aaf42c8b7c3cab2bf3d69c355048d4a0ee9973d48f16c731c0520ee914699223",
        "1b04acba824817554f4ce23639bc8495ff70453b8fcb047900c731521021f2c1",
        "ac2d97712095a558e31573f62f466a3f9d93990898b0ec79d7c974c1780d524a",
        "9465e63a22add5354d9bb4b99e90117043c7124007664907259bd16d043bb031",
        "b139949c5bd74937ad8ed8c8cf3d9ffb1e99c866c823204dc42c0d91fa181897",
        "061b54daade076b5d3362dac252678d17da8c68f07560be70818cace6590cb1a",
        "8e30dff3ac4c8434c49a7036fa15564bdbb6044e42bf04550bf1a096ad7e6a52",
        TrainedLocalModel.sha256,
        "00fe7986ff5f6b463e62455821146049db6f9313603938a70800d1fb69ef11a4",
        "03b74727a860a56338e042c4420bb3f04b2fec5734175f4cb9fa853daf52b7e8",
        "a555b900214b477d8880e7832e0b8925e139b0159640036b09fe472b6f2097f2",
    ]

    static func expectedDigest(_ model: String) -> String? {
        ids.firstIndex(of: model).map { digests[$0] }
    }

    /// The saved context size for an on-device model (MobileProviderSettings.validateLocalContext).
    static func validateContext(_ model: String, _ tokens: Int) throws {
        guard tokens == 0 || (512...262144).contains(tokens) else { throw UserFacingError("Invalid local context size") }
        guard ids.contains(model) else { throw UserFacingError("Select a supported downloaded local model") }
        let maximum = try LocalModelContext.modelMaximumTokens(model)
        guard tokens == 0 || tokens <= maximum else {
            throw UserFacingError(UiText.of(
                "本地上下文最多：Qwen3 32768、Gemma 4 131072、Qwen3.5 262144 token。请先选择自动或更小的上下文。",
                "On-device context is at most 32,768 tokens for Qwen3, 131,072 for Gemma 4 and 262,144 for Qwen3.5. Choose automatic or a smaller context first."))
        }
    }

    /// Before the on-device model is chosen: its install record and the whole file match the pinned
    /// digest (MobileProviderSettings.verifyLocalWeights). Reads the file once, a few seconds.
    static func verifyWeights(_ model: String) throws {
        guard let index = ids.firstIndex(of: model) else {
            throw UserFacingError(UiText.of("选择受支持的本机 Qwen 模型", "Choose a supported on-device Qwen model"))
        }
        let digest = digests[index]
        let notInstalled = UserFacingError(UiText.of("请先在本地模型菜单下载并校验模型",
                                                     "Download and verify the model in the local models menu first"))
        guard let files = LocalModelFiles.realPath(AppPaths.filesDir.path) else { throw notInstalled }
        let root = files + "/agent-data/local-models"
        let directory = root + "/" + model
        let weights = directory + "/model.gguf"
        let marker = directory + "/installed.json"
        guard [root, directory, weights, marker].allSatisfy({ LocalModelFiles.canonicalPath($0) == $0 }),
              !LocalModelFiles.isSymlink(weights), !LocalModelFiles.isSymlink(marker),
              let markerSize = LocalModelFiles.regularFileSize(marker), markerSize <= 4096,
              let weightsSize = LocalModelFiles.regularFileSize(weights)
        else { throw notInstalled }
        guard let data = FileManager.default.contents(atPath: marker),
              let metadata = (try? JSONSerialization.jsonObject(with: data)) as? [String: Any],
              (metadata["model_id"] as? String) == model, (metadata["sha256"] as? String) == digest,
              (metadata["size"] as? NSNumber)?.intValue == weightsSize
        else { throw UserFacingError(UiText.of("模型安装记录校验失败", "The model's install record does not match")) }
        guard try sha256(ofFile: weights) == digest else {
            throw UserFacingError(UiText.of("模型文件校验失败，请重新下载", "The model file failed verification; download it again"))
        }
    }

    private static func sha256(ofFile path: String) throws -> String {
        guard let handle = FileHandle(forReadingAtPath: path) else {
            throw UserFacingError(UiText.of("无法读取模型文件", "The model file cannot be read"))
        }
        defer { try? handle.close() }
        var hasher = SHA256()
        var finished = false
        while !finished {
            // One megabyte at a time, released as it goes (the file is up to 6 GB).
            try autoreleasepool {
                let chunk = try handle.read(upToCount: 1 << 20) ?? Data()
                if chunk.isEmpty {
                    finished = true
                } else {
                    hasher.update(data: chunk)
                }
            }
        }
        return hasher.finalize().map { String(format: "%02x", $0) }.joined()
    }
}

/// Device-independent context policy; the bridge supplies current memory (LocalModelContext.kt).
enum LocalModelContext {
    static let minContextTokens = 512
    static let maxOutputTokens = 8192
    static let maxPromptBytes = 4 * 1024 * 1024
    static let maxRequestBytes = 8 * 1024 * 1024
    static let maxTokenizerPromptBytes = 32 * 1024 * 1024
    static let maxTokenizerRequestBytes = 64 * 1024 * 1024
    private static let autoContextFloor = 4096
    // Phone tasks rarely need more. A larger automatic context costs memory (on Qwen3.5 0.8B,
    // 128K kept 2.3 GiB resident against about 1 GiB) and load time; manual choices still go higher.
    static let autoContextCeiling = 32768
    private static let choices = [512, 4096, 8192, 16384, 32768, 65536, 131072, 262144]

    /// Gemma 4 E2B (Google, Apache-2.0), the second model family the engine runs.
    static let gemmaE2B = "gemma-4-e2b-q4-0"
    /// Gemma 4 E4B, for devices with the memory for it.
    static let gemmaE4B = "gemma-4-e4b-q4-0"

    private static let qwen35: Set<String> = ["qwen3.5-0.8b-q4-k-m", "qwen3.5-0.8b-q8-0", "qwen3.5-2b-q4-k-m", "qwen3.5-2b-q8-0",
                                              "qwen3.5-4b-q4-k-m", "qwen3.5-9b-q4-k-m"]
    private static let qwen3: Set<String> = ["qwen3-0.6b-q4-k-m", "qwen3-0.6b-q8-0", "qwen3-1.7b-q4-k-m", "qwen3-1.7b-q8-0"]

    struct Plan {
        let contextTokens: Int
        let configuredTokens: Int
        let modelMaximumTokens: Int
        let recommendedTokens: Int
        let availableRamBytes: Int
        let availableSwapBytes: Int
        let requiredBytes: Int
        let memoryMode: String
        let supportedContextTokens: [Int]
        let feasible: Bool
        let visionReserveBytes: Int
    }

    static func modelMaximumTokens(_ modelId: String) throws -> Int {
        if modelId == TrainedLocalModel.id || qwen35.contains(modelId) { return 262144 }
        if qwen3.contains(modelId) { return 32768 }
        if modelId == gemmaE2B || modelId == gemmaE4B { return 131072 }
        throw UserFacingError("Select a supported local model")
    }

    static func plan(_ modelId: String, modelBytes: Int, installedSha256: String?, requestedTokens: Int,
                     availableRamBytes: Int, availableSwapBytes: Int, lowMemory: Bool, memoryMode: String,
                     visionProjectionBytes: Int = 0, installedModelMaximumTokens: Int = 0,
                     needsVision: Bool = false) throws -> Plan {
        let familyMaximum = try modelMaximumTokens(modelId)
        guard installedModelMaximumTokens == 0 || installedModelMaximumTokens >= minContextTokens else {
            throw UserFacingError("Failed requirement.")
        }
        let maximum = installedModelMaximumTokens > 0 ? min(familyMaximum, installedModelMaximumTokens) : familyMaximum
        guard requestedTokens == 0 || (minContextTokens...maximum).contains(requestedTokens) else {
            throw UserFacingError("Configured context is outside the model limits")
        }
        guard memoryMode == "balanced" || memoryMode == "extended" else { throw UserFacingError("Invalid memory mode") }
        guard availableRamBytes >= 0, availableSwapBytes >= 0 else { throw UserFacingError("Invalid available memory") }
        guard visionProjectionBytes == 0 || modelId.hasPrefix("qwen3.5-") else {
            throw UserFacingError("This model does not support a vision projection")
        }
        guard !needsVision || visionProjectionBytes > 0 else {
            throw UserFacingError("Image planning requires an installed vision projection")
        }
        // Installation is capability metadata. Only requests with images load the projector and
        // its encoder graphs in the generation bridge.
        var visionReserve = 0
        if needsVision && visionProjectionBytes > 0 {
            visionReserve = try LocalModelMemory.visionRequiredBytes(0, projectionBytes: visionProjectionBytes)
        }
        let physicalCompute = LocalModelMemory.textComputeReserveBytes
            + (visionReserve > 0 ? LocalModelMemory.visionComputeReserveBytes : 0)
        let supported = choices.filter { $0 <= maximum }
        func required(_ tokens: Int) throws -> Int {
            let text = try LocalModelMemory.estimate(modelId, modelBytes: modelBytes, contextTokens: tokens,
                                                     installedSha256: installedSha256).requiredBytes
            if visionReserve > 0 { return try LocalModelMemory.visionRequiredBytes(text, projectionBytes: visionProjectionBytes) }
            return text
        }
        // Automatic selection keeps a physical RAM recommendation in both memory modes.
        let recommended = try supported.reversed().first(where: { tokens in
            guard (autoContextFloor...autoContextCeiling).contains(tokens) else { return false }
            return try LocalModelMemory.canLoad(lowMemory: lowMemory, availableBytes: availableRamBytes,
                                                requiredBytes: required(tokens), availableSwapBytes: 0,
                                                memoryMode: "balanced", physicalComputeReserveBytes: physicalCompute)
        }) ?? 0
        // An infeasible automatic plan is explicit: the bridge reports a memory error rather than
        // presenting this minimum fallback as a usable context.
        let selected = requestedTokens == 0 ? (recommended > 0 ? recommended : minContextTokens) : requestedTokens
        let requiredBytes = try required(selected)
        let selectedFits = try LocalModelMemory.canLoad(lowMemory: lowMemory, availableBytes: availableRamBytes,
                                                        requiredBytes: requiredBytes, availableSwapBytes: availableSwapBytes,
                                                        memoryMode: memoryMode, physicalComputeReserveBytes: physicalCompute)
        return Plan(contextTokens: selected, configuredTokens: requestedTokens, modelMaximumTokens: maximum,
                    recommendedTokens: recommended, availableRamBytes: availableRamBytes,
                    availableSwapBytes: availableSwapBytes, requiredBytes: requiredBytes, memoryMode: memoryMode,
                    supportedContextTokens: supported, feasible: selectedFits && (requestedTokens > 0 || recommended > 0),
                    visionReserveBytes: visionReserve)
    }
}

/// Conservative allocation budget for pinned models and fresh contexts (LocalModelMemory.kt).
enum LocalModelMemory {
    private static let mib = 1024 * 1024
    static let ramHeadroomBytes = 512 * 1024 * 1024
    static let textComputeReserveBytes = 384 * 1024 * 1024
    /// Without flash attention the attention graph grows with the context: about 384 MiB plus
    /// 6 KiB per context token (measured on Android with Qwen3.5 2B Q4 at 65,536 tokens).
    static let computeBytesPerToken = 6 * 1024
    static let visionComputeReserveBytes = 256 * 1024 * 1024
    /// Extra for GPU generations. Measured for Android's Adreno backend (377 MiB of fixed scratch
    /// buffers); kept for Metal as a margin for its own buffers.
    static let gpuReserveBytes = 448 * 1024 * 1024

    private struct PinnedWeights {
        let bytes: Int
        let sha256: String
        /// The F16 KV cache of the layers that attend to the whole context, per token.
        var kvBytesPerToken = 12 * 1024
        /// The recurrent state (Qwen3.5) or the sliding windows (Gemma 4), reserved over its size.
        var stateReserveBytes = 64 * 1024 * 1024
    }

    private static let hybridWeights: [String: PinnedWeights] = [
        "qwen3.5-0.8b-q4-k-m": PinnedWeights(bytes: 532517120,
                                             sha256: "bd258782e35f7f458f8aced1adc053e6e92e89bc735ba3be89d38a06121dc517"),
        "qwen3.5-0.8b-q8-0": PinnedWeights(bytes: 811843840,
                                           sha256: "0ad885ffd4bb022fc4f0d33a3308fa108ef8613159d3b3a67e23abca056b7a6c"),
        "qwen3.5-2b-q4-k-m": PinnedWeights(bytes: 1280835840,
                                           sha256: "aaf42c8b7c3cab2bf3d69c355048d4a0ee9973d48f16c731c0520ee914699223"),
        "qwen3.5-2b-q8-0": PinnedWeights(bytes: 2012012800,
                                         sha256: "1b04acba824817554f4ce23639bc8495ff70453b8fcb047900c731521021f2c1"),
        TrainedLocalModel.id: PinnedWeights(bytes: TrainedLocalModel.bytes, sha256: TrainedLocalModel.sha256),
        // Qwen3.5 4B and 9B (config.json): eight full-attention layers with four 256-wide KV heads,
        // 32 KiB a token; 24 recurrent layers of 50.25 MiB state (32 value heads of 128 x 128 in F32).
        "qwen3.5-4b-q4-k-m": PinnedWeights(bytes: 2740937888,
                                           sha256: "00fe7986ff5f6b463e62455821146049db6f9313603938a70800d1fb69ef11a4",
                                           kvBytesPerToken: 32 * 1024, stateReserveBytes: 160 * 1024 * 1024),
        "qwen3.5-9b-q4-k-m": PinnedWeights(bytes: 5680522464,
                                           sha256: "03b74727a860a56338e042c4420bb3f04b2fec5734175f4cb9fa853daf52b7e8",
                                           kvBytesPerToken: 32 * 1024, stateReserveBytes: 160 * 1024 * 1024),
    ]

    private static let gemmaWeights: [String: PinnedWeights] = [
        LocalModelContext.gemmaE2B: PinnedWeights(bytes: 2841481184,
                                                  sha256: "8e30dff3ac4c8434c49a7036fa15564bdbb6044e42bf04550bf1a096ad7e6a52",
                                                  kvBytesPerToken: 6 * 1024),
        // Gemma 4 E4B (config.json): 4 of its 24 cache-owning layers attend to the whole context with
        // two 512-wide KV heads, 16 KiB a token; 20 use a 512-token window.
        LocalModelContext.gemmaE4B: PinnedWeights(bytes: 4590807392,
                                                  sha256: "a555b900214b477d8880e7832e0b8925e139b0159640036b09fe472b6f2097f2",
                                                  kvBytesPerToken: 16 * 1024),
    ]

    struct Estimate {
        let weightsBytes: Int
        let paddedContextTokens: Int
        let kvBytes: Int
        let recurrentReserveBytes: Int
        let computeReserveBytes: Int
        let verifiedHybridShape: Bool

        var requiredBytes: Int { weightsBytes + kvBytes + recurrentReserveBytes + computeReserveBytes }
    }

    static func estimate(_ modelId: String, modelBytes: Int, contextTokens: Int, installedSha256: String?) throws -> Estimate {
        let maximum: Int
        if modelId.hasPrefix("qwen3.5-") {
            maximum = 262144
        } else if modelId.hasPrefix("gemma-4-") {
            maximum = 131072
        } else {
            maximum = 32768
        }
        guard (512...maximum).contains(contextTokens) else { throw UserFacingError("Context is outside the model limits") }
        guard (16...(6 * 1024 * mib)).contains(modelBytes) else { throw UserFacingError("Weights exceed the phone file limits") }
        let padded = ((contextTokens + 255) / 256) * 256
        if let gemma = gemmaWeights[modelId] {
            let shaped = gemma.bytes == modelBytes && gemma.sha256 == installedSha256
            // Gemma 4 E2B: 3 of its 15 cache-owning layers attend to the whole context (6 KiB a
            // token in F16); 12 use a 512-token window. 64 MiB covers the windows and graph extras.
            return Estimate(weightsBytes: modelBytes, paddedContextTokens: padded,
                            kvBytes: padded * (shaped ? gemma.kvBytesPerToken : 128 * 1024),
                            recurrentReserveBytes: shaped ? gemma.stateReserveBytes : 0,
                            computeReserveBytes: textComputeReserveBytes + padded * computeBytesPerToken,
                            verifiedHybridShape: shaped)
        }
        let pinned = hybridWeights[modelId]
        let verified = pinned != nil && pinned?.bytes == modelBytes && pinned?.sha256 == installedSha256
        // Qwen3.5: six full-attention layers with two 256-wide KV heads, 12 KiB a token in F16;
        // the other 18 layers keep a context-independent recurrent state (reserved over 3x).
        // Weights are memory-mapped and charged whether or not the model is loaded.
        return Estimate(weightsBytes: modelBytes, paddedContextTokens: padded,
                        kvBytes: padded * (verified ? pinned?.kvBytesPerToken ?? 0 : 128 * 1024),
                        recurrentReserveBytes: verified ? pinned?.stateReserveBytes ?? 0 : 0,
                        computeReserveBytes: textComputeReserveBytes + padded * computeBytesPerToken,
                        verifiedHybridShape: verified)
    }

    /// What a context kept between a task's steps holds besides the weights; 0 when the model's
    /// shape is not verified, so memory is never counted twice on a guess.
    static func keptContextBytes(_ modelId: String, modelBytes: Int, contextTokens: Int, installedSha256: String?) -> Int {
        guard let shape = try? estimate(modelId, modelBytes: modelBytes, contextTokens: contextTokens,
                                        installedSha256: installedSha256),
              shape.verifiedHybridShape
        else { return 0 }
        return shape.requiredBytes - shape.weightsBytes
    }

    /// Extended mode may use free swap without giving up the physical working set.
    static func canLoad(lowMemory: Bool, availableBytes: Int, requiredBytes: Int, availableSwapBytes: Int,
                        memoryMode: String, ramReserveBytes: Int = LocalModelMemory.ramHeadroomBytes,
                        physicalComputeReserveBytes: Int = LocalModelMemory.textComputeReserveBytes) throws -> Bool {
        guard memoryMode == "balanced" || memoryMode == "extended" else { throw UserFacingError("Invalid memory mode") }
        guard availableBytes >= 0, requiredBytes >= 0, availableSwapBytes >= 0, physicalComputeReserveBytes >= 0,
              ramReserveBytes >= 0, ramReserveBytes <= Int.max - physicalComputeReserveBytes
        else { throw UserFacingError("Invalid memory estimate") }
        if lowMemory || availableBytes < ramReserveBytes { return false }
        let usableRam = availableBytes - ramReserveBytes
        if memoryMode == "balanced" { return usableRam >= requiredBytes }
        if availableBytes < ramReserveBytes + physicalComputeReserveBytes { return false }
        return usableRam >= requiredBytes || availableSwapBytes >= requiredBytes - usableRam
    }

    /// Projectors are released after every call; always count their full weights.
    static func visionRequiredBytes(_ textRequiredBytes: Int, projectionBytes: Int) throws -> Int {
        guard textRequiredBytes >= 0, (16...(1024 * mib)).contains(projectionBytes) else {
            throw UserFacingError("Failed requirement.")
        }
        guard textRequiredBytes <= Int.max - projectionBytes - visionComputeReserveBytes else {
            throw UserFacingError("Vision memory estimate overflow")
        }
        return textRequiredBytes + projectionBytes + visionComputeReserveBytes
    }
}

/// Run settings and measured-rate calculations (LocalModelPerformance.kt).
enum LocalModelPerformance {
    static let maxThreads = 64
    static let maxTimeoutSeconds = 7200

    struct Settings {
        var contextTokens = 0
        var threads = 0
        var timeoutSeconds = 0
    }

    static func integer(_ value: [String: Any], _ key: String, maximum: Int, fallback: Int = 0) throws -> Int {
        guard let raw = value[key] else { return fallback }
        guard let number = LocalJSON.integer(raw), (0...maximum).contains(number) else {
            throw UserFacingError("Invalid \(key)")
        }
        return number
    }

    static func settings(_ value: [String: Any]) throws -> Settings {
        let contextTokens = try integer(value, "local_context_tokens", maximum: 262144)
        let threads = try integer(value, "local_threads", maximum: maxThreads)
        let timeout = try integer(value, "local_timeout_seconds", maximum: maxTimeoutSeconds)
        return Settings(contextTokens: contextTokens, threads: threads, timeoutSeconds: timeout)
    }

    static func threads(_ configured: Int, processors: Int) -> Int {
        let chosen = min(max(configured, 0), maxThreads)
        let available = min(max(processors, 1), maxThreads)
        return chosen == 0 ? min(4, available) : min(chosen, available)
    }

    /// Android's PowerManager.THERMAL_STATUS_* values; LocalModels maps the iOS thermal state onto them.
    static let thermalStatusModerate = 2
    static let thermalStatusSevere = 3

    // Back off early so work continues while the phone cools: half the threads first, then a
    // single thread. Headroom (Android only) is NaN when unknown.
    static func thermalThreads(_ threads: Int, status: Int, headroom: Double = .nan) -> Int {
        if status >= thermalStatusSevere || headroom >= 0.75 { return 1 }
        if status >= thermalStatusModerate || headroom >= 0.6 { return max(1, threads / 2) }
        return threads
    }

    static func timeoutSeconds(_ configured: Int, contextTokens: Int, measured: [String: Any]? = nil) -> Int {
        let chosen = min(max(configured, 0), maxTimeoutSeconds)
        if chosen > 0 { return chosen }
        // Projects a full selected context from measured rates; not a claim that one was tested.
        let promptRate = LocalJSON.double(measured?["prompt_tokens_per_second"])
        let outputRate = LocalJSON.double(measured?["tokens_per_second"])
        let promptSeconds = promptRate.isFinite && promptRate > 0
            ? Double(contextTokens) / promptRate : Double(max(contextTokens, 4096)) / 16
        let outputSeconds = outputRate.isFinite && outputRate > 0 ? 4096 / outputRate : 614.4
        let total = (60 + 1.5 * (promptSeconds + outputSeconds)).rounded(.up)
        guard total.isFinite else { return maxTimeoutSeconds }
        return Int(min(max(total, 180), Double(maxTimeoutSeconds)))
    }

    static func mayAttemptAllocation(manualContext: Bool, estimateFeasible: Bool) -> Bool {
        manualContext || estimateFeasible
    }
}

/// Imported image files as the RGB input the engine's image path takes (LocalModelImages.kt).
enum LocalModelImages {
    static let maxImages = 4
    static let maxImageBytes = 5 * 1024 * 1024
    static let maxTotalBytes = 20 * 1024 * 1024
    static let maxEdge = 512
    /// Media types and the image type ImageIO reports for each.
    private static let imageTypes: [String: String] = [
        "image/png": "public.png", "image/jpeg": "public.jpeg",
        "image/webp": "org.webmproject.webp", "image/gif": "com.compuserve.gif",
    ]

    static func count(_ request: [String: Any]) throws -> Int {
        guard let raw = request["encoded_images"] else { return 0 }
        guard let images = raw as? [Any] else { throw UserFacingError("Invalid local image array") }
        guard (1...maxImages).contains(images.count) else { throw UserFacingError("Attach one to four images") }
        return images.count
    }

    /// Decodes request["encoded_images"] into RGB buffers (width × height × 3, at most 512 a side,
    /// transparency over white) and puts {"width", "height"} for each in request["images"].
    static func prepare(_ request: inout [String: Any]) throws -> [Data] {
        let imageCount = try LocalModelImages.count(request)
        if imageCount == 0 { return [] }
        guard let encoded = request["encoded_images"] as? [Any] else { throw UserFacingError("Invalid local image array") }
        var metadata: [[String: Any]] = []
        var buffers: [Data] = []
        var totalBytes = 0
        for index in 0..<imageCount {
            guard let image = encoded[index] as? [String: Any] else { throw UserFacingError("Invalid local image entry") }
            guard let mediaType = image["media_type"] as? String, let imageType = imageTypes[mediaType] else {
                throw UserFacingError("Unsupported local image format")
            }
            guard let text = image["base64"] as? String else { throw UserFacingError("Invalid local image encoding") }
            guard isBase64(text), let bytes = Data(base64Encoded: text) else {
                throw UserFacingError("Local image exceeds its encoded file limit")
            }
            totalBytes += bytes.count
            guard (1...maxImageBytes).contains(bytes.count), totalBytes <= maxTotalBytes else {
                throw UserFacingError("Local images exceed their bounded file limits")
            }
            let decoded = try decode(bytes, imageType)
            metadata.append(["width": decoded.width, "height": decoded.height])
            buffers.append(decoded.rgb)
        }
        request["encoded_images"] = nil
        request["images"] = metadata
        return buffers
    }

    /// Standard base64 without line breaks, within the encoded size of one image file.
    private static func isBase64(_ text: String) -> Bool {
        let length = text.utf8.count
        guard length > 0, length <= ((maxImageBytes + 2) / 3) * 4, length % 4 == 0 else { return false }
        var padding = 0
        for byte in text.utf8 {
            if byte == 61 {
                padding += 1
                if padding > 2 { return false }
                continue
            }
            let alphabet = (65...90).contains(byte) || (97...122).contains(byte) || (48...57).contains(byte)
                || byte == 43 || byte == 47
            if !alphabet || padding > 0 { return false }
        }
        return padding < length
    }

    private static func decode(_ bytes: Data, _ imageType: String) throws -> (rgb: Data, width: Int, height: Int) {
        guard let source = CGImageSourceCreateWithData(bytes as CFData, nil), CGImageSourceGetCount(source) > 0,
              let type = CGImageSourceGetType(source), (type as String) == imageType,
              let properties = CGImageSourceCopyPropertiesAtIndex(source, 0, nil) as? [String: Any],
              let pixelWidth = (properties[kCGImagePropertyPixelWidth as String] as? NSNumber)?.intValue,
              let pixelHeight = (properties[kCGImagePropertyPixelHeight as String] as? NSNumber)?.intValue,
              (1...20000).contains(pixelWidth), (1...20000).contains(pixelHeight),
              pixelWidth * pixelHeight <= 64 * 1024 * 1024
        else { throw UserFacingError("Local image header or dimensions are invalid") }
        // Decoded upright (EXIF orientation applied) and already near the size the engine takes.
        let options = [
            kCGImageSourceCreateThumbnailFromImageAlways: true,
            kCGImageSourceCreateThumbnailWithTransform: true,
            kCGImageSourceShouldCacheImmediately: true,
            kCGImageSourceThumbnailMaxPixelSize: maxEdge,
        ] as CFDictionary
        guard let image = CGImageSourceCreateThumbnailAtIndex(source, 0, options) else {
            throw UserFacingError("Local image could not be decoded")
        }
        var width = image.width
        var height = image.height
        guard width > 0, height > 0 else { throw UserFacingError("Local image could not be decoded") }
        if width > maxEdge || height > maxEdge {
            let ratio = Double(maxEdge) / Double(max(width, height))
            width = max(1, Int(Double(width) * ratio))
            height = max(1, Int(Double(height) * ratio))
        }
        // RGBA over opaque white, then the alpha byte dropped.
        let bytesPerRow = width * 4
        var rgba = [UInt8](repeating: 255, count: bytesPerRow * height)
        let space = CGColorSpace(name: CGColorSpace.sRGB) ?? CGColorSpaceCreateDeviceRGB()
        let drawn = rgba.withUnsafeMutableBytes { raw -> Bool in
            guard let context = CGContext(data: raw.baseAddress, width: width, height: height, bitsPerComponent: 8,
                                          bytesPerRow: bytesPerRow, space: space,
                                          bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)
            else { return false }
            context.interpolationQuality = .high
            context.draw(image, in: CGRect(x: 0, y: 0, width: width, height: height))
            return true
        }
        guard drawn else { throw UserFacingError("Local image could not be decoded") }
        let pixels = width * height
        var rgb = [UInt8](repeating: 0, count: pixels * 3)
        for pixel in 0..<pixels {
            rgb[pixel * 3] = rgba[pixel * 4]
            rgb[pixel * 3 + 1] = rgba[pixel * 4 + 1]
            rgb[pixel * 3 + 2] = rgba[pixel * 4 + 2]
        }
        return (Data(rgb), width, height)
    }
}

/// Sentence vectors for knowledge-base search (mobile_semantic.py), kept as int8: unit vectors
/// scaled by 127, so a passage costs `dims` bytes and the dot product of two divided by 127² is
/// their cosine similarity (KnowledgeVectors.kt).
enum KnowledgeVectors {
    static func quantize(_ vectors: UnsafeBufferPointer<Float>) -> Data {
        var bytes = [UInt8](repeating: 0, count: vectors.count)
        for (index, value) in vectors.enumerated() {
            // Java's Math.round (half up), limited to ±127.
            let scaled = value.isNaN ? 0 : Int(max(-127, min(127, (value * 127 + 0.5).rounded(.down))))
            bytes[index] = UInt8(bitPattern: Int8(scaled))
        }
        return Data(bytes)
    }

    /// The cosine similarity of `query` (one vector) with each vector in `matrix`, in order.
    static func scores(_ query: Data, _ matrix: Data, dims: Int) throws -> [Double] {
        guard dims > 0, query.count == dims, matrix.count % dims == 0 else {
            throw UserFacingError("Vector sizes do not match")
        }
        let wanted = query.map { Int(Int8(bitPattern: $0)) }
        let rows = [UInt8](matrix)
        let count = rows.count / dims
        let scale = 1.0 / (127.0 * 127.0)
        var result = [Double](repeating: 0, count: count)
        for row in 0..<count {
            var sum = 0
            let offset = row * dims
            for index in 0..<dims {
                sum += wanted[index] * Int(Int8(bitPattern: rows[offset + index]))
            }
            result[row] = Double(sum) * scale
        }
        return result
    }
}

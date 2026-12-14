import AVFoundation
import Speech

/// transcribe_audio on iOS 26 and later: SpeechAnalyzer with SpeechTranscriber, Apple's long-form
/// speech model, on the device. The file is read ten minutes at a time with its own timestamps
/// kept. The first use of a language downloads its model from Apple; the audio itself never
/// leaves the phone. nil from transcribe means this path cannot be used here (no model for the
/// language, no download possible), and AudioTranscriber's older recognizer takes over.
@available(iOS 26.0, *)
enum LongFormTranscriber {
    private static let chunkSeconds = 600.0

    /// Called on an engine thread; waits for the work, which keeps to `deadline` between chunks.
    static func transcribe(path: String, start: Double, length: Double, deadline: Date) -> String? {
        let box = WaitBox<String?>()
        Task.detached {
            box.value = await run(path: path, start: start, length: length, deadline: deadline)
            box.done.signal()
        }
        // One chunk may still be running at the deadline.
        let wait = max(deadline.timeIntervalSinceNow, 0) + 180
        guard box.done.wait(timeout: .now() + wait) == .success else {
            return AudioTranscriber.failure("transcription_failed", "Speech recognition took too long")
        }
        return box.value ?? nil
    }

    private static func run(path: String, start: Double, length: Double, deadline: Date) async -> String? {
        guard SpeechTranscriber.isAvailable, let locale = await locale() else { return nil }
        // Installs the language's model the first time (a download from Apple).
        do {
            let module = transcriber(locale)
            if await AssetInventory.status(forModules: [module]) != .installed {
                guard let request = try await AssetInventory.assetInstallationRequest(supporting: [module]) else { return nil }
                try await request.downloadAndInstall()
            }
        } catch {
            NSLog("[transcribe] the speech model for %@ is not available: %@", locale.identifier, error.localizedDescription)
            return nil
        }
        let asset = AVURLAsset(url: URL(fileURLWithPath: path))
        guard let tracks = try? await asset.loadTracks(withMediaType: .audio), !tracks.isEmpty,
              let duration = try? await asset.load(.duration)
        else { return nil }  // the older path says the format is not readable
        let total = duration.seconds.isFinite ? duration.seconds : 0
        let end = min(start + length, total)
        let model = "Apple SpeechAnalyzer (\(locale.identifier)), on device"
        var texts: [String] = []
        var segments: [[String: Any]] = []
        var position = start
        while position < end, Date() < deadline {
            let piece = min(chunkSeconds, end - position)
            do {
                let found = try await recognize(asset, from: position, seconds: piece, locale: locale)
                let offset = position
                texts += found.map { $0.text }
                segments += found.map { item -> [String: Any] in
                    ["start": AudioTranscriber.round(offset + item.start), "end": AudioTranscriber.round(offset + item.end),
                     "text": item.text]
                }
            } catch {
                NSLog("[transcribe] stopped at %.0f s: %@", position, error.localizedDescription)
                // Nothing yet: the older recognizer tries; otherwise the next call continues from here.
                if position == start { return nil }
                break
            }
            position += piece
        }
        return AudioTranscriber.result(texts, segments, start, position, total, model: model)
    }

    private static func transcriber(_ locale: Locale) -> SpeechTranscriber {
        SpeechTranscriber(locale: locale, transcriptionOptions: [], reportingOptions: [], attributeOptions: [.audioTimeRange])
    }

    /// The phone's language as the model has it (zh-Hans-CN → zh-CN), else English.
    private static func locale() async -> Locale? {
        let preferred = Locale.preferredLanguages.first.map { Locale(identifier: $0) } ?? Locale(identifier: "en-US")
        if let match = await SpeechTranscriber.supportedLocale(equivalentTo: preferred) { return match }
        return await SpeechTranscriber.supportedLocale(equivalentTo: Locale(identifier: "en-US"))
    }

    /// One chunk: cut out to m4a, then read by a fresh analyzer. Times are the chunk's own.
    private static func recognize(_ asset: AVURLAsset, from start: Double, seconds: Double,
                                  locale: Locale) async throws -> [(start: Double, end: Double, text: String)] {
        let folder = FileManager.default.temporaryDirectory.appendingPathComponent("transcribe-\(UUID().uuidString)")
        try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        defer { try? FileManager.default.removeItem(at: folder) }
        let output = folder.appendingPathComponent("piece.m4a")
        guard let export = AVAssetExportSession(asset: asset, presetName: AVAssetExportPresetAppleM4A) else {
            throw UserFacingError("iOS cannot convert this audio")
        }
        export.timeRange = CMTimeRange(start: CMTime(seconds: start, preferredTimescale: 1000),
                                       duration: CMTime(seconds: seconds, preferredTimescale: 1000))
        try await export.export(to: output, as: .m4a)

        let file = try AVAudioFile(forReading: output)
        let module = transcriber(locale)
        let analyzer = SpeechAnalyzer(modules: [module])
        async let collected = collect(module)
        _ = try await analyzer.analyzeSequence(from: file)
        try await analyzer.finalizeAndFinishThroughEndOfInput()
        return try await collected
    }

    /// Each finished result is a stretch of speech with its time in the chunk.
    private static func collect(_ module: SpeechTranscriber) async throws -> [(start: Double, end: Double, text: String)] {
        var found: [(start: Double, end: Double, text: String)] = []
        for try await result in module.results {
            let text = String(result.text.characters).trimmingCharacters(in: .whitespacesAndNewlines)
            guard !text.isEmpty else { continue }
            let range = result.range
            let first = range.start.seconds.isFinite ? range.start.seconds : 0
            let last = range.end.seconds.isFinite ? range.end.seconds : first
            found.append((start: first, end: last, text: text))
        }
        return found
    }
}

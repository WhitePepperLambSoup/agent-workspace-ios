import AVFoundation
import Speech

/// transcribe_audio's native side (Android: voice/AudioTranscriber with SenseVoice). Here it is
/// Apple's speech recognition, required to run on the device so the audio never leaves it.
///
/// The file is read in pieces of under a minute (cut out with AVAssetExportSession), which keeps
/// every recognition request short; timestamps are shifted back to the file's own.
enum AudioTranscriber {
    private static let pieceSeconds = 55.0

    static func failure(_ code: String, _ message: String) -> String {
        JSON.string(["ok": false, "code": code, "error": message])
    }

    /// The recognizer for the phone's language (zh-Hans-CN → zh-CN), else English.
    private static func recognizer() -> SFSpeechRecognizer? {
        var candidates: [String] = []
        if let preferred = Locale.preferredLanguages.first {
            let locale = Locale(identifier: preferred)
            let language = locale.language.languageCode?.identifier ?? "zh"
            let region = locale.region?.identifier
            if language == "zh" {
                candidates.append(region == "TW" || region == "HK" || locale.language.script?.identifier == "Hant" ? "zh-TW" : "zh-CN")
            } else if let region {
                candidates.append("\(language)-\(region)")
            }
            candidates.append(language)
        }
        candidates.append("en-US")
        for identifier in candidates {
            if let recognizer = SFSpeechRecognizer(locale: Locale(identifier: identifier)) { return recognizer }
        }
        return nil
    }

    static func status() -> String {
        let recognizer = recognizer()
        return JSON.string([
            "ok": true,
            "runtime_available": recognizer != nil,
            "model_installed": recognizer?.supportsOnDeviceRecognition ?? false,
            "locale": jsonValue(recognizer?.locale.identifier),
            "authorized": SFSpeechRecognizer.authorizationStatus() == .authorized,
        ])
    }

    private static func authorize() -> Bool {
        switch SFSpeechRecognizer.authorizationStatus() {
        case .authorized: return true
        case .notDetermined:
            let done = DispatchSemaphore(value: 0)
            var granted = false
            SFSpeechRecognizer.requestAuthorization { status in
                granted = status == .authorized
                done.signal()
            }
            _ = done.wait(timeout: .now() + 120)
            return granted
        default: return false
        }
    }

    static func transcribe(_ requestJson: String) -> String {
        guard let request = JSON.object(requestJson), let path = request.string("path") else {
            return failure("invalid", "Invalid transcription request")
        }
        let start = (request["start_seconds"] as? NSNumber)?.doubleValue ?? 0
        let length = (request["max_seconds"] as? NSNumber)?.doubleValue ?? 1800
        let deadline = Date().addingTimeInterval((request["deadline_seconds"] as? NSNumber)?.doubleValue ?? 600)
        // iOS 26: Apple's long-form model; nil when it cannot be used here, then the older recognizer.
        if #available(iOS 26.0, *),
           let answer = LongFormTranscriber.transcribe(path: path, start: start, length: length, deadline: deadline) {
            return answer
        }
        guard let recognizer = recognizer() else {
            return failure("unavailable", "Speech recognition is not available for this phone's language")
        }
        guard recognizer.supportsOnDeviceRecognition else {
            // The engine answers this code with its own help (ios_adapter/adjustments.py).
            return failure("model_missing",
                           "This iPhone has no on-device speech model for \(recognizer.locale.identifier); audio is never uploaded, so it cannot be transcribed here")
        }
        guard authorize() else {
            return failure("permission_required",
                           "Speech recognition is off for Agent Workspace; ask the user to allow it in iOS Settings → Agent Workspace → Speech Recognition")
        }
        recognizer.queue = OperationQueue()
        let asset = AVURLAsset(url: URL(fileURLWithPath: path))
        guard !asset.tracks(withMediaType: .audio).isEmpty else {
            return failure("unsupported_format", "iOS cannot read audio from this file (it reads m4a, aac, mp3, wav, flac, caf, mp4 and mov)")
        }
        let total = asset.duration.seconds.isFinite ? asset.duration.seconds : 0
        let end = min(start + length, total)
        guard start < end else {
            return JSON.string(["ok": true, "text": "", "segments": [Any](), "start_seconds": start, "covered_seconds": 0,
                                "total_seconds": total, "complete": true, "next_start_seconds": NSNull(), "model": model(recognizer)] as [String: Any])
        }
        var segments: [[String: Any]] = []
        var texts: [String] = []
        var position = start
        while position < end, Date() < deadline {
            let piece = min(pieceSeconds, end - position)
            switch recognize(asset, from: position, seconds: piece, with: recognizer) {
            case .failure(let error):
                if segments.isEmpty { return failure("transcription_failed", error.localizedDescription) }
                // Keep what was recognized; the next call continues from here.
                return result(texts, segments, start, position, total, model: model(recognizer))
            case .success(let found):
                if !found.text.isEmpty { texts.append(found.text) }
                let offset = position
                segments += found.segments.map { segment -> [String: Any] in
                    ["start": round(offset + segment.start), "end": round(offset + segment.end), "text": segment.text]
                }
            }
            position += piece
        }
        return result(texts, segments, start, position, total, model: model(recognizer))
    }

    private static func model(_ recognizer: SFSpeechRecognizer) -> String {
        "iOS speech recognition (\(recognizer.locale.identifier)), on device"
    }

    static func round(_ value: Double) -> Double { (value * 100).rounded() / 100 }

    /// transcribe_audio's answer; also LongFormTranscriber's.
    static func result(_ texts: [String], _ segments: [[String: Any]], _ start: Double, _ position: Double,
                       _ total: Double, model: String) -> String {
        let complete = position >= total - 0.05
        return JSON.string([
            "ok": true,
            "text": join(texts),
            "segments": segments,
            "start_seconds": round(start),
            "covered_seconds": round(position - start),
            "total_seconds": round(total),
            "complete": complete,
            "next_start_seconds": jsonValue(complete ? nil : round(position)),
            "model": model,
        ])
    }

    /// Pieces joined as transcribe_audio's _join does: a space only between Latin words.
    static func join(_ pieces: [String]) -> String {
        var text = ""
        for raw in pieces {
            let piece = raw.trimmingCharacters(in: .whitespacesAndNewlines)
            guard let first = piece.unicodeScalars.first else { continue }
            if let last = text.unicodeScalars.last, last.value < 0x2E80, first.value < 0x2E80,
               CharacterSet.alphanumerics.union(CharacterSet(charactersIn: ".,!?;:")).contains(last),
               CharacterSet.alphanumerics.contains(first) {
                text += " "
            }
            text += piece
        }
        return text
    }

    private struct Piece {
        var text: String
        var segments: [(start: Double, end: Double, text: String)]
    }

    /// One piece of the file: cut out to m4a, then recognized on the device.
    private static func recognize(_ asset: AVURLAsset, from start: Double, seconds: Double,
                                  with recognizer: SFSpeechRecognizer) -> Result<Piece, Error> {
        let folder = FileManager.default.temporaryDirectory.appendingPathComponent("transcribe-\(UUID().uuidString)")
        defer { try? FileManager.default.removeItem(at: folder) }
        do {
            try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        } catch {
            return .failure(error)
        }
        let output = folder.appendingPathComponent("piece.m4a")
        guard let export = AVAssetExportSession(asset: asset, presetName: AVAssetExportPresetAppleM4A) else {
            return .failure(UserFacingError("iOS cannot convert this audio"))
        }
        export.outputURL = output
        export.outputFileType = .m4a
        export.timeRange = CMTimeRange(start: CMTime(seconds: start, preferredTimescale: 1000),
                                       duration: CMTime(seconds: seconds, preferredTimescale: 1000))
        let exported = DispatchSemaphore(value: 0)
        export.exportAsynchronously { exported.signal() }
        if exported.wait(timeout: .now() + 120) == .timedOut {
            export.cancelExport()
            return .failure(UserFacingError("Cutting the audio took too long"))
        }
        guard export.status == .completed else {
            return .failure(export.error ?? UserFacingError("iOS could not read this part of the audio"))
        }

        let request = SFSpeechURLRecognitionRequest(url: output)
        request.requiresOnDeviceRecognition = true
        request.shouldReportPartialResults = false
        request.addsPunctuation = true
        let done = DispatchSemaphore(value: 0)
        var outcome: Result<Piece, Error> = .failure(UserFacingError("Speech recognition gave no answer"))
        let task = recognizer.recognitionTask(with: request) { result, error in
            if let result, result.isFinal {
                outcome = .success(piece(from: result.bestTranscription))
                done.signal()
            } else if let error {
                let code = (error as NSError).code
                // 1110: no speech in this piece, which is not a failure.
                outcome = code == 1110 ? .success(Piece(text: "", segments: [])) : .failure(error)
                done.signal()
            }
        }
        if done.wait(timeout: .now() + 180) == .timedOut {
            task.cancel()
            return .failure(UserFacingError("Speech recognition took too long"))
        }
        return outcome
    }

    /// Words grouped into segments at pauses, sentence ends or about 60 characters.
    private static func piece(from transcription: SFTranscription) -> Piece {
        var segments: [(start: Double, end: Double, text: String)] = []
        var words: [String] = []
        var first = 0.0
        var last = 0.0
        func close() {
            let text = join(words)
            if !text.isEmpty { segments.append((first, last, text)) }
            words = []
        }
        for word in transcription.segments {
            if !words.isEmpty && word.timestamp - last > 0.8 { close() }
            if words.isEmpty { first = word.timestamp }
            words.append(word.substring)
            last = word.timestamp + word.duration
            let sentenceEnd = word.substring.last.map { "。！？.!?".contains($0) } ?? false
            if sentenceEnd || join(words).count >= 60 { close() }
        }
        close()
        return Piece(text: transcription.formattedString, segments: segments)
    }

    static func register(_ registry: NativeRegistry) {
        registry.register("AudioTranscriber", [
            "status": { _ in status() },
            "transcribe": { args in transcribe(try args.string(0)) },
        ])
    }
}

import AVFoundation

/// Reading text aloud with the system voices (Android: AndroidTextToSpeech, same methods and
/// answers): the speak_text tool, the read-aloud button and voice conversations.
final class TextToSpeech: NSObject, AVSpeechSynthesizerDelegate {
    static let shared = TextToSpeech()

    private let lock = NSLock()
    private var synthesizer: AVSpeechSynthesizer?
    private var active: String?
    private var utterances: [(id: String, state: String, reason: String?)] = []
    private var spoken: [ObjectIdentifier: String] = [:]
    private var lastError: [String: Any]?

    private func locked<T>(_ body: () -> T) -> T {
        lock.lock()
        defer { lock.unlock() }
        return body()
    }

    /// The system voice for `language`, else any voice for that language family.
    fileprivate static func findVoice(for language: String) -> AVSpeechSynthesisVoice? {
        if let exact = AVSpeechSynthesisVoice(language: language) { return exact }
        let family = String(language.prefix(2))
        return AVSpeechSynthesisVoice.speechVoices().first { $0.language.hasPrefix(family) }
            ?? AVSpeechSynthesisVoice(language: AVSpeechSynthesisVoice.currentLanguageCode())
    }

    private static let lookup = VoiceLookup()

    /// The language replies are read in when the text does not say (SpeechLanguage).
    private static var usual: String { SpeechLanguage.voiceName(SpeechLanguage.preferred()) }

    /// Starts looking up the voice in the background (at launch, before the engine asks).
    static func prepare() {
        _ = lookup.voice(for: usual, waiting: 0)
    }

    func statusJson() -> String {
        // Unknown after the wait: counted as ready, since iOS has a voice for its own languages;
        // speaking then uses the system's default voice if the lookup has still not answered.
        let (finished, voice) = Self.lookup.voice(for: Self.usual, waiting: 2)
        return locked {
            JSON.string([
                "initialized": true,
                "ready": !finished || voice != nil,
                "reason": jsonValue(finished && voice == nil ? "No system voice for this language: add one in iOS Settings → Accessibility → Spoken Content → Voices" : nil),
                "engine": "AVSpeechSynthesizer",
                "locale": Self.usual,
                "voice": jsonValue(voice?.name),
                "voice_locale": jsonValue(voice?.language),
                "voice_pending": !finished,
                "network_required": false,
                "features": [String](),
                "last_error": jsonValue(lastError),
            ])
        }
    }

    private func set(_ id: String, _ state: String, _ reason: String?) {
        if let index = utterances.firstIndex(where: { $0.id == id }) {
            utterances[index] = (id, state, reason)
        } else {
            while utterances.count >= 64 { utterances.removeFirst() }
            utterances.append((id, state, reason))
        }
    }

    private func state(of id: String) -> String? {
        utterances.first { $0.id == id }?.state
    }

    /// `rate`: 1 is the normal speed; 长辈模式 reads a little slower.
    func startSpeak(_ id: String, _ text: String, rate: Double) -> String {
        // The text's own language: a Chinese reply gets a Chinese voice on a phone set to English.
        let (finished, voice) = Self.lookup.voice(for: SpeechLanguage.voiceLanguage(for: text), waiting: 5)
        let refusal: String? = locked {
            guard !finished || voice != nil else { return "No system voice for this language" }
            guard id.range(of: "^[a-zA-Z0-9-]{1,64}$", options: .regularExpression) != nil, !text.isEmpty,
                  text.count <= 4000, !text.contains("\u{0}"), (0.5...1.5).contains(rate)
            else { return "Invalid bounded speech request" }
            if active != nil { return "Speech is already in progress" }
            set(id, "pending", nil)
            active = id
            return nil
        }
        if let refusal { return JSON.string(["accepted": false, "reason": refusal]) }
        DispatchQueue.main.async {
            guard self.locked({ self.active == id }) else { return }
            let session = AVAudioSession.sharedInstance()
            // Heard in silent mode, as a reply the user asked to hear; other audio is ducked.
            try? session.setCategory(.playback, mode: .spokenAudio, options: [.duckOthers])
            try? session.setActive(true)
            let synthesizer = self.synthesizer ?? AVSpeechSynthesizer()
            synthesizer.delegate = self
            self.synthesizer = synthesizer
            let utterance = AVSpeechUtterance(string: text)
            utterance.voice = voice  // nil: the system's default voice
            let normal = Double(AVSpeechUtteranceDefaultSpeechRate)
            utterance.rate = Float(min(max(normal * rate, Double(AVSpeechUtteranceMinimumSpeechRate)), Double(AVSpeechUtteranceMaximumSpeechRate)))
            self.locked { self.spoken[ObjectIdentifier(utterance)] = id }
            synthesizer.speak(utterance)
        }
        return JSON.string(["accepted": true])
    }

    func utteranceStatus(_ id: String) -> String {
        locked {
            guard let entry = utterances.first(where: { $0.id == id }) else {
                return JSON.string(["state": "unknown", "reason": "Speech request is unknown"])
            }
            return JSON.string(["state": entry.state, "reason": jsonValue(entry.reason)])
        }
    }

    func stop(_ id: String) {
        let stopping: Bool = locked {
            if active == id {
                active = nil
                set(id, "cancelled", "Speech was stopped")
                return true
            }
            utterances.removeAll { $0.id == id }
            return false
        }
        guard stopping else { return }
        DispatchQueue.main.async {
            if self.locked({ self.active == nil }) { self.synthesizer?.stopSpeaking(at: .immediate) }
        }
    }

    private func finish(_ utterance: AVSpeechUtterance, _ state: String, _ reason: String?) {
        let id: String? = locked {
            guard let id = spoken.removeValue(forKey: ObjectIdentifier(utterance)) else { return nil }
            if ["pending", "speaking"].contains(self.state(of: id) ?? "") { set(id, state, reason) }
            if active == id { active = nil }
            return id
        }
        if id != nil, locked({ active == nil }) {
            try? AVAudioSession.sharedInstance().setActive(false, options: .notifyOthersOnDeactivation)
        }
    }

    func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didStart utterance: AVSpeechUtterance) {
        locked {
            if let id = spoken[ObjectIdentifier(utterance)], state(of: id) == "pending" { set(id, "speaking", nil) }
        }
    }

    func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didFinish utterance: AVSpeechUtterance) {
        finish(utterance, "completed", nil)
    }

    func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didCancel utterance: AVSpeechUtterance) {
        finish(utterance, "cancelled", "Speech was stopped")
    }

    static func register(_ registry: NativeRegistry) {
        prepare()
        let speech = TextToSpeech.shared
        registry.register("AndroidTextToSpeech", [
            "getStatusJson": { _ in speech.statusJson() },
            "diagnosticString": { _ in speech.statusJson() },
            "startSpeak": { args in speech.startSpeak(try args.string(0), try args.string(1), rate: 1) },
            "startSpeakAt": { args in
                speech.startSpeak(try args.string(0), try args.string(1), rate: args.double(2, default: 1))
            },
            "getUtteranceStatus": { args in speech.utteranceStatus(try args.string(0)) },
            "stop": { args in speech.stop(try args.string(0)); return nil },
        ])
    }
}

/// Finding the system voice can take long: in the CI Simulator AVSpeechSynthesisVoice held the
/// engine's start for 75 s once and for over 8 minutes another time (the engine asks for the
/// speech status while it builds its tools), and the old lookup on the main thread before
/// speaking could freeze the app the same way. The lookup runs once per language on a background
/// queue and is kept; callers wait a bounded time.
private final class VoiceLookup {
    private let condition = NSCondition()
    private var started: Set<String> = []
    /// Lookups that are over, with the voice found or nil.
    private var found: [String: AVSpeechSynthesisVoice?] = [:]

    /// Whether the lookup has finished, and the voice it found, after waiting at most `seconds`.
    func voice(for language: String, waiting seconds: TimeInterval) -> (finished: Bool, voice: AVSpeechSynthesisVoice?) {
        condition.lock()
        defer { condition.unlock() }
        if !started.contains(language) {
            started.insert(language)
            DispatchQueue.global(qos: .utility).async { [self] in
                let voice = TextToSpeech.findVoice(for: language)
                condition.lock()
                found[language] = .some(voice)
                condition.broadcast()
                condition.unlock()
            }
        }
        let deadline = Date().addingTimeInterval(seconds)
        while found[language] == nil, condition.wait(until: deadline) {}
        if let voice = found[language] { return (true, voice) }
        return (false, nil)
    }
}

import Foundation
import NaturalLanguage
import Speech

/// The language speech is recognized in (voice input, transcribe_audio) and replies are read in.
///
/// Recognition: the language picked in the voice input sheet, else the app's language when the
/// user chose one in the app, then the system's languages in their order, then Mandarin and
/// English. Only the system's first language was used before, so on a phone set to English the
/// app heard Chinese as English words.
enum SpeechLanguage {
    private static let storageKey = "speech_language"

    /// Picked in the voice input sheet; nil follows the app.
    static var chosen: String? {
        get { UserDefaults.standard.string(forKey: storageKey) }
        set { UserDefaults.standard.set(newValue, forKey: storageKey) }
    }

    /// A language as Apple's recognizers name it: zh-Hans-AU → zh-CN, zh-Hant-HK → zh-HK (Cantonese),
    /// zh-Hant → zh-TW, en-AU stays.
    static func recognizerName(_ identifier: String) -> String {
        let locale = Locale(identifier: identifier)
        guard let language = locale.language.languageCode?.identifier else { return identifier }
        let region = locale.region?.identifier
        switch language {
        case "zh":
            let traditional = locale.language.script?.identifier == "Hant"
            if region == "HK" || region == "MO" { return "zh-HK" }
            if region == "TW" || traditional { return "zh-TW" }
            return "zh-CN"
        case "yue":
            return region == "HK" || region == "MO" ? "zh-HK" : "yue-CN"
        default:
            return region.map { "\(language)-\($0)" } ?? language
        }
    }

    private static func family(_ identifier: String) -> String {
        let name = recognizerName(identifier)
        return name == "zh-HK" || name.hasPrefix("yue") ? "yue" : String(name.prefix { $0 != "-" })
    }

    /// The app's own language (UiText): the system's variant of it if the system has one.
    private static func appLanguage() -> String? {
        let app = UiText.preference
        guard app != "auto" else { return nil }
        let fallback = ["zh": "zh-CN", "zh-Hant": "zh-TW", "ja": "ja-JP", "ko": "ko-KR", "en": "en-US"][app] ?? app
        return Locale.preferredLanguages.map(recognizerName).first {
            family($0) == family(fallback) && (family($0) != "zh" || $0 == fallback)
        } ?? fallback
    }

    /// In the order they are tried, without repeats.
    static func candidates() -> [String] {
        var list: [String] = []
        if let picked = chosen { list.append(picked) }
        if let app = appLanguage() { list.append(app) }
        list += Locale.preferredLanguages.map(recognizerName)
        list += ["zh-CN", "en-US"]
        var seen = Set<String>()
        return list.filter { seen.insert($0).inserted }
    }

    private static func normalized(_ identifier: String) -> String {
        identifier.replacingOccurrences(of: "_", with: "-").lowercased()
    }

    private static let supported: Set<String> = Set(SFSpeechRecognizer.supportedLocales().map { normalized($0.identifier) })

    static func isSupported(_ identifier: String) -> Bool { supported.contains(normalized(identifier)) }

    /// The first candidate, whether or not a recognizer has it (reading aloud needs no recognizer).
    static func preferred() -> String { candidates().first ?? "en-US" }

    /// The language recognition uses now.
    static func current() -> String {
        candidates().first(where: isSupported) ?? "en-US"
    }

    /// What the voice input sheet offers: the candidates, then the common Chinese ones and English.
    static func choices() -> [String] {
        var seen = Set<String>()
        let all = candidates() + ["zh-CN", "zh-TW", "zh-HK", "yue-CN", "en-US", "ja-JP", "ko-KR"]
        return Array(all.filter { isSupported($0) && seen.insert(normalized($0)).inserted }.prefix(8))
    }

    static func displayName(_ identifier: String) -> String {
        switch normalized(identifier) {
        case "zh-cn": return UiText.of("普通话", "Mandarin (Chinese mainland)")
        case "zh-tw": return UiText.of("国语（台湾）", "Mandarin (Taiwan)")
        case "zh-hk": return UiText.of("粤语（香港）", "Cantonese (Hong Kong)")
        case "yue-cn": return UiText.of("粤语（内地）", "Cantonese (Chinese mainland)")
        default:
            let names = Locale(identifier: UiText.isChinese ? "zh-Hans" : "en")
            return names.localizedString(forIdentifier: identifier) ?? identifier
        }
    }

    // MARK: Reading aloud

    /// The voice language for a text: its own language when it is clear (Chinese text gets a
    /// Chinese voice on a phone set to English), else the language speech follows.
    static func voiceLanguage(for text: String) -> String {
        let fallback = voiceName(preferred())
        let recognizer = NLLanguageRecognizer()
        recognizer.processString(String(text.prefix(400)))
        guard let best = recognizer.languageHypotheses(withMaximum: 1).first, best.value > 0.6 else { return fallback }
        switch best.key {
        case .simplifiedChinese:
            return family(fallback) == "zh" || fallback == "zh-HK" ? fallback : "zh-CN"
        case .traditionalChinese:
            return fallback == "zh-HK" ? "zh-HK" : "zh-TW"
        default:
            // The user's own variant of the language when they have one (en-AU rather than en-US).
            let code = best.key.rawValue
            if family(fallback) == code { return fallback }
            return Locale.preferredLanguages.map(recognizerName).first { family($0) == code } ?? code
        }
    }

    /// System voices have no yue-CN: Cantonese is read with the Hong Kong voice.
    static func voiceName(_ identifier: String) -> String {
        identifier.lowercased().hasPrefix("yue") ? "zh-HK" : identifier
    }
}

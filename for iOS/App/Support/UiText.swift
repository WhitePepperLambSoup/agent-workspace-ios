import Foundation

/// The language native text follows: the web UI's choice (setUiLanguage), else the system's.
enum UiText {
    private static let key = "ui_language"

    static var preference: String {
        get { UserDefaults.standard.string(forKey: key) ?? "auto" }
        set { UserDefaults.standard.set(newValue, forKey: key) }
    }

    static var language: String {
        let chosen = preference
        if chosen != "auto" { return chosen }
        let system = Locale.preferredLanguages.first?.lowercased() ?? "zh"
        if system.hasPrefix("zh-hant") || system.hasPrefix("zh-tw") || system.hasPrefix("zh-hk") { return "zh-Hant" }
        if system.hasPrefix("zh") { return "zh" }
        if system.hasPrefix("ja") { return "ja" }
        if system.hasPrefix("ko") { return "ko" }
        return "en"
    }

    static var isChinese: Bool { language == "zh" || language == "zh-Hant" }

    /// Chinese text for Chinese, English for everything else (as on Android).
    static func of(_ chinese: String, _ english: String) -> String {
        isChinese ? chinese : english
    }
}

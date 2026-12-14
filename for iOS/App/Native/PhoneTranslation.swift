import Foundation
import NaturalLanguage
import Translation

/// translate_text (ios_adapter/ios_tools.py): Apple's translation on the phone, with the languages
/// the user downloaded (Settings > Apps > Translate > Downloaded Languages); nothing is uploaded.
/// iOS 26 and later, where a translation can run without the system's download sheet. Called on
/// the engine's threads.
enum PhoneTranslation {
    private static let maxCharacters = 20_000

    static func register(_ registry: NativeRegistry) {
        guard #available(iOS 26.0, *) else { return }
        registry.register("IosTranslation", [
            "translate": { args in
                let request = JSON.object(try args.string(0)) ?? [:]
                let box = WaitBox<Result<[String: Any], Error>>()
                Task.detached {
                    do { box.value = .success(try await translate(request)) } catch { box.value = .failure(error) }
                    box.done.signal()
                }
                guard box.done.wait(timeout: .now() + 120) == .success, let outcome = box.value else {
                    return JSON.failure("The translation did not finish in two minutes")
                }
                switch outcome {
                case .success(let fields): return JSON.ok(fields)
                case .failure(let error): return JSON.failure(error.localizedDescription)
                }
            },
        ])
    }

    @available(iOS 26.0, *)
    private static func translate(_ request: [String: Any]) async throws -> [String: Any] {
        guard let text = request["text"] as? String, !text.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty else {
            throw UserFacingError("There is no text to translate")
        }
        guard text.count <= maxCharacters else { throw UserFacingError("Translate at most 20000 characters at a time") }
        guard let targetCode = request["target"] as? String, !targetCode.isEmpty else {
            throw UserFacingError("Name the language to translate into, such as en, zh-Hans or ja")
        }
        let target = Locale.Language(identifier: targetCode)
        let source: Locale.Language
        if let code = request["source"] as? String, !code.isEmpty {
            source = Locale.Language(identifier: code)
        } else {
            let recognizer = NLLanguageRecognizer()
            recognizer.processString(text)
            guard let language = recognizer.dominantLanguage, language != .undetermined else {
                throw UserFacingError("The text's language could not be told; give source")
            }
            source = Locale.Language(identifier: language.rawValue)
        }
        let names = "\(name(source)) → \(name(target))"
        switch await LanguageAvailability().status(from: source, to: target) {
        case .installed:
            break
        case .supported:
            throw UserFacingError("The languages for \(names) are not downloaded on this iPhone. The user can download them in Settings > Apps > Translate > Downloaded Languages, then try again.")
        case .unsupported:
            throw UserFacingError("The iPhone's translation does not cover \(names)")
        @unknown default:
            break
        }
        let session = TranslationSession(installedSource: source, target: target)
        // Line by line, so paragraphs and lists keep their shape.
        let lines = text.components(separatedBy: "\n")
        let requests = lines.enumerated().compactMap { index, line in
            line.trimmingCharacters(in: .whitespaces).isEmpty
                ? nil : TranslationSession.Request(sourceText: line, clientIdentifier: String(index))
        }
        let responses = try await session.translations(from: requests)
        var translated = lines
        for response in responses {
            if let id = response.clientIdentifier, let index = Int(id), translated.indices.contains(index) {
                translated[index] = response.targetText
            }
        }
        return [
            "text": translated.joined(separator: "\n"),
            "source": source.maximalIdentifier,
            "target": target.maximalIdentifier,
        ]
    }

    private static func name(_ language: Locale.Language) -> String {
        Locale(identifier: "en").localizedString(forIdentifier: language.minimalIdentifier) ?? language.minimalIdentifier
    }
}

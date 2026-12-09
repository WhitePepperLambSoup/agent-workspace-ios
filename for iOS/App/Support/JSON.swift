import Foundation

/// Plain JSON values as Foundation types ([String: Any], [Any], String, NSNumber, NSNull).
enum JSON {
    static func parse(_ text: String) -> Any? {
        guard let data = text.data(using: .utf8) else { return nil }
        return try? JSONSerialization.jsonObject(with: data, options: [.fragmentsAllowed])
    }

    static func object(_ text: String) -> [String: Any]? {
        parse(text) as? [String: Any]
    }

    /// An object as text; dictionary literals with mixed value types take their type from here.
    static func string(_ object: [String: Any]) -> String {
        string(Optional<Any>.some(object))
    }

    static func string(_ value: Any?) -> String {
        let value = value ?? NSNull()
        guard JSONSerialization.isValidJSONObject([value]),
              let data = try? JSONSerialization.data(withJSONObject: value, options: [.fragmentsAllowed, .withoutEscapingSlashes]),
              let text = String(data: data, encoding: .utf8)
        else { return "null" }
        return text
    }

    /// `{"ok": true, ...}` as text, the shape most bridge methods answer with.
    static func ok(_ fields: [String: Any] = [:]) -> String {
        var result = fields
        result["ok"] = true
        return string(result)
    }

    static func failure(_ message: String, _ fields: [String: Any] = [:]) -> String {
        var result = fields
        result["ok"] = false
        result["error"] = message
        return string(result)
    }
}

/// A value for a JSON object, null when it is missing (`String? ?? NSNull()` does not type-check).
func jsonValue(_ value: Any?) -> Any {
    value ?? NSNull()
}

extension Dictionary where Key == String, Value == Any {
    func string(_ key: String) -> String? { self[key] as? String }
    func bool(_ key: String) -> Bool? { (self[key] as? NSNumber).map { $0.boolValue } ?? (self[key] as? Bool) }
    func int(_ key: String) -> Int? {
        if let number = self[key] as? NSNumber, CFGetTypeID(number) != CFBooleanGetTypeID() { return number.intValue }
        return nil
    }
}

/// An error whose message is shown to the user as it is.
struct UserFacingError: LocalizedError {
    let message: String
    init(_ message: String) { self.message = message }
    var errorDescription: String? { message }
}

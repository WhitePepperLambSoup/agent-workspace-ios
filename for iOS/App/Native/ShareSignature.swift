import CryptoKit
import Foundation
import Security

/// Signatures on share codes (a shortcut or skill shared as text), in the Android app's format
/// (ShareSignature.kt): ECDSA P-256 over SHA-256, the public key as X.509 SubjectPublicKeyInfo and
/// the signature as DER, both base64url without padding. A code made on one app checks on the other.
///
/// The key is made on this phone and never leaves it: in the Secure Enclave where there is one,
/// otherwise (the Simulator) in the Keychain, readable on this device only.
enum ShareSignature {
    private static let service = "agent-workspace.share-signing"
    private static let account = "key"
    private static let lock = NSLock()

    private enum Key {
        case enclave(SecureEnclave.P256.Signing.PrivateKey)
        case software(P256.Signing.PrivateKey)

        var publicKey: P256.Signing.PublicKey {
            switch self {
            case .enclave(let key): return key.publicKey
            case .software(let key): return key.publicKey
            }
        }

        func signature(for data: Data) throws -> P256.Signing.ECDSASignature {
            switch self {
            case .enclave(let key): return try key.signature(for: data)
            case .software(let key): return try key.signature(for: data)
            }
        }
    }

    private static func stored() -> Data? {
        let query: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: service,
            kSecAttrAccount as String: account, kSecReturnData as String: true, kSecMatchLimit as String: kSecMatchLimitOne,
        ]
        var item: CFTypeRef?
        guard SecItemCopyMatching(query as CFDictionary, &item) == errSecSuccess else { return nil }
        return item as? Data
    }

    private static func store(_ data: Data) throws {
        let query: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: service, kSecAttrAccount as String: account,
        ]
        SecItemDelete(query as CFDictionary)
        var insert = query
        insert[kSecValueData as String] = data
        insert[kSecAttrAccessible as String] = kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly
        let status = SecItemAdd(insert as CFDictionary, nil)
        guard status == errSecSuccess else { throw UserFacingError("Keychain write failed (\(status))") }
    }

    /// "E" + the Secure Enclave key's handle, or "S" + the raw software key.
    private static func ownKey() throws -> Key {
        lock.lock()
        defer { lock.unlock() }
        if let data = stored(), let kind = data.first {
            let body = data.dropFirst()
            if kind == UInt8(ascii: "E"), let key = try? SecureEnclave.P256.Signing.PrivateKey(dataRepresentation: body) {
                return .enclave(key)
            }
            if kind == UInt8(ascii: "S"), let key = try? P256.Signing.PrivateKey(rawRepresentation: body) {
                return .software(key)
            }
        }
        if SecureEnclave.isAvailable, let key = try? SecureEnclave.P256.Signing.PrivateKey() {
            try store(Data("E".utf8) + key.dataRepresentation)
            return .enclave(key)
        }
        let key = P256.Signing.PrivateKey()
        try store(Data("S".utf8) + key.rawRepresentation)
        return .software(key)
    }

    static func base64url(_ data: Data) -> String {
        data.base64EncodedString().replacingOccurrences(of: "+", with: "-").replacingOccurrences(of: "/", with: "_")
            .replacingOccurrences(of: "=", with: "")
    }

    static func fromBase64url(_ text: String) -> Data? {
        var value = text.replacingOccurrences(of: "-", with: "+").replacingOccurrences(of: "_", with: "/")
        while value.count % 4 != 0 { value += "=" }
        return Data(base64Encoded: value)
    }

    /// This install's public key and its fingerprint.
    static func identity() -> String {
        do {
            let key = base64url(try ownKey().publicKey.derRepresentation)
            return JSON.ok(["public_key": key, "fingerprint": fingerprint(key)])
        } catch {
            return JSON.failure(String(error.localizedDescription.prefix(200)))
        }
    }

    static func sign(_ text: String) -> String {
        do {
            let key = try ownKey()
            let signature = try key.signature(for: Data(text.utf8))
            let publicKey = base64url(key.publicKey.derRepresentation)
            return JSON.ok(["signature": base64url(signature.derRepresentation), "public_key": publicKey,
                            "fingerprint": fingerprint(publicKey)])
        } catch {
            return JSON.failure(String(error.localizedDescription.prefix(200)))
        }
    }

    /// Whether `signature` over `text` was made with `publicKey`; false for anything malformed.
    static func verify(_ text: String, signature: String, publicKey: String) -> Bool {
        guard let keyData = fromBase64url(publicKey), let signatureData = fromBase64url(signature),
              let key = try? P256.Signing.PublicKey(derRepresentation: keyData),
              let parsed = try? P256.Signing.ECDSASignature(derRepresentation: signatureData)
        else { return false }
        return key.isValidSignature(parsed, for: Data(text.utf8))
    }

    /// The first 10 bytes of the key's SHA-256 as "AB12-CD34-EF56-7890-1A2B" (readable aloud).
    static func fingerprint(_ publicKey: String) -> String {
        guard let data = fromBase64url(publicKey) else { return "" }
        let hex = SHA256.hash(data: data).prefix(10).map { String(format: "%02X", $0) }.joined()
        return stride(from: 0, to: hex.count, by: 4).map { start -> String in
            let from = hex.index(hex.startIndex, offsetBy: start)
            return String(hex[from..<hex.index(from, offsetBy: 4)])
        }.joined(separator: "-")
    }
}

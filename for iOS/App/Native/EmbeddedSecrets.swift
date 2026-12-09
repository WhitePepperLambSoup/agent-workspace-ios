import CryptoKit
import Foundation
import Security

/// API keys and other secrets in the iOS Keychain (Android: EmbeddedSecrets on the Keystore).
///
/// Items stay on this device and are readable after the first unlock, so a task that goes on with
/// the screen locked can still reach its provider.
enum EmbeddedSecrets {
    private static let service = "agent-workspace.credentials"
    private static let protectionAccount = "__protection-key__"

    private static func baseQuery(_ account: String? = nil) -> [String: Any] {
        var query: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrService as String: service,
        ]
        if let account { query[kSecAttrAccount as String] = account }
        return query
    }

    static func getCredential(_ target: String) -> String? {
        var query = baseQuery(target)
        query[kSecReturnData as String] = true
        query[kSecMatchLimit as String] = kSecMatchLimitOne
        var item: CFTypeRef?
        guard SecItemCopyMatching(query as CFDictionary, &item) == errSecSuccess,
              let data = item as? Data
        else { return nil }
        return String(data: data, encoding: .utf8)
    }

    static func setCredential(_ target: String, _ secret: String) throws {
        try setData(target, Data(secret.utf8))
    }

    private static func setData(_ account: String, _ data: Data) throws {
        let query = baseQuery(account)
        let update: [String: Any] = [
            kSecValueData as String: data,
            kSecAttrAccessible as String: kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly,
        ]
        var status = SecItemUpdate(query as CFDictionary, update as CFDictionary)
        if status == errSecItemNotFound {
            var insert = query
            insert.merge(update) { _, new in new }
            status = SecItemAdd(insert as CFDictionary, nil)
        }
        guard status == errSecSuccess else {
            throw UserFacingError("Keychain write failed (\(status))")
        }
    }

    static func deleteCredential(_ target: String) {
        SecItemDelete(baseQuery(target) as CFDictionary)
    }

    static func listCredentials() -> [String] {
        var query = baseQuery()
        query[kSecReturnAttributes as String] = true
        query[kSecMatchLimit as String] = kSecMatchLimitAll
        var items: CFTypeRef?
        guard SecItemCopyMatching(query as CFDictionary, &items) == errSecSuccess,
              let list = items as? [[String: Any]]
        else { return [] }
        return list.compactMap { $0[kSecAttrAccount as String] as? String }
            .filter { $0 != protectionAccount }
            .sorted()
    }

    // MARK: Data protection (Windows DPAPI's part in the shared core: protect_current_user_data)

    private static let keyLock = NSLock()

    private static func protectionKey() throws -> SymmetricKey {
        keyLock.lock()
        defer { keyLock.unlock() }
        var query = baseQuery(protectionAccount)
        query[kSecReturnData as String] = true
        query[kSecMatchLimit as String] = kSecMatchLimitOne
        var item: CFTypeRef?
        if SecItemCopyMatching(query as CFDictionary, &item) == errSecSuccess, let data = item as? Data, data.count == 32 {
            return SymmetricKey(data: data)
        }
        let key = SymmetricKey(size: .bits256)
        try setData(protectionAccount, key.withUnsafeBytes { Data($0) })
        return key
    }

    static func protect(base64 data: String, aad: String) throws -> String {
        guard let plain = Data(base64Encoded: data), let associated = Data(base64Encoded: aad), !associated.isEmpty else {
            throw UserFacingError("invalid protection input")
        }
        let sealed = try AES.GCM.seal(plain, using: protectionKey(), authenticating: associated)
        guard let combined = sealed.combined else { throw UserFacingError("encryption failed") }
        return combined.base64EncodedString()
    }

    static func unprotect(base64 data: String, aad: String) throws -> String {
        guard let combined = Data(base64Encoded: data), let associated = Data(base64Encoded: aad), !associated.isEmpty else {
            throw UserFacingError("invalid protected data")
        }
        let box = try AES.GCM.SealedBox(combined: combined)
        let plain = try AES.GCM.open(box, using: protectionKey(), authenticating: associated)
        return plain.base64EncodedString()
    }

    static func register(_ registry: NativeRegistry) {
        registry.register("EmbeddedSecrets", [
            "getCredential": { args in getCredential(try args.string(0)) },
            "setCredential": { args in try setCredential(try args.string(0), try args.string(1)); return nil },
            "deleteCredential": { args in deleteCredential(try args.string(0)); return nil },
            "listCredentials": { _ in listCredentials() },
            "protectBase64": { args in try protect(base64: try args.string(0), aad: try args.string(1)) },
            "unprotectBase64": { args in try unprotect(base64: try args.string(0), aad: try args.string(1)) },
        ])
    }
}

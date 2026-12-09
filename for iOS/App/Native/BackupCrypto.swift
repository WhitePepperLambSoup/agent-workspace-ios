import CommonCrypto
import CryptoKit
import Foundation
import Security

/// A backup locked with a passphrase, in the Android app's format (BackupCrypto.kt), so a locked
/// backup from either app opens in the other: the zip encrypted with AES-256-GCM in 1 MiB chunks,
/// the key derived from the passphrase with PBKDF2-HMAC-SHA256. Every chunk is authenticated with
/// its number and whether it is the last, so a changed, reordered or cut-off file fails to open,
/// as does a wrong passphrase.
///
/// Layout: "AWBKENC1", version 1, iterations (big-endian Int32), salt (16), nonce prefix (8); then
/// chunks of [last (1 byte)] [length (Int32)] [ciphertext with tag]. Nonce = prefix + chunk number.
///
/// Standalone (Foundation and CryptoKit only): CI compiles it with scripts/backup_crypto_check.swift.
enum BackupCrypto {
    static let magic = Data("AWBKENC1".utf8)
    private static let version: UInt8 = 1
    static let defaultIterations: UInt32 = 310_000
    private static let chunk = 1 << 20
    private static let headerSize = 8 + 1 + 4 + 16 + 8

    struct WrongPassphrase: LocalizedError {
        var errorDescription: String? { "wrong passphrase or damaged backup" }
    }

    struct Damaged: LocalizedError {
        let message: String
        var errorDescription: String? { message }
    }

    static func isEncrypted(_ url: URL) -> Bool {
        guard let handle = try? FileHandle(forReadingFrom: url) else { return false }
        defer { try? handle.close() }
        return (try? handle.read(upToCount: magic.count)) == magic
    }

    private static func bigEndian(_ value: UInt32) -> Data {
        withUnsafeBytes(of: value.bigEndian) { Data($0) }
    }

    private static func readUInt32(_ data: Data, at offset: Int) -> UInt32 {
        data[data.startIndex + offset ..< data.startIndex + offset + 4].reduce(0) { ($0 << 8) | UInt32($1) }
    }

    static func key(_ passphrase: String, salt: Data, iterations: UInt32) throws -> SymmetricKey {
        // Java's PBEKeySpec takes the passphrase's characters; PBKDF2WithHmacSHA256 feeds them as UTF-8.
        var password = [CChar](passphrase.utf8CString.dropLast())
        let passwordLength = password.count
        let saltBytes = [UInt8](salt)
        let saltLength = saltBytes.count
        var derived = [UInt8](repeating: 0, count: 32)
        let derivedLength = derived.count
        let status: Int32 = CCKeyDerivationPBKDF(
            CCPBKDFAlgorithm(kCCPBKDF2), password, passwordLength, saltBytes, saltLength,
            CCPseudoRandomAlgorithm(kCCPRFHmacAlgSHA256), iterations, &derived, derivedLength)
        for index in password.indices { password[index] = 0 }
        defer { for index in derived.indices { derived[index] = 0 } }
        guard status == Int32(kCCSuccess) else { throw Damaged(message: "could not derive the backup key") }
        return SymmetricKey(data: derived)
    }

    private static func nonce(_ prefix: Data, _ index: UInt32) throws -> AES.GCM.Nonce {
        try AES.GCM.Nonce(data: prefix + bigEndian(index))
    }

    private static func associated(_ header: Data, _ index: UInt32, _ last: Bool) -> Data {
        header + bigEndian(index) + Data([last ? 1 : 0])
    }

    /// Reads up to `count` bytes, fewer only at the end of the file.
    private static func fill(_ handle: FileHandle, _ count: Int) throws -> Data {
        var data = Data()
        while data.count < count {
            guard let piece = try handle.read(upToCount: count - data.count), !piece.isEmpty else { break }
            data.append(piece)
        }
        return data
    }

    static func encrypt(_ source: URL, to target: URL, passphrase: String, iterations: UInt32 = defaultIterations) throws {
        guard !passphrase.isEmpty else { throw Damaged(message: "passphrase is empty") }
        var salt = Data(count: 16)
        var prefix = Data(count: 8)
        guard salt.withUnsafeMutableBytes({ SecRandomCopyBytes(kSecRandomDefault, 16, $0.baseAddress!) }) == errSecSuccess,
              prefix.withUnsafeMutableBytes({ SecRandomCopyBytes(kSecRandomDefault, 8, $0.baseAddress!) }) == errSecSuccess
        else { throw Damaged(message: "no random numbers") }
        try encrypt(source, to: target, passphrase: passphrase, iterations: iterations, salt: salt, prefix: prefix)
    }

    /// With a given salt and nonce prefix: for the format check against known output only.
    static func encrypt(_ source: URL, to target: URL, passphrase: String, iterations: UInt32, salt: Data, prefix: Data) throws {
        let header = magic + Data([version]) + bigEndian(iterations) + salt + prefix
        let key = try key(passphrase, salt: salt, iterations: iterations)
        let input = try FileHandle(forReadingFrom: source)
        defer { try? input.close() }
        FileManager.default.createFile(atPath: target.path, contents: nil)
        let output = try FileHandle(forWritingTo: target)
        defer { try? output.close() }
        try output.write(contentsOf: header)
        var index: UInt32 = 0
        var current = try fill(input, chunk)
        while true {
            // Read one ahead to know which chunk is the last.
            let next = try (current.count == chunk ? fill(input, chunk) : Data())
            let last = next.isEmpty
            let sealed = try AES.GCM.seal(current, using: key, nonce: nonce(prefix, index),
                                          authenticating: associated(header, index, last))
            let body = sealed.ciphertext + sealed.tag
            try output.write(contentsOf: Data([last ? 1 : 0]) + bigEndian(UInt32(body.count)) + body)
            if last { break }
            index += 1
            current = next
        }
    }

    static func decrypt(_ source: URL, to target: URL, passphrase: String) throws {
        let input = try FileHandle(forReadingFrom: source)
        defer { try? input.close() }
        let header = try fill(input, headerSize)
        guard header.count == headerSize else { throw WrongPassphrase() }
        guard header.prefix(magic.count) == magic else { throw Damaged(message: "not an encrypted backup") }
        guard header[header.startIndex + 8] == version else {
            throw Damaged(message: "this backup was made by a newer version of the app; update first")
        }
        let rounds = readUInt32(header, at: 9)
        guard (10_000...10_000_000).contains(rounds) else { throw Damaged(message: "damaged backup") }
        let salt = header[header.startIndex + 13 ..< header.startIndex + 29]
        let prefix = header[header.startIndex + 29 ..< header.startIndex + 37]
        let key = try key(passphrase, salt: Data(salt), iterations: rounds)
        FileManager.default.createFile(atPath: target.path, contents: nil)
        let output = try FileHandle(forWritingTo: target)
        defer { try? output.close() }
        var index: UInt32 = 0
        while true {
            // A file cut short reads as damaged, like a wrong passphrase.
            let frame = try fill(input, 5)
            guard frame.count == 5 else { throw WrongPassphrase() }
            let last = frame[frame.startIndex] == 1
            let length = Int(readUInt32(frame, at: 1))
            guard (16...(chunk + 16)).contains(length) else { throw WrongPassphrase() }
            let sealed = try fill(input, length)
            guard sealed.count == length else { throw WrongPassphrase() }
            let plain: Data
            do {
                let box = try AES.GCM.SealedBox(nonce: nonce(Data(prefix), index),
                                                ciphertext: sealed.prefix(length - 16), tag: sealed.suffix(16))
                plain = try AES.GCM.open(box, using: key, authenticating: associated(header, index, last))
            } catch {
                throw WrongPassphrase()
            }
            try output.write(contentsOf: plain)
            if last { break }
            index += 1
        }
        if let extra = try input.read(upToCount: 1), !extra.isEmpty { throw WrongPassphrase() }
    }
}

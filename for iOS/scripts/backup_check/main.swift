// CI check of App/Native/BackupCrypto.swift against scripts/backup_vector.py (the Android format):
//   swiftc App/Native/BackupCrypto.swift scripts/backup_check/main.swift -o build/backup-check
//   build/backup-check <folder made by "backup_vector.py make">
import Foundation

let folder = URL(fileURLWithPath: CommandLine.arguments[1])
let passphrase = "backup 口令 check"
let plain = try Data(contentsOf: folder.appendingPathComponent("plain.bin"))
let python = folder.appendingPathComponent("python.awbackup")

func check(_ condition: Bool, _ what: String) {
    if condition {
        print("ok: \(what)")
    } else {
        print("FAILED: \(what)")
        exit(1)
    }
}

// The same salt and nonce give the same bytes as the Python (and Kotlin) writer.
let same = folder.appendingPathComponent("swift-fixed.awbackup")
try BackupCrypto.encrypt(folder.appendingPathComponent("plain.bin"), to: same, passphrase: passphrase,
                         iterations: 10_000, salt: Data(0..<16), prefix: Data(100..<108))
check(try Data(contentsOf: same) == Data(contentsOf: python), "writes the Android format byte for byte")

// Opens the Python file.
check(BackupCrypto.isEncrypted(python), "recognizes a locked backup")
let opened = folder.appendingPathComponent("python.out")
try BackupCrypto.decrypt(python, to: opened, passphrase: passphrase)
check(try Data(contentsOf: opened) == plain, "opens a locked backup from the other app")

// A wrong passphrase and a cut-off file are refused.
do {
    try BackupCrypto.decrypt(python, to: folder.appendingPathComponent("wrong.out"), passphrase: "not it")
    check(false, "refuses a wrong passphrase")
} catch is BackupCrypto.WrongPassphrase {
    check(true, "refuses a wrong passphrase")
}
let cut = folder.appendingPathComponent("cut.awbackup")
try Data(contentsOf: python).dropLast(100).write(to: cut)
do {
    try BackupCrypto.decrypt(cut, to: folder.appendingPathComponent("cut.out"), passphrase: passphrase)
    check(false, "refuses a cut-off file")
} catch is BackupCrypto.WrongPassphrase {
    check(true, "refuses a cut-off file")
}

// A random salt for Python to open (the CI step compares the result).
try BackupCrypto.encrypt(folder.appendingPathComponent("plain.bin"), to: folder.appendingPathComponent("swift-random.awbackup"),
                         passphrase: passphrase, iterations: 20_000)
print("wrote swift-random.awbackup")

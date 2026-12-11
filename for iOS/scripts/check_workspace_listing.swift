// Checks run_python's workspace listing (App/Support/WorkspaceListing.swift) on the Mac, where /var
// is a link to /private/var as on the phone (the app's files are /private/var/mobile/… there, and
// Foundation calls them /var/mobile/…). The Simulator's folders have no such link, so it cannot
// show this. Built with the files it checks:
//   swiftc -parse-as-library App/Support/AppPaths.swift App/Support/WorkspaceListing.swift \
//     scripts/check_workspace_listing.swift -o build/check_workspace_listing
import Foundation

@main
struct CheckWorkspaceListing {
    static var failures = 0

    static func check(_ condition: Bool, _ message: @autoclosure () -> String) {
        if !condition {
            failures += 1
            print("FAIL: \(message())")
        }
    }

    static func main() throws {
        let fm = FileManager.default
        let temp = NSTemporaryDirectory()
        guard temp.hasPrefix("/var/") else {
            print("FAIL: the temporary folder is not under the /var link: \(temp)")
            exit(1)
        }
        let top = (temp as NSString).appendingPathComponent("aw-listing-\(UUID().uuidString)")
        defer { try? fm.removeItem(atPath: top) }
        let data = top + "/data"
        try fm.createDirectory(atPath: data + "/sub", withIntermediateDirectories: true)
        try fm.createDirectory(atPath: top + "/outside", withIntermediateDirectories: true)
        try Data("a".utf8).write(to: URL(fileURLWithPath: data + "/a.txt"))
        try Data("b,c".utf8).write(to: URL(fileURLWithPath: data + "/sub/b.csv"))
        try fm.createSymbolicLink(atPath: data + "/out", withDestinationPath: top + "/outside")

        guard let real = AppPaths.realPath(data) else {
            print("FAIL: realpath of \(data)")
            exit(1)
        }
        check(real.hasPrefix("/private/var/"), "realpath keeps /private: \(real)")
        let foundation = URL(fileURLWithPath: real).resolvingSymlinksInPath().path
        print("engine spelling: \(real)\nFoundation spelling: \(foundation)")
        if let first = fm.enumerator(at: URL(fileURLWithPath: foundation), includingPropertiesForKeys: nil)?.nextObject() as? URL {
            print("the folder walk from the Foundation spelling names: \(first.path)")
        }

        let expected: Set<String> = ["a.txt", "sub", "sub/b.csv"]
        // The engine's spelling, Foundation's, and the one the app built before the fix.
        for given in [real, foundation, data] {
            guard let root = WorkspaceListing.root(given) else {
                check(false, "no root for \(given)")
                continue
            }
            check(root.path == real, "root of \(given) is the real path: \(root.path)")
            let names = Set(WorkspaceListing.listing(root).entries.compactMap { $0.first as? String })
            check(names == expected, "listing from \(given): \(names.sorted())")
            check(WorkspaceListing.contained(root, "a.txt") != nil, "a.txt is inside")
            check(WorkspaceListing.contained(root, "./sub/b.csv") != nil, "./sub/b.csv is inside")
            check(WorkspaceListing.contained(root, "new/deeper/c.txt") != nil, "a file not written yet is inside")
            for outside in ["out", "out/x.txt", "out/new/x.txt", "../a.txt", "/etc/hosts", "", "."] {
                check(WorkspaceListing.contained(root, outside) == nil, "\"\(outside)\" is refused")
            }
        }
        // A walk started from either spelling still lists the files.
        for start in [real, foundation] {
            let names = Set(WorkspaceListing.listing(URL(fileURLWithPath: start, isDirectory: true)).entries.compactMap { $0.first as? String })
            check(names == expected, "listing walked from \(start): \(names.sorted())")
        }

        if failures > 0 {
            print("\(failures) check(s) failed")
            exit(1)
        }
        print("workspace listing: ok")
    }
}

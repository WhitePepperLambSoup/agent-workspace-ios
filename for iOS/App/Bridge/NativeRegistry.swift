import Foundation

/// The native classes the engine calls through `from java import jclass` (ios_adapter/java_shim.py).
///
/// Handlers are registered under the Android class's simple name and method name
/// ("EmbeddedSecrets.getCredential") and run on the calling Python thread with the GIL released;
/// one that needs UIKit hops to the main queue itself.
final class NativeRegistry {
    typealias Handler = (_ arguments: [Any]) throws -> Any?

    static let shared = NativeRegistry()

    private var handlers: [String: Handler] = [:]
    private var classes: Set<String> = []
    private let lock = NSLock()

    func register(_ className: String, _ methods: [String: Handler]) {
        lock.lock()
        defer { lock.unlock() }
        classes.insert(className)
        for (name, handler) in methods {
            handlers["\(className).\(name)"] = handler
        }
    }

    /// Installs the dispatcher behind `_aw_native.call`.
    func install() {
        PythonEngine.setNativeCallHandler { [weak self] method, payload in
            self?.dispatch(method, payload) ?? JSON.failure("the app is closing")
        }
    }

    private func dispatch(_ method: String, _ payload: String) -> String {
        if method == "Bridge.classes" {
            lock.lock()
            let names = Array(classes).sorted()
            lock.unlock()
            return JSON.string(names)
        }
        lock.lock()
        let handler = handlers[method]
        lock.unlock()
        guard let handler else {
            return JSON.failure("\(method) is not available on iOS")
        }
        let arguments = JSON.parse(payload) as? [Any] ?? []
        do {
            let value = try handler(arguments)
            return JSON.string(["ok": true, "value": value ?? NSNull()])
        } catch {
            return JSON.failure(error.localizedDescription)
        }
    }
}

extension Array where Element == Any {
    func string(_ index: Int) throws -> String {
        guard index < count, let value = self[index] as? String else {
            throw UserFacingError("argument \(index + 1) must be text")
        }
        return value
    }

    func optionalString(_ index: Int) -> String? {
        index < count ? self[index] as? String : nil
    }

    func bool(_ index: Int) -> Bool {
        guard index < count else { return false }
        return (self[index] as? NSNumber)?.boolValue ?? false
    }

    func int(_ index: Int, default fallback: Int = 0) -> Int {
        guard index < count else { return fallback }
        return (self[index] as? NSNumber)?.intValue ?? fallback
    }

    func double(_ index: Int, default fallback: Double = 0) -> Double {
        guard index < count else { return fallback }
        return (self[index] as? NSNumber)?.doubleValue ?? fallback
    }
}

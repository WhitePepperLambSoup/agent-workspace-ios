import Foundation

/// Starts, watches and restarts the embedded engine (Android: TermuxDaemonService + EngineRecovery).
///
/// The engine is `ios_main.py` on the interpreter thread; it serves the web UI and its API on
/// 127.0.0.1 and publishes the port and a bearer token in files (serve.port, serve.token).
final class EngineController {
    enum State: String {
        case stopped, starting, ready, failed
    }

    static let shared = EngineController()

    private(set) var state: State = .stopped
    private(set) var baseURL: String?
    private(set) var token: String?
    private(set) var lastError: String?
    private var restartRequested = false
    private var restartReason = ""
    private var generation = 0
    private var startedAt = Date()

    /// Posted on the main queue whenever the state changes; every window's page listens (an iPad
    /// can show several, all on this one engine).
    static let stateChanged = Notification.Name("AgentWorkspaceEngineStateChanged")

    private init() {}

    /// Registers the native classes the engine calls and starts it if it is not running.
    func start() {
        dispatchPrecondition(condition: .onQueue(.main))
        guard state == .stopped || state == .failed else { return }
        generation += 1
        let current = generation
        startedAt = Date()
        lastError = nil
        baseURL = nil
        token = nil
        try? FileManager.default.removeItem(at: AppPaths.serveToken)
        try? FileManager.default.removeItem(at: AppPaths.servePort)
        setState(.starting)
        StartupRecord.update(engine: "starting")
        PythonEngine.startModule("ios_main", environment: [:]) { [weak self] code, traceback in
            self?.engineEnded(code: Int(code), traceback: traceback)
        }
        waitForServer(generation: current)
    }

    /// Stops the engine (its tasks are kept in the database and resume after the next start).
    func stop(reason: String) {
        dispatchPrecondition(condition: .onQueue(.main))
        guard PythonEngine.isRunning() else { return }
        PythonEngine.postEvent("engine.stop", payload: JSON.string(reason))
    }

    /// Stops and starts again with the current settings.
    func restart(reason: String) {
        dispatchPrecondition(condition: .onQueue(.main))
        if PythonEngine.isRunning() {
            restartRequested = true
            restartReason = reason
            stop(reason: reason)
        } else {
            state = .stopped
            start()
        }
    }

    private func engineEnded(code: Int, traceback: String?) {
        dispatchPrecondition(condition: .onQueue(.main))
        baseURL = nil
        token = nil
        if restartRequested {
            restartRequested = false
            state = .stopped
            start()
            return
        }
        if code == 0 && traceback == nil {
            StartupRecord.update(engine: "stopped")
            setState(.stopped)
        } else {
            lastError = traceback ?? "engine exited with code \(code)"
            NSLog("[engine] ended with code %d: %@", code, lastError ?? "")
            StartupRecord.update(engine: "failed", error: lastError)
            setState(.failed)
        }
    }

    /// Polls for serve.token and checks /health, like WebUiActivity's start-up wait.
    private func waitForServer(generation current: Int) {
        DispatchQueue.global(qos: .userInitiated).async { [weak self] in
            // A build machine's Simulator takes 140 s or more to start the engine (a phone takes a
            // fraction of that), and longer while another Simulator runs.
            #if targetEnvironment(simulator)
            let deadline = Date().addingTimeInterval(480)
            #else
            let deadline = Date().addingTimeInterval(180)
            #endif
            while Date() < deadline {
                guard let self, self.generation == current, PythonEngine.isRunning() || self.state == .starting else { return }
                // Only the port this engine wrote after it bound it (the files are cleared before each
                // start): no guessed port, where another app could be listening and get the token.
                // (Android checks /mobile/identity because its engine is a separate service; this one
                // runs in the app's own process.)
                if let token = try? String(contentsOf: AppPaths.serveToken, encoding: .utf8)
                    .trimmingCharacters(in: .whitespacesAndNewlines), !token.isEmpty,
                   let port = (try? String(contentsOf: AppPaths.servePort, encoding: .utf8))
                    .flatMap({ Int($0.trimmingCharacters(in: .whitespacesAndNewlines)) }),
                   (1...65535).contains(port) {
                    let base = "http://127.0.0.1:\(port)"
                    if Self.healthy(base: base, token: token) {
                        DispatchQueue.main.async {
                            guard self.generation == current else { return }
                            self.baseURL = base
                            self.token = token
                            let seconds = Date().timeIntervalSince(self.startedAt)
                            StartupRecord.update(engine: "ready", extra: ["engine_seconds": Int(seconds)])
                            self.setState(.ready)
                        }
                        return
                    }
                }
                Thread.sleep(forTimeInterval: 0.25)
            }
            DispatchQueue.main.async {
                guard let self, self.generation == current, self.state == .starting else { return }
                self.lastError = UiText.of("引擎启动超时", "The engine took too long to start")
                StartupRecord.update(engine: "failed", error: "start-up timed out")
                self.setState(.failed)
            }
        }
    }

    // MARK: Back from another app

    private var backgroundSince: Date?

    func enteredBackground() {
        dispatchPrecondition(condition: .onQueue(.main))
        backgroundSince = Date()
    }

    /// iOS may take back the listening socket of an app it suspended (TN2277, "Networking and
    /// Multitasking"): the engine still runs but the page can no longer reach it. A connection
    /// refused twice in a row restarts the engine; a slow answer does not (a turn may be busy).
    func becameActive() {
        dispatchPrecondition(condition: .onQueue(.main))
        guard let since = backgroundSince else { return }
        backgroundSince = nil
        guard state == .ready, let base = baseURL, let token, Date().timeIntervalSince(since) > 20 else { return }
        let current = generation
        DispatchQueue.global(qos: .userInitiated).async { [weak self] in
            for attempt in 0..<2 {
                if attempt > 0 { Thread.sleep(forTimeInterval: 1.5) }
                guard Self.refused(base: base, token: token) else { return }
            }
            DispatchQueue.main.async {
                guard let self, self.generation == current, self.state == .ready else { return }
                self.restart(reason: "its port refused connections after the app came back")
            }
        }
    }

    private static func refused(base: String, token: String) -> Bool {
        guard let url = URL(string: "\(base)/health") else { return false }
        var request = URLRequest(url: url, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 4)
        request.setValue("Bearer \(token)", forHTTPHeaderField: "Authorization")
        do {
            _ = try HTTP.send(request)
            return false
        } catch let error as URLError {
            return error.code == .cannotConnectToHost || error.code == .networkConnectionLost
        } catch {
            return false
        }
    }

    private static func healthy(base: String, token: String) -> Bool {
        guard let url = URL(string: "\(base)/health") else { return false }
        var request = URLRequest(url: url, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 3)
        request.setValue("Bearer \(token)", forHTTPHeaderField: "Authorization")
        guard let result = try? HTTP.send(request) else { return false }
        return result.0 == 200
    }

    /// The console page with its token, as WebUiActivity loads it.
    var consoleURL: URL? {
        guard let baseURL, let token,
              let encoded = token.addingPercentEncoding(withAllowedCharacters: .urlQueryAllowed)
        else { return nil }
        return URL(string: "\(baseURL)/console?token=\(encoded)")
    }

    private func setState(_ state: State) {
        self.state = state
        NotificationCenter.default.post(name: Self.stateChanged, object: self)
    }

    // MARK: Native class for the engine

    static func register(_ registry: NativeRegistry) {
        registry.register("Engine", [
            "startInfo": { _ in
                [
                    "files_dir": AppPaths.filesDir.path,
                    "provider": ProviderSettings.load().engineJson(),
                ] as [String: Any]
            },
        ])
    }
}

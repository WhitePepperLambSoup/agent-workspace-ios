import LocalAuthentication
import UIKit

/// The app lock (Android: AppLock): when on, opening the app or coming back after `delay`
/// minutes in the background needs Face ID, Touch ID or the passcode. While locked, and in the app
/// switcher's snapshot, a cover hides the conversations.
final class AppLock: NSObject {
    static let shared = AppLock()

    private let defaults = UserDefaults.standard
    /// One cover per window (an iPad can show several); all go up and come down together.
    private var covers: [ObjectIdentifier: UIView] = [:]
    private let windows = NSHashTable<UIWindow>.weakObjects()
    private var backgroundSince: Date?
    private var unlocking = false
    private var lockedAtLaunch = false
    /// The lock's screen covers the app (main queue).
    var covered: Bool { !covers.isEmpty }

    var enabled: Bool { defaults.bool(forKey: "app_lock_enabled") }
    var delayMinutes: Int {
        defaults.object(forKey: "app_lock_delay_minutes") == nil ? 1 : defaults.integer(forKey: "app_lock_delay_minutes")
    }

    static func available() -> Bool {
        var error: NSError?
        return LAContext().canEvaluatePolicy(.deviceOwnerAuthentication, error: &error)
    }

    func state() -> [String: Any] {
        ["enabled": enabled, "available": Self.available(), "delay_minutes": delayMinutes]
    }

    /// Turning it on is confirmed with Face ID or the passcode first; `done` gets the new state.
    func set(enabled: Bool, delayMinutes: Int, done: @escaping ([String: Any]) -> Void) {
        let minutes = min(max(delayMinutes, 0), 60)
        guard enabled, !self.enabled else {
            defaults.set(enabled, forKey: "app_lock_enabled")
            defaults.set(minutes, forKey: "app_lock_delay_minutes")
            done(state())
            return
        }
        authenticate(reason: UiText.of("确认开启应用锁", "Confirm to turn on the app lock")) { [weak self] success in
            guard let self else { return }
            if success {
                self.defaults.set(true, forKey: "app_lock_enabled")
                self.defaults.set(minutes, forKey: "app_lock_delay_minutes")
                // Conversation titles leave Spotlight while the app is locked.
                SpotlightIndex.clear()
            }
            done(self.state())
        }
    }

    private func authenticate(reason: String, completion: @escaping (Bool) -> Void) {
        let context = LAContext()
        context.localizedFallbackTitle = UiText.of("输入密码", "Enter Passcode")
        context.evaluatePolicy(.deviceOwnerAuthentication, localizedReason: reason) { success, _ in
            DispatchQueue.main.async { completion(success) }
        }
    }

    // MARK: Scene life cycle (SceneDelegate)

    /// A new window: the first one at launch locks; a later one (an iPad's second window) is covered
    /// only while the others are.
    func attach(_ window: UIWindow) {
        windows.add(window)
        if covered {
            addCover(to: window)
        } else if enabled && !lockedAtLaunch {
            lockedAtLaunch = true
            lock()
        }
    }

    func detach(_ window: UIWindow) {
        covers.removeValue(forKey: ObjectIdentifier(window))?.removeFromSuperview()
        windows.remove(window)
    }

    /// Covers the screen for the app switcher's snapshot.
    func willResignActive() {
        if enabled && !covered { showCover() }
    }

    func didEnterBackground() {
        if backgroundSince == nil { backgroundSince = Date() }
    }

    func didBecomeActive() {
        defer { backgroundSince = nil }
        guard enabled else { removeCover(); return }
        let away = backgroundSince.map { Date().timeIntervalSince($0) } ?? 0
        if backgroundSince != nil && away >= Double(delayMinutes * 60) {
            lock()
        } else if !unlocking {
            removeCover()
        }
    }

    private func lock() {
        showCover()
        unlock()
    }

    @objc private func unlock() {
        guard !unlocking else { return }
        unlocking = true
        authenticate(reason: UiText.of("解锁 Agent Workspace", "Unlock Agent Workspace")) { [weak self] success in
            guard let self else { return }
            self.unlocking = false
            if success { self.removeCover() }
        }
    }

    private func showCover() {
        for window in windows.allObjects { addCover(to: window) }
    }

    private func addCover(to window: UIWindow) {
        guard covers[ObjectIdentifier(window)] == nil else { return }
        let view = UIView(frame: window.bounds)
        view.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        view.backgroundColor = UIColor(named: "LaunchBackground") ?? .systemBackground
        let title = UILabel()
        title.text = "Agent Workspace"
        title.font = .preferredFont(forTextStyle: .title2)
        let button = UIButton(type: .system)
        button.setTitle(UiText.of("解锁", "Unlock"), for: .normal)
        button.titleLabel?.font = .preferredFont(forTextStyle: .headline)
        button.addTarget(self, action: #selector(unlock), for: .touchUpInside)
        let stack = UIStackView(arrangedSubviews: [title, button])
        stack.axis = .vertical
        stack.alignment = .center
        stack.spacing = 20
        stack.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(stack)
        NSLayoutConstraint.activate([
            stack.centerXAnchor.constraint(equalTo: view.centerXAnchor),
            stack.centerYAnchor.constraint(equalTo: view.centerYAnchor),
        ])
        window.addSubview(view)
        covers[ObjectIdentifier(window)] = view
    }

    private func removeCover() {
        for view in covers.values { view.removeFromSuperview() }
        covers.removeAll()
    }
}

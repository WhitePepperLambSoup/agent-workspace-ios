import UIKit

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {
    func application(_ application: UIApplication,
                     didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        let registry = NativeRegistry.shared
        EmbeddedSecrets.register(registry)
        EngineController.register(registry)
        ClockCalendar.register(registry)
        TextToSpeech.register(registry)
        AudioTranscriber.register(registry)
        PersonalInfo.register(registry)
        SystemSettings.register(registry)
        DocumentBridge.register(registry)
        AgentBrowser.register(registry)
        DeviceLinkNotices.register(registry)
        ComputerDiscovery.register(registry)
        registry.install()
        // Receives notification taps from the first moment, a cold start from a notice included.
        _ = TaskMonitor.shared
        return true
    }

    func application(_ application: UIApplication, configurationForConnecting connectingSceneSession: UISceneSession,
                     options: UIScene.ConnectionOptions) -> UISceneConfiguration {
        UISceneConfiguration(name: "Default Configuration", sessionRole: connectingSceneSession.role)
    }
}

final class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }
        let window = UIWindow(windowScene: windowScene)
        window.rootViewController = MainViewController()
        window.makeKeyAndVisible()
        self.window = window
        AppLock.shared.attach(window)
        // Started by "Open in Agent Workspace" from another app's share sheet or Files.
        ShareInbox.shared.receive(connectionOptions.urlContexts)
    }

    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        ShareInbox.shared.receive(URLContexts)
    }

    func sceneWillResignActive(_ scene: UIScene) { AppLock.shared.willResignActive() }
    func sceneDidEnterBackground(_ scene: UIScene) { AppLock.shared.didEnterBackground() }
    func sceneDidBecomeActive(_ scene: UIScene) { AppLock.shared.didBecomeActive() }
}

import UIKit

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {
    func application(_ application: UIApplication,
                     didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        // Folders the user picked as workspaces, reachable again before the engine starts.
        WorkspaceFolders.restoreAccess()
        // Crash and exit reports from earlier runs arrive once this subscribes.
        ExitReports.shared.start()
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
        ScheduleNotices.register(registry)
        TriggerEvents.register(registry)
        WidgetData.register(registry)
        IosAlarms.register(registry)
        LocalModels.register(registry)
        ShortcutRunner.register(registry)
        PythonSandbox.register(registry)
        NotificationReply.registerCategory()
        registry.install()
        // Receives notification taps from the first moment, a cold start from a notice included.
        _ = TaskMonitor.shared
        QuickEntry.publish()
        // With the on-device model chosen, its engine starts now in the background (Metal compiles
        // its kernels as it starts), not when the first message is sent.
        LocalModels.prepareIfSelected()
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
        // Started from a widget or the Live Activity, or by "Open in Agent Workspace" from another
        // app's share sheet or Files.
        receive(connectionOptions.urlContexts)
        // Started from the app icon's long-press menu.
        if let item = connectionOptions.shortcutItem { QuickEntry.perform(item) }
    }

    func windowScene(_ windowScene: UIWindowScene, performActionFor shortcutItem: UIApplicationShortcutItem,
                     completionHandler: @escaping (Bool) -> Void) {
        completionHandler(QuickEntry.perform(shortcutItem))
    }

    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        receive(URLContexts)
    }

    private func receive(_ contexts: Set<UIOpenURLContext>) {
        let links = contexts.filter { $0.url.scheme == AgentLinks.scheme }
        for context in links { QuickEntry.openLink(context.url) }
        ShareInbox.shared.receive(contexts.subtracting(links))
    }

    func sceneWillResignActive(_ scene: UIScene) { AppLock.shared.willResignActive() }
    func sceneDidEnterBackground(_ scene: UIScene) {
        AppLock.shared.didEnterBackground()
        EngineController.shared.enteredBackground()
    }

    func sceneDidBecomeActive(_ scene: UIScene) {
        AppLock.shared.didBecomeActive()
        EngineController.shared.becameActive()
    }
}

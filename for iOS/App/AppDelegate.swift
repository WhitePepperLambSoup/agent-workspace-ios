import UIKit

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {
    func application(_ application: UIApplication,
                     didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        // Folders the user picked as workspaces, reachable again before the engine starts.
        WorkspaceFolders.restoreAccess()
        // Models and other things that can be fetched again stay out of iCloud backups.
        DispatchQueue.global(qos: .utility).async { BackupExclusion.apply() }
        // Crash and exit reports from earlier runs arrive once this subscribes.
        ExitReports.shared.start()
        // Tasks of a run iOS ended while the app was away go on in this one.
        EngineController.shared.takesUpTasks = RunRecord.shared.begin()
        // What runs when iOS gives the app time in the background has to be known by now.
        BackgroundRun.registerWakes()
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
        PhoneReminders.register(registry)
        HealthReader.register(registry)
        PhoneVision.register(registry)
        ShareInboxImages.register(registry)
        PhoneTranslation.register(registry)
        AppleModel.register(registry)
        LocalModels.register(registry)
        ShortcutRunner.register(registry)
        PythonSandbox.register(registry)
        ModelRelay.register(registry)
        AiConsent.register(registry)
        CloudSync.register(registry)
        TaskMonitor.register(registry)
        NotificationReply.registerCategory()
        registry.install()
        // Receives notification taps from the first moment, a cold start from a notice included.
        _ = TaskMonitor.shared
        // The watch app can wake the app in the background to ask something (WatchLink).
        WatchLink.shared.start()
        QuickEntry.publish()
        // Requests iOS went on with after an earlier run was ended.
        ModelRelay.shared.start()
        // With the on-device model chosen, its engine starts now in the background (Metal compiles
        // its kernels as it starts), not when the first message is sent.
        LocalModels.prepareIfSelected()
        // The app as a whole, not each window: on an iPad moving between two of its windows is
        // neither leaving the app (no lock cover) nor coming back to it (no engine check).
        let center = NotificationCenter.default
        center.addObserver(forName: UIApplication.willResignActiveNotification, object: nil, queue: .main) { _ in
            AppLock.shared.willResignActive()
        }
        center.addObserver(forName: UIApplication.didEnterBackgroundNotification, object: nil, queue: .main) { _ in
            AppLock.shared.didEnterBackground()
            EngineController.shared.enteredBackground()
            SpotlightIndex.refreshOnLeaving()
        }
        center.addObserver(forName: UIApplication.didBecomeActiveNotification, object: nil, queue: .main) { _ in
            AppLock.shared.didBecomeActive()
            EngineController.shared.becameActive()
            // What was shared to the app from other apps' share sheets meanwhile.
            ShareInbox.shared.takeHandoffs()
        }
        return true
    }

    /// iOS finished a request to the model while the app was stopped (ModelRelay).
    func application(_ application: UIApplication, handleEventsForBackgroundURLSession identifier: String,
                     completionHandler: @escaping () -> Void) {
        ModelRelay.shared.woken(identifier, done: completionHandler)
    }

    func application(_ application: UIApplication, configurationForConnecting connectingSceneSession: UISceneSession,
                     options: UIScene.ConnectionOptions) -> UISceneConfiguration {
        UISceneConfiguration(name: "Default Configuration", sessionRole: connectingSceneSession.role)
    }

    /// The menu bar (iPad) and the shortcut list shown while ⌘ is held.
    override func buildMenu(with builder: UIMenuBuilder) {
        super.buildMenu(with: builder)
        KeyCommands.build(builder)
    }
}

/// One window. An iPad shows several side by side; each has its own page on the one engine.
final class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    /// A conversation opened in a window of its own (MainViewController "在新窗口打开").
    static let conversationActivity = "io.github.whitepepperlambsoup.agentworkspace.conversation"

    /// Opens `sessionId` in a new window (iPad); false where the app shows one window only.
    @discardableResult
    static func openInNewWindow(_ sessionId: String) -> Bool {
        guard UIApplication.shared.supportsMultipleScenes else { return false }
        let activity = NSUserActivity(activityType: conversationActivity)
        activity.userInfo = ["session_id": sessionId]
        activity.targetContentIdentifier = sessionId
        UIApplication.shared.requestSceneSessionActivation(nil, userActivity: activity, options: nil) { error in
            NSLog("[scene] a new window was not opened: %@", error.localizedDescription)
        }
        return true
    }

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }
        let window = UIWindow(windowScene: windowScene)
        let main = MainViewController()
        let activity = connectionOptions.userActivities.first { $0.activityType == Self.conversationActivity }
        if let sessionId = activity?.userInfo?["session_id"] as? String, !sessionId.isEmpty {
            main.initialSession = String(sessionId.prefix(128))
        }
        // Started from a conversation in Spotlight search.
        if let sessionId = connectionOptions.userActivities.lazy.compactMap(SpotlightIndex.sessionId).first {
            main.initialSession = sessionId
        }
        window.rootViewController = main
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

    /// A conversation tapped in Spotlight search while the app was running.
    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
        guard let sessionId = SpotlightIndex.sessionId(from: userActivity) else { return }
        NotificationCenter.default.post(name: .openSessionRequested, object: nil, userInfo: ["session_id": sessionId])
    }

    private func receive(_ contexts: Set<UIOpenURLContext>) {
        let links = contexts.filter { $0.url.scheme == AgentLinks.scheme }
        for context in links { QuickEntry.openLink(context.url) }
        ShareInbox.shared.receive(contexts.subtracting(links))
    }

    func sceneDidDisconnect(_ scene: UIScene) {
        if let window { AppLock.shared.detach(window) }
    }
}

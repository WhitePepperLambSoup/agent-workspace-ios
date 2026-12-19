import UIKit
import VisionKit

/// The bridge methods, grouped as in Android's NativeJsBridge.
extension WebBridge {
    func registerMethods() {
        registerPageMethods()
        registerProviderMethods()
        registerEngineMethods()
        registerDeviceMethods()
        registerFileMethods()
        registerNotificationMethods()
        registerCalendarMethods()
        registerPersonalMethods()
        registerVoiceMethods()
        registerAppLockMethods()
        registerBackupMethods()
        registerSupportMethods()
        registerDeviceLinkMethods()
        registerShareInboxMethods()
        registerLocalModelMethods()
    }

    // MARK: On-device model (Android: LocalModelControlProvider, selectLocalModel)

    private func registerLocalModelMethods() {
        register("getLocalModelDeviceStatus") { args in LocalModelControl.call("status", args.optionalString(0) ?? "{}") }
        register("startLocalModelBenchmark") { args in LocalModelControl.call("start", args.optionalString(0) ?? "{}") }
        register("cancelLocalModelBenchmark") { _ in LocalModelControl.call("cancel") }
        // "auto", "gpu" or "cpu" for the on-device model; applies to its next generation.
        register("setLocalModelAccelerator") { args in
            LocalModelControl.call("set_accelerator", JSON.string(["mode": args.optionalString(0) ?? ""]))
        }
        register("retryLocalModelGpu") { _ in LocalModelControl.call("retry_gpu") }
        register("getGpuReport") { _ in LocalModelControl.call("gpu_report") }
        register("selectLocalModel") { args in
            let modelId = args.optionalString(0) ?? ""
            guard LocalModelCatalog.ids.contains(modelId) else {
                return JSON.failure(UiText.of("未知本机模型", "Unknown on-device model"))
            }
            return Self.changeProvider(requireLocalEngine: true) { try ProviderSettings.selectLocalModel(modelId) }
        }
        register("restorePreviousProvider") { _ in
            Self.changeProvider { try ProviderSettings.restorePreviousProvider() }
        }
    }

    // MARK: Device connections (pairing code, files for a computer, computers nearby)

    private func registerDeviceLinkMethods() {
        let link = DeviceLinkPickers.shared
        register("scanPairingQr") { args in link.scanPairingQr(camera: args.bool(0)) }
        register("pickForComputer") { args in try link.pickForComputer(String(args.string(0).prefix(10))) }
        register("discardComputerFiles") { args in ComputerSend.discard(try args.string(0)) }
        register("discoverComputers") { _ in link.discoverComputers() }
    }

    // MARK: Attachment inbox (files from other apps, the message box's pickers, voice notes)

    private func registerShareInboxMethods() {
        // The quick-task widget shows the composer's quick tasks.
        register("setWidgetQuickTasks") { args in WidgetData.quickTasks(try args.string(0)) }
        let inbox = ShareInbox.shared
        register("getShareInbox") { _ in inbox.snapshot() }
        register("confirmShareInbox") { args in inbox.confirm(try args.string(0)) }
        register("discardShareInbox") { args in inbox.discard(try args.string(0)) }
        register("ackShareInbox") { args in inbox.acknowledge(try args.string(0)) }
        register("pickShareInboxFiles") { _ in inbox.pick("files") }
        register("pickShareInboxPhotos") { _ in inbox.pick("photos") }
        register("captureShareInboxPhoto") { _ in inbox.pick("camera") }
        if VNDocumentCameraViewController.isSupported {
            register("scanShareInboxDocument") { _ in inbox.pick("scan") }
        }
        register("startVoiceNote") { _ in
            DispatchQueue.main.async { inbox.startVoiceNote() }
            return nil
        }

        // Workspaces the Files app can see.
        register("recommendedWorkspaceFolder") { args in WorkspaceFolders.recommended(args.optionalString(0) ?? "") }
        register("openWorkspaceBrowser") { args in WorkspaceFolders.open(try args.string(0)) }
        register("pickWorkspaceFolder") { [weak self] _ in
            DispatchQueue.main.async {
                guard let main = self?.controller else { return }
                WorkspaceFolders.pick(from: main)
            }
            return JSON.ok()
        }
    }

    // MARK: Model settings, diagnostics, updates, share codes

    private func registerSupportMethods() {
        /// Runs `action` with the screen on the main queue.
        func withMain(_ action: @escaping (MainViewController) -> Void) {
            DispatchQueue.main.async { [weak self] in
                guard let main = self?.controller else { return }
                action(main)
            }
        }
        register("openSettings") { _ in withMain { ProviderSettingsController.present(from: $0) }; return nil }
        register("openAppSettings") { _ in
            DispatchQueue.main.async {
                if let url = URL(string: UIApplication.openSettingsURLString) { UIApplication.shared.open(url) }
            }
            return nil
        }
        register("getEngineStatus") { _ in
            DispatchQueue.main.sync { Diagnostics.engineStatus() }
        }
        register("shareDiagnostics") { _ in withMain { Diagnostics.share(from: $0) }; return JSON.ok() }
        register("exportDiagnostics") { _ in withMain { Diagnostics.export(from: $0) }; return JSON.ok() }
        // 打开浏览器 and 运行自检 on 设备与工具 (ios-bridge.js adds the buttons).
        register("openAgentBrowser") { _ in AgentBrowser.shared.openForUser(); return JSON.ok() }
        // The conversation open in the page: the watch lists it first and new ones go to its workspace.
        register("noteConversation") { args in WatchLink.openConversation = try args.string(0); return nil }
        register("startSelfCheck") { _ in NativeSelfCheck.start() }
        register("getSelfCheckStatus") { _ in NativeSelfCheck.status() }
        register("getUpdateSettings") { _ in UpdateCheck.statusJson() }
        register("setAutoUpdateCheck") { args in UpdateCheck.autoCheck = args.bool(0); return nil }
        register("checkForUpdates") { _ in withMain { UpdateCheck.check(from: $0, userAsked: true) }; return nil }
        // 隐私 on 关于与更新: the AI services the user agreed to, and taking an agreement back; the
        // engine reads the file before every request, so it counts from the next one.
        register("getAiConsents") { _ in AiConsent.listing() }
        register("withdrawAiConsent") { args in
            AiConsent.withdraw(try args.string(0))
            return AiConsent.listing()
        }
        // iCloud 同步 on 备份与恢复: conversations kept the same on the user's iPhone and iPad.
        register("getCloudSync") { _ in CloudSync.shared.pageStatus() }
        register("setCloudSync") { args in CloudSync.shared.setEnabled(args.bool(0)) }
        register("shareIdentity") { _ in ShareSignature.identity() }
        register("signShareCode") { args in ShareSignature.sign(try args.string(0)) }
        register("verifyShareCode") { args in
            let text = try args.string(0)
            let signature = String(try args.string(1).prefix(400))
            let key = String(try args.string(2).prefix(400))
            return JSON.string(["valid": ShareSignature.verify(text, signature: signature, publicKey: key),
                                "fingerprint": ShareSignature.fingerprint(key)])
        }
    }

    // MARK: Task notifications

    private func registerNotificationMethods() {
        register("getNotificationSettings") { _ in
            JSON.string(["enabled": TaskMonitor.notificationsEnabled, "permission_granted": TaskMonitor.permissionGranted()])
        }
        register("setTaskNotificationsEnabled") { [weak self] args in
            let enabled = args.bool(0)
            TaskMonitor.notificationsEnabled = enabled
            if enabled {
                TaskMonitor.requestPermission { _ in
                    self?.controller?.dispatchPageEvent("agent-notification-settings-changed", detail: [String: Any]())
                }
            } else {
                TaskMonitor.cancelAll()
            }
            return nil
        }
        register("openNotificationSettings") { [weak self] _ in
            self?.onMain {
                let address = UIApplication.openNotificationSettingsURLString
                if let url = URL(string: address) { UIApplication.shared.open(url) }
            }
            return nil
        }
    }

    // MARK: Calendar

    private func registerCalendarMethods() {
        register("getCalendarAccess") { _ in JSON.string(ClockCalendar.access()) }
        register("requestCalendarAccess") { [weak self] _ in
            ClockCalendar.requestAccess {
                self?.controller?.dispatchPageEvent("agent-calendar-access-changed", detail: ClockCalendar.access())
            }
            return nil
        }
    }

    // MARK: Voice input and the calendar card

    private func registerVoiceMethods() {
        // The language voice input listens in (picked in its sheet, else the app's or the system's):
        // the page asks for Chinese coding words and the script to tidy into by it.
        register("speechLanguage") { _ in SpeechLanguage.current() }
        register("requestVoiceInput") { [weak self] args in
            // The page may pass its options (phrases to expect, when listening ends) as JSON.
            let options = VoiceOptions.parse(args.optionalString(0))
            DispatchQueue.main.async {
                guard let main = self?.controller else { return }
                VoiceInputController.present(from: main, options: options)
            }
            return nil
        }
        // An event card's "add to calendar": the new-event screen filled in; the user saves it.
        register("addCalendarEvent") { [weak self] args in
            guard let event = JSON.object(try args.string(0)) else { return JSON.failure("invalid event") }
            DispatchQueue.main.async {
                guard let main = self?.controller else { return }
                EventEditor.present(event, from: main)
            }
            return JSON.ok()
        }
    }

    // MARK: Backup and restore

    private func registerBackupMethods() {
        let backups = BackupController.shared
        register("createBackup") { args in backups.create(web: try args.string(0), passphrase: "") }
        register("createLockedBackup") { args in backups.create(web: try args.string(0), passphrase: try args.string(1)) }
        register("restoreBackup") { _ in backups.restore() }
        register("restoreBackupPassphrase") { args in backups.restoreWithPassphrase(try args.string(0)) }
    }

    // MARK: App lock

    private func registerAppLockMethods() {
        register("getAppLock") { _ in JSON.string(AppLock.shared.state()) }
        register("setAppLock") { [weak self] args in
            let enabled = args.bool(0)
            let minutes = args.int(1, default: 1)
            DispatchQueue.main.async {
                AppLock.shared.set(enabled: enabled, delayMinutes: minutes) { state in
                    self?.controller?.dispatchPageEvent("agent-app-lock-changed", detail: state)
                }
            }
            return nil
        }
    }

    // MARK: Contacts and location (Settings → Device & tools)

    private func registerPersonalMethods() {
        register("getPersonalAccess") { _ in JSON.string(PersonalInfo.access()) }
        register("requestPersonalAccess") { [weak self] args in
            PersonalInfo.requestAccess(try args.string(0)) {
                self?.controller?.dispatchPageEvent("agent-personal-access-changed", detail: PersonalInfo.access())
            }
            return nil
        }
    }

    // MARK: Workspace files

    private func registerFileMethods() {
        register("workspaceFileAction") { [weak self] args in
            guard let self else { return JSON.failure("The app is closing") }
            return self.files.queue(try args.string(0))
        }
    }

    // MARK: Page storage and language

    private func registerPageMethods() {
        let storageFile = AppPaths.file("page-storage.json")
        register("pageStorage") { _ in
            (try? String(contentsOf: storageFile, encoding: .utf8)) ?? ""
        }
        register("savePageStorage") { args in
            let snapshot = try args.string(0)
            guard snapshot.utf8.count <= 4 * 1024 * 1024 else { return JSON.failure("too large") }
            guard let object = JSON.object(snapshot), object["items"] is [String: Any] else { return JSON.failure("invalid") }
            do {
                try AppPaths.writeAtomically(Data(snapshot.utf8), to: storageFile)
                return JSON.ok()
            } catch {
                return JSON.failure(error.localizedDescription)
            }
        }
        register("setUiLanguage") { args in
            UiText.preference = (try? args.string(0)) ?? "auto"
            DispatchQueue.main.async { QuickEntry.publish() }
            return nil
        }
        // Only where the app can show several windows (an iPad): the conversation menu then offers it.
        if UIApplication.shared.supportsMultipleScenes {
            register("openInNewWindow") { [weak self] args in
                let sessionId = try args.string(0)
                guard !sessionId.isEmpty, sessionId.count <= 128 else { return false }
                return self?.onMain { SceneDelegate.openInNewWindow(sessionId) } ?? false
            }
        }
    }

    // MARK: Provider and model settings

    private func registerProviderMethods() {
        let state = ProviderTaskState()

        register("getProviderSettings") { _ in
            let settings = ProviderSettings.load()
            return JSON.string(settings.publicJson(catalog: ProviderCatalog.cached(settings.protocolName, settings.baseUrl)))
        }
        register("refreshProviderModels") { _ in
            guard state.begin(\.models, as: "fetching") else { return JSON.string(state.models) }
            let current = ProviderSettings.load()
            DispatchQueue.global(qos: .userInitiated).async {
                do {
                    let models = try ProviderCatalog.fetch(current.protocolName, current.baseUrl, apiKey: nil, allowLanHttp: current.allowLanHttp)
                    state.finish(\.models, ["ok": true, "state": "done", "count": models.count])
                } catch {
                    state.finish(\.models, ["ok": false, "state": "error", "error": error.localizedDescription])
                }
            }
            return JSON.ok(["state": "fetching"])
        }
        register("getProviderModelsStatus") { _ in JSON.string(state.snapshot(\.models)) }

        register("saveQuickProvider") { args in
            guard let request = JSON.object(try args.string(0)) else { return JSON.failure("无效请求") }
            let baseUrl = ProviderSettings.trimmed(request.string("base_url") ?? "")
            guard let preset = ProviderSettings.presets.first(where: {
                $0.protocolName == request.string("protocol") && $0.baseUrl.map(ProviderSettings.trimmed) == baseUrl
            }) else { return JSON.failure("未知服务商") }
            let key = (request.string("api_key") ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
            guard !key.isEmpty, key.count <= 512, !key.contains(where: \.isWhitespace) else {
                return JSON.failure(UiText.of("请粘贴完整的 API 密钥", "Paste the whole API key"))
            }
            guard state.begin(\.quick, as: "checking") else { return JSON.string(state.quick) }
            let wanted = request.string("model")
            DispatchQueue.global(qos: .userInitiated).async {
                do {
                    let listed = try ProviderCatalog.fetch(preset.protocolName, baseUrl, apiKey: key, allowLanHttp: false).map(\.id)
                    let model = wanted.flatMap { listed.contains($0) ? $0 : nil }
                        ?? preset.models.first(where: { listed.contains($0) }) ?? preset.models.first ?? listed[0]
                    try ProviderChange.applyWithRestart {
                        try ProviderSettings.save(protocolName: preset.protocolName, baseUrl: baseUrl, model: model,
                                                  newApiKey: key, deleteApiKey: false, reasoningEffort: "auto")
                    }
                    state.finish(\.quick, ["ok": true, "state": "saved", "model": model])
                } catch {
                    state.finish(\.quick, ["ok": false, "state": "error", "error": error.localizedDescription])
                }
            }
            return JSON.ok(["state": "checking"])
        }
        register("getQuickProviderStatus") { _ in JSON.string(state.snapshot(\.quick)) }

        register("applyRuntimeSettings") { args in
            let settingsJson = try args.string(0)
            let current = ProviderSettings.load()
            if let update = JSON.object(settingsJson), !update.isEmpty,
               Set(update.keys).isSubset(of: ["model", "reasoning_effort", "autonomy", "context_summary_enabled"]),
               update["autonomy"] == nil || update.string("autonomy") == current.autonomy {
                let model = (update.string("model") ?? current.model).trimmingCharacters(in: .whitespaces)
                if !model.isEmpty, model.count <= 256 {
                    do {
                        if try ProviderChange.applyWithoutRestart(
                            protocolName: current.protocolName, baseUrl: current.baseUrl, model: model,
                            reasoningEffort: update.string("reasoning_effort") ?? current.reasoningEffort,
                            contextSummaryEnabled: update.bool("context_summary_enabled"), allowLanHttp: current.allowLanHttp) {
                            return JSON.ok(["restarting": false])
                        }
                    } catch {
                        return JSON.failure(error.localizedDescription)
                    }
                }
            }
            return Self.changeProvider { _ = try ProviderSettings.applyRuntimeSettings(settingsJson) }
        }

        register("getProviderProfiles") { _ in ProviderProfiles.snapshot() }
        register("saveProviderProfile") { args in
            do { return try ProviderProfiles.saveCurrent(try args.string(0)) } catch { return JSON.failure(error.localizedDescription) }
        }
        register("deleteProviderProfile") { args in ProviderProfiles.delete(try args.string(0)) }
        register("switchProviderProfile") { args in
            let profile: [String: Any]
            do { profile = try ProviderProfiles.get(try args.string(0)) } catch { return JSON.failure(error.localizedDescription) }
            let protocolName = profile.string("protocol") ?? ""
            let baseUrl = profile.string("base_url") ?? ""
            let model = profile.string("model") ?? ""
            let effort = profile.string("reasoning_effort") ?? "auto"
            let lanHttp = profile.bool("allow_lan_http") ?? false
            do {
                if try ProviderChange.applyWithoutRestart(protocolName: protocolName, baseUrl: baseUrl, model: model,
                                                          reasoningEffort: effort, allowLanHttp: lanHttp) {
                    return JSON.ok(["restarting": false])
                }
            } catch {
                return JSON.failure(error.localizedDescription)
            }
            return Self.changeProvider {
                let supported = ProviderSettings.reasoningEfforts(protocolName, baseUrl, model)
                try ProviderSettings.save(protocolName: protocolName, baseUrl: baseUrl, model: model, newApiKey: nil,
                                          deleteApiKey: false, reasoningEffort: supported.contains(effort) ? effort : "auto",
                                          allowLanHttp: lanHttp)
            }
        }
    }

    private static func changeProvider(requireLocalEngine: Bool = false, _ save: () throws -> Void) -> String {
        do {
            try ProviderChange.applyWithRestart(requireLocalEngine: requireLocalEngine, save: save)
            return JSON.ok(["restarting": true])
        } catch {
            return JSON.failure(error.localizedDescription)
        }
    }

    // MARK: Engine

    private func registerEngineMethods() {
        register("ensureEngineRunning") { [weak self] _ in
            self?.onMain {
                let engine = EngineController.shared
                if engine.state == .stopped || engine.state == .failed { engine.start() }
            }
            return nil
        }
        register("restartEngine") { [weak self] _ in
            self?.onMain { EngineController.shared.restart(reason: "the user restarted the engine") }
            return nil
        }
        register("reconnectEngine") { [weak self] _ in
            self?.onMain { self?.controller?.reconnect() }
            return nil
        }
        register("stopEngine") { [weak self] _ in
            self?.onMain { EngineController.shared.stop(reason: "the user stopped the engine") }
            return nil
        }
    }

    // MARK: Device

    private func registerDeviceMethods() {
        register("vibrate") { [weak self] args in
            let milliseconds = args.int(0, default: 20)
            self?.onMain {
                let style: UIImpactFeedbackGenerator.FeedbackStyle = milliseconds >= 60 ? .medium : .light
                UIImpactFeedbackGenerator(style: style).impactOccurred()
            }
            return nil
        }
        register("copyToClipboard") { [weak self] args in
            let text = (try? args.string(0)) ?? ""
            self?.onMain {
                UIPasteboard.general.string = text
                self?.controller?.showToast(UiText.of("已复制到剪贴板", "Copied to clipboard"))
            }
            return nil
        }
        register("readClipboardText") { [weak self] _ in
            let text = self?.onMain { UIPasteboard.general.string ?? "" } ?? ""
            return JSON.ok(["text": String(text.prefix(100_000))])
        }
        register("showToast") { [weak self] args in
            let text = (try? args.string(0)) ?? ""
            self?.onMain { self?.controller?.showToast(text) }
            return nil
        }
        register("shareText") { [weak self] args in
            let title = args.optionalString(0) ?? ""
            let content = args.optionalString(1) ?? ""
            self?.onMain { self?.controller?.share(items: [content], subject: title) }
            return nil
        }
        register("openExternal") { [weak self] args in
            let text = (try? args.string(0)) ?? ""
            guard let url = URL(string: text), let scheme = url.scheme?.lowercased(), scheme == "http" || scheme == "https" else {
                self?.onMain { self?.controller?.showToast(UiText.of("拒绝打开不受支持的链接协议", "This link type cannot be opened")) }
                return nil
            }
            self?.onMain { UIApplication.shared.open(url) }
            return nil
        }
        register("openMap") { [weak self] args in
            let query = String(((try? args.string(0)) ?? "").prefix(300))
            guard let encoded = query.addingPercentEncoding(withAllowedCharacters: .urlQueryAllowed),
                  let url = URL(string: "https://maps.apple.com/?q=\(encoded)")
            else { return JSON.failure("invalid address") }
            self?.onMain { UIApplication.shared.open(url) }
            return JSON.ok()
        }
        register("dialNumber") { [weak self] args in
            let cleaned = ((try? args.string(0)) ?? "").trimmingCharacters(in: .whitespaces)
            guard cleaned.range(of: #"^\+?[0-9][0-9 -]{2,19}$"#, options: .regularExpression) != nil else {
                return JSON.failure(UiText.of("这不是电话号码", "This is not a phone number"))
            }
            let digits = cleaned.filter { $0.isNumber || $0 == "+" }
            guard let url = URL(string: "tel:\(digits)") else { return JSON.failure("invalid number") }
            let opened = self?.onMain { () -> Bool in
                guard UIApplication.shared.canOpenURL(url) else { return false }
                UIApplication.shared.open(url)
                return true
            } ?? false
            return opened ? JSON.ok() : JSON.failure(UiText.of("这台设备不能打电话", "This device cannot make calls"))
        }
        register("isScreenReaderOn") { [weak self] _ in
            self?.onMain { UIAccessibility.isVoiceOverRunning } ?? false
        }
        register("getBatteryLevel") { [weak self] _ in
            self?.onMain { () -> Int in
                UIDevice.current.isBatteryMonitoringEnabled = true
                let level = UIDevice.current.batteryLevel
                return level < 0 ? -1 : Int((level * 100).rounded())
            } ?? -1
        }
        register("setSystemBarsAppearance") { [weak self] args in
            let dark = args.bool(0)
            let color = args.optionalString(1) ?? ""
            guard color.range(of: "^#[0-9a-fA-F]{6}$", options: .regularExpression) != nil else { return nil }
            self?.onMain { self?.controller?.setBarsAppearance(dark: dark, color: color) }
            return nil
        }
        register("setKeepScreenOn") { [weak self] args in
            let enabled = args.bool(0)
            self?.onMain { UIApplication.shared.isIdleTimerDisabled = enabled }
            return nil
        }
    }
}

/// The background state of the model list read and the first-use key check, polled by the page.
final class ProviderTaskState {
    private let lock = NSLock()
    var models: [String: Any] = ["ok": true, "state": "idle"]
    var quick: [String: Any] = ["ok": true, "state": "idle"]

    /// Marks a job as running; false (and nothing changed) when one is already running.
    func begin(_ field: ReferenceWritableKeyPath<ProviderTaskState, [String: Any]>, as running: String) -> Bool {
        lock.lock()
        defer { lock.unlock() }
        if self[keyPath: field]["state"] as? String == running { return false }
        self[keyPath: field] = ["ok": true, "state": running]
        return true
    }

    func finish(_ field: ReferenceWritableKeyPath<ProviderTaskState, [String: Any]>, _ value: [String: Any]) {
        lock.lock()
        self[keyPath: field] = value
        lock.unlock()
    }

    func snapshot(_ field: KeyPath<ProviderTaskState, [String: Any]>) -> [String: Any] {
        lock.lock()
        defer { lock.unlock() }
        return self[keyPath: field]
    }
}

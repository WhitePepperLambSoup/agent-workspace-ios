import UIKit

/// The CI start check's page walk (launched with --smoke-walk): after the page is ready it opens
/// the menu and a few settings pages one by one and writes each step's name to
/// diagnostics/walk.txt, where scripts/smoke_simulator.sh takes a screenshot of it. The script
/// writes the name back to diagnostics/walk-shot.txt once it has the picture, and the walk waits
/// for that: on a busy CI simulator a fixed pause gave pictures of the next page, or none.
/// On 设备与工具 it presses 运行自检 (NativeSelfCheck), and last it shows that check's results.
enum SmokeWalk {
    private static var shotFile: URL { AppPaths.diagnosticsDir.appendingPathComponent("walk-shot.txt") }

    private static let steps: [(name: String, script: String)] = {
        let scroll = "document.getElementById('settingsScrollBody').scrollTop += 1200"
        func page(_ button: String) -> String {
            "window.AgentMobileUi.setSettingsPage('home'); document.getElementById('\(button)').click()"
        }
        return [
            // The first-use model sheet is open on a fresh install.
            ("menu", "document.getElementById('btnSetupClose')?.click(); window.AgentMobileUi.openMenu()"),
            ("menu-2", scroll),
            ("doctor", page("btnDoctorPage") + "; document.getElementById('btnSelfCheck').click()"),
            ("doctor-2", scroll),
            ("doctor-3", scroll),
            ("doctor-4", scroll),
            ("appearance", page("btnAppearancePage")),
            ("appearance-2", scroll),
            ("notifications", page("btnNotificationsPage")),
            ("backup", page("btnBackupPage")),
            ("about", page("btnAboutPage")),
        ]
    }()

    /// The layout walk (--layout-walk, scripts/layout_shots.sh) on an iPad and an iPhone Duo: a few
    /// pages at a wide size, then what size the window was, in diagnostics/layout.json.
    private static let layoutSteps: [(name: String, script: String)] = {
        func page(_ button: String) -> String {
            "window.AgentMobileUi.openMenu(); window.AgentMobileUi.setSettingsPage('home'); document.getElementById('\(button)').click()"
        }
        return [
            ("home", "document.getElementById('btnSetupClose')?.click()"),
            ("composer", "var box = document.getElementById('promptInput'); if (box) { box.value = '帮我把这周的会议整理成表格'; box.dispatchEvent(new Event('input')); }"),
            ("menu", "window.AgentMobileUi.openMenu()"),
            ("appearance", page("btnAppearancePage")),
            ("doctor", page("btnDoctorPage")),
        ]
    }()

    static var isLayoutWalk: Bool { ProcessInfo.processInfo.arguments.contains("--layout-walk") }

    static func runIfRequested(_ main: MainViewController) {
        guard ProcessInfo.processInfo.arguments.contains("--smoke-walk") else { return }
        // The start check's own screenshot of the first screen comes first; then it writes "watching".
        DispatchQueue.main.asyncAfter(deadline: .now() + 8) {
            if isLayoutWalk {
                afterShot(of: "watching", limit: 180) { layoutStep(0, main) }
                return
            }
            #if DEBUG
            if ProcessInfo.processInfo.arguments.contains("--store-walk") {
                afterShot(of: "watching", limit: 180) { startStoreWalk(main) }
                return
            }
            #endif
            recordBrokenPipe()
            recordGlass(main)
            afterShot(of: "watching", limit: 180) { step(0, main) }
        }
    }

    private static func layoutStep(_ index: Int, _ main: MainViewController) {
        guard index < layoutSteps.count else {
            recordLayout(main) { mark("done") }
            return
        }
        let step = layoutSteps[index]
        main.evaluate("try { \(step.script); true } catch (e) { String(e) }") { value in
            if let problem = value as? String { NSLog("[layout] %@: %@", step.name, problem) }
            DispatchQueue.main.asyncAfter(deadline: .now() + 3) {
                recordInsets(main, step: step.name) {
                    saveWindowPicture(main, name: step.name)
                    mark(step.name)
                    afterShot(of: step.name, limit: 30) {
                        DispatchQueue.main.asyncAfter(deadline: .now() + 0.5) { layoutStep(index + 1, main) }
                    }
                }
            }
        }
    }

    #if DEBUG
    /// The App Store screenshots (--store-walk, scripts/store_shots.sh): runs the steps of
    /// store/shots/walk.js, which the script put in diagnostics/store-walk.js, and marks each one
    /// for its picture. What the page said after each step goes to diagnostics/store-walk.txt.
    private static func startStoreWalk(_ main: MainViewController) {
        guard let script = try? String(contentsOf: AppPaths.diagnosticsDir.appendingPathComponent("store-walk.js"), encoding: .utf8)
        else {
            noteStoreStep("no store-walk.js")
            mark("done")
            return
        }
        main.evaluate(script) { value in
            guard let names = (value as? String).flatMap({ JSON.parse($0) }) as? [String] else {
                noteStoreStep("the walk did not load: \(value ?? "no answer")")
                mark("done")
                return
            }
            storeStep(0, names, main)
        }
    }

    private static func storeStep(_ index: Int, _ names: [String], _ main: MainViewController) {
        guard index < names.count else {
            mark("done")
            return
        }
        main.evaluate("AwStoreWalk.run(\(index)); AwStoreWalk.limit(\(index))") { value in
            let deadline = Date().addingTimeInterval((value as? NSNumber)?.doubleValue ?? 60)
            func poll() {
                main.evaluate("AwStoreWalk.ready(\(index))") { value in
                    let ready = (value as? NSNumber)?.boolValue ?? false
                    guard ready || Date() > deadline else {
                        DispatchQueue.main.asyncAfter(deadline: .now() + 1, execute: poll)
                        return
                    }
                    DispatchQueue.main.asyncAfter(deadline: .now() + 2) {
                        main.evaluate("AwStoreWalk.then(\(index)); AwStoreWalk.state()") { value in
                            noteStoreStep("\(names[index]) \(ready ? "ready" : "NOT READY") \(value as? String ?? "")")
                            DispatchQueue.main.asyncAfter(deadline: .now() + 3) {
                                mark(names[index])
                                // The script tries three times; moving on sooner would put the next page in this picture.
                                afterShot(of: names[index], limit: 240) {
                                    DispatchQueue.main.asyncAfter(deadline: .now() + 0.5) { storeStep(index + 1, names, main) }
                                }
                            }
                        }
                    }
                }
            }
            poll()
        }
    }

    private static func noteStoreStep(_ line: String) {
        let file = AppPaths.diagnosticsDir.appendingPathComponent("store-walk.txt")
        let before = (try? String(contentsOf: file, encoding: .utf8)) ?? ""
        try? Data((before + line + "\n").utf8).write(to: file, options: .atomic)
    }
    #endif

    private static var insetRecords: [[String: Any]] = []

    /// The safe area at each layout step, native and as the page reads it (env()), and the
    /// padding #appShell got from it, in diagnostics/layout-steps.json. On the iPhone Duo's outer
    /// screen the settings sheet kept 84 pt clear on the right while the conversation above it
    /// used the whole width.
    private static func recordInsets(_ main: MainViewController, step: String, then next: @escaping () -> Void) {
        let insets = main.view.safeAreaInsets
        let script = """
        (function () {
          var probe = document.createElement("div");
          probe.style.cssText = "position:fixed;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)";
          document.body.appendChild(probe);
          var style = getComputedStyle(probe);
          var shell = document.getElementById("appShell");
          var sheet = document.getElementById("settingsSheet");
          var result = { env: [style.paddingTop, style.paddingRight, style.paddingBottom, style.paddingLeft].map(parseFloat),
            shell_padding_right: shell ? parseFloat(getComputedStyle(shell).paddingRight) : null,
            sheet_padding_right: sheet ? parseFloat(getComputedStyle(sheet).paddingRight) : null,
            inner_width: window.innerWidth };
          probe.remove();
          return JSON.stringify(result);
        })()
        """
        main.evaluate(script) { value in
            insetRecords.append([
                "step": step,
                "native": [insets.top, insets.left, insets.bottom, insets.right].map { Double($0) },
                "page": (value as? String).flatMap { JSON.object($0) } ?? NSNull(),
            ])
            try? Data(JSON.string(insetRecords).utf8)
                .write(to: AppPaths.diagnosticsDir.appendingPathComponent("layout-steps.json"), options: .atomic)
            next()
        }
    }

    /// A picture of the app's own window, in diagnostics/layout-<name>.png. The script's
    /// `simctl io screenshot` ran out of time on every try on the iPhone Duo, so the walk keeps
    /// one of its own as well.
    private static func saveWindowPicture(_ main: MainViewController, name: String) {
        guard let window = main.view.window else { return }
        let picture = UIGraphicsImageRenderer(bounds: window.bounds).pngData { _ in
            _ = window.drawHierarchy(in: window.bounds, afterScreenUpdates: true)
        }
        try? picture.write(to: AppPaths.diagnosticsDir.appendingPathComponent("layout-\(name).png"), options: .atomic)
    }

    /// The window and the page as laid out: size classes, safe areas, the page's own width and
    /// which layout it chose, and the fold if the device reports one (MainViewController.foldInfo).
    private static func recordLayout(_ main: MainViewController, then next: @escaping () -> Void) {
        let view = main.view!
        let scene = view.window?.windowScene
        let orientation: String = {
            switch scene?.effectiveGeometry.interfaceOrientation ?? .unknown {
            case .portrait: return "portrait"
            case .portraitUpsideDown: return "portrait upside down"
            case .landscapeLeft: return "landscape left"
            case .landscapeRight: return "landscape right"
            default: return "unknown"
            }
        }()
        let native: [String: Any] = [
            "window": ["width": view.bounds.width, "height": view.bounds.height],
            "screen": ["width": scene?.screen.bounds.width ?? 0, "height": scene?.screen.bounds.height ?? 0],
            "screen_pixels": ["width": scene?.screen.nativeBounds.width ?? 0,
                              "height": scene?.screen.nativeBounds.height ?? 0],
            "screen_scale": scene?.screen.scale ?? 0,
            "orientation": orientation,
            "window_scenes": UIApplication.shared.connectedScenes.filter { $0 is UIWindowScene }.count,
            "safe_area": ["top": view.safeAreaInsets.top, "left": view.safeAreaInsets.left,
                          "bottom": view.safeAreaInsets.bottom, "right": view.safeAreaInsets.right],
            "horizontal_size_class": main.traitCollection.horizontalSizeClass == .regular ? "regular" : "compact",
            "vertical_size_class": main.traitCollection.verticalSizeClass == .regular ? "regular" : "compact",
            "idiom": UIDevice.current.userInterfaceIdiom == .pad ? "pad" : "phone",
            "fold": main.foldInfo(),
            "multiple_windows": UIApplication.shared.supportsMultipleScenes,
        ]
        let script = """
        (function () {
          var root = document.documentElement;
          // 98-wide-layout.js: data-layout="wide", data-sidebar="docked", data-fold and --fold-left.
          return JSON.stringify({ inner_width: window.innerWidth, inner_height: window.innerHeight,
            layout: root.dataset.layout || "", drawer_docked: root.dataset.sidebar === "docked",
            fold: root.dataset.fold || "", fold_left: root.style.getPropertyValue("--fold-left").trim() });
        })()
        """
        main.evaluate(script) { value in
            var report = native
            report["page"] = (value as? String).flatMap { JSON.object($0) } ?? NSNull()
            try? Data(JSON.string(report).utf8).write(to: AppPaths.diagnosticsDir.appendingPathComponent("layout.json"), options: .atomic)
            next()
        }
    }

    /// Runs `next` once walk-shot.txt says `name`, or after `limit` seconds.
    private static func afterShot(of name: String, limit: TimeInterval, then next: @escaping () -> Void) {
        let deadline = Date().addingTimeInterval(limit)
        func poll() {
            let shot = (try? String(contentsOf: shotFile, encoding: .utf8))?
                .trimmingCharacters(in: .whitespacesAndNewlines)
            if shot == name || Date() > deadline {
                next()
                return
            }
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.5, execute: poll)
        }
        poll()
    }

    /// The engine shares this process and SIGPIPE is ignored (PythonEngine.m), so writing to a
    /// connection the other side closed returns EPIPE. When it was not, leaving the app ended it
    /// and every return started it again; this write would then end the app here, and the start
    /// check would get no walk. diagnostics/broken-pipe.txt says what the write returned.
    private static func recordBrokenPipe() {
        var ends: [Int32] = [0, 0]
        guard socketpair(AF_UNIX, SOCK_STREAM, 0, &ends) == 0 else { return }
        close(ends[1])
        let byte: [UInt8] = [0]
        let written = write(ends[0], byte, 1)
        let error = errno
        close(ends[0])
        let line = written < 0 && error == EPIPE ? "EPIPE, the app goes on" : "write returned \(written), errno \(error)"
        try? Data(line.utf8).write(to: AppPaths.diagnosticsDir.appendingPathComponent("broken-pipe.txt"), options: .atomic)
    }

    /// Text the iOS wording replaces, as the pages show it after the walk, in diagnostics/walk-text.json.
    private static func recordText(_ main: MainViewController, then next: @escaping () -> Void) {
        let script = """
        (function () {
          function text(selector) { var element = document.querySelector(selector); return element ? element.textContent : null; }
          // Android-only controls ios-bridge.js hides: any listed here is still shown.
          var androidOnly = ["#btnAccessibilitySettings", "#backgroundScreenSection", "label[for=liveScreenToggle]",
            "label[for=systemPaused]", "#blockedAppsSection", "#hostedLimitsSection", "#btnTakeover"];
          var shown = androidOnly.filter(function (selector) {
            var element = document.querySelector(selector);
            return element && element.getClientRects().length > 0;
          });
          var tools = document.getElementById("doctorTools");
          // Menu rows hidden by attribute (the menu is not on screen at this point of the walk).
          // 应用体检 (hidden by ios-bridge.js); 通知触发 and 全局入口 (shown only when the native side
          // offers getNotificationAccess / getGlobalEntry, which iOS does not).
          var rowsShown = ["btnAppCheckPage", "btnNotificationRulesPage", "btnGlobalEntryPage"].filter(function (id) {
            var row = document.getElementById(id);
            return row && !row.hidden;
          });
          return JSON.stringify({ style_hint: text("#stylePicker + .setting-hint"), doctor_status: text("#doctorStatus"),
            android_menu_rows_shown: rowsShown,
            doctor_summary: text("#doctorSummary"), android_controls_shown: shown, self_check_status: text("#selfCheckStatus"),
            no_process_reason_in_chinese: !!tools && tools.textContent.indexOf("iOS 不允许应用启动其他程序") >= 0 });
        })()
        """
        main.evaluate(script) { value in
            let text = value as? String ?? "{\"error\": \"no answer\"}"
            try? Data(text.utf8).write(to: AppPaths.diagnosticsDir.appendingPathComponent("walk-text.json"), options: .atomic)
            next()
        }
    }

    /// What the glass layer did to the page (Resources/ios-glass.css), in diagnostics/glass.json.
    private static func recordGlass(_ main: MainViewController) {
        let script = """
        (function () {
          var root = document.documentElement;
          function look(selector) {
            var element = document.querySelector(selector);
            if (!element) return null;
            var style = getComputedStyle(element);
            return { backdrop: style.webkitBackdropFilter || style.backdropFilter || "", fill: style.backgroundColor,
                     shadow: style.boxShadow };
          }
          return JSON.stringify({ classes: root.className, style: root.dataset.style || "",
            sheet: !!document.getElementById("ios-glass-style"), header: look("#mobileHeader"),
            title_capsule: look("#btnSessionTitle"), tilt: getComputedStyle(root).getPropertyValue("--ios-tilt-x"),
            composer: look("#inputFooter .composer") });
        })()
        """
        main.evaluate(script) { value in
            let text = value as? String ?? "{\"error\": \"no answer\"}"
            try? Data(text.utf8).write(to: AppPaths.diagnosticsDir.appendingPathComponent("glass.json"), options: .atomic)
        }
    }

    /// The self-check the doctor step started, once it has finished (8 minutes at most: the Python
    /// checks start Pyodide cold and fetch packages), with its results on 设备与工具.
    private static func showSelfCheck(_ main: MainViewController) {
        let deadline = Date().addingTimeInterval(480)
        func poll() {
            if NativeSelfCheck.isRunning, Date() < deadline {
                DispatchQueue.main.asyncAfter(deadline: .now() + 2, execute: poll)
                return
            }
            // The page fills its tool list (and the sections above the self-check) after it opens, which
            // moves the section down: scroll the settings body to it again and again for a few seconds.
            // Inside a function: a top-level name could clash with one of the page's own.
            let script = """
            (function () {
              window.AgentMobileUi.setSettingsPage('home');
              document.getElementById('btnDoctorPage').click();
              var body = document.getElementById('settingsScrollBody');
              var tries = 0;
              var timer = setInterval(function () {
                tries += 1;
                var section = document.getElementById('iosSelfCheckSection');
                var tools = document.getElementById('doctorTools');
                if (body && section && tools && tools.children.length) {
                  body.scrollTop += section.getBoundingClientRect().top - body.getBoundingClientRect().top - 12;
                }
                if (tries >= 15) clearInterval(timer);
              }, 300);
              return true;
            })()
            """
            main.evaluate(script) { _ in
                DispatchQueue.main.asyncAfter(deadline: .now() + 6) {
                    // Where it ended up, in case the picture misses the section.
                    let probe = """
                    (function () {
                      var body = document.getElementById('settingsScrollBody');
                      var section = document.getElementById('iosSelfCheckSection');
                      var tools = document.getElementById('doctorTools');
                      return JSON.stringify({ scroll_top: body ? body.scrollTop : null, scroll_height: body ? body.scrollHeight : null,
                        section_top: section && body ? section.getBoundingClientRect().top - body.getBoundingClientRect().top : null,
                        section_height: section ? section.offsetHeight : null, tools: tools ? tools.children.length : null,
                        doctor_shown: !document.getElementById('settingsDoctor').hidden,
                        status: section ? document.getElementById('selfCheckStatus').textContent : null });
                    })()
                    """
                    main.evaluate(probe) { value in
                        let text = value as? String ?? "{\"error\": \"no answer\"}"
                        try? Data(text.utf8).write(to: AppPaths.diagnosticsDir.appendingPathComponent("walk-selfcheck.json"), options: .atomic)
                        mark("selfcheck")
                        afterShot(of: "selfcheck", limit: 30) { mark("done") }
                    }
                }
            }
        }
        poll()
    }

    private static func mark(_ text: String) {
        try? Data(text.utf8).write(to: AppPaths.diagnosticsDir.appendingPathComponent("walk.txt"), options: .atomic)
    }

    private static func step(_ index: Int, _ main: MainViewController) {
        if index == steps.count {
            // Last, the native model settings sheet (the page's provider button opens it).
            recordText(main) {
                ProviderSettingsController.present(from: main)
                DispatchQueue.main.asyncAfter(deadline: .now() + 3) {
                    mark("provider-settings")
                    afterShot(of: "provider-settings", limit: 30) {
                        main.presentedViewController?.dismiss(animated: false)
                        showSelfCheck(main)
                    }
                }
            }
            return
        }
        let step = steps[index]
        main.evaluate("try { \(step.script); true } catch (e) { String(e) }") { value in
            if let problem = value as? String { NSLog("[walk] %@: %@", step.name, problem) }
            // Rendered and settled (the CI simulator draws slowly), marked, and kept until the
            // script has its picture.
            DispatchQueue.main.asyncAfter(deadline: .now() + 4) {
                mark(step.name)
                afterShot(of: step.name, limit: 30) {
                    DispatchQueue.main.asyncAfter(deadline: .now() + 0.5) { Self.step(index + 1, main) }
                }
            }
        }
    }
}

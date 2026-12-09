import Foundation

/// The CI start check's page walk (launched with --smoke-walk): after the page is ready it opens
/// the menu and a few settings pages one by one and writes each step's name to
/// diagnostics/walk.txt, where scripts/smoke_simulator.sh takes a screenshot of it.
enum SmokeWalk {
    private static let steps: [(name: String, script: String)] = {
        let scroll = "document.getElementById('settingsScrollBody').scrollTop += 1200"
        func page(_ button: String) -> String {
            "window.AgentMobileUi.setSettingsPage('home'); document.getElementById('\(button)').click()"
        }
        return [
            // The first-use model sheet is open on a fresh install.
            ("menu", "document.getElementById('btnSetupClose')?.click(); window.AgentMobileUi.openMenu()"),
            ("menu-2", scroll),
            ("doctor", page("btnDoctorPage")),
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

    static func runIfRequested(_ main: MainViewController) {
        guard ProcessInfo.processInfo.arguments.contains("--smoke-walk") else { return }
        // The start check's own screenshot of the first screen comes first.
        DispatchQueue.main.asyncAfter(deadline: .now() + 8) {
            recordGlass(main)
            step(0, main)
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
            composer: look("#inputFooter .composer") });
        })()
        """
        main.evaluate(script) { value in
            let text = value as? String ?? "{\"error\": \"no answer\"}"
            try? Data(text.utf8).write(to: AppPaths.diagnosticsDir.appendingPathComponent("glass.json"), options: .atomic)
        }
    }

    private static func mark(_ text: String) {
        try? Data(text.utf8).write(to: AppPaths.diagnosticsDir.appendingPathComponent("walk.txt"), options: .atomic)
    }

    private static func step(_ index: Int, _ main: MainViewController) {
        if index == steps.count {
            // Last, the native model settings sheet (the page's provider button opens it).
            ProviderSettingsController.present(from: main)
            DispatchQueue.main.asyncAfter(deadline: .now() + 2) {
                mark("provider-settings")
                DispatchQueue.main.asyncAfter(deadline: .now() + 3) { mark("done") }
            }
            return
        }
        let step = steps[index]
        main.evaluate("try { \(step.script); true } catch (e) { String(e) }") { value in
            if let problem = value as? String { NSLog("[walk] %@: %@", step.name, problem) }
            // Rendered and settled, then marked; the script has time to take its picture. (The CI
            // simulator draws slowly: at 2 s the pictures showed the page of two steps before.)
            DispatchQueue.main.asyncAfter(deadline: .now() + 6) {
                mark(step.name)
                DispatchQueue.main.asyncAfter(deadline: .now() + 3) { Self.step(index + 1, main) }
            }
        }
    }
}

import CoreMotion
import UIKit
import WebKit

/// Liquid Glass catches the light as the phone tilts: the bright rim and the sheen on the page's
/// floating glass (ios-glass.css) move with the phone, as the system's own controls do.
///
/// The page says when it wants this (glass style, motion not turned down, page visible) through the
/// "glassMotion" message; the phone's gravity then goes to the page as --ios-tilt-x / --ios-tilt-y
/// (-1…1) about 20 times a second while it changes. Off with Reduce Motion, in Low Power Mode and
/// while the app is not in front; CoreMotion's gravity needs no permission.
final class GlassMotion: NSObject, WKScriptMessageHandler {
    static let messageName = "glassMotion"
    private static let rest = (x: -0.6, y: -0.8) // the page's light: top left

    weak var webView: WKWebView?
    private let manager = CMMotionManager()
    private var wanted = false
    private var active = true
    private var smooth = GlassMotion.rest
    private var sent = GlassMotion.rest

    override init() {
        super.init()
        let center = NotificationCenter.default
        for name in [UIApplication.didBecomeActiveNotification, UIApplication.willResignActiveNotification,
                     UIAccessibility.reduceMotionStatusDidChangeNotification, .NSProcessInfoPowerStateDidChange] {
            center.addObserver(self, selector: #selector(changed(_:)), name: name, object: nil)
        }
    }

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        wanted = (message.body as? Bool) ?? false
        update()
    }

    @objc private func changed(_ note: Notification) {
        DispatchQueue.main.async {
            if note.name == UIApplication.didBecomeActiveNotification { self.active = true }
            if note.name == UIApplication.willResignActiveNotification { self.active = false }
            self.update()
        }
    }

    private func update() {
        let run = wanted && active && manager.isDeviceMotionAvailable && !UIAccessibility.isReduceMotionEnabled
            && !ProcessInfo.processInfo.isLowPowerModeEnabled
        if run, !manager.isDeviceMotionActive {
            manager.deviceMotionUpdateInterval = 1.0 / 20
            manager.startDeviceMotionUpdates(to: .main) { [weak self] motion, _ in
                guard let self, let gravity = motion?.gravity else { return }
                self.follow(gravity)
            }
        } else if !run, manager.isDeviceMotionActive {
            manager.stopDeviceMotionUpdates()
            smooth = Self.rest
            send(Self.rest)
        }
    }

    /// Held at a usual reading angle (gravity y about -0.7) the light stays where the page draws it;
    /// tilting the phone right moves it left, laying it back moves it up, like a reflection.
    private func follow(_ gravity: CMAcceleration) {
        func clamp(_ value: Double) -> Double { min(1, max(-1, value)) }
        let target = (x: clamp(Self.rest.x - gravity.x * 1.5), y: clamp(Self.rest.y - (gravity.y + 0.7) * 1.5))
        smooth = (x: smooth.x * 0.75 + target.x * 0.25, y: smooth.y * 0.75 + target.y * 0.25)
        guard abs(smooth.x - sent.x) > 0.012 || abs(smooth.y - sent.y) > 0.012 else { return }
        send(smooth)
    }

    private func send(_ tilt: (x: Double, y: Double)) {
        sent = tilt
        let script = String(format: "(function(s){s.setProperty('--ios-tilt-x','%.3f');s.setProperty('--ios-tilt-y','%.3f')})(document.documentElement.style)",
                            tilt.x, tilt.y)
        webView?.evaluateJavaScript(script, completionHandler: nil)
    }
}

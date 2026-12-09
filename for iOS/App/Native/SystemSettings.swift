import AVFoundation
import UIKit

/// system_status and system_settings (Android: AndroidSystemSettings). iOS lets an app read the
/// battery, media volume and screen brightness and set the brightness; volume, Do Not Disturb,
/// Wi-Fi and Bluetooth stay with the user (Control Center).
enum SystemSettings {
    private static func fail(_ code: String, _ message: String) -> String {
        JSON.string(["ok": false, "code": code, "error": message])
    }

    private static func onMain<T>(_ body: () -> T) -> T {
        Thread.isMainThread ? body() : DispatchQueue.main.sync(execute: body)
    }

    static func execute(_ raw: String) -> String {
        guard let request = JSON.object(raw) else { return fail("invalid_arguments", "Invalid request") }
        switch request.string("action") {
        case "status": return status()
        case "brightness": return brightness(request)
        case "volume", "dnd", "media", "open":
            return fail("unsupported",
                        "iOS does not let apps change volume, Do Not Disturb, Wi-Fi or Bluetooth, or control another app's playback; ask the user to use Control Center")
        default: return fail("invalid_arguments", "Unknown action")
        }
    }

    private static func status() -> String {
        let device: (level: Float, state: UIDevice.BatteryState, brightness: CGFloat) = onMain {
            UIDevice.current.isBatteryMonitoringEnabled = true
            let scene = UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }.first
            return (UIDevice.current.batteryLevel, UIDevice.current.batteryState, scene?.screen.brightness ?? 0)
        }
        let session = AVAudioSession.sharedInstance()
        let volume = Int((session.outputVolume * 100).rounded())
        let thermal: String
        switch ProcessInfo.processInfo.thermalState {
        case .nominal: thermal = "nominal"
        case .fair: thermal = "fair"
        case .serious: thermal = "serious"
        case .critical: thermal = "critical"
        @unknown default: thermal = "unknown"
        }
        let battery: [String: Any] = [
            "percent": jsonValue(device.level >= 0 ? Int((device.level * 100).rounded()) : nil),
            "charging": device.state == .charging || device.state == .full,
            "temperature_c": NSNull(),
            "low_power_mode": ProcessInfo.processInfo.isLowPowerModeEnabled,
            "thermal_state": thermal,
        ]
        return JSON.string([
            "ok": true,
            "volumes": ["media": ["percent": volume]],
            "brightness_percent": Int((device.brightness * 100).rounded()),
            "brightness_auto": NSNull(),
            "brightness_access": true,
            "wifi_enabled": NSNull(),
            "bluetooth_enabled": NSNull(),
            "do_not_disturb": NSNull(),
            "do_not_disturb_access": false,
            "music_playing": session.isOtherAudioPlaying,
            "battery": battery,
            "note": "iOS does not tell apps whether Wi-Fi, Bluetooth or a Focus is on",
        ])
    }

    private static func brightness(_ request: [String: Any]) -> String {
        if request.bool("auto") == true {
            return fail("unsupported", "iOS does not let apps turn on auto-brightness; the user can in Settings → Display & Brightness")
        }
        guard let percent = request.int("percent"), (0...100).contains(percent) else {
            return fail("invalid_arguments", "brightness needs percent from 0 to 100")
        }
        let set: Bool = onMain {
            guard let scene = UIApplication.shared.connectedScenes.compactMap({ $0 as? UIWindowScene }).first else { return false }
            scene.screen.brightness = CGFloat(percent) / 100
            return true
        }
        guard set else { return fail("app_in_background", "Open Agent Workspace and ask again") }
        return JSON.string(["ok": true, "brightness_percent": percent])
    }

    static func register(_ registry: NativeRegistry) {
        registry.register("AndroidSystemSettings", [
            "execute": { args in execute(try args.string(0)) },
        ])
    }
}

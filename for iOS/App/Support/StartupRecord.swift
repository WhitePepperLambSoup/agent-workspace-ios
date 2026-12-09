import Foundation

/// diagnostics/startup.json: how far the last start got (engine, page) and why it stopped, for the
/// diagnostics report and the simulator start-up check (scripts/smoke_simulator.sh).
enum StartupRecord {
    private static let queue = DispatchQueue(label: "startup-record")
    private static var values: [String: Any] = [:]

    static func update(engine: String? = nil, page: String? = nil, error: String? = nil, extra: [String: Any] = [:]) {
        queue.async {
            if let engine { values["engine"] = engine }
            if let page { values["page"] = page }
            if let error { values["error"] = String(error.suffix(8000)) } else if engine == "starting" { values["error"] = nil }
            for (key, value) in extra { values[key] = value }
            values["updated"] = ISO8601DateFormatter().string(from: Date())
            let info = Bundle.main.infoDictionary
            values["version"] = info?["CFBundleShortVersionString"] as? String ?? ""
            values["build"] = info?["CFBundleVersion"] as? String ?? ""
            if let data = try? JSONSerialization.data(withJSONObject: values, options: [.prettyPrinted, .sortedKeys]) {
                try? data.write(to: AppPaths.diagnosticsDir.appendingPathComponent("startup.json"), options: .atomic)
            }
        }
    }
}

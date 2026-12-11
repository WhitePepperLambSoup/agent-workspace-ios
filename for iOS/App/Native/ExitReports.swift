import Foundation
import MetricKit

/// Why the app ended, as iOS tells it afterwards (MetricKit): a crash or hang comes with the next
/// launch, the day's exit counts (memory limit, watchdog, background time, a signal) once a day.
/// The engine's own logs stop mid-line when the system ends the process, so the diagnostics report
/// shows these next to them. Only the summaries are kept, in diagnostics/exits, newest six.
final class ExitReports: NSObject, MXMetricManagerSubscriber {
    static let shared = ExitReports()
    private static let keep = 6

    private static var folder: URL {
        let url = AppPaths.diagnosticsDir.appendingPathComponent("exits", isDirectory: true)
        try? FileManager.default.createDirectory(at: url, withIntermediateDirectories: true)
        return url
    }

    func start() {
        MXMetricManager.shared.add(self)
    }

    func didReceive(_ payloads: [MXMetricPayload]) {
        for payload in payloads {
            guard let all = Self.object(payload.jsonRepresentation()),
                  let exits = all["applicationExitMetrics"] as? [String: Any] else { continue }
            let counts = Self.nonZero(exits)
            guard !counts.isEmpty else { continue }
            Self.save(["kind": "exit counts", "from": all["timeStampBegin"] ?? "", "to": all["timeStampEnd"] ?? "",
                       "counts": counts])
        }
    }

    func didReceive(_ payloads: [MXDiagnosticPayload]) {
        for payload in payloads {
            guard let all = Self.object(payload.jsonRepresentation()) else { continue }
            var found: [[String: Any]] = []
            for key in ["crashDiagnostics", "hangDiagnostics", "cpuExceptionDiagnostics", "diskWriteExceptionDiagnostics"] {
                for item in all[key] as? [[String: Any]] ?? [] {
                    var entry = item["diagnosticMetaData"] as? [String: Any] ?? [:]
                    entry["type"] = key
                    found.append(entry)
                }
            }
            guard !found.isEmpty else { continue }
            Self.save(["kind": "diagnostics", "from": all["timeStampBegin"] ?? "", "to": all["timeStampEnd"] ?? "",
                       "items": found])
        }
    }

    /// For the diagnostics report, newest first.
    static func summary() -> String? {
        let files = (try? FileManager.default.contentsOfDirectory(at: folder, includingPropertiesForKeys: nil)) ?? []
        let texts = files.filter { $0.pathExtension == "json" }
            .sorted { $0.lastPathComponent > $1.lastPathComponent }
            .compactMap { try? String(contentsOf: $0, encoding: .utf8) }
        return texts.isEmpty ? nil : texts.joined(separator: "\n")
    }

    private static func object(_ data: Data) -> [String: Any]? {
        (try? JSONSerialization.jsonObject(with: data)) as? [String: Any]
    }

    /// The exit counts without the zeros: most of the dozen kinds never happen.
    private static func nonZero(_ value: [String: Any]) -> [String: Any] {
        var kept: [String: Any] = [:]
        for (key, item) in value {
            if let nested = item as? [String: Any] {
                let inner = nonZero(nested)
                if !inner.isEmpty { kept[key] = inner }
            } else if let number = item as? NSNumber {
                if number.intValue != 0 { kept[key] = number }
            }
        }
        return kept
    }

    private static func save(_ entry: [String: Any]) {
        guard let data = try? JSONSerialization.data(withJSONObject: entry, options: [.sortedKeys]) else { return }
        let formatter = DateFormatter()
        formatter.locale = Locale(identifier: "en_US_POSIX")
        formatter.dateFormat = "yyyyMMdd-HHmmss-SSS"
        let file = folder.appendingPathComponent("exit-\(formatter.string(from: Date())).json")
        try? data.write(to: file, options: .atomic)
        let files = ((try? FileManager.default.contentsOfDirectory(at: folder, includingPropertiesForKeys: nil)) ?? [])
            .filter { $0.pathExtension == "json" }
            .sorted { $0.lastPathComponent > $1.lastPathComponent }
        for old in files.dropFirst(keep) { try? FileManager.default.removeItem(at: old) }
    }
}

import UIKit

/// Looks for a newer release of the iOS app on GitHub (Android: UpdateChecker). A sideloaded app
/// cannot replace itself, so a new version is offered as its release page, where the IPA is.
enum UpdateCheck {
    static let repository = "WhitePepperLambSoup/agent-workspace-ios"
    static let releasesPage = "https://github.com/\(repository)/releases"
    private static let autoCheckInterval: TimeInterval = 12 * 3600
    private static let startCheckGap: TimeInterval = 5 * 60
    private static let defaults = UserDefaults.standard
    private static var checking = false

    struct Release {
        let version: String
        let notes: String
        let page: URL
    }

    static var autoCheck: Bool {
        get { defaults.object(forKey: "update_auto_check") as? Bool ?? true }
        set { defaults.set(newValue, forKey: "update_auto_check") }
    }

    private static var lastCheckedMs: Int { defaults.integer(forKey: "update_last_check_ms") }

    static var installedVersion: String {
        Bundle.main.infoDictionary?["CFBundleShortVersionString"] as? String ?? "0"
    }

    static func statusJson() -> String {
        JSON.string([
            "version": installedVersion, "autoCheck": autoCheck, "lastCheckedMs": lastCheckedMs,
            "latestVersion": defaults.string(forKey: "update_latest_version") ?? "", "releasesPage": releasesPage,
        ])
    }

    /// At the first start of the page in this run, and back in the app after twelve hours.
    static func checkIfDue(from main: MainViewController, atStart: Bool) {
        guard autoCheck else { return }
        let since = Date().timeIntervalSince1970 - Double(lastCheckedMs) / 1000
        guard since >= (atStart ? startCheckGap : autoCheckInterval) else { return }
        check(from: main, userAsked: false)
    }

    static func check(from main: MainViewController, userAsked: Bool) {
        dispatchPrecondition(condition: .onQueue(.main))
        guard !checking else { return }
        checking = true
        fetchLatest { result in
            checking = false
            defaults.set(Int(Date().timeIntervalSince1970 * 1000), forKey: "update_last_check_ms")
            switch result {
            case .success(let release):
                defaults.set(release.version, forKey: "update_latest_version")
                if isNewer(release.version, than: installedVersion) {
                    guard userAsked || defaults.string(forKey: "update_skipped_version") != release.version else { return }
                    offer(release, from: main)
                } else if userAsked {
                    tell(UiText.of("已是最新版本（\(installedVersion)）", "You have the latest version (\(installedVersion))"), from: main)
                }
            case .failure(let error):
                if userAsked { tell(UiText.of("检查更新失败：", "Could not check for updates: ") + error.localizedDescription, from: main) }
            }
        }
    }

    private static func offer(_ release: Release, from main: MainViewController) {
        let notes = release.notes.trimmingCharacters(in: .whitespacesAndNewlines)
        let alert = UIAlertController(
            title: UiText.of("有新版本 \(release.version)", "Version \(release.version) is available"),
            message: (notes.isEmpty ? "" : String(notes.prefix(600)) + "\n\n")
                + UiText.of("在发布页下载 IPA，再用安装时的工具（如 Sideloadly、AltStore）装上，数据会保留。",
                            "Download the IPA from the release page and install it with the tool you used before (such as Sideloadly or AltStore); your data stays."),
            preferredStyle: .alert)
        alert.addAction(UIAlertAction(title: UiText.of("打开发布页", "Open release page"), style: .default) { _ in
            UIApplication.shared.open(release.page)
        })
        alert.addAction(UIAlertAction(title: UiText.of("跳过这个版本", "Skip this version"), style: .default) { _ in
            defaults.set(release.version, forKey: "update_skipped_version")
        })
        alert.addAction(UIAlertAction(title: UiText.of("以后再说", "Later"), style: .cancel))
        main.topPresenter().present(alert, animated: true)
    }

    private static func tell(_ message: String, from main: MainViewController) {
        let alert = UIAlertController(title: nil, message: message, preferredStyle: .alert)
        alert.addAction(UIAlertAction(title: UiText.of("好", "OK"), style: .default))
        main.topPresenter().present(alert, animated: true)
    }

    /// The newest app release: tagged vX.Y.Z, not a draft or pre-release, carrying an IPA.
    private static func fetchLatest(_ done: @escaping (Result<Release, Error>) -> Void) {
        var request = URLRequest(url: URL(string: "https://api.github.com/repos/\(repository)/releases?per_page=30")!,
                                 cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 20)
        request.setValue("application/vnd.github+json", forHTTPHeaderField: "Accept")
        request.setValue("AgentWorkspace-iOS", forHTTPHeaderField: "User-Agent")
        // The shared session follows the phone's proxy settings, which GitHub may need.
        URLSession.shared.dataTask(with: request) { data, response, error in
            let result: Result<Release, Error> = Result {
                if let error { throw error }
                let code = (response as? HTTPURLResponse)?.statusCode ?? 0
                switch code {
                case 200: break
                case 404: throw UserFacingError(UiText.of("还没有发布的版本", "No release has been published yet"))
                case 403, 429: throw UserFacingError(UiText.of("GitHub 访问次数已达上限，请稍后再试", "GitHub's rate limit was reached; try again later"))
                default: throw UserFacingError("GitHub HTTP \(code)")
                }
                guard let releases = (try? JSONSerialization.jsonObject(with: data ?? Data())) as? [[String: Any]],
                      let release = pick(releases)
                else { throw UserFacingError(UiText.of("还没有发布的版本", "No release has been published yet")) }
                let tag = release.string("tag_name") ?? ""
                let version = tag.hasPrefix("v") || tag.hasPrefix("V") ? String(tag.dropFirst()) : tag
                let page = URL(string: release.string("html_url") ?? "") ?? URL(string: releasesPage)!
                return Release(version: version, notes: release.string("body") ?? "", page: page)
            }
            DispatchQueue.main.async { done(result) }
        }.resume()
    }

    static func pick(_ releases: [[String: Any]]) -> [String: Any]? {
        let pattern = try? NSRegularExpression(pattern: "^[vV]?\\d+(\\.\\d+){1,3}$")
        var best: [String: Any]?
        for release in releases {
            let tag = release.string("tag_name") ?? ""
            guard release["draft"] as? Bool != true, release["prerelease"] as? Bool != true,
                  pattern?.firstMatch(in: tag, range: NSRange(tag.startIndex..., in: tag)) != nil,
                  let assets = release["assets"] as? [[String: Any]],
                  assets.contains(where: { ($0.string("name") ?? "").lowercased().hasSuffix(".ipa") })
            else { continue }
            if best == nil || isNewer(tag, than: best?.string("tag_name") ?? "") { best = release }
        }
        return best
    }

    /// Numeric comparison of dotted versions; "1.0.10" is newer than "1.0.9". Suffixes are ignored.
    static func isNewer(_ candidate: String, than installed: String) -> Bool {
        func parts(_ value: String) -> [Int] {
            var text = value.trimmingCharacters(in: .whitespaces)
            if text.hasPrefix("v") || text.hasPrefix("V") { text.removeFirst() }
            text = String(text.prefix { $0 != "-" && $0 != "+" })
            return text.split(separator: ".").map { Int($0) ?? 0 }
        }
        let a = parts(candidate)
        let b = parts(installed)
        for index in 0..<max(a.count, b.count) {
            let x = index < a.count ? a[index] : 0
            let y = index < b.count ? b[index] : 0
            if x != y { return x > y }
        }
        return false
    }
}

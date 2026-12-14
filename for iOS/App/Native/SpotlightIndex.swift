import CoreSpotlight
import UIKit
import UniformTypeIdentifiers

/// Conversation titles in Spotlight search, titles only and never what was said. The list is
/// replaced each time the app goes to the background and once the page is ready; a tapped result
/// opens the conversation (SceneDelegate). Nothing is indexed while the app lock is on. The user
/// can also turn the app's search results off in Settings > Apps > Agent Workspace.
enum SpotlightIndex {
    static let domain = "conversations"
    private static let prefix = "session:"
    private static let maxItems = 500
    private static let queue = DispatchQueue(label: "agentworkspace.spotlight", qos: .utility)

    /// Refreshes on the utility queue; `done` runs when the index has the new list (or was left alone).
    static func refresh(_ done: (() -> Void)? = nil) {
        queue.async {
            let index = CSSearchableIndex.default()
            let finish: () -> Void = { done?() }
            guard CSSearchableIndex.isIndexingAvailable() else { return finish() }
            guard !AppLock.shared.enabled else {
                index.deleteSearchableItems(withDomainIdentifiers: [domain]) { _ in finish() }
                return
            }
            guard let (status, listing) = try? HTTP.engine("GET", "/sessions", timeout: 8), status == 200,
                  let sessions = listing["sessions"] as? [[String: Any]]
            else { return finish() }
            let items = sessions.lazy
                .filter { $0["archived"] as? Bool != true }
                .compactMap(item)
                .prefix(maxItems)
            let fresh = Array(items)
            index.deleteSearchableItems(withDomainIdentifiers: [domain]) { _ in
                guard !fresh.isEmpty else { return finish() }
                index.indexSearchableItems(fresh) { error in
                    if let error { NSLog("[spotlight] not indexed: %@", error.localizedDescription) }
                    finish()
                }
            }
        }
    }

    /// When the app leaves the screen: iOS gives a few seconds to finish before it suspends the app.
    static func refreshOnLeaving() {
        var task = UIBackgroundTaskIdentifier.invalid
        let end = {
            guard task != .invalid else { return }
            UIApplication.shared.endBackgroundTask(task)
            task = .invalid
        }
        task = UIApplication.shared.beginBackgroundTask(withName: "spotlight", expirationHandler: end)
        refresh { DispatchQueue.main.async(execute: end) }
    }

    /// Removes every title, for the app lock being turned on.
    static func clear() {
        CSSearchableIndex.default().deleteSearchableItems(withDomainIdentifiers: [domain])
    }

    /// The conversation a tapped Spotlight result stands for.
    static func sessionId(from activity: NSUserActivity) -> String? {
        guard activity.activityType == CSSearchableItemActionType,
              let identifier = activity.userInfo?[CSSearchableItemActivityIdentifier] as? String,
              identifier.hasPrefix(prefix)
        else { return nil }
        let id = String(identifier.dropFirst(prefix.count))
        return id.isEmpty ? nil : String(id.prefix(128))
    }

    private static func item(_ session: [String: Any]) -> CSSearchableItem? {
        guard let id = session["id"] as? String, !id.isEmpty,
              let title = (session["title"] as? String)?.trimmingCharacters(in: .whitespacesAndNewlines), !title.isEmpty
        else { return nil }
        let attributes = CSSearchableItemAttributeSet(contentType: .text)
        attributes.title = String(title.prefix(200))
        attributes.contentDescription = UiText.of("Agent Workspace 对话", "Agent Workspace conversation")
        if let updated = session["updated_at"] as? String, let date = parse(updated) {
            attributes.contentModificationDate = date
        }
        let entry = CSSearchableItem(uniqueIdentifier: prefix + id, domainIdentifier: domain, attributeSet: attributes)
        entry.expirationDate = .distantFuture
        return entry
    }

    private static func parse(_ text: String) -> Date? {
        let format = ISO8601DateFormatter()
        format.formatOptions = [.withInternetDateTime, .withFractionalSeconds]
        if let date = format.date(from: text) { return date }
        format.formatOptions = [.withInternetDateTime]
        return format.date(from: text)
    }
}

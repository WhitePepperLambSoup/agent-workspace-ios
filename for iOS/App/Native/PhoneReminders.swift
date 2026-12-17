import EventKit
import Foundation

/// The Reminders app's lists (ios_adapter/ios_tools.py: list_reminders, add_reminder,
/// complete_reminder). Access is asked for the first time a tool needs it. Called on the engine's
/// threads, which may wait for the user's answer.
enum PhoneReminders {
    /// Replaced once access is given: a store made before that keeps finding no lists.
    private static var store = EKEventStore()
    private static let maxListed = 200

    static func register(_ registry: NativeRegistry) {
        registry.register("IosReminders", [
            "list": { args in answer { try list(JSON.object(try args.string(0)) ?? [:]) } },
            "add": { args in answer { try add(JSON.object(try args.string(0)) ?? [:]) } },
            "complete": { args in answer { try complete(JSON.object(try args.string(0)) ?? [:]) } },
        ])
    }

    private static func answer(_ work: () throws -> [String: Any]) -> String {
        do { return JSON.ok(try work()) } catch { return JSON.failure(error.localizedDescription) }
    }

    // MARK: Access

    /// Asks once (the system sheet), then waits for the answer.
    private static func ensureAccess() throws {
        switch EKEventStore.authorizationStatus(for: .reminder) {
        case .fullAccess:
            return
        case .notDetermined:
            let done = DispatchSemaphore(value: 0)
            var granted = false
            DispatchQueue.main.async {
                store.requestFullAccessToReminders { allowed, _ in
                    granted = allowed
                    if allowed { store = EKEventStore() }
                    done.signal()
                }
            }
            if done.wait(timeout: .now() + PersonalInfo.answerWait) == .timedOut || !granted {
                throw UserFacingError("Access to Reminders was not allowed; the user can allow it in Settings > Apps > Agent Workspace > Reminders")
            }
        default:
            throw UserFacingError("Access to Reminders is off; the user can turn it on in Settings > Apps > Agent Workspace > Reminders")
        }
    }

    // MARK: Tools

    private static func list(_ request: [String: Any]) throws -> [String: Any] {
        try ensureAccess()
        let lists = store.calendars(for: .reminder)
        let wanted = (request["list"] as? String).flatMap { $0.isEmpty ? nil : $0 }
        let chosen = wanted.map { name in lists.filter { $0.title.localizedCaseInsensitiveCompare(name) == .orderedSame } } ?? lists
        if wanted != nil && chosen.isEmpty {
            throw UserFacingError("There is no Reminders list named \(wanted ?? ""); lists: \(lists.map(\.title).joined(separator: ", "))")
        }
        let includeCompleted = (request["include_completed"] as? Bool) == true
        let predicate = includeCompleted
            ? store.predicateForReminders(in: chosen)
            : store.predicateForIncompleteReminders(withDueDateStarting: nil, ending: nil, calendars: chosen)
        let done = DispatchSemaphore(value: 0)
        var found: [EKReminder] = []
        store.fetchReminders(matching: predicate) { reminders in
            found = reminders ?? []
            done.signal()
        }
        if done.wait(timeout: .now() + 30) == .timedOut { throw UserFacingError("Reminders did not answer in time") }
        // Due ones first (soonest first), then the rest by when they were made.
        let sorted = found.sorted { first, second in
            switch (first.dueDateComponents?.date, second.dueDateComponents?.date) {
            case let (a?, b?): return a < b
            case (.some, nil): return true
            case (nil, .some): return false
            default: return (first.creationDate ?? .distantPast) > (second.creationDate ?? .distantPast)
            }
        }
        return [
            "lists": lists.map(\.title),
            "reminders": sorted.prefix(maxListed).map(describe),
            "total": sorted.count,
        ]
    }

    private static func add(_ request: [String: Any]) throws -> [String: Any] {
        guard let title = (request["title"] as? String)?.trimmingCharacters(in: .whitespacesAndNewlines), !title.isEmpty else {
            throw UserFacingError("A reminder needs a title")
        }
        try ensureAccess()
        let reminder = EKReminder(eventStore: store)
        reminder.title = String(title.prefix(500))
        if let notes = request["notes"] as? String, !notes.isEmpty { reminder.notes = String(notes.prefix(4000)) }
        if let name = request["list"] as? String, !name.isEmpty {
            guard let list = store.calendars(for: .reminder).first(where: {
                $0.title.localizedCaseInsensitiveCompare(name) == .orderedSame && $0.allowsContentModifications
            }) else { throw UserFacingError("There is no Reminders list named \(name) that can be changed") }
            reminder.calendar = list
        } else {
            reminder.calendar = try listForNew()
        }
        if let due = request["due"] as? String, !due.isEmpty {
            guard let components = dueComponents(due) else {
                throw UserFacingError("'due' must be YYYY-MM-DD or YYYY-MM-DDTHH:MM in local time")
            }
            reminder.dueDateComponents = components
            // A time of day rings then, like a reminder made in the Reminders app.
            if components.hour != nil, let date = Calendar.current.date(from: components) {
                reminder.addAlarm(EKAlarm(absoluteDate: date))
            }
        }
        if let priority = request["priority"] as? String {
            reminder.priority = ["high": 1, "medium": 5, "low": 9][priority] ?? 0
        }
        do {
            try store.save(reminder, commit: true)
        } catch {
            throw UserFacingError("The reminder could not be saved: \(error.localizedDescription)")
        }
        return ["reminder": describe(reminder)]
    }

    /// The user's default list; without one (the Reminders app was never set up, or the list is gone)
    /// the first that takes entries, else a new one, in iCloud when the phone syncs reminders.
    private static func listForNew() throws -> EKCalendar {
        if let list = store.defaultCalendarForNewReminders() { return list }
        if let list = store.calendars(for: .reminder).first(where: \.allowsContentModifications) { return list }
        var problem = "no account on this phone keeps reminders"
        let sources = store.sources.filter { $0.sourceType == .calDAV } + store.sources.filter { $0.sourceType == .local }
        for source in sources {
            let list = EKCalendar(for: .reminder, eventStore: store)
            list.title = UiText.of("提醒事项", "Reminders")
            list.source = source
            do {
                try store.saveCalendar(list, commit: true)
                return list
            } catch {
                problem = error.localizedDescription
            }
        }
        throw UserFacingError("Reminders has no list and none could be made (\(problem)); ask the user to add one in the Reminders app")
    }

    private static func complete(_ request: [String: Any]) throws -> [String: Any] {
        guard let id = request["id"] as? String, !id.isEmpty else { throw UserFacingError("Give the reminder's id from list_reminders") }
        try ensureAccess()
        guard let reminder = store.calendarItem(withIdentifier: id) as? EKReminder else {
            throw UserFacingError("No reminder has that id; list_reminders shows the current ones")
        }
        reminder.isCompleted = (request["completed"] as? Bool) ?? true
        do {
            try store.save(reminder, commit: true)
        } catch {
            throw UserFacingError("The reminder could not be changed: \(error.localizedDescription)")
        }
        return ["reminder": describe(reminder)]
    }

    // MARK: Helpers

    private static func describe(_ reminder: EKReminder) -> [String: Any] {
        var item: [String: Any] = [
            "id": reminder.calendarItemIdentifier,
            "title": reminder.title ?? "",
            "list": reminder.calendar?.title ?? "",
            "completed": reminder.isCompleted,
        ]
        if let notes = reminder.notes, !notes.isEmpty { item["notes"] = String(notes.prefix(1000)) }
        if let due = reminder.dueDateComponents { item["due"] = formatted(due) }
        if reminder.priority > 0 { item["priority"] = reminder.priority <= 4 ? "high" : reminder.priority == 5 ? "medium" : "low" }
        return item
    }

    private static func dueComponents(_ text: String) -> DateComponents? {
        let parts = text.trimmingCharacters(in: .whitespaces).split(whereSeparator: { $0 == "T" || $0 == " " })
        let day = parts.first?.split(separator: "-").compactMap { Int($0) } ?? []
        guard day.count == 3, (1...12).contains(day[1]), (1...31).contains(day[2]) else { return nil }
        var components = DateComponents(calendar: Calendar.current, timeZone: .current, year: day[0], month: day[1], day: day[2])
        if parts.count > 1 {
            let time = parts[1].split(separator: ":").compactMap { Int($0) }
            guard time.count >= 2, (0...23).contains(time[0]), (0...59).contains(time[1]) else { return nil }
            components.hour = time[0]
            components.minute = time[1]
        }
        guard components.isValidDate(in: Calendar.current) else { return nil }
        return components
    }

    private static func formatted(_ components: DateComponents) -> String {
        guard let year = components.year, let month = components.month, let day = components.day else { return "" }
        var text = String(format: "%04d-%02d-%02d", year, month, day)
        if let hour = components.hour, let minute = components.minute { text += String(format: "T%02d:%02d", hour, minute) }
        return text
    }
}

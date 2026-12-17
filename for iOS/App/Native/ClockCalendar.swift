import AlarmKit
import EventKit
import UIKit
import UserNotifications

/// The clock and calendar tools' native side (Android: AndroidClockCalendar).
///
/// Android hands alarms and timers to the Clock app. iOS has no way for an app to add those. On
/// iOS 26 they are the system's own alarms through AlarmKit (SystemAlarms); before that, or when
/// the user turned alarms off for the app, they are notifications with a sound at the time (the
/// engine tells the model which, see ios_adapter/adjustments.py). The calendar is the system
/// calendar through EventKit.
enum ClockCalendar {
    /// Replaced once access is given: a store made before that keeps finding no calendars.
    private static var store = EKEventStore()

    private static func failure(_ code: String, _ message: String) -> String {
        JSON.string(["ok": false, "code": code, "error": message])
    }

    // MARK: Clock

    static func now() -> String {
        let now = Date()
        let calendar = Calendar(identifier: .gregorian)
        let zone = TimeZone.current
        let parts = calendar.dateComponents(in: zone, from: now)
        let weekday = ((parts.weekday ?? 1) + 5) % 7 + 1  // Monday = 1 … Sunday = 7, as java.time
        return JSON.string([
            "date": String(format: "%04d-%02d-%02d", parts.year ?? 1970, parts.month ?? 1, parts.day ?? 1),
            "time": String(format: "%02d:%02d", parts.hour ?? 0, parts.minute ?? 0),
            "weekday": weekday,
            "zone": zone.identifier,
            "offset_seconds": zone.secondsFromGMT(for: now),
        ])
    }

    static func setAlarm(_ requestJson: String) -> String {
        guard let request = JSON.object(requestJson) else { return failure("invalid", "Invalid alarm request") }
        var hour = request.int("hour") ?? -1
        var minute = request.int("minute") ?? -1
        if let minutes = request.int("in_minutes") {
            guard (1...1440).contains(minutes) else { return failure("invalid", "An alarm can be at most 24 hours from now") }
            let at = Calendar.current.dateComponents([.hour, .minute], from: Date().addingTimeInterval(TimeInterval(minutes * 60)))
            hour = at.hour ?? -1
            minute = at.minute ?? -1
        }
        guard (0...23).contains(hour), (0...59).contains(minute) else { return failure("invalid", "Alarm time is out of range") }
        let label = String((request.string("label") ?? "").prefix(60))
        // java.util.Calendar days (Sunday = 1) are also Foundation's weekday numbers.
        let days = (request["days"] as? [NSNumber] ?? []).map(\.intValue).filter { (1...7).contains($0) }
        let time = String(format: "%02d:%02d", hour, minute)
        var alarmsOff = false
        if #available(iOS 26.0, *) {
            let schedule: Alarm.Schedule
            if let minutes = request.int("in_minutes") {
                schedule = .fixed(Date().addingTimeInterval(TimeInterval(minutes * 60)))
            } else {
                let at = Alarm.Schedule.Relative.Time(hour: hour, minute: minute)
                schedule = .relative(Alarm.Schedule.Relative(time: at, repeats: days.isEmpty ? .never : .weekly(SystemAlarms.weekdays(days))))
            }
            let title = label.isEmpty ? UiText.of("闹钟", "Alarm") : label
            switch SystemAlarms.schedule(schedule, title: title, record: ["kind": "alarm", "time": time, "days": days]) {
            case .scheduled(let id):
                return JSON.string(["ok": true, "delivered": "system_alarm", "time": time, "id": id])
            case .notAllowed:
                alarmsOff = true
            case .failed(let message):
                NSLog("[clock] system alarm failed, using a notification: %@", message)
            }
        }
        let content = UNMutableNotificationContent()
        content.title = label.isEmpty ? UiText.of("闹钟", "Alarm") : label
        content.body = String(format: "%02d:%02d", hour, minute)
        content.sound = .default
        content.interruptionLevel = .timeSensitive
        var triggers: [UNNotificationTrigger] = []
        if days.isEmpty {
            triggers.append(UNCalendarNotificationTrigger(dateMatching: DateComponents(hour: hour, minute: minute), repeats: false))
        } else {
            for day in Set(days) {
                triggers.append(UNCalendarNotificationTrigger(dateMatching: DateComponents(hour: hour, minute: minute, weekday: day), repeats: true))
            }
        }
        if let problem = schedule(content, triggers, prefix: "agent-alarm") { return problem }
        return JSON.string(["ok": true, "delivered": "notification_at_time", "time": time, "alarms_off": alarmsOff])
    }

    static func setTimer(_ requestJson: String) -> String {
        guard let request = JSON.object(requestJson), let seconds = request.int("seconds"), (1...86400).contains(seconds) else {
            return failure("invalid", "Timer length is out of range")
        }
        let label = String((request.string("label") ?? "").prefix(60))
        var alarmsOff = false
        if #available(iOS 26.0, *) {
            let title = label.isEmpty ? UiText.of("计时结束", "Timer done") : label
            let ends = Date().addingTimeInterval(TimeInterval(seconds))
            switch SystemAlarms.scheduleTimer(seconds: seconds, title: title, label: label,
                                              record: ["kind": "timer", "seconds": seconds, "ends": Int(ends.timeIntervalSince1970)]) {
            case .scheduled(let id):
                return JSON.string(["ok": true, "delivered": "system_alarm", "id": id])
            case .notAllowed:
                alarmsOff = true
            case .failed(let message):
                NSLog("[clock] system timer failed, using a notification: %@", message)
            }
        }
        let content = UNMutableNotificationContent()
        content.title = label.isEmpty ? UiText.of("计时结束", "Timer done") : label
        content.body = UiText.of("\((seconds + 59) / 60) 分钟计时结束", "\((seconds + 59) / 60)-minute timer finished")
        content.sound = .default
        content.interruptionLevel = .timeSensitive
        let trigger = UNTimeIntervalNotificationTrigger(timeInterval: TimeInterval(seconds), repeats: false)
        if let problem = schedule(content, [trigger], prefix: "agent-timer") { return problem }
        return JSON.string(["ok": true, "delivered": "notification_at_time", "alarms_off": alarmsOff])
    }

    /// Adds the notifications; a failure answer, or nil when they are scheduled.
    private static func schedule(_ content: UNNotificationContent, _ triggers: [UNNotificationTrigger], prefix: String) -> String? {
        let center = UNUserNotificationCenter.current()
        let done = DispatchSemaphore(value: 0)
        var allowed = false
        center.requestAuthorization(options: [.alert, .sound, .badge]) { granted, _ in
            allowed = granted
            done.signal()
        }
        _ = done.wait(timeout: .now() + 60)
        guard allowed else {
            return failure("notifications_off", "Notifications for Agent Workspace are off; ask the user to allow them in iOS Settings → Notifications")
        }
        var problem: Error?
        for trigger in triggers {
            let added = DispatchSemaphore(value: 0)
            center.add(UNNotificationRequest(identifier: "\(prefix):\(UUID().uuidString)", content: content, trigger: trigger)) { error in
                if let error { problem = error }
                added.signal()
            }
            _ = added.wait(timeout: .now() + 10)
        }
        if let problem { return failure("schedule_failed", problem.localizedDescription) }
        return nil
    }

    // MARK: Calendar

    static func access() -> [String: Any] {
        let status = EKEventStore.authorizationStatus(for: .event)
        return ["read": status == .fullAccess, "write": status == .fullAccess || status == .writeOnly]
    }

    /// The button on 设备与工具. iOS asks once; after a refusal the app's page in Settings opens.
    static func requestAccess(completion: @escaping () -> Void) {
        let before = EKEventStore.authorizationStatus(for: .event)
        guard before == .notDetermined || before == .writeOnly else {
            if before == .fullAccess { return DispatchQueue.main.async(execute: completion) }
            return PersonalInfo.openSettings(completion)
        }
        store.requestFullAccessToEvents { granted, _ in
            if granted { store = EKEventStore() }
            if !granted, before == .writeOnly { return PersonalInfo.openSettings(completion) }
            DispatchQueue.main.async(execute: completion)
        }
    }

    /// Asks the first time a tool needs the calendar, as contacts, location and reminders do, and
    /// waits for the user's answer. On the engine's threads.
    private static func askTheFirstTime() {
        guard !Thread.isMainThread, EKEventStore.authorizationStatus(for: .event) == .notDetermined else { return }
        let answered = DispatchSemaphore(value: 0)
        DispatchQueue.main.async { requestAccess { answered.signal() } }
        _ = answered.wait(timeout: .now() + PersonalInfo.answerWait)
    }

    /// Text cut to `limit` characters, or JSON null.
    private static func orNull(_ text: String?, _ limit: Int) -> Any {
        guard let text else { return NSNull() }
        return String(text.prefix(limit))
    }

    private static func day(_ text: String) -> Date? {
        let formatter = DateFormatter()
        formatter.calendar = Calendar(identifier: .gregorian)
        formatter.locale = Locale(identifier: "en_US_POSIX")
        formatter.timeZone = .current
        formatter.dateFormat = "yyyy-MM-dd"
        return formatter.date(from: String(text.prefix(10)))
    }

    private static func moment(_ text: String) -> Date? {
        let formatter = DateFormatter()
        formatter.calendar = Calendar(identifier: .gregorian)
        formatter.locale = Locale(identifier: "en_US_POSIX")
        formatter.timeZone = .current
        formatter.dateFormat = "yyyy-MM-dd HH:mm"
        return formatter.date(from: String(text.replacingOccurrences(of: "T", with: " ").prefix(16)))
    }

    private static func format(_ date: Date, allDay: Bool) -> String {
        let formatter = DateFormatter()
        formatter.calendar = Calendar(identifier: .gregorian)
        formatter.locale = Locale(identifier: "en_US_POSIX")
        formatter.timeZone = .current
        formatter.dateFormat = allDay ? "yyyy-MM-dd" : "yyyy-MM-dd HH:mm"
        return formatter.string(from: date)
    }

    static func listEvents(_ requestJson: String) -> String {
        askTheFirstTime()
        guard access()["read"] as? Bool == true else { return failure("permission_required", "Calendar access is off") }
        let request = JSON.object(requestJson) ?? [:]
        let calendar = Calendar.current
        let first = request.string("start_date").flatMap(day) ?? calendar.startOfDay(for: Date())
        let days = request.int("days") ?? 1
        guard (1...62).contains(days) else { return failure("invalid", "Ask for at most 62 days of events") }
        guard let end = calendar.date(byAdding: .day, value: days, to: first) else { return failure("invalid", "Invalid date") }
        let predicate = store.predicateForEvents(withStart: first, end: end, calendars: nil)
        let found = store.events(matching: predicate).sorted { $0.compareStartDate(with: $1) == .orderedAscending }
        let events: [[String: Any]] = found.prefix(100).map { event -> [String: Any] in
            let finish: Date = event.endDate ?? event.startDate
            // An all-day event ends at the next midnight; the last day is the one before.
            let last: Date = event.isAllDay ? (calendar.date(byAdding: .second, value: -1, to: finish) ?? finish) : finish
            return [
                "title": String((event.title ?? "").prefix(200)),
                "start": format(event.startDate, allDay: event.isAllDay),
                "end": format(last, allDay: event.isAllDay),
                "all_day": event.isAllDay,
                "location": orNull(event.location, 200),
                "notes": orNull(event.notes, 300),
                "calendar": orNull(event.calendar?.title, 80),
            ]
        }
        return JSON.string(["ok": true, "events": events, "truncated": found.count > 100])
    }

    /// Timed events starting within the next `minutes`, for calendar triggers (mobile_triggers).
    static func upcoming(_ minutes: Int) -> String {
        guard access()["read"] as? Bool == true else { return failure("permission_required", "Calendar access is off") }
        let now = Date()
        let end = now.addingTimeInterval(TimeInterval(min(max(minutes, 1), 1440) * 60))
        let found = store.events(matching: store.predicateForEvents(withStart: now, end: end, calendars: nil))
            .filter { !$0.isAllDay && ($0.startDate ?? .distantPast) >= now }
            .sorted { $0.compareStartDate(with: $1) == .orderedAscending }
            .prefix(20)
        let clock = DateFormatter()
        clock.dateFormat = "HH:mm"
        let events: [[String: Any]] = found.map { event -> [String: Any] in
            let title = String((event.title ?? "").prefix(200))
            let time = "\(clock.string(from: event.startDate))–\(clock.string(from: event.endDate))"
            let place = String((event.location ?? "").prefix(200))
            let line = UiText.of("日程：\(title)，\(time)", "Calendar event: \(title), \(time)")
                + (place.isEmpty ? "" : UiText.of("，\(place)", ", \(place)"))
            let begin = Int64(event.startDate.timeIntervalSince1970 * 1000)
            return ["key": "\(event.eventIdentifier ?? title):\(begin)", "title": title, "begin": NSNumber(value: begin), "line": line]
        }
        return JSON.string(["ok": true, "events": events])
    }

    static func addEvent(_ requestJson: String) -> String {
        askTheFirstTime()
        guard access()["write"] as? Bool == true else { return failure("permission_required", "Calendar access is off") }
        guard let request = JSON.object(requestJson) else { return failure("invalid", "Invalid event") }
        let title = (request.string("title") ?? "").trimmingCharacters(in: .whitespaces)
        guard !title.isEmpty else { return failure("invalid", "An event needs a title") }
        let allDay = request.bool("all_day") ?? false
        let start: Date
        let end: Date
        if allDay {
            guard let first = request.string("start").flatMap(day) else { return failure("invalid", "Invalid start date") }
            let last = request.string("end").flatMap(day) ?? first
            guard last >= first else { return failure("invalid", "The event ends before it starts") }
            start = first
            end = last
        } else {
            guard let begin = request.string("start").flatMap(moment) else { return failure("invalid", "Invalid start time") }
            let finish = request.string("end").flatMap(moment) ?? begin.addingTimeInterval(3600)
            guard finish > begin else { return failure("invalid", "The event ends before it starts") }
            start = begin
            end = finish
        }
        guard let calendar = store.defaultCalendarForNewEvents
            ?? store.calendars(for: .event).first(where: \.allowsContentModifications) else {
            return failure("no_calendar", "No calendar on this device accepts new events; add a calendar account first")
        }
        let event = EKEvent(eventStore: store)
        event.calendar = calendar
        event.title = String(title.prefix(200))
        event.startDate = start
        event.endDate = end
        event.isAllDay = allDay
        if let location = request.string("location"), !location.isEmpty { event.location = String(location.prefix(200)) }
        if let notes = request.string("notes"), !notes.isEmpty { event.notes = String(notes.prefix(2000)) }
        if let minutes = request.int("reminder_minutes") {
            guard (0...40320).contains(minutes) else { return failure("invalid", "Reminder is out of range") }
            event.addAlarm(EKAlarm(relativeOffset: TimeInterval(-minutes * 60)))
        }
        do {
            try store.save(event, span: .thisEvent, commit: true)
        } catch {
            return failure("insert_failed", "The calendar did not accept the event: \(error.localizedDescription)")
        }
        return JSON.string(["ok": true, "event_id": event.eventIdentifier ?? "", "calendar": calendar.title])
    }

    // MARK: The engine's native class

    static func register(_ registry: NativeRegistry) {
        registry.register("AndroidClockCalendar", [
            "now": { _ in now() },
            "setAlarm": { args in setAlarm(try args.string(0)) },
            "setTimer": { args in setTimer(try args.string(0)) },
            "listEvents": { args in listEvents(try args.string(0)) },
            "upcoming": { args in upcoming(args.int(0, default: 60)) },
            "addEvent": { args in addEvent(try args.string(0)) },
        ])
    }
}

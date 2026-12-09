import EventKit
import EventKitUI
import UIKit

/// An event card's "add to calendar" (Android: addCalendarEvent, the calendar app's new-event
/// screen). The system editor runs outside the app, so it needs no calendar permission; the user
/// saves or cancels there. {"title", "start", "end" (ms since 1970), "location", "notes"}.
final class EventEditor: NSObject, EKEventEditViewDelegate {
    private static var current: EventEditor?
    private static let store = EKEventStore()

    static func present(_ fields: [String: Any], from main: MainViewController) {
        guard let start = (fields["start"] as? NSNumber)?.doubleValue else {
            main.showToast(UiText.of("这张卡片没有时间", "This card has no time"))
            return
        }
        let end = (fields["end"] as? NSNumber)?.doubleValue ?? start + 3_600_000
        let event = EKEvent(eventStore: store)
        event.title = String((fields.string("title") ?? "").prefix(200))
        event.startDate = Date(timeIntervalSince1970: start / 1000)
        event.endDate = Date(timeIntervalSince1970: max(end, start) / 1000)
        if let location = fields.string("location"), !location.isEmpty { event.location = String(location.prefix(300)) }
        if let notes = fields.string("notes"), !notes.isEmpty { event.notes = String(notes.prefix(2000)) }
        let editor = EKEventEditViewController()
        editor.eventStore = store
        editor.event = event
        let delegate = EventEditor()
        editor.editViewDelegate = delegate
        current = delegate
        main.topPresenter().present(editor, animated: true)
    }

    func eventEditViewController(_ controller: EKEventEditViewController, didCompleteWith action: EKEventEditViewAction) {
        controller.dismiss(animated: true)
        Self.current = nil
    }
}

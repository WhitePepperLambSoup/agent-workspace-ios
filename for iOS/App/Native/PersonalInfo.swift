import Contacts
import CoreLocation
import MessageUI
import UIKit

/// Contacts, location and text messages (Android: AndroidPersonalInfo, same requests and answers).
/// Contacts and location ask the user the first time a tool needs them; a text message opens in a
/// Messages sheet with the text filled in and the user taps send.
enum PersonalInfo {
    private static let contacts = CNContactStore()
    /// How long a tool waits for the user's answer to a permission question: less than the two
    /// minutes a tool gets, so that it can still say what is missing.
    static let answerWait: TimeInterval = 100

    private static func fail(_ code: String, _ message: String) -> String {
        JSON.string(["ok": false, "code": code, "error": message])
    }

    // MARK: Access (Settings → Device & tools)

    static func contactsAllowed() -> Bool {
        let status = CNContactStore.authorizationStatus(for: .contacts)
        if #available(iOS 18.0, *), status == .limited { return true }
        return status == .authorized
    }

    static func locationAllowed() -> Bool {
        let status = CLLocationManager().authorizationStatus
        return status == .authorizedWhenInUse || status == .authorizedAlways
    }

    static func access() -> [String: Any] {
        ["contacts": contactsAllowed(), "location": locationAllowed(),
         "health_available": HealthReader.available, "health": HealthReader.scope.rawValue]
    }

    /// Asks once; after a refusal iOS asks no more, so the app's page in Settings opens instead.
    static func requestAccess(_ kind: String, completion: @escaping () -> Void) {
        switch kind {
        case "contacts":
            if CNContactStore.authorizationStatus(for: .contacts) == .notDetermined {
                contacts.requestAccess(for: .contacts) { _, _ in DispatchQueue.main.async(execute: completion) }
            } else {
                openSettings(completion)
            }
        case "location":
            DispatchQueue.main.async {
                if CLLocationManager().authorizationStatus == .notDetermined {
                    LocationRequest.authorize { completion() }
                } else {
                    openSettings(completion)
                }
            }
        case "health":
            HealthReader.choose(completion)
        default:
            DispatchQueue.main.async(execute: completion)
        }
    }

    static func openSettings(_ completion: @escaping () -> Void) {
        DispatchQueue.main.async {
            if let url = URL(string: UIApplication.openSettingsURLString) { UIApplication.shared.open(url) }
            completion()
        }
    }

    // MARK: The engine's requests

    static func execute(_ raw: String) -> String {
        guard let request = JSON.object(raw) else { return fail("invalid_arguments", "Invalid request") }
        switch request.string("action") {
        case "find_contacts": return findContacts(request)
        case "location": return location()
        case "compose_sms": return composeSms(request)
        default: return fail("invalid_arguments", "Unknown action")
        }
    }

    private static func findContacts(_ request: [String: Any]) -> String {
        if CNContactStore.authorizationStatus(for: .contacts) == .notDetermined {
            let done = DispatchSemaphore(value: 0)
            contacts.requestAccess(for: .contacts) { _, _ in done.signal() }
            _ = done.wait(timeout: .now() + answerWait)
        }
        // The engine turns this answer into its help on allowing contacts.
        guard contactsAllowed() else { return fail("permission_required", "contacts") }
        let query = (request.string("query") ?? "").trimmingCharacters(in: .whitespaces)
        guard !query.isEmpty, query.count <= 60 else { return fail("invalid_arguments", "query must be 1 to 60 characters") }
        let limit = min(max(request.int("limit") ?? 10, 1), 20)
        let keys: [CNKeyDescriptor] = [
            CNContactFormatter.descriptorForRequiredKeys(for: .fullName),
            CNContactPhoneNumbersKey as CNKeyDescriptor,
            CNContactOrganizationNameKey as CNKeyDescriptor,
        ]
        let digits = query.filter(\.isNumber)
        let byNumber = digits.count >= 3 && digits.count * 2 >= query.filter { !$0.isWhitespace }.count
        let predicate = byNumber
            ? CNContact.predicateForContacts(matching: CNPhoneNumber(stringValue: query))
            : CNContact.predicateForContacts(matchingName: query)
        let found: [CNContact]
        do {
            found = try contacts.unifiedContacts(matching: predicate, keysToFetch: keys)
        } catch {
            return fail("failed", error.localizedDescription)
        }
        var list: [[String: Any]] = []
        for contact in found where !contact.phoneNumbers.isEmpty {
            let name = CNContactFormatter.string(from: contact, style: .fullName) ?? contact.organizationName
            var numbers: [String] = []
            for entry in contact.phoneNumbers where numbers.count < 4 {
                let number = entry.value.stringValue
                if !numbers.contains(number) { numbers.append(number) }
            }
            list.append(["name": name, "numbers": numbers])
            if list.count >= limit { break }
        }
        var answer: [String: Any] = ["ok": true, "contacts": list]
        // An empty list says why: nobody by that name, no number saved, or the app sees only some.
        let withoutNumber = found.filter { $0.phoneNumbers.isEmpty }.count
        if withoutNumber > 0 { answer["matches_without_number"] = withoutNumber }
        if #available(iOS 18.0, *), CNContactStore.authorizationStatus(for: .contacts) == .limited {
            answer["access"] = "limited: the user lets this app see only some contacts (Settings > Apps > Agent Workspace > Contacts)"
        }
        if list.isEmpty {
            var visible = 0
            try? contacts.enumerateContacts(with: CNContactFetchRequest(keysToFetch: [])) { _, _ in visible += 1 }
            answer["contacts_searched"] = visible
        }
        return JSON.string(answer)
    }

    private static func location() -> String {
        guard CLLocationManager.locationServicesEnabled() else {
            return fail("location_off", "Location Services are turned off on this phone (Settings → Privacy & Security)")
        }
        if CLLocationManager().authorizationStatus == .notDetermined {
            let done = DispatchSemaphore(value: 0)
            DispatchQueue.main.async { LocationRequest.authorize { done.signal() } }
            _ = done.wait(timeout: .now() + answerWait)
        }
        guard locationAllowed() else { return fail("permission_required", "location") }
        let fix = DispatchSemaphore(value: 0)
        var answer: Result<CLLocation, Error> = .failure(UserFacingError("No location yet; try again outdoors or with Wi-Fi on"))
        DispatchQueue.main.async {
            LocationRequest.locate { result in
                answer = result
                fix.signal()
            }
        }
        if fix.wait(timeout: .now() + 15) == .timedOut {
            return fail("no_fix", "No location yet; try again outdoors or with Wi-Fi on")
        }
        let here: CLLocation
        switch answer {
        case .success(let location): here = location
        case .failure(let error): return fail("no_fix", error.localizedDescription)
        }
        var result: [String: Any] = [
            "ok": true,
            "latitude": here.coordinate.latitude,
            "longitude": here.coordinate.longitude,
            "accuracy_m": Int(here.horizontalAccuracy.rounded()),
            "age_s": Int(max(0, -here.timestamp.timeIntervalSinceNow)),
        ]
        // A street address when Apple's geocoder answers (it needs the network).
        let named = DispatchSemaphore(value: 0)
        var address: String?
        CLGeocoder().reverseGeocodeLocation(here) { placemarks, _ in
            if let place = placemarks?.first {
                var parts: [String] = []
                for part in [place.country, place.administrativeArea, place.locality, place.subLocality, place.name] {
                    if let part, !part.isEmpty, !parts.contains(part) { parts.append(part) }
                }
                if !parts.isEmpty { address = parts.joined(separator: " ") }
            }
            named.signal()
        }
        _ = named.wait(timeout: .now() + 8)
        if let address { result["address"] = address }
        return JSON.string(result)
    }

    private static func composeSms(_ request: [String: Any]) -> String {
        let to = (request.string("to") ?? "").trimmingCharacters(in: .whitespaces)
        guard to.range(of: "^[0-9+*#() ,;-]{3,200}$", options: .regularExpression) != nil else {
            return fail("invalid_arguments", "to must be phone numbers")
        }
        let body = request.string("body") ?? ""
        guard body.count <= 2000 else { return fail("invalid_arguments", "the message is longer than 2000 characters") }
        let recipients = to.split(whereSeparator: { ",;".contains($0) })
            .map { $0.trimmingCharacters(in: .whitespaces) }
            .filter { !$0.isEmpty }
        let opened = DispatchSemaphore(value: 0)
        var problem: String?
        DispatchQueue.main.async {
            problem = MessageSheet.present(recipients: recipients, body: body)
            opened.signal()
        }
        _ = opened.wait(timeout: .now() + 10)
        if let problem { return fail("unavailable", problem) }
        return JSON.string(["ok": true, "opened": "messages", "to": to])
    }

    static func register(_ registry: NativeRegistry) {
        registry.register("AndroidPersonalInfo", [
            "execute": { args in execute(try args.string(0)) },
        ])
    }
}

/// One-shot location requests; CLLocationManager lives on the main thread, where it delivers.
private final class LocationRequest: NSObject, CLLocationManagerDelegate {
    private static var running: Set<LocationRequest> = []
    private let manager = CLLocationManager()
    private var onAuthorization: (() -> Void)?
    private var onLocation: ((Result<CLLocation, Error>) -> Void)?

    static func authorize(_ completion: @escaping () -> Void) {
        let request = LocationRequest()
        request.onAuthorization = completion
        running.insert(request)
        request.manager.delegate = request
        request.manager.requestWhenInUseAuthorization()
    }

    static func locate(_ completion: @escaping (Result<CLLocation, Error>) -> Void) {
        let request = LocationRequest()
        request.onLocation = completion
        running.insert(request)
        request.manager.delegate = request
        request.manager.desiredAccuracy = kCLLocationAccuracyHundredMeters
        request.manager.requestLocation()
    }

    private func finish() {
        manager.delegate = nil
        Self.running.remove(self)
    }

    func locationManagerDidChangeAuthorization(_ manager: CLLocationManager) {
        guard let callback = onAuthorization, manager.authorizationStatus != .notDetermined else { return }
        onAuthorization = nil
        finish()
        callback()
    }

    func locationManager(_ manager: CLLocationManager, didUpdateLocations locations: [CLLocation]) {
        guard let callback = onLocation, let location = locations.last else { return }
        onLocation = nil
        finish()
        callback(.success(location))
    }

    func locationManager(_ manager: CLLocationManager, didFailWithError error: Error) {
        guard let callback = onLocation else { return }
        onLocation = nil
        finish()
        callback(.failure(error))
    }
}

/// The Messages sheet for compose_sms; the user sends or cancels it.
private final class MessageSheet: NSObject, MFMessageComposeViewControllerDelegate {
    private static var current: MessageSheet?

    /// nil once the sheet is up, else why it cannot be.
    static func present(recipients: [String], body: String) -> String? {
        guard MFMessageComposeViewController.canSendText() else { return "This device cannot send text messages" }
        guard let top = topViewController() else { return "Open Agent Workspace and ask again" }
        let sheet = MessageSheet()
        let composer = MFMessageComposeViewController()
        composer.recipients = recipients
        composer.body = body
        composer.messageComposeDelegate = sheet
        current = sheet
        top.present(composer, animated: true)
        return nil
    }

    func messageComposeViewController(_ controller: MFMessageComposeViewController, didFinishWith result: MessageComposeResult) {
        controller.dismiss(animated: true)
        Self.current = nil
    }

    private static func topViewController() -> UIViewController? {
        let scenes = UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }
        let window = scenes.flatMap(\.windows).first { $0.isKeyWindow } ?? scenes.first?.windows.first
        var top = window?.rootViewController
        while let presented = top?.presentedViewController { top = presented }
        return top
    }
}

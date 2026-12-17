import HealthKit
import UIKit

/// Workouts, daily activity, heart rate and sleep from the Health app, where an Apple Watch's records
/// arrive too (ios_adapter/health.py: read_health). It only reads.
///
/// Off until the user agrees, either for models on this iPhone only or also for the AI service they use
/// (App Store guidelines 5.1.2(i) and 5.1.3); then iOS asks which kinds the app may see. iOS does not
/// tell an app what was refused: a refused kind looks like one without records. Called on the engine's
/// threads, which may wait for the user's answer.
enum HealthReader {
    private static let store = HKHealthStore()
    private static let scopeKey = "health_scope"
    private static let beatsPerMinute = HKUnit.count().unitDivided(by: .minute())

    /// One of the numbers `activity` gives per day, week or month.
    private struct Metric {
        let type: HKQuantityType
        let unit: HKUnit
        let options: HKStatisticsOptions

        static func sum(_ id: HKQuantityTypeIdentifier, _ unit: HKUnit) -> Metric {
            Metric(type: HKQuantityType(id), unit: unit, options: .cumulativeSum)
        }

        static func average(_ id: HKQuantityTypeIdentifier, _ unit: HKUnit, range: Bool = false) -> Metric {
            Metric(type: HKQuantityType(id), unit: unit,
                   options: range ? [.discreteAverage, .discreteMin, .discreteMax] : .discreteAverage)
        }
    }

    /// By the names health.py uses.
    private static let metrics: [String: Metric] = [
        "steps": .sum(.stepCount, .count()),
        "walking_running_km": .sum(.distanceWalkingRunning, .meterUnit(with: .kilo)),
        "cycling_km": .sum(.distanceCycling, .meterUnit(with: .kilo)),
        "swimming_m": .sum(.distanceSwimming, .meter()),
        "active_kcal": .sum(.activeEnergyBurned, .kilocalorie()),
        "exercise_min": .sum(.appleExerciseTime, .minute()),
        "flights": .sum(.flightsClimbed, .count()),
        "heart_rate": .average(.heartRate, beatsPerMinute, range: true),
        "resting_heart_rate": .average(.restingHeartRate, beatsPerMinute),
        "hrv_ms": .average(.heartRateVariabilitySDNN, .secondUnit(with: .milli)),
        "vo2max": .average(.vo2Max, .literUnit(with: .milli).unitDivided(by: HKUnit.gramUnit(with: .kilo).unitMultiplied(by: .minute()))),
    ]

    private static var kinds: Set<HKObjectType> {
        var kinds: Set<HKObjectType> = [HKObjectType.workoutType(), HKCategoryType(.sleepAnalysis), HKObjectType.activitySummaryType()]
        for metric in metrics.values { kinds.insert(metric.type) }
        return kinds
    }

    static func register(_ registry: NativeRegistry) {
        guard HKHealthStore.isHealthDataAvailable() else { return }
        registry.register("IosHealth", [
            "read": { args in
                let request = JSON.object(try args.string(0)) ?? [:]
                do {
                    try ensureAccess()
                    // The model that asks, as the engine knows it; before any, the one in use.
                    let elsewhere = (request["elsewhere"] as? NSNumber)?.boolValue ?? !onThisPhone(ProviderSettings.load().baseUrl)
                    guard scope == .any || !elsewhere else { throw UserFacingError(onlyHere) }
                    return JSON.ok(try read(request))
                } catch {
                    return JSON.failure(error.localizedDescription)
                }
            },
            "scope": { _ in scope.rawValue },
        ])
    }

    // MARK: Access

    static var available: Bool { HKHealthStore.isHealthDataAvailable() }

    /// Which models may see Health data: none, those on this iPhone, or also the AI service in use.
    enum Scope: String { case off, device, any }

    /// What the user chose (and can change on 设备与工具).
    private(set) static var scope: Scope {
        get { Scope(rawValue: UserDefaults.standard.string(forKey: scopeKey) ?? "") ?? .off }
        set { UserDefaults.standard.set(newValue.rawValue, forKey: scopeKey) }
    }

    /// The on-device model or Apple's: what they are sent does not leave the iPhone.
    private static func onThisPhone(_ baseUrl: String) -> Bool {
        if ProviderSettings.isEmbedded(baseUrl) { return true }
        let host = AiConsent.host(of: baseUrl) ?? ""
        return host == "localhost" || host == "::1" || host.hasPrefix("127.")
    }

    private static let onlyHere = "The user lets only models that run on this iPhone read Health data, and this conversation uses "
        + "another one. Do not ask again in this task; tell them they can switch to an on-device model, or allow it under "
        + "Device & tools > Health data"

    private enum Answer { case agreed, refused, notInFront }
    /// Main queue: the question is on screen.
    private static var asking = false

    /// The row on 设备与工具.
    static func choose(_ completion: @escaping () -> Void) {
        DispatchQueue.main.async {
            ask { answer in
                guard answer == .agreed else { return completion() }
                store.requestAuthorization(toShare: nil, read: kinds) { _, error in
                    DispatchQueue.main.async {
                        if let error { MainViewController.active?.showToast(readable(error).localizedDescription) }
                        completion()
                    }
                }
            }
        }
    }

    /// Says what is read and lets the user choose who gets it, before iOS asks about each kind.
    // main queue
    private static func ask(_ done: @escaping (Answer) -> Void) {
        guard !asking, !AppLock.shared.covered, UIApplication.shared.applicationState == .active,
              let main = MainViewController.active else { return done(.notInFront) }
        asking = true
        let settings = ProviderSettings.load()
        let here = onThisPhone(settings.baseUrl)
        let service = AiConsent.serviceName(settings.baseUrl)
        let alert = UIAlertController(
            title: UiText.of("让 AI 读取「健康」数据？", "Let the AI read your Health data?"),
            message: UiText.of(
                """
                你问到运动、步数、心率或睡眠时，AI 会读取「健康」App 里的相应记录，包括 Apple Watch 记下的数据。

                • 仅限手机上的模型：数据不会离开这台 iPhone。\(here ? "现在用的就是手机上的模型。" : "你现在用的是 \(service)，需要先换成手机上的模型。")
                • 也允许 AI 服务：读到的数据会作为对话内容发给你使用的 AI 服务\(here ? "" : "（现在是 \(service)）")，用来回答你的问题。

                只读取，不会修改「健康」里的数据。可以随时在「设备与工具」里更改。
                """,
                """
                When you ask about workouts, steps, heart rate or sleep, the AI reads those records from the Health app, including what your Apple Watch recorded.

                • On-device models only: the data does not leave this iPhone. \(here ? "The model you use now runs on this iPhone." : "You are using \(service) now; switch to an on-device model first.")
                • AI services too: what is read is sent to the AI service you use\(here ? "" : " (now \(service))") as part of the conversation, to answer you.

                The app only reads; it changes nothing in Health. You can change this under Device & tools at any time.
                """),
            preferredStyle: .alert)
        let choices: [(String, Scope)] = [(UiText.of("仅限手机上的模型", "On-Device Models Only"), .device),
                                          (UiText.of("也允许 AI 服务", "Allow AI Services Too"), .any)]
        for (title, choice) in choices {
            alert.addAction(UIAlertAction(title: title, style: .default) { _ in
                asking = false
                scope = choice
                done(.agreed)
            })
        }
        alert.addAction(UIAlertAction(title: UiText.of("不允许", "Don't Allow"), style: .cancel) { _ in
            asking = false
            scope = .off
            done(.refused)
        })
        main.topPresenter().present(alert, animated: true)
    }

    private static let openFirst = "The user has to allow this on the iPhone's screen first; ask them to open Agent Workspace there and then ask again"

    private static func ensureAccess() throws {
        if scope == .off {
            let done = DispatchSemaphore(value: 0)
            var answer = Answer.notInFront
            DispatchQueue.main.async {
                ask {
                    answer = $0
                    done.signal()
                }
            }
            guard done.wait(timeout: .now() + PersonalInfo.answerWait) == .success else {
                throw UserFacingError("The user has not answered whether you may read Health data; the question is on the iPhone's screen")
            }
            switch answer {
            case .agreed: break
            case .refused:
                throw UserFacingError("The user did not allow reading Health data. Do not ask again in this task; they can turn it on under Device & tools > Health data")
            case .notInFront: throw UserFacingError(openFirst)
            }
        }
        // iOS asks once about each kind; later additions are asked about when they are first read.
        let (status, problem) = requestStatus()
        if let problem { throw problem }
        guard status == .shouldRequest else { return }
        let inFront = DispatchQueue.main.sync { UIApplication.shared.applicationState == .active }
        guard inFront else { throw UserFacingError(openFirst) }
        let done = DispatchSemaphore(value: 0)
        var refused: Error?
        DispatchQueue.main.async {
            store.requestAuthorization(toShare: nil, read: kinds) { _, error in
                refused = error
                done.signal()
            }
        }
        guard done.wait(timeout: .now() + PersonalInfo.answerWait) == .success else {
            throw UserFacingError("The user has not answered iOS's question about Health data yet; it is on the iPhone's screen")
        }
        if let refused { throw readable(refused) }
    }

    private static func requestStatus() -> (HKAuthorizationRequestStatus, Error?) {
        let done = DispatchSemaphore(value: 0)
        var status = HKAuthorizationRequestStatus.unknown
        var problem: Error?
        store.getRequestStatusForAuthorization(toShare: [], read: kinds) { found, error in
            status = found
            problem = error.map(readable)
            done.signal()
        }
        _ = done.wait(timeout: .now() + 10)
        return (status, problem)
    }

    private static func readable(_ error: Error) -> Error {
        switch (error as? HKError)?.code {
        case .errorDatabaseInaccessible:
            return UserFacingError("Health data cannot be read while the iPhone is locked; ask the user to unlock it, then try again")
        case .errorAuthorizationNotDetermined:
            return UserFacingError(openFirst)
        default:
            if error.localizedDescription.contains("entitlement") {
                return UserFacingError(UiText.of("这个安装包没有读取「健康」数据的权限，需要从 TestFlight 或 App Store 安装",
                                                 "This copy of the app was signed without access to Health; install it from TestFlight or the App Store"))
            }
            return error
        }
    }

    // MARK: Reading

    private static let calendar: Calendar = {
        var calendar = Calendar(identifier: .gregorian)
        calendar.timeZone = .autoupdatingCurrent
        return calendar
    }()

    /// Local time, "2026-12-18T07:30".
    private static func formatter() -> DateFormatter {
        let formatter = DateFormatter()
        formatter.calendar = calendar
        formatter.locale = Locale(identifier: "en_US_POSIX")
        formatter.dateFormat = "yyyy-MM-dd'T'HH:mm"
        return formatter
    }

    private static func rounded(_ value: Double) -> Double { (value * 100).rounded() / 100 }

    private static func read(_ request: [String: Any]) throws -> [String: Any] {
        let dates = formatter()
        guard let from = request.string("from").flatMap(dates.date(from:)),
              let to = request.string("to").flatMap(dates.date(from:)), from < to
        else { throw UserFacingError("from and to must be local times, from before to") }
        switch request.string("kind") {
        case "activity":
            let unit: Calendar.Component = request.string("by") == "month" ? .month : .day
            let step = request.string("by") == "week" ? 7 : 1
            return ["rows": try activity(request["metrics"] as? [String] ?? [], from, to, every: step, unit)]
        case "workouts":
            return try workouts(from, to, limit: min(max(request.int("limit") ?? 30, 1), 100))
        case "sleep":
            return ["segments": try sleep(from, to)]
        case "heart_rate":
            return ["rows": try activity(["heart_rate"], from, to, every: min(max(request.int("minutes") ?? 15, 1), 1440), .minute)]
        default:
            throw UserFacingError("unknown kind of Health data")
        }
    }

    /// Starts a query and waits for its answer (nil: nothing is recorded).
    private static func wait<T>(_ make: (@escaping (T?, Error?) -> Void) -> HKQuery) throws -> T? {
        let done = DispatchSemaphore(value: 0)
        var found: T?
        var problem: Error?
        let query = make { value, error in
            found = value
            problem = error
            done.signal()
        }
        store.execute(query)
        guard done.wait(timeout: .now() + 25) == .success else {
            store.stop(query)
            throw UserFacingError("Health did not answer in time; ask for a shorter period")
        }
        if let problem, (problem as? HKError)?.code != .errorNoData { throw readable(problem) }
        return found
    }

    /// The wanted metrics per interval, as rows with their start; "rings" adds Apple Watch's goals.
    private static func activity(_ names: [String], _ from: Date, _ to: Date, every count: Int,
                                 _ unit: Calendar.Component) throws -> [[String: Any]] {
        let dates = formatter()
        var rows: [String: [String: Any]] = [:]
        var interval = DateComponents()
        interval.setValue(count, for: unit)
        for name in names {
            guard let metric = metrics[name] else { continue }
            let found: HKStatisticsCollection? = try wait { finish in
                let query = HKStatisticsCollectionQuery(
                    quantityType: metric.type, quantitySamplePredicate: HKQuery.predicateForSamples(withStart: from, end: to),
                    options: metric.options, anchorDate: from, intervalComponents: interval)
                query.initialResultsHandler = { _, collection, error in finish(collection, error) }
                return query
            }
            found?.enumerateStatistics(from: from, to: to) { statistics, _ in
                guard statistics.startDate < to else { return }
                let start = dates.string(from: statistics.startDate)
                if let sum = statistics.sumQuantity()?.doubleValue(for: metric.unit) {
                    rows[start, default: [:]][name] = rounded(sum)
                } else if let average = statistics.averageQuantity()?.doubleValue(for: metric.unit) {
                    if let low = statistics.minimumQuantity()?.doubleValue(for: metric.unit),
                       let high = statistics.maximumQuantity()?.doubleValue(for: metric.unit) {
                        rows[start, default: [:]][name] = ["average": rounded(average), "min": rounded(low), "max": rounded(high)]
                    } else {
                        rows[start, default: [:]][name] = rounded(average)
                    }
                }
            }
        }
        if names.contains("rings") {
            for (start, rings) in try activityRings(from, to) { rows[start, default: [:]]["rings"] = rings }
        }
        return rows.sorted { $0.key < $1.key }.map { start, values in values.merging(["start": start]) { $1 } }
    }

    private static func activityRings(_ from: Date, _ to: Date) throws -> [String: [String: Any]] {
        func day(_ date: Date) -> DateComponents {
            var parts = calendar.dateComponents([.era, .year, .month, .day], from: date)
            parts.calendar = calendar
            return parts
        }
        let last = to.addingTimeInterval(-1)
        let found: [HKActivitySummary]? = try wait { finish in
            HKActivitySummaryQuery(predicate: HKQuery.predicate(forActivitySummariesBetweenStart: day(from), end: day(last))) { _, summaries, error in
                finish(summaries, error)
            }
        }
        let dates = formatter()
        var rings: [String: [String: Any]] = [:]
        for summary in found ?? [] {
            guard let date = calendar.date(from: summary.dateComponents(for: calendar)) else { continue }
            var values: [String: Any] = [
                "move_kcal": rounded(summary.activeEnergyBurned.doubleValue(for: .kilocalorie())),
                "move_goal_kcal": rounded(summary.activeEnergyBurnedGoal.doubleValue(for: .kilocalorie())),
                "exercise_min": rounded(summary.appleExerciseTime.doubleValue(for: .minute())),
                "stand_hours": rounded(summary.appleStandHours.doubleValue(for: .count())),
            ]
            if let goal = summary.exerciseTimeGoal { values["exercise_goal_min"] = rounded(goal.doubleValue(for: .minute())) }
            if let goal = summary.standHoursGoal { values["stand_goal_hours"] = rounded(goal.doubleValue(for: .count())) }
            rings[dates.string(from: date)] = values
        }
        return rings
    }

    private static func samples(_ type: HKSampleType, _ from: Date, _ to: Date, limit: Int) throws -> [HKSample] {
        let latestFirst = NSSortDescriptor(key: HKSampleSortIdentifierStartDate, ascending: false)
        let found: [HKSample]? = try wait { finish in
            HKSampleQuery(sampleType: type, predicate: HKQuery.predicateForSamples(withStart: from, end: to), limit: limit,
                          sortDescriptors: [latestFirst]) { _, samples, error in finish(samples, error) }
        }
        return found ?? []
    }

    /// Who recorded it. The Health app names Apple's devices as their owner did ("Li's Apple Watch"):
    /// only the kind of device is passed on.
    private static func source(_ sample: HKSample) -> String {
        let revision = sample.sourceRevision
        guard revision.source.bundleIdentifier.hasPrefix("com.apple.health") else { return revision.source.name }
        let product = revision.productType ?? ""
        return product.hasPrefix("Watch") ? "Apple Watch" : product.hasPrefix("iPhone") ? "iPhone" : "Apple Health"
    }

    private static func workouts(_ from: Date, _ to: Date, limit: Int) throws -> [String: Any] {
        let dates = formatter()
        let found = try samples(.workoutType(), from, to, limit: limit + 1).compactMap { $0 as? HKWorkout }
        let listed = found.prefix(limit).map { workout -> [String: Any] in
            var entry: [String: Any] = ["type": name(of: workout.workoutActivityType), "start": dates.string(from: workout.startDate),
                                        "end": dates.string(from: workout.endDate), "minutes": rounded(workout.duration / 60),
                                        "source": source(workout)]
            let distance = distances.lazy.compactMap { workout.statistics(for: HKQuantityType($0))?.sumQuantity() }.first
                ?? workout.totalDistance
            if let meters = distance?.doubleValue(for: .meter()), meters > 0 { entry["distance_km"] = rounded(meters / 1000) }
            if let energy = workout.statistics(for: HKQuantityType(.activeEnergyBurned))?.sumQuantity() {
                entry["active_kcal"] = rounded(energy.doubleValue(for: .kilocalorie()))
            }
            if let heart = workout.statistics(for: HKQuantityType(.heartRate)), let average = heart.averageQuantity() {
                entry["average_heart_rate"] = rounded(average.doubleValue(for: beatsPerMinute))
                if let most = heart.maximumQuantity() { entry["max_heart_rate"] = rounded(most.doubleValue(for: beatsPerMinute)) }
            }
            if let climb = workout.metadata?[HKMetadataKeyElevationAscended] as? HKQuantity, climb.is(compatibleWith: .meter()) {
                entry["climb_m"] = rounded(climb.doubleValue(for: .meter()))
            }
            if let indoor = workout.metadata?[HKMetadataKeyIndoorWorkout] as? Bool { entry["indoor"] = indoor }
            return entry
        }
        return ["workouts": Array(listed), "more": found.count > limit]
    }

    private static let distances: [HKQuantityTypeIdentifier] = [
        .distanceWalkingRunning, .distanceCycling, .distanceSwimming, .distanceWheelchair, .distanceDownhillSnowSports,
    ]

    private static func sleep(_ from: Date, _ to: Date) throws -> [[String: Any]] {
        let dates = formatter()
        return try samples(HKCategoryType(.sleepAnalysis), from, to, limit: 10_000).reversed().compactMap { sample -> [String: Any]? in
            guard let sample = sample as? HKCategorySample else { return nil }
            let stage: String
            switch HKCategoryValueSleepAnalysis(rawValue: sample.value) {
            case .inBed: stage = "in_bed"
            case .awake: stage = "awake"
            case .asleepCore: stage = "core"
            case .asleepDeep: stage = "deep"
            case .asleepREM: stage = "rem"
            default: stage = "asleep"
            }
            return ["start": dates.string(from: sample.startDate), "end": dates.string(from: sample.endDate), "stage": stage,
                    "source": source(sample)]
        }
    }

    // MARK: Self-check

    /// How many records of each kind the last week has; never the values, since the diagnostics file
    /// may be sent to someone. The Simulator has no access, but its run shows that every query is
    /// well formed: HealthKit stops the app at one that is not.
    static func check() throws -> [String: Any] {
        guard available else { return ["available": false] }
        let (status, problem) = requestStatus()
        var report: [String: Any] = ["available": true, "on": scope.rawValue, "asked": status == .unnecessary]
        if let problem { report["problem"] = problem.localizedDescription }
        for (name, metric) in metrics where !metric.type.is(compatibleWith: metric.unit) {
            throw UserFacingError("\(name) has the wrong unit")
        }
        #if !targetEnvironment(simulator)
        guard scope != .off, status == .unnecessary else { return report }
        #endif
        let to = Date()
        let from = calendar.startOfDay(for: to.addingTimeInterval(-6 * 86_400))
        func count(_ name: String, _ work: () throws -> Int) {
            do { report[name] = try work() } catch { report[name] = error.localizedDescription }
        }
        for name in metrics.keys.sorted() {
            count("days with \(name)") { try activity([name], from, to, every: 1, .day).count }
        }
        count("days with rings") { try activityRings(from, to).count }
        count("workouts") { (try workouts(from, to, limit: 100)["workouts"] as? [Any])?.count ?? 0 }
        count("sleep records") { try sleep(from, to).count }
        count("heart rate quarters") { try activity(["heart_rate"], calendar.startOfDay(for: to), to, every: 15, .minute).count }
        return report
    }

    // MARK: Workout names

    private static func name(of type: HKWorkoutActivityType) -> String {
        switch type {
        case .running: return "running"
        case .walking: return "walking"
        case .hiking: return "hiking"
        case .cycling: return "cycling"
        case .swimming: return "swimming"
        case .swimBikeRun: return "triathlon"
        case .yoga: return "yoga"
        case .pilates: return "pilates"
        case .barre: return "barre"
        case .taiChi: return "tai chi"
        case .mindAndBody: return "mind and body"
        case .flexibility: return "flexibility"
        case .cooldown: return "cooldown"
        case .preparationAndRecovery: return "recovery"
        case .traditionalStrengthTraining: return "strength training"
        case .functionalStrengthTraining: return "functional strength training"
        case .coreTraining: return "core training"
        case .crossTraining: return "cross training"
        case .highIntensityIntervalTraining: return "high intensity interval training"
        case .mixedCardio: return "mixed cardio"
        case .elliptical: return "elliptical"
        case .rowing: return "rowing"
        case .stairClimbing: return "stair climbing"
        case .stairs: return "stairs"
        case .stepTraining: return "step training"
        case .jumpRope: return "jump rope"
        case .kickboxing: return "kickboxing"
        case .boxing: return "boxing"
        case .martialArts: return "martial arts"
        case .wrestling: return "wrestling"
        case .fencing: return "fencing"
        case .climbing: return "climbing"
        case .gymnastics: return "gymnastics"
        case .cardioDance: return "cardio dance"
        case .socialDance: return "social dance"
        case .badminton: return "badminton"
        case .tennis: return "tennis"
        case .tableTennis: return "table tennis"
        case .squash: return "squash"
        case .racquetball: return "racquetball"
        case .pickleball: return "pickleball"
        case .basketball: return "basketball"
        case .volleyball: return "volleyball"
        case .handball: return "handball"
        case .soccer: return "soccer"
        case .americanFootball: return "American football"
        case .australianFootball: return "Australian football"
        case .rugby: return "rugby"
        case .hockey: return "hockey"
        case .lacrosse: return "lacrosse"
        case .baseball: return "baseball"
        case .softball: return "softball"
        case .cricket: return "cricket"
        case .golf: return "golf"
        case .bowling: return "bowling"
        case .discSports: return "disc sports"
        case .trackAndField: return "track and field"
        case .equestrianSports: return "horse riding"
        case .fishing: return "fishing"
        case .hunting: return "hunting"
        case .archery: return "archery"
        case .curling: return "curling"
        case .skatingSports: return "skating"
        case .crossCountrySkiing: return "cross-country skiing"
        case .downhillSkiing: return "downhill skiing"
        case .snowboarding: return "snowboarding"
        case .snowSports: return "snow sports"
        case .paddleSports: return "paddling"
        case .sailing: return "sailing"
        case .surfingSports: return "surfing"
        case .waterFitness: return "water fitness"
        case .waterPolo: return "water polo"
        case .waterSports: return "water sports"
        case .underwaterDiving: return "diving"
        case .wheelchairWalkPace: return "wheelchair, walking pace"
        case .wheelchairRunPace: return "wheelchair, running pace"
        case .handCycling: return "hand cycling"
        case .fitnessGaming: return "fitness gaming"
        case .play: return "play"
        default: return "other"
        }
    }
}

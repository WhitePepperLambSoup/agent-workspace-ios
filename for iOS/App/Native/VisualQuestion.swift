import AppIntents
import CoreImage
import Foundation
import ImageIO
#if canImport(VisualIntelligence)
import VisualIntelligence
#endif

/// Visual intelligence (iOS 26: the camera control, or a screenshot's visual intelligence button):
/// Agent Workspace is offered as a result, "Ask Agent Workspace". Choosing it puts the picture in a
/// new conversation (the attachment inbox, as SendToAgentIntent does); nothing is sent until the
/// user writes and sends the message. The picture waits in tmp/visual-questions for an hour.
enum VisualQuestion {
    private static let keep: TimeInterval = 3600

    private static var folder: URL {
        FileManager.default.temporaryDirectory.appendingPathComponent("visual-questions", isDirectory: true)
    }

    private static func file(_ id: String) -> URL? {
        guard UUID(uuidString: id) != nil else { return nil }
        return folder.appendingPathComponent("\(id.lowercased()).jpg")
    }

    static func exists(_ id: String) -> Bool {
        file(id).map { FileManager.default.fileExists(atPath: $0.path) } ?? false
    }

    static func jpeg(_ image: CIImage) -> Data? {
        guard let space = CGColorSpace(name: CGColorSpace.sRGB) else { return nil }
        return CIContext().jpegRepresentation(of: image, colorSpace: space,
                                              options: [CIImageRepresentationOption(rawValue: kCGImageDestinationLossyCompressionQuality as String): 0.9])
    }

    /// Kept for an hour; older pictures nobody chose are removed.
    static func save(_ data: Data) -> String? {
        let manager = FileManager.default
        try? manager.createDirectory(at: folder, withIntermediateDirectories: true)
        let old = (try? manager.contentsOfDirectory(at: folder, includingPropertiesForKeys: [.contentModificationDateKey])) ?? []
        for item in old {
            let date = (try? item.resourceValues(forKeys: [.contentModificationDateKey]).contentModificationDate) ?? .distantPast
            if date < Date().addingTimeInterval(-keep) { try? manager.removeItem(at: item) }
        }
        let id = UUID().uuidString.lowercased()
        guard let target = file(id), (try? data.write(to: target, options: .atomic)) != nil else { return nil }
        return id
    }

    /// Into a new conversation's attachments, then the app in front.
    @MainActor
    static func open(_ id: String) {
        guard let source = file(id), FileManager.default.fileExists(atPath: source.path) else {
            QuickEntry.open(mode: "text")
            return
        }
        let batch = ShareInbox.newId()
        let holder = FileManager.default.temporaryDirectory.appendingPathComponent("send-\(batch)", isDirectory: true)
        let name = "visual-intelligence.jpg"
        do {
            try FileManager.default.createDirectory(at: holder, withIntermediateDirectories: true)
            try FileManager.default.moveItem(at: source, to: holder.appendingPathComponent(name))
            ShareInbox.shared.capture([ShareInbox.Incoming(url: holder.appendingPathComponent(name), name: name)], batch: batch)
            QuickEntry.open(mode: "text", batch: batch)
        } catch {
            QuickEntry.open(mode: "text")
        }
    }
}

#if canImport(VisualIntelligence)
@available(iOS 26.0, *)
struct VisualQuestionEntity: AppEntity {
    static let typeDisplayRepresentation: TypeDisplayRepresentation = "交给 Agent 的画面"
    static let defaultQuery = VisualQuestionEntityQuery()

    let id: String
    let labels: [String]

    var displayRepresentation: DisplayRepresentation {
        let seen = labels.prefix(3).joined(separator: "、")
        let subtitle: LocalizedStringResource = seen.isEmpty ? "把这个画面放进新对话" : "\(seen)"
        return DisplayRepresentation(title: "问 Agent Workspace", subtitle: subtitle,
                                     image: DisplayRepresentation.Image(systemName: "sparkles"))
    }
}

@available(iOS 26.0, *)
struct VisualQuestionEntityQuery: EntityQuery {
    func entities(for identifiers: [String]) async throws -> [VisualQuestionEntity] {
        identifiers.filter(VisualQuestion.exists).map { VisualQuestionEntity(id: $0, labels: []) }
    }
}

/// What visual intelligence asks the app for: one result that stands for the picture itself.
@available(iOS 26.0, *)
struct VisualQuestionQuery: IntentValueQuery {
    func values(for input: SemanticContentDescriptor) async throws -> [VisualQuestionEntity] {
        guard let buffer = input.pixelBuffer else { return [] }
        // A CVReadOnlyPixelBuffer lends its CVPixelBuffer only inside this call.
        let jpeg = buffer.withUnsafeBuffer { pixels in VisualQuestion.jpeg(CIImage(cvPixelBuffer: pixels)) }
        guard let jpeg, let id = VisualQuestion.save(jpeg) else { return [] }
        return [VisualQuestionEntity(id: id, labels: input.labels)]
    }
}

@available(iOS 26.0, *)
struct OpenVisualQuestionIntent: OpenIntent {
    static let title: LocalizedStringResource = "问 Agent 这个画面"

    @Parameter(title: "画面")
    var target: VisualQuestionEntity

    @MainActor
    func perform() async throws -> some IntentResult {
        VisualQuestion.open(target.id)
        return .result()
    }
}
#endif

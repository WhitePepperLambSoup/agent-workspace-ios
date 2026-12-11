import PDFKit
import UIKit
import Vision

/// PDF rendering with offline text recognition, PDF writing and long pictures, in disposable private
/// job folders (Android: AndroidDocumentBridge, same requests and answers). Rendering uses PDFKit,
/// recognition Apple's Vision (Chinese and English, on the phone), Markdown and LaTeX go through the
/// shared typesetting page (PdfTypesetter). Called on the engine's threads, never the main one.
enum DocumentBridge {
    private static let maxImageBytes = 5 * 1024 * 1024
    private static let maxRenderPages = 8
    private static let longImagePages = 60
    private static let longImagePart = 12_000
    private static let maxDimension = 1600
    private static let maxTextChars = 262_144
    private static let maxOutputPages = 200
    private static let maxRequestBytes = 2 * 1024 * 1024
    private static let ocrEngine = "apple_vision"

    private final class Job {
        let root: URL
        let busy = NSLock()
        init(root: URL) { self.root = root }
    }

    struct Failure: Error {
        let code: String
        let message: String
    }

    private static let lock = NSLock()
    private static var jobs: [String: Job] = [:]

    private static let tempRoot: URL? = {
        let root = AppPaths.filesDir.deletingLastPathComponent()
            .appendingPathComponent("cache/native-document-tools", isDirectory: true)
        try? FileManager.default.removeItem(at: root) // jobs of an earlier run are gone with it
        do {
            try FileManager.default.createDirectory(at: root, withIntermediateDirectories: true)
            // The real path: the engine opens a job's files through checks that refuse a link on
            // the way, and Foundation's paths start "/var/…" (a link) on a device. create_pdf failed
            // there with "Native document output escaped its private job".
            return URL(fileURLWithPath: AppPaths.realPath(root.path) ?? root.path, isDirectory: true)
        } catch {
            return nil
        }
    }()

    // MARK: Entry points

    static func status() -> String {
        let available = tempRoot != nil
        return JSON.string([
            "available": available, "render_pdf": available, "create_pdf": available,
            "create_pdf_formats": ["text", "markdown", "latex"], "ocr": available, "ocr_engine": ocrEngine,
            "ocr_offline": true, "temp_root": jsonValue(tempRoot?.path),
            "reason": jsonValue(available ? nil : "Private PDF and OCR tools could not be initialized"),
            "limits": [
                "max_input_bytes": NSNull(), "max_output_bytes": NSNull(), "max_image_bytes": maxImageBytes,
                "max_render_pages": maxRenderPages, "max_dimension": maxDimension, "max_text_chars": maxTextChars,
                "max_output_pages": maxOutputPages,
            ] as [String: Any],
        ])
    }

    static func startJob() -> String {
        lock.lock()
        defer { lock.unlock() }
        guard let root = tempRoot else { return failure("unavailable", "Private PDF and OCR tools could not be initialized") }
        guard jobs.count < 32 else { return failure("job_limit", "Release finished PDF jobs before starting another") }
        let id = UUID().uuidString.lowercased()
        let folder = root.appendingPathComponent(id, isDirectory: true)
        do {
            try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: false)
        } catch {
            return failure("storage_error", "Private PDF job storage is unavailable")
        }
        jobs[id] = Job(root: folder)
        return JSON.string(["ok": true, "request_id": id, "job_id": id, "root": folder.path])
    }

    static func execute(_ raw: String) -> String {
        var id: String?
        do {
            guard !Thread.isMainThread else { throw Failure(code: "main_thread", message: "PDF and OCR operations require an engine worker thread") }
            guard raw.utf8.count <= maxRequestBytes, let request = JSON.object(raw) else {
                throw Failure(code: "invalid_arguments", message: "PDF request exceeds the size limit or is not JSON")
            }
            let requestId = try text(request, "request_id", 36)
            id = requestId
            let job = try checkedJob(requestId)
            guard job.busy.try() else { throw Failure(code: "job_busy", message: "This PDF job is already running") }
            defer { job.busy.unlock() }
            let result: [String: Any]
            switch try text(request, "action", 32) {
            case "render_pdf": result = try render(job, request)
            case "create_pdf": result = try create(job, request)
            case "long_image": result = try longImage(job, request)
            default: throw Failure(code: "invalid_arguments", message: "Unsupported PDF action")
            }
            return JSON.string(result.merging(["ok": true, "request_id": requestId]) { _, new in new })
        } catch let problem as Failure {
            return failure(problem.code, problem.message, id)
        } catch {
            return failure("invalid_pdf", "PDF data or document request could not be processed", id)
        }
    }

    static func release(_ jobId: String) -> String {
        guard isJobId(jobId) else { return failure("invalid_arguments", "Invalid PDF job identifier") }
        lock.lock()
        let job = jobs[jobId]
        lock.unlock()
        guard let job else { return JSON.string(["ok": true, "request_id": jobId, "released": false]) }
        guard job.busy.try() else { return failure("job_busy", "Wait for the PDF worker before releasing its files") }
        defer { job.busy.unlock() }
        do {
            if FileManager.default.fileExists(atPath: job.root.path) { try FileManager.default.removeItem(at: job.root) }
        } catch {
            return failure("storage_error", "Private PDF job files could not be released")
        }
        lock.lock()
        jobs[jobId] = nil
        lock.unlock()
        return JSON.string(["ok": true, "request_id": jobId, "released": true])
    }

    static func register(_ registry: NativeRegistry) {
        registry.register("AndroidDocumentBridge", [
            "status": { _ in status() },
            "start_job": { _ in startJob() },
            "execute": { args in execute(try args.string(0)) },
            "release": { args in release(try args.string(0)) },
        ])
    }

    // MARK: Checks

    private static func failure(_ code: String, _ message: String, _ id: String? = nil) -> String {
        JSON.string(["ok": false, "request_id": jsonValue(id), "error": ["code": code, "message": message]])
    }

    private static func isJobId(_ value: String) -> Bool {
        value.range(of: "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$", options: .regularExpression) != nil
    }

    private static func checkedJob(_ id: String) throws -> Job {
        guard isJobId(id) else { throw Failure(code: "invalid_arguments", message: "Invalid PDF job identifier") }
        lock.lock()
        let job = jobs[id]
        lock.unlock()
        guard let job else { throw Failure(code: "unknown_job", message: "The PDF job is missing or has been released") }
        var directory: ObjCBool = false
        guard FileManager.default.fileExists(atPath: job.root.path, isDirectory: &directory), directory.boolValue,
              (try? job.root.resourceValues(forKeys: [.isSymbolicLinkKey]).isSymbolicLink) != true
        else { throw Failure(code: "unsafe_path", message: "PDF job directory escaped private storage") }
        return job
    }

    private static func file(_ job: Job, _ name: String) -> URL { job.root.appendingPathComponent(name) }

    private static func fields(_ request: [String: Any], _ allowed: Set<String>) throws {
        if request.keys.contains(where: { $0 != "action" && $0 != "request_id" && !allowed.contains($0) }) {
            throw Failure(code: "invalid_arguments", message: "Unexpected PDF request field or path override")
        }
    }

    private static func text(_ request: [String: Any], _ key: String, _ limit: Int, allowEmpty: Bool = false) throws -> String {
        guard let value = request[key] as? String, allowEmpty || !value.isEmpty, !value.contains("\u{0}"),
              value.unicodeScalars.count <= limit
        else { throw Failure(code: "invalid_arguments", message: "\(key) must be bounded Unicode text") }
        return value
    }

    private static func integer(_ request: [String: Any], _ key: String, _ fallback: Int, _ minimum: Int, _ maximum: Int,
                                code: String = "invalid_arguments") throws -> Int {
        guard let value = request[key] else { return fallback }
        // JSON numbers arrive as NSNumber; a boolean or a fraction is not a page number.
        guard let number = value as? NSNumber, CFGetTypeID(number) != CFBooleanGetTypeID(),
              number.doubleValue == number.doubleValue.rounded()
        else { throw Failure(code: code, message: "\(key) must be an integer") }
        guard (minimum...maximum).contains(number.intValue) else { throw Failure(code: code, message: "\(key) is outside its allowed range") }
        return number.intValue
    }

    private static func readPdf(_ job: Job) throws -> PDFDocument {
        let input = file(job, "input.pdf")
        let values = try? input.resourceValues(forKeys: [.isRegularFileKey, .isSymbolicLinkKey, .fileSizeKey])
        guard values?.isRegularFile == true, values?.isSymbolicLink != true else {
            throw Failure(code: "missing_input", message: "Stage a PDF as the job's input.pdf")
        }
        guard (values?.fileSize ?? 0) > 0 else { throw Failure(code: "invalid_pdf", message: "PDF input must not be empty") }
        guard let document = PDFDocument(url: input) else { throw Failure(code: "invalid_pdf", message: "PDF data could not be read") }
        if document.isLocked && !document.unlock(withPassword: "") {
            throw Failure(code: "encrypted_pdf", message: "This PDF is encrypted or access is denied")
        }
        return document
    }

    private static func write(_ data: Data, to url: URL, limit: Int? = nil) throws {
        if let limit, data.count > limit { throw Failure(code: "output_limit", message: "PDF page image exceeds its size limit") }
        guard !FileManager.default.fileExists(atPath: url.path) else {
            throw Failure(code: "output_exists", message: "Use a new PDF job to render a page again")
        }
        try data.write(to: url, options: .withoutOverwriting)
    }

    // MARK: Rendering

    /// The page's size as it shows (its rotation applied), in points.
    private static func shownSize(_ page: PDFPage) -> CGSize {
        let box = page.bounds(for: .cropBox).size
        return page.rotation % 180 == 0 ? box : CGSize(width: box.height, height: box.width)
    }

    /// The page drawn on white at `size` pixels, as a bitmap context the caller can read.
    private static func draw(_ page: PDFPage, size: CGSize) throws -> CGContext {
        let width = Int(size.width), height = Int(size.height)
        guard let context = CGContext(data: nil, width: width, height: height, bitsPerComponent: 8, bytesPerRow: width * 4,
                                      space: CGColorSpaceCreateDeviceRGB(),
                                      bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)
        else { throw Failure(code: "insufficient_memory", message: "PDF allocation failed; render fewer or smaller pages") }
        context.setFillColor(UIColor.white.cgColor)
        context.fill(CGRect(x: 0, y: 0, width: width, height: height))
        let shown = shownSize(page)
        context.scaleBy(x: size.width / shown.width, y: size.height / shown.height)
        // PDFKit draws in PDF space (origin at the bottom left), which a bitmap context already is.
        page.draw(with: .cropBox, to: context)
        return context
    }

    private static func render(_ job: Job, _ request: [String: Any]) throws -> [String: Any] {
        try fields(request, ["pages", "start_page", "max_pages", "max_dimension", "ocr"])
        if request["pages"] != nil && (request["start_page"] != nil || request["max_pages"] != nil) {
            throw Failure(code: "invalid_arguments", message: "Use explicit pages or a start_page range")
        }
        let dimension = try integer(request, "max_dimension", 1600, 128, maxDimension)
        var ocr = false
        if let value = request["ocr"] {
            guard let flag = value as? NSNumber, CFGetTypeID(flag) == CFBooleanGetTypeID() else {
                throw Failure(code: "invalid_arguments", message: "ocr must be a boolean")
            }
            ocr = flag.boolValue
        }
        let document = try readPdf(job)
        let total = document.pageCount
        guard total >= 1 else { throw Failure(code: "invalid_pdf", message: "PDF has no renderable pages") }
        let explicit = request["pages"] != nil
        var pages: [Int] = []
        if explicit {
            guard let values = request["pages"] as? [Any] else {
                throw Failure(code: "invalid_arguments", message: "pages must be a list of page numbers")
            }
            guard (1...maxRenderPages).contains(values.count) else {
                throw Failure(code: "invalid_arguments", message: "Render from one to eight pages per call")
            }
            for value in values {
                guard let number = value as? NSNumber, CFGetTypeID(number) != CFBooleanGetTypeID(),
                      number.doubleValue == number.doubleValue.rounded()
                else { throw Failure(code: "invalid_page", message: "PDF page numbers must be integers") }
                guard (1...total).contains(number.intValue) else { throw Failure(code: "invalid_page", message: "PDF page number is out of range") }
                pages.append(number.intValue)
            }
            guard Set(pages).count == pages.count else { throw Failure(code: "invalid_page", message: "Page numbers must be unique") }
        } else {
            let start = try integer(request, "start_page", 1, 1, total, code: "invalid_page")
            let count = try integer(request, "max_pages", maxRenderPages, 1, maxRenderPages)
            pages = Array(start...min(total, start + count - 1))
        }
        for number in pages where FileManager.default.fileExists(atPath: file(job, "page-\(number).png").path) {
            throw Failure(code: "output_exists", message: "Use a new PDF job to render a page again")
        }
        var outputs: [[String: Any]] = []
        for number in pages {
            guard let page = document.page(at: number - 1) else { throw Failure(code: "invalid_pdf", message: "PDF page could not be opened") }
            let shown = shownSize(page)
            guard shown.width > 0, shown.height > 0 else { throw Failure(code: "invalid_pdf", message: "PDF page dimensions are invalid") }
            let scale = Double(dimension) / Double(max(shown.width, shown.height))
            let width = max(1, min(dimension, Int(ceil(Double(shown.width) * scale))))
            let height = max(1, min(dimension, Int(ceil(Double(shown.height) * scale))))
            let context = try draw(page, size: CGSize(width: width, height: height))
            guard let image = context.makeImage(), let png = UIImage(cgImage: image).pngData() else {
                throw Failure(code: "render_failed", message: "PDF page could not be encoded")
            }
            let target = file(job, "page-\(number).png")
            try write(png, to: target, limit: maxImageBytes)
            var output: [String: Any] = ["path": target.path, "page": number, "width": width, "height": height,
                                         "bytes": png.count, "media_type": "image/png"]
            if ocr {
                output["ocr_text"] = try recognize(image)
                output["ocr_engine"] = ocrEngine
            } else {
                output["ocr_text"] = NSNull()
            }
            outputs.append(output)
        }
        var next: Any = NSNull()
        if !explicit, let last = pages.last, last < total { next = last + 1 }
        return ["total_pages": total, "next_page": next, "outputs": outputs, "ocr": ocr]
    }

    /// The page's text by Vision, on the phone, lines in reading order.
    private static func recognize(_ image: CGImage) throws -> String {
        let request = VNRecognizeTextRequest()
        request.recognitionLevel = .accurate
        request.usesLanguageCorrection = true
        let wanted = ["zh-Hans", "zh-Hant", "en-US"]
        let supported = (try? request.supportedRecognitionLanguages()) ?? []
        request.recognitionLanguages = wanted.filter { supported.contains($0) }
        do {
            try VNImageRequestHandler(cgImage: image, options: [:]).perform([request])
        } catch {
            throw Failure(code: "ocr_failed", message: "Offline text recognition failed on this page")
        }
        let lines = (request.results ?? []).compactMap { $0.topCandidates(1).first?.string }
        return lines.joined(separator: "\n")
    }

    // MARK: Long picture

    /// The first and last rows with anything but white on them, or nil for a blank page.
    private static func inkRows(_ context: CGContext) -> (Int, Int)? {
        guard let data = context.data else { return nil }
        let bytes = data.bindMemory(to: UInt8.self, capacity: context.bytesPerRow * context.height)
        func inked(_ y: Int) -> Bool {
            let row = bytes + y * context.bytesPerRow
            for x in 0..<context.width {
                let pixel = row + x * 4
                if pixel[0] < 245 || pixel[1] < 245 || pixel[2] < 245 { return true }
            }
            return false
        }
        // Bitmap rows run top to bottom in memory.
        guard let first = (0..<context.height).first(where: inked) else { return nil }
        let last = (first..<context.height).reversed().first(where: inked) ?? first
        return (first, last)
    }

    private static func longImage(_ job: Job, _ request: [String: Any]) throws -> [String: Any] {
        try fields(request, ["width"])
        let width = try integer(request, "width", 1080, 480, 1440)
        let document = try readPdf(job)
        let total = document.pageCount
        guard (1...longImagePages).contains(total) else {
            throw Failure(code: "invalid_pdf", message: "A long image takes 1 to \(longImagePages) pages")
        }
        let margin = width / 18
        var strips: [CGImage] = []
        var outputs: [[String: Any]] = []
        func flush() throws {
            guard !strips.isEmpty else { return }
            let height = strips.reduce(0) { $0 + $1.height } + margin * 2
            let format = UIGraphicsImageRendererFormat()
            format.scale = 1
            format.opaque = true
            let image = UIGraphicsImageRenderer(size: CGSize(width: width, height: height), format: format).image { context in
                UIColor.white.setFill()
                context.fill(CGRect(x: 0, y: 0, width: width, height: height))
                var top = margin
                for strip in strips {
                    UIImage(cgImage: strip).draw(in: CGRect(x: 0, y: top, width: width, height: strip.height))
                    top += strip.height
                }
            }
            strips.removeAll()
            guard let jpeg = image.jpegData(compressionQuality: 0.9) else {
                throw Failure(code: "render_failed", message: "The long image could not be encoded")
            }
            let target = file(job, "long-\(outputs.count + 1).jpg")
            try write(jpeg, to: target, limit: maxImageBytes)
            outputs.append(["path": target.path, "width": width, "height": height, "bytes": jpeg.count, "media_type": "image/jpeg"])
        }
        for index in 0..<total {
            guard let page = document.page(at: index) else { continue }
            let shown = shownSize(page)
            guard shown.width > 0 else { continue }
            let height = min(max(1, Int(ceil(Double(shown.height) * Double(width) / Double(shown.width)))), width * 3)
            let context = try draw(page, size: CGSize(width: width, height: height))
            guard let rows = inkRows(context), let image = context.makeImage() else { continue }
            let from = max(0, rows.0 - margin / 2)
            let to = min(height - 1, rows.1 + margin / 2)
            guard let strip = image.cropping(to: CGRect(x: 0, y: from, width: width, height: to - from + 1)) else { continue }
            if strips.reduce(0, { $0 + $1.height }) + strip.height > longImagePart { try flush() }
            strips.append(strip)
        }
        try flush()
        guard !outputs.isEmpty else { throw Failure(code: "invalid_pdf", message: "The PDF has nothing to show") }
        return ["total_pages": total, "outputs": outputs]
    }

    // MARK: Writing PDFs

    private static func create(_ job: Job, _ request: [String: Any]) throws -> [String: Any] {
        try fields(request, ["title", "content", "page_size", "font_size", "format"])
        let format = try request["format"] == nil ? "text" : text(request, "format", 16)
        guard ["text", "markdown", "latex"].contains(format) else {
            throw Failure(code: "invalid_arguments", message: "format must be text, markdown or latex")
        }
        let content = try text(request, "content", maxTextChars)
        let title = try request["title"] == nil ? "" : text(request, "title", 1024, allowEmpty: true)
        let paper = try request["page_size"] == nil ? "A4" : text(request, "page_size", 16)
        guard paper == "A4" else { throw Failure(code: "invalid_arguments", message: "PDF generation supports A4 pages") }
        let fontSize = try integer(request, "font_size", 12, 8, 28)
        let output = file(job, "output.pdf")
        guard !FileManager.default.fileExists(atPath: output.path) else {
            throw Failure(code: "output_exists", message: "Use a new PDF job for another generated document")
        }
        let pending = file(job, "output.pending")
        defer { try? FileManager.default.removeItem(at: pending) }
        if format != "text" {
            let report: [String: Any]
            do {
                report = try PdfTypesetter.typeset(["format": format, "title": title, "content": content, "font_size": fontSize],
                                                   to: pending, timeout: 120)
            } catch let problem as PdfTypesetter.Failure {
                throw Failure(code: "typeset_failed", message: problem.message)
            }
            let pages = PDFDocument(url: pending)?.pageCount ?? 0
            guard pages >= 1 else { throw Failure(code: "typeset_failed", message: "The typeset PDF has no pages") }
            guard pages <= maxOutputPages else { throw Failure(code: "page_limit", message: "PDF content exceeds 200 pages") }
            try FileManager.default.moveItem(at: pending, to: output)
            return ["total_pages": pages, "page_size": "A4", "format": format, "math_errors": report["math_errors"] as? Int ?? 0,
                    "outputs": [["path": output.path, "media_type": "application/pdf", "bytes": fileSize(output)]]]
        }
        // Trailing blank lines would only start an empty last page.
        let normalized = content.replacingOccurrences(of: "\r\n", with: "\n").replacingOccurrences(of: "\r", with: "\n")
        let joined = (title.isEmpty ? "" : "\(title)\n\n") + normalized
        let trimmed = joined.replacingOccurrences(of: "\\s+$", with: "", options: .regularExpression)
        guard !trimmed.isEmpty else { throw Failure(code: "invalid_arguments", message: "PDF content is blank") }
        let style = NSMutableParagraphStyle()
        style.lineSpacing = 2 + CGFloat(fontSize) * 0.15
        style.lineBreakStrategy = .standard
        let storage = NSTextStorage(string: trimmed, attributes: [
            .font: UIFont.systemFont(ofSize: CGFloat(fontSize)), .foregroundColor: UIColor.black, .paragraphStyle: style,
        ])
        let layout = NSLayoutManager()
        storage.addLayoutManager(layout)
        let printable = CGSize(width: 523, height: 770)
        var containers: [NSTextContainer] = []
        while true {
            let container = NSTextContainer(size: printable)
            container.lineFragmentPadding = 0
            layout.addTextContainer(container)
            containers.append(container)
            guard containers.count <= maxOutputPages else { throw Failure(code: "page_limit", message: "PDF content exceeds 200 pages") }
            let range = layout.glyphRange(for: container)
            if range.length == 0 { throw Failure(code: "layout_error", message: "PDF line is taller than the printable area") }
            if NSMaxRange(range) >= layout.numberOfGlyphs { break }
        }
        let renderer = UIGraphicsPDFRenderer(bounds: CGRect(x: 0, y: 0, width: 595, height: 842))
        try renderer.writePDF(to: pending) { context in
            for container in containers {
                context.beginPage()
                let range = layout.glyphRange(for: container)
                layout.drawBackground(forGlyphRange: range, at: CGPoint(x: 36, y: 36))
                layout.drawGlyphs(forGlyphRange: range, at: CGPoint(x: 36, y: 36))
            }
        }
        try FileManager.default.moveItem(at: pending, to: output)
        return ["total_pages": containers.count, "page_size": "A4", "font": "system_with_cjk_fallback", "unicode_layout": true,
                "outputs": [["path": output.path, "media_type": "application/pdf", "bytes": fileSize(output)]]]
    }

    private static func fileSize(_ url: URL) -> Int {
        (try? url.resourceValues(forKeys: [.fileSizeKey]).fileSize) ?? 0
    }
}

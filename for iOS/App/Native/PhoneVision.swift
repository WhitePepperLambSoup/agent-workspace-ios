import CoreImage
import ImageIO
import UIKit
import Vision

/// read_image_text (ios_adapter/ios_tools.py): the text, QR codes and barcodes in a workspace
/// picture, recognized on the phone by Vision. Nothing is uploaded, so it also works with a model
/// that cannot see pictures. Called on the engine's threads.
enum PhoneVision {
    private static let maxBytes = 40 * 1024 * 1024
    private static let maxLines = 2000

    static func register(_ registry: NativeRegistry) {
        registry.register("IosVision", [
            "recognize": { args in
                let request = JSON.object(try args.string(0)) ?? [:]
                do {
                    return JSON.ok(try recognize(request))
                } catch {
                    return JSON.failure(error.localizedDescription)
                }
            },
        ])
    }

    /// Also the self-check's read_image_text step (NativeSelfCheck).
    static func recognize(_ request: [String: Any]) throws -> [String: Any] {
        guard let path = request["path"] as? String, path.hasPrefix("/") else {
            throw UserFacingError("no picture was given")
        }
        let url = URL(fileURLWithPath: path)
        let size = (try? url.resourceValues(forKeys: [.fileSizeKey]).fileSize) ?? 0
        guard size > 0 else { throw UserFacingError("the picture is empty or missing") }
        guard size <= maxBytes else { throw UserFacingError("the picture is larger than 40 MB") }
        guard let source = CGImageSourceCreateWithURL(url as CFURL, nil),
              let image = CGImageSourceCreateImageAtIndex(source, 0, nil)
        else { throw UserFacingError("this file is not a picture the phone can read") }
        let properties = CGImageSourceCopyPropertiesAtIndex(source, 0, nil) as? [CFString: Any]
        let orientation = (properties?[kCGImagePropertyOrientation] as? UInt32).flatMap(CGImagePropertyOrientation.init)
            ?? .up

        let text = VNRecognizeTextRequest()
        text.recognitionLevel = (request["fast"] as? Bool) == true ? .fast : .accurate
        text.usesLanguageCorrection = true
        text.automaticallyDetectsLanguage = true
        let wanted = (request["languages"] as? [String]).flatMap { $0.isEmpty ? nil : $0 }
            ?? ["zh-Hans", "zh-Hant", "en-US", "ja-JP", "ko-KR"]
        let supported = (try? text.supportedRecognitionLanguages()) ?? []
        let languages = wanted.filter { supported.contains($0) }
        if !languages.isEmpty { text.recognitionLanguages = languages }
        let codes = VNDetectBarcodesRequest()
        do {
            try VNImageRequestHandler(cgImage: image, orientation: orientation, options: [:]).perform([text, codes])
        } catch {
            throw UserFacingError("text recognition failed on this picture")
        }

        // Top to bottom, then left to right; Vision's boxes start at the bottom left.
        let observations = (text.results ?? []).sorted {
            let first = $0.boundingBox, second = $1.boundingBox
            if abs(first.midY - second.midY) > min(first.height, second.height) / 2 { return first.midY > second.midY }
            return first.minX < second.minX
        }
        var lines: [[String: Any]] = []
        for observation in observations.prefix(maxLines) {
            guard let candidate = observation.topCandidates(1).first else { continue }
            let box = observation.boundingBox
            lines.append([
                "text": candidate.string,
                "confidence": (Double(candidate.confidence) * 100).rounded() / 100,
                // Fractions of the picture, from its top left corner.
                "box": [round3(box.minX), round3(1 - box.maxY), round3(box.width), round3(box.height)],
            ])
        }
        var barcodes: [[String: Any]] = (codes.results ?? []).compactMap { code in
            guard let payload = code.payloadStringValue, !payload.isEmpty else { return nil }
            return ["kind": code.symbology.rawValue.replacingOccurrences(of: "VNBarcodeSymbology", with: ""),
                    "value": String(payload.prefix(4000))]
        }
        // Core Image's QR detector where Vision finds no code (the Simulator, some older devices),
        // as DeviceLink.decodeQr does for pairing codes. It reads QR codes only.
        if barcodes.isEmpty {
            let detector = CIDetector(ofType: CIDetectorTypeQRCode, context: nil,
                                      options: [CIDetectorAccuracy: CIDetectorAccuracyHigh])
            let picture = CIImage(cgImage: image).oriented(orientation)
            barcodes = (detector?.features(in: picture) ?? []).compactMap { feature in
                guard let text = (feature as? CIQRCodeFeature)?.messageString, !text.isEmpty else { return nil }
                return ["kind": "QR", "value": String(text.prefix(4000))]
            }
        }
        return [
            "text": lines.compactMap { $0["text"] as? String }.joined(separator: "\n"),
            "lines": lines,
            "barcodes": barcodes,
            "width": image.width, "height": image.height,
            "languages": languages,
            "truncated": observations.count > maxLines,
        ]
    }

    private static func round3(_ value: CGFloat) -> Double { (Double(value) * 1000).rounded() / 1000 }
}

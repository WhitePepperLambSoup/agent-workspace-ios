#!/bin/bash
# Writes what this Xcode's SDKs declare for the newer APIs the app uses or is about to use, so the
# Swift code is written against the real declarations (the CI is the only Mac): the iPhone Duo's
# fold, Apple's on-device model, translation, speech, Visual Intelligence, Spotlight entities,
# Focus filters, scanning, and the simulator's devices.
# Usage: probe_sdk.sh <output file>
set -uo pipefail

OUT="$1"
mkdir -p "$(dirname "$OUT")"
SDK="$(xcrun --sdk iphoneos --show-sdk-path)"
WATCH_SDK="$(xcrun --sdk watchos --show-sdk-path 2>/dev/null || true)"

interface() {  # framework → its arm64e iOS .swiftinterface
    find "$SDK/System/Library/Frameworks/$1.framework" -name "arm64e-apple-ios.swiftinterface" 2>/dev/null | head -1
}

look() {  # framework, pattern, lines after
    local file
    file="$(interface "$1")"
    echo "=== $1: $2"
    if [ -z "$file" ]; then
        echo "(no swiftinterface)"
        return
    fi
    grep -n -E -A "${3:-2}" "$2" "$file" | head -80
}

{
    echo "Xcode: $(xcodebuild -version | tr '\n' ' ')"
    echo "iOS SDK: $SDK"
    echo "watchOS SDK: ${WATCH_SDK:-none}"
    echo
    echo "=== simulator device types"
    xcrun simctl list devicetypes | grep -E "iPhone|iPad" | grep -v -E "iPad|iPhone [0-9]+( |$)|iPhone (SE|X)" | tail -40
    echo
    echo "=== simulator runtimes"
    xcrun simctl list runtimes
    echo
    echo "=== simctl io"
    xcrun simctl io 2>&1 | head -60
    echo
    echo "=== simctl commands"
    xcrun simctl help 2>&1 | head -80
    echo

    look UIKit "reservedRegion|ReservedRegion" 4
    look UIKit "Hinge|hinge" 3
    look UIKit "UIWindowScene.*[Rr]esiz|isFullScreen|SceneSizeRestrictions" 3
    look UIKit "UIKeyCommand\(" 2
    look SwiftUI "reservedRegions|onHingeChange" 3
    look WebKit "reservedRegion|fold|Fold" 2
    echo "=== WebKit headers: fold / viewport segments"
    grep -rn -E "fold|Fold|viewportSegment|DevicePosture" "$SDK/System/Library/Frameworks/WebKit.framework/Headers" 2>/dev/null | head -20

    look FoundationModels "class LanguageModelSession|public init\(|func respond|func streamResponse|struct Instructions|availability|enum Availability" 2
    look FoundationModels "protocol Tool|DynamicGenerationSchema|struct GenerationSchema|struct GeneratedContent|contextSize|tokenCount" 2
    look Translation "class TranslationSession|init\(installedSource|func translate|LanguageAvailability" 3
    look Speech "class SpeechAnalyzer|class SpeechTranscriber|class DictationTranscriber|AssetInventory|func analyzeSequence|init\(locale" 2
    look VisualIntelligence "SemanticContentDescriptor|IntentValueQuery" 3
    look AppIntents "protocol IndexedEntity|IntentValueQuery|SetFocusFilterIntent|protocol AppShortcutsProvider" 2
    look CoreSpotlight "class CSSearchableItem |CSSearchableIndex|associateAppEntity" 2
    look VisionKit "class VNDocumentCameraViewController|class DataScannerViewController" 2
    look Vision "struct RecognizeTextRequest|class VNRecognizeTextRequest" 2
    look EventKit "case reminder|requestFullAccessToReminders|class EKReminder" 2
    if [ -n "$WATCH_SDK" ]; then
        echo "=== watchOS WatchConnectivity"
        find "$WATCH_SDK/System/Library/Frameworks/WatchConnectivity.framework" -name "*.h" | head -3
    fi
} > "$OUT" 2>&1

echo "SDK probe written to $OUT ($(wc -l < "$OUT") lines)"

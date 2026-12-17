#!/bin/bash
# Pictures of the Apple Watch app's pages on the smallest simulated watch, with the sample text of
# Watch/WatchModel.swift (--shot): a simulated watch has no iPhone to get conversations from.
# Usage: watch_shots.sh <path/to/AgentWatch.app> <output dir>
set -uo pipefail

APP="$1"
OUT="$2"
mkdir -p "$OUT"
BUNDLE_ID="$(/usr/libexec/PlistBuddy -c 'Print :CFBundleIdentifier' "$APP/Info.plist")"
SIMCTL="$(xcrun -f simctl)"

limit() {  # seconds, command...
    local secs="$1"
    shift
    perl -e 'alarm shift @ARGV; exec @ARGV or die "exec: $!\n"' "$secs" "$@"
}

UDID="$(limit 120 "$SIMCTL" list devices available --json | python3 -c '
import json, re, sys
found = []
for runtime, devices in json.load(sys.stdin)["devices"].items():
    version = re.search(r"watchOS-(\d+)-(\d+)", runtime)
    for device in devices if version else []:
        size = re.search(r"(\d+) ?mm", device["name"])
        found.append((-int(version[1]), -int(version[2]), int(size[1]) if size else 99, device["name"], device["udid"]))
if found:
    print(min(found)[4])
    print(min(found)[3], file=sys.stderr)
')"
if [ -z "$UDID" ]; then
    echo "no watch simulator in this Xcode: skipped" | tee "$OUT/skipped.txt"
    exit 0
fi
limit 300 "$SIMCTL" boot "$UDID" 2>/dev/null || true
limit 420 "$SIMCTL" bootstatus "$UDID" -b > /dev/null || { echo "did not boot" | tee "$OUT/skipped.txt"; exit 1; }
limit 60 "$SIMCTL" spawn "$UDID" defaults write -g AppleLanguages -array zh-Hans en || true
limit 240 "$SIMCTL" install "$UDID" "$APP" || { echo "not installed" | tee "$OUT/skipped.txt"; exit 1; }
for page in home conversation approval locked; do
    limit 60 "$SIMCTL" launch --terminate-running-process "$UDID" "$BUNDLE_ID" --shot "$page" || true
    sleep 8
    limit 30 "$SIMCTL" io "$UDID" screenshot "$OUT/$page.png" || true
done
limit 120 "$SIMCTL" shutdown "$UDID" 2>/dev/null || true
ls -l "$OUT"

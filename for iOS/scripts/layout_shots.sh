#!/bin/bash
# The app at the sizes it has to fill besides an iPhone: an iPad and the iPhone Duo's inner screen.
# For each device: install, start with --layout-walk (App/Web/SmokeWalk.swift), take a picture of
# each step, and keep diagnostics/layout.json (window size, size classes, the page's layout, the
# fold). A device this Xcode does not have is skipped; a step that does not come is not a failure.
# Usage: layout_shots.sh <path/to/AgentWorkspace.app> <output dir>
set -uo pipefail

APP="$1"
OUT="$2"
BUNDLE_ID="$(/usr/libexec/PlistBuddy -c 'Print :CFBundleIdentifier' "$APP/Info.plist")"
mkdir -p "$OUT"

device_udid() {  # the newest runtime's available device whose name starts with $1
    xcrun simctl list devices available --json | python3 -c '
import json, re, sys
prefix = sys.argv[1]
best = None
for runtime, devices in json.load(sys.stdin)["devices"].items():
    m = re.search(r"iOS-(\d+)-(\d+)", runtime)
    if not m:
        continue
    for d in devices:
        if d.get("isAvailable") and d["name"].startswith(prefix):
            key = ((int(m.group(1)), int(m.group(2))), d["name"])
            if best is None or key > best[0]:
                best = (key, d["udid"])
print(best[1] if best else "")
' "$1"
}

shoot() {  # label, device name prefix
    local label="$1" prefix="$2" udid dir data status walk shot start step last
    udid="$(device_udid "$prefix")"
    dir="$OUT/$label"
    mkdir -p "$dir"
    if [ -z "$udid" ]; then
        echo "[$label] no '$prefix' simulator in this Xcode: skipped" | tee "$dir/skipped.txt"
        return
    fi
    echo "[$label] $prefix: $udid"
    xcrun simctl boot "$udid" 2>/dev/null || true
    xcrun simctl bootstatus "$udid" -b >/dev/null
    xcrun simctl spawn "$udid" defaults write -g AppleLanguages -array zh-Hans en || true
    xcrun simctl install "$udid" "$APP"
    xcrun simctl launch "$udid" "$BUNDLE_ID" --smoke-walk --layout-walk >/dev/null
    data="$(xcrun simctl get_app_container "$udid" "$BUNDLE_ID" data)"
    status="$data/Library/Application Support/AgentWorkspace/diagnostics/startup.json"
    walk="$data/Library/Application Support/AgentWorkspace/diagnostics/walk.txt"
    shot="$data/Library/Application Support/AgentWorkspace/diagnostics/walk-shot.txt"
    start=$(date +%s)
    while [ $(( $(date +%s) - start )) -lt 300 ]; do
        state="$(python3 -c 'import json,sys; d=json.load(open(sys.argv[1])); print(d.get("engine",""), d.get("page",""))' "$status" 2>/dev/null || true)"
        [ "$state" = "ready ready" ] && break
        case "$state" in failed*) break ;; esac
        sleep 2
    done
    echo "[$label] start-up: ${state:-none} after $(( $(date +%s) - start )) s"
    xcrun simctl io "$udid" screenshot "$dir/start.png" >/dev/null 2>&1 || true
    printf 'watching' > "$shot"
    last=""
    start=$(date +%s)
    while [ $(( $(date +%s) - start )) -lt 240 ]; do
        step="$(cat "$walk" 2>/dev/null || true)"
        if [ -n "$step" ] && [ "$step" != "$last" ]; then
            [ "$step" = "done" ] && break
            xcrun simctl io "$udid" screenshot "$dir/$step.png" >/dev/null 2>&1 || true
            printf '%s' "$step" > "$shot"
            last="$step"
        fi
        sleep 1
    done
    echo "[$label] walk: last step ${last:-none}"
    cp "$data/Library/Application Support/AgentWorkspace/diagnostics/layout.json" "$dir/" 2>/dev/null || true
    cat "$dir/layout.json" 2>/dev/null || echo "[$label] (no layout.json)"
    echo
    xcrun simctl terminate "$udid" "$BUNDLE_ID" 2>/dev/null || true
    xcrun simctl shutdown "$udid" 2>/dev/null || true
}

shoot ipad "iPad Pro 13-inch"
shoot iphone-duo "iPhone Duo"
exit 0

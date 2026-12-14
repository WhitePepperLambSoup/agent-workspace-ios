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
xcrun simctl list devicetypes > "$OUT/devicetypes.txt" 2>&1 || true

# The newest runtime's available device whose name matches the pattern; when there is none, one is
# made from the newest device type that matches and the newest runtime that runs it.
device_udid() {
    python3 - "$1" <<'PY'
import json, re, subprocess, sys
pattern = re.compile(sys.argv[1], re.I)
def simctl(*args):
    return json.loads(subprocess.run(["xcrun", "simctl", "list", *args, "--json"], capture_output=True, text=True).stdout)
def version(identifier):
    m = re.search(r"iOS-(\d+)-(\d+)", identifier)
    return (int(m.group(1)), int(m.group(2))) if m else None
best = None
for runtime, devices in simctl("devices", "available")["devices"].items():
    v = version(runtime)
    for d in devices if v else []:
        if d.get("isAvailable") and pattern.search(d["name"]):
            key = (v, d["name"])
            if best is None or key > best[0]:
                best = (key, d["udid"])
if best:
    print(best[1])
    sys.exit()
types = [t for t in simctl("devicetypes")["devicetypes"] if pattern.search(t["name"])]
runtimes = [r for r in simctl("runtimes")["runtimes"] if r.get("isAvailable") and version(r["identifier"])]
for t in reversed(types):
    fits = [r for r in runtimes if any(s["identifier"] == t["identifier"] for s in r.get("supportedDeviceTypes", []))]
    if fits:
        runtime = max(fits, key=lambda r: version(r["identifier"]))
        made = subprocess.run(["xcrun", "simctl", "create", t["name"], t["identifier"], runtime["identifier"]],
                              capture_output=True, text=True)
        print(made.stdout.strip())
        sys.exit()
print("")
PY
}

# A picture of every screen the device shows; a device with two screens needs --display.
snap() {  # udid, file without .png, dir
    local udid="$1" base="$2" display
    xcrun simctl io "$udid" screenshot "$base.png" >/dev/null 2>&1 && return
    for display in Internal-1 Internal-2 internal external; do
        xcrun simctl io "$udid" screenshot --display="$display" "$base-$display.png" >/dev/null 2>&1 || rm -f "$base-$display.png"
    done
}

shoot() {  # label, device name pattern
    local label="$1" pattern="$2" udid dir data status walk shot start step last
    udid="$(device_udid "$pattern")"
    dir="$OUT/$label"
    mkdir -p "$dir"
    if [ -z "$udid" ]; then
        echo "[$label] no simulator matching '$pattern' in this Xcode: skipped" | tee "$dir/skipped.txt"
        return
    fi
    echo "[$label] $pattern: $udid"
    xcrun simctl boot "$udid" 2>/dev/null || true
    xcrun simctl bootstatus "$udid" -b >/dev/null
    xcrun simctl io "$udid" enumerate > "$dir/displays.txt" 2>&1 || true
    xcrun simctl ui "$udid" > "$dir/ui.txt" 2>&1 || true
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
    snap "$udid" "$dir/start"
    printf 'watching' > "$shot"
    last=""
    start=$(date +%s)
    while [ $(( $(date +%s) - start )) -lt 240 ]; do
        step="$(cat "$walk" 2>/dev/null || true)"
        if [ -n "$step" ] && [ "$step" != "$last" ]; then
            [ "$step" = "done" ] && break
            snap "$udid" "$dir/$step"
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

shoot ipad "^iPad Pro 13-inch"
shoot iphone-duo "Duo|Fold"
exit 0

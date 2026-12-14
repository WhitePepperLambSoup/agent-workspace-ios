#!/bin/bash
# Installs a simulator build, starts it and waits until the engine and the page report ready.
# Leaves screenshots, the start-up record and the app log in the output folder.
# Usage: smoke_simulator.sh <path/to/AgentWorkspace.app> <output dir> [timeout seconds]
set -euo pipefail

APP="$1"
OUT="$2"
TIMEOUT="${3:-240}"
BUNDLE_ID="$(/usr/libexec/PlistBuddy -c 'Print :CFBundleIdentifier' "$APP/Info.plist")"
mkdir -p "$OUT"

# Newest iPhone simulator on the newest iOS runtime.
DEVICE_JSON="$(xcrun simctl list devices available --json)"
UDID="$(python3 - "$DEVICE_JSON" <<'PY'
import json, re, sys
data = json.loads(sys.argv[1])["devices"]
def version(runtime):
    m = re.search(r"iOS-(\d+)-(\d+)", runtime)
    return (int(m.group(1)), int(m.group(2))) if m else (0, 0)
best = None
for runtime, devices in data.items():
    if "iOS" not in runtime:
        continue
    for d in devices:
        if d.get("isAvailable") and d["name"].startswith("iPhone") and "Pro" in d["name"]:
            key = (version(runtime), d["name"])
            if best is None or key > best[0]:
                best = (key, d["udid"])
print(best[1] if best else "")
PY
)"
if [ -z "$UDID" ]; then
    echo "No iPhone simulator available" >&2
    exit 1
fi
echo "Simulator: $UDID"
xcrun simctl boot "$UDID" 2>/dev/null || true
xcrun simctl bootstatus "$UDID" -b
# Chinese UI, like the primary audience.
xcrun simctl spawn "$UDID" defaults write -g AppleLanguages -array zh-Hans en || true
xcrun simctl install "$UDID" "$APP"

LOG_PID=""
xcrun simctl spawn "$UDID" log stream --level debug --style compact \
    --predicate 'process == "AgentWorkspace"' > "$OUT/app.log" 2>&1 &
LOG_PID=$!
trap '[ -n "$LOG_PID" ] && kill "$LOG_PID" 2>/dev/null || true' EXIT

# --smoke-walk: once ready, the app opens the menu and some settings pages (App/Web/SmokeWalk.swift).
xcrun simctl launch "$UDID" "$BUNDLE_ID" --smoke-walk
DATA="$(xcrun simctl get_app_container "$UDID" "$BUNDLE_ID" data)"
STATUS="$DATA/Library/Application Support/AgentWorkspace/diagnostics/startup.json"
WALK="$DATA/Library/Application Support/AgentWorkspace/diagnostics/walk.txt"

start=$(date +%s)
shot=0
result="timeout"
while true; do
    now=$(date +%s)
    elapsed=$((now - start))
    if [ $((elapsed / 20)) -ge "$shot" ]; then
        xcrun simctl io "$UDID" screenshot "$OUT/screen-$(printf %03d "$elapsed")s.png" >/dev/null 2>&1 || true
        shot=$((shot + 1))
    fi
    if [ -f "$STATUS" ]; then
        state="$(python3 -c 'import json,sys; d=json.load(open(sys.argv[1])); print(d.get("engine",""), d.get("page",""))' "$STATUS" 2>/dev/null || true)"
        case "$state" in
            "failed"*) result="engine failed"; break ;;
            "ready ready") result="ready"; break ;;
        esac
    fi
    if [ "$elapsed" -ge "$TIMEOUT" ]; then
        break
    fi
    sleep 2
done

sleep 3
xcrun simctl io "$UDID" screenshot "$OUT/screen-final.png" >/dev/null 2>&1 || true
if [ "$result" = "ready" ]; then
    # One screenshot per step of the page walk; a missing step is not a failure. The walk waits
    # for each picture: the step's name written back to walk-shot.txt ("watching" starts it).
    # 14 minutes: its last step waits up to 8 for the self-check it started on 设备与工具.
    SHOT="$DATA/Library/Application Support/AgentWorkspace/diagnostics/walk-shot.txt"
    printf 'watching' > "$SHOT"
    last=""
    walk_start=$(date +%s)
    while [ $(( $(date +%s) - walk_start )) -lt 840 ]; do
        step="$(cat "$WALK" 2>/dev/null || true)"
        if [ -n "$step" ] && [ "$step" != "$last" ]; then
            [ "$step" = "done" ] && break
            xcrun simctl io "$UDID" screenshot "$OUT/walk-$step.png" >/dev/null 2>&1 || true
            printf '%s' "$step" > "$SHOT"
            last="$step"
        fi
        sleep 1
    done
    echo "Page walk: last step ${last:-none}"
    # The native tools' own test (App/Web/NativeSelfCheck.swift), which the walk starts with the
    # 运行自检 button and waits for; this wait only matters when the walk stopped early.
    CHECK="$DATA/Library/Application Support/AgentWorkspace/diagnostics/selfcheck.json"
    check_start=$(date +%s)
    # 8 minutes: the Python sandbox's checks start Pyodide cold and fetch packages that are not in the app.
    while [ $(( $(date +%s) - check_start )) -lt 480 ]; do
        python3 -c 'import json,sys; sys.exit(0 if json.load(open(sys.argv[1])).get("done") else 1)' "$CHECK" 2>/dev/null && break
        sleep 2
    done
    echo "--- native self-check ---"
    cat "$CHECK" 2>/dev/null || echo "(no self-check record)"
    echo
fi
cp "$STATUS" "$OUT/startup.json" 2>/dev/null || true
cp -R "$DATA/Library/Application Support/AgentWorkspace/diagnostics" "$OUT/diagnostics" 2>/dev/null || true
echo "Start-up result: $result after $(( $(date +%s) - start )) s"
# The layout step boots other Simulators next; this one running beside them slowed their start-up
# past the engine's deadline.
xcrun simctl terminate "$UDID" "$BUNDLE_ID" 2>/dev/null || true
xcrun simctl shutdown "$UDID" 2>/dev/null || true
cat "$OUT/startup.json" 2>/dev/null || true
if [ "$result" != "ready" ]; then
    echo "--- last app log lines ---"
    tail -n 120 "$OUT/app.log" || true
    exit 1
fi

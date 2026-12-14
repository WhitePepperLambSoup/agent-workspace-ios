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
SIMCTL="$(xcrun -f simctl)"
mkdir -p "$OUT"

# Every simctl call has a time limit: one that never returned once held the job until its
# 100-minute limit, with no log left. perl's alarm survives exec, so the call itself is stopped.
limit() {  # seconds, command...
    local secs="$1"
    shift
    perl -e 'alarm shift @ARGV; exec @ARGV or die "exec: $!\n"' "$secs" "$@"
}
note() {  # what is happening, with the time, also kept in progress.txt
    echo "[$(date +%H:%M:%S)] $*" | tee -a "$OUT/progress.txt"
}

limit 60 "$SIMCTL" list devicetypes > "$OUT/devicetypes.txt" 2>&1 || true
# Its commands, to see whether this Xcode can open or close the Duo's fold from a script (the
# command list has no fold command; io and ui are the likely places).
{ limit 60 "$SIMCTL" help io; limit 60 "$SIMCTL" help ui; } > "$OUT/simctl-help.txt" 2>&1 || true

# The newest runtime's available device whose name matches the pattern; when there is none, one is
# made from the newest device type that matches and the newest runtime that runs it.
device_udid() {
    python3 - "$1" "$SIMCTL" <<'PY'
import json, re, subprocess, sys
pattern = re.compile(sys.argv[1], re.I)
SIMCTL = sys.argv[2]
def simctl(*args):
    return json.loads(subprocess.run([SIMCTL, "list", *args, "--json"], capture_output=True, text=True,
                                     timeout=120).stdout)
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
        made = subprocess.run([SIMCTL, "create", t["name"], t["identifier"], runtime["identifier"]],
                              capture_output=True, text=True, timeout=180)
        print(made.stdout.strip())
        sys.exit()
print("")
PY
}

# The displays of a device with more than one, as "id=name" lines (empty: one display). Asked for
# "internal", such a device lists them instead: on the iPhone Duo "--display=3  LCD-1 (primary-1)
# 2007x2853" (inner) and "--display=1  LCD (primary) 1398x2034" (outer); naming none hung there.
display_list() {  # udid, scratch file
    limit 30 "$SIMCTL" io "$1" screenshot --display=internal "$2" 2>&1 \
        | sed -n 's/^[[:space:]]*--display=\([^[:space:]]*\)[[:space:]]*\([^[:space:]]*\).*/\1=\2/p'
    rm -f "$2"
}

# A picture of every display. What simctl said when a try failed goes to snap-errors.txt (exit
# 142: stopped at the time limit). The app keeps a picture of its own window too
# (layout-<step>.png, App/Web/SmokeWalk.swift).
snap() {  # udid, file without .png, display list (display_list)
    local udid="$1" base="$2" displays="$3" display id name errors
    errors="$(dirname "$base")/snap-errors.txt"
    echo "--- $(basename "$base") $(date +%H:%M:%S)" >> "$errors"
    if [ -z "$displays" ]; then
        limit 30 "$SIMCTL" io "$udid" screenshot "$base.png" >/dev/null 2>>"$errors" \
            || echo "default display: exit $?" >> "$errors"
        return
    fi
    for display in $displays; do
        id="${display%%=*}"
        name="${display#*=}"
        limit 30 "$SIMCTL" io "$udid" screenshot --display="$id" "$base-$name.png" >/dev/null 2>>"$errors" \
            || { echo "display $id ($name): exit $?" >> "$errors"; rm -f "$base-$name.png"; }
    done
}

shoot() {  # label, device name pattern
    local label="$1" pattern="$2" udid dir data status walk shot start step last state log_pid walk_limit displays
    note "[$label] looking for a simulator matching '$pattern'"
    udid="$(device_udid "$pattern")"
    dir="$OUT/$label"
    mkdir -p "$dir"
    if [ -z "$udid" ]; then
        note "[$label] no simulator matching '$pattern' in this Xcode: skipped"
        echo "no simulator matching '$pattern'" > "$dir/skipped.txt"
        return
    fi
    note "[$label] $pattern: $udid, booting"
    limit 300 "$SIMCTL" boot "$udid" 2>/dev/null || true
    if ! limit 420 "$SIMCTL" bootstatus "$udid" -b >/dev/null; then
        note "[$label] did not finish booting within 7 min: skipped"
        echo "did not boot" > "$dir/skipped.txt"
        limit 120 "$SIMCTL" shutdown "$udid" 2>/dev/null || true
        return
    fi
    note "[$label] booted, installing"
    # (`io enumerate` and `ui` with no option ran to their time limit on both devices: not asked.)
    displays="$(display_list "$udid" "$dir/probe.png")"
    [ -z "$displays" ] || note "[$label] displays: $(echo $displays)"
    limit 60 "$SIMCTL" spawn "$udid" defaults write -g AppleLanguages -array zh-Hans en || true
    if ! limit 300 "$SIMCTL" install "$udid" "$APP"; then
        note "[$label] install failed or took over 5 min: skipped"
        echo "not installed" > "$dir/skipped.txt"
        limit 120 "$SIMCTL" shutdown "$udid" 2>/dev/null || true
        return
    fi
    note "[$label] installed, launching"
    "$SIMCTL" spawn "$udid" log stream --level debug --style compact \
        --predicate 'process == "AgentWorkspace"' > "$dir/app.log" 2>&1 &
    log_pid=$!
    limit 120 "$SIMCTL" launch "$udid" "$BUNDLE_ID" --smoke-walk --layout-walk >/dev/null || note "[$label] launch did not answer"
    data="$(limit 60 "$SIMCTL" get_app_container "$udid" "$BUNDLE_ID" data)"
    status="$data/Library/Application Support/AgentWorkspace/diagnostics/startup.json"
    walk="$data/Library/Application Support/AgentWorkspace/diagnostics/walk.txt"
    shot="$data/Library/Application Support/AgentWorkspace/diagnostics/walk-shot.txt"
    start=$(date +%s)
    # The engine's own deadline in the Simulator is 480 s (App/Engine/EngineController.swift).
    while [ $(( $(date +%s) - start )) -lt 510 ]; do
        state="$(python3 -c 'import json,sys; d=json.load(open(sys.argv[1])); print(d.get("engine",""), d.get("page",""))' "$status" 2>/dev/null || true)"
        [ "$state" = "ready ready" ] && break
        case "$state" in failed*) break ;; esac
        sleep 2
    done
    note "[$label] start-up: ${state:-none} after $(( $(date +%s) - start )) s"
    cp "$status" "$dir/startup.json" 2>/dev/null || true
    case "$state" in
        "ready ready") ;;
        *)
            cat "$dir/startup.json" 2>/dev/null || true
            echo "--- [$label] last app log lines ---"
            tail -n 60 "$dir/app.log" 2>/dev/null || true
            ;;
    esac
    snap "$udid" "$dir/start" "$displays"
    printf 'watching' > "$shot"
    last=""
    start=$(date +%s)
    walk_limit=240
    [ "$state" = "ready ready" ] || walk_limit=0
    while [ $(( $(date +%s) - start )) -lt "$walk_limit" ]; do
        step="$(cat "$walk" 2>/dev/null || true)"
        if [ -n "$step" ] && [ "$step" != "$last" ]; then
            [ "$step" = "done" ] && break
            snap "$udid" "$dir/$step" "$displays"
            printf '%s' "$step" > "$shot"
            last="$step"
        fi
        sleep 1
    done
    note "[$label] walk: last step ${last:-none}"
    cp "$data/Library/Application Support/AgentWorkspace/diagnostics/layout.json" "$dir/" 2>/dev/null || true
    cp "$data/Library/Application Support/AgentWorkspace/diagnostics/layout-steps.json" "$dir/" 2>/dev/null || true
    cp "$data/Library/Application Support/AgentWorkspace/diagnostics/"layout-*.png "$dir/" 2>/dev/null || true
    cat "$dir/layout.json" 2>/dev/null || echo "[$label] (no layout.json)"
    echo
    limit 60 "$SIMCTL" terminate "$udid" "$BUNDLE_ID" 2>/dev/null || true
    kill "$log_pid" 2>/dev/null || true
    limit 120 "$SIMCTL" shutdown "$udid" 2>/dev/null || true
    note "[$label] done"
}

shoot ipad "^iPad Pro 13-inch"
shoot iphone-duo "Duo|Fold"
exit 0

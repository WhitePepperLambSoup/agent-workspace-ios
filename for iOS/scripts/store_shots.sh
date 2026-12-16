#!/bin/bash
# The App Store screenshots, from the app itself in the Simulator: it carries out the tasks of
# store/shots/walk.js (files, the Python sandbox, web requests), the model's turns come from a
# recording of a real model (store/shots/replay_server.py), and simctl takes each picture.
# Usage: store_shots.sh <path/to/AgentWorkspace.app> <output dir> <iphone|ipad>
set -uo pipefail

APP="$1"
OUT="$2"
DEVICE="$3"
HERE="$(cd "$(dirname "$0")/.." && pwd)"
SHOTS="$HERE/store/shots"
BUNDLE_ID="$(/usr/libexec/PlistBuddy -c 'Print :CFBundleIdentifier' "$APP/Info.plist")"
SIMCTL="$(xcrun -f simctl)"
PORT=8899
mkdir -p "$OUT"

# One size per device is enough for the store: 6.9" iPhone 1320x2868, 13" iPad 2064x2752.
case "$DEVICE" in
    iphone) PATTERN='^iPhone .*Pro Max$' ;;
    ipad) PATTERN='^iPad Pro 13-inch' ;;
    *) echo "unknown device $DEVICE" >&2; exit 2 ;;
esac

limit() {  # seconds, command...
    local secs="$1"
    shift
    perl -e 'alarm shift @ARGV; exec @ARGV or die "exec: $!\n"' "$secs" "$@"
}
note() { echo "[$(date +%H:%M:%S)] $*" | tee -a "$OUT/progress.txt"; }

UDID="$(python3 - "$PATTERN" "$SIMCTL" <<'PY'
import json, re, subprocess, sys
pattern, simctl = re.compile(sys.argv[1]), sys.argv[2]
best = None
listed = json.loads(subprocess.run([simctl, "list", "devices", "available", "--json"], capture_output=True, text=True).stdout)
for runtime, devices in listed["devices"].items():
    m = re.search(r"iOS-(\d+)-(\d+)", runtime)
    for d in devices if m else []:
        if d.get("isAvailable") and pattern.search(d["name"]):
            key = ((int(m.group(1)), int(m.group(2))), d["name"])
            if best is None or key > best[0]:
                best = (key, d["udid"])
print(best[1] if best else "")
PY
)"
[ -n "$UDID" ] || { echo "no simulator matching $PATTERN" >&2; exit 1; }
note "$DEVICE: $UDID"

python3 "$SHOTS/replay_server.py" "$SHOTS/replies.json" "$PORT" > "$OUT/replay.log" 2>&1 &
REPLAY=$!
LOG_PID=""
trap 'kill $REPLAY $LOG_PID 2>/dev/null || true' EXIT

# The language is written while the device is shut down, so the system and the web view start in it.
PREFS="$HOME/Library/Developer/CoreSimulator/Devices/$UDID/data/Library/Preferences"
boot_in() {  # language, locale
    limit 120 "$SIMCTL" shutdown "$UDID" 2>/dev/null || true
    mkdir -p "$PREFS"
    [ -f "$PREFS/.GlobalPreferences.plist" ] || plutil -create binary1 "$PREFS/.GlobalPreferences.plist"
    plutil -replace AppleLanguages -json "[\"$1\"]" "$PREFS/.GlobalPreferences.plist"
    plutil -replace AppleLocale -string "$2" "$PREFS/.GlobalPreferences.plist"
    limit 300 "$SIMCTL" boot "$UDID" || true
    limit 420 "$SIMCTL" bootstatus "$UDID" -b >/dev/null || { note "did not boot"; return 1; }
    # The status bar of a product page: full battery and signal, a fixed time.
    # Right after booting it may not answer yet.
    for TRY in 1 2 3 4; do
        limit 60 "$SIMCTL" status_bar "$UDID" override --time 9:41 --dataNetwork wifi --wifiMode active --wifiBars 3 \
            --cellularMode active --cellularBars 4 --operatorName "" --batteryState charged --batteryLevel 100 \
            && return 0
        sleep 10
    done
    note "the status bar was not set"
    return 1
}

start_app() {  # locale, language: until the page is up; 1 when it is not
    limit 180 "$SIMCTL" launch "$UDID" "$BUNDLE_ID" --smoke-walk --store-walk -AppleLanguages "($2)" -AppleLocale "$1" >/dev/null \
        || note "launch did not answer"
    START=$(date +%s)
    STATE=""
    while [ $(( $(date +%s) - START )) -lt 510 ]; do
        STATE="$(python3 -c 'import json,sys; d=json.load(open(sys.argv[1])); print(d.get("engine",""), d.get("page",""))' "$DIAG/startup.json" 2>/dev/null || true)"
        [ "$STATE" = "ready ready" ] && return 0
        case "$STATE" in failed*|*incomplete) break ;; esac
        sleep 2
    done
    return 1
}

snap() {  # step: three tries, simctl itself has crashed while taking one
    local try
    for try in 1 2 3; do
        limit 60 "$SIMCTL" io "$UDID" screenshot "$DIR/$1.png" >/dev/null 2>>"$OUT/snap-errors.txt" \
            && [ -s "$DIR/$1.png" ] && return 0
        sleep 2
    done
    note "no picture of $1"
    return 1
}

# What the processes were waiting for, when the walk stops moving: the simulator's own services
# have hung on a CI machine, and the app's log alone does not tell that from a fault of the app.
record_stall() {
    local pid
    for pid in $(pgrep -x AgentWorkspace | head -1) $(pgrep -f com.apple.WebKit.WebContent | head -3) $(pgrep -f com.apple.WebKit.GPU | head -2); do
        limit 60 sample "$pid" 2 -file "$DIR/stalled-$pid.txt" >/dev/null 2>&1 || true
    done
}

end_walk() {
    cp "$DIAG/store-walk.txt" "$DIAG/startup.json" "$DIR/" 2>/dev/null || true
    kill "$LOG_PID" 2>/dev/null || true
    limit 60 "$SIMCTL" terminate "$UDID" "$BUNDLE_ID" 2>/dev/null || true
}

INSTALLED=""
walk_language() {  # language, locale, the system's language: 0 with every picture taken
    local last="" step="" moved complete=0
    LANGUAGE="$1"
    DIR="$OUT/$LANGUAGE/$DEVICE"
    mkdir -p "$DIR"
    rm -f "$DIR"/*.png
    note "[$LANGUAGE] booting"
    boot_in "$3" "$2" || return 1
    if [ -z "$INSTALLED" ]; then
        note "installing"
        limit 600 "$SIMCTL" install "$UDID" "$APP" || { note "not installed"; return 1; }
        INSTALLED=1
    fi
    DATA="$(limit 60 "$SIMCTL" get_app_container "$UDID" "$BUNDLE_ID" data)"
    [ -d "$DATA" ] || { note "no folder of the app"; return 1; }
    # A fresh start for each language: no conversations, no web storage.
    rm -rf "$DATA/Library/Application Support" "$DATA/Library/WebKit" "$DATA/Library/Caches" "$DATA/Documents"/*
    FILES="$DATA/Library/Application Support/AgentWorkspace"
    DIAG="$FILES/diagnostics"
    mkdir -p "$DIAG"
    python3 "$SHOTS/make_samples.py" "$LANGUAGE" "$FILES/workspace"
    python3 - "$SHOTS" "$LANGUAGE" "$DIAG/store-walk.js" "$FILES/provider-settings.json" "$PORT" <<'PY'
import json, sys
from pathlib import Path
shots, language, walk, provider, port = Path(sys.argv[1]), sys.argv[2], Path(sys.argv[3]), Path(sys.argv[4]), sys.argv[5]
prompts = json.loads((shots / "prompts.json").read_text(encoding="utf-8"))[language]
text = (shots / "walk.js").read_text(encoding="utf-8")
walk.write_text(text.replace("__LANGUAGE__", language).replace("__PROMPTS__", json.dumps(prompts, ensure_ascii=False)), encoding="utf-8")
provider.write_text(json.dumps({"protocol": "openai-compatible", "base_url": f"http://127.0.0.1:{port}/v1",
                                "model": "deepseek-v4.1-flash", "reasoning_effort": "auto", "autonomy": "workspace"}), encoding="utf-8")
PY
    "$SIMCTL" spawn "$UDID" log stream --level debug --style compact --predicate 'process == "AgentWorkspace"' \
        > "$DIR/app.log" 2>&1 &
    LOG_PID=$!
    note "[$LANGUAGE] launching"
    if ! start_app "$2" "$3"; then
        note "[$LANGUAGE] start-up: ${STATE:-none}, once more"
        cp "$DIAG/startup.json" "$DIR/startup-first.json" 2>/dev/null || true
        limit 60 "$SIMCTL" terminate "$UDID" "$BUNDLE_ID" 2>/dev/null || true
        rm -f "$DIAG/startup.json"
        start_app "$2" "$3" || true
    fi
    note "[$LANGUAGE] start-up: ${STATE:-none}"
    if [ "$STATE" != "ready ready" ]; then
        end_walk
        return 1
    fi
    sleep 5
    printf 'watching' > "$DIAG/walk-shot.txt"
    moved=$(date +%s)
    while true; do
        step="$(cat "$DIAG/walk.txt" 2>/dev/null || true)"
        if [ -n "$step" ] && [ "$step" != "$last" ]; then
            [ "$step" = "done" ] && break
            snap "$step" || complete=1
            note "[$LANGUAGE] $step"
            printf '%s' "$step" > "$DIAG/walk-shot.txt"
            last="$step"
            moved=$(date +%s)
        fi
        # The slowest step takes about a minute and a half.
        if [ $(( $(date +%s) - moved )) -gt 420 ]; then
            note "[$LANGUAGE] nothing new after ${last:-the start-up} for 7 minutes"
            record_stall
            complete=1
            break
        fi
        sleep 1
    done
    end_walk
    cat "$DIR/store-walk.txt" 2>/dev/null || true
    if grep -q "NOT READY" "$DIR/store-walk.txt" 2>/dev/null; then complete=1; fi
    for step in $(sed -n 's/^\([0-9]-[a-z]*\) .*/\1/p' "$DIR/store-walk.txt" 2>/dev/null); do
        [ -s "$DIR/$step.png" ] || { note "[$LANGUAGE] $step has no picture"; complete=1; }
    done
    return "$complete"
}

FAILED=0
for PAIR in "zh-Hans zh_CN zh-Hans" "en-US en_US en"; do
    set -- $PAIR
    walk_language "$@" && continue
    note "[$1] from the beginning, once more"
    walk_language "$@" || { note "[$1] not complete"; FAILED=1; }
done

# JPEG without an alpha channel, as store/screenshots keeps them.
python3 "$HERE/store/shots/flatten.py" "$OUT"
limit 120 "$SIMCTL" shutdown "$UDID" 2>/dev/null || true
exit "$FAILED"

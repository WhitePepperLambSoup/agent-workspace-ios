#!/bin/bash
# What becomes of a running task once the user leaves the app, in the Simulator: a task is started,
# the Settings app comes to the front, and the task has to finish without the app being opened again.
# The Simulator has no continued tasks (BGContinuedProcessingTask), so this is the way after them:
# background time, then requests to the model that iOS carries on (App/Native/ModelRelay.swift).
# A second round ends the app's process while iOS holds its request, as iOS does to free memory. The
# answer then has to be used: while the app is away if iOS starts it, else once it is opened again.
# A third round has a model that thinks in silence, which iOS gives up on: the task has to go on when
# the app is opened again.
# Usage: background_check.sh <path/to/AgentWorkspace.app> <output dir>
set -uo pipefail

APP="$1"
OUT="$2"
HERE="$(cd "$(dirname "$0")" && pwd)"
BUNDLE_ID="$(/usr/libexec/PlistBuddy -c 'Print :CFBundleIdentifier' "$APP/Info.plist")"
PORT=8898
mkdir -p "$OUT"
note() { echo "[$(date +%H:%M:%S)] $*" | tee -a "$OUT/progress.txt"; }

# The model service's address has to be one on the network: the app keeps requests to this device
# itself (its own model) away from iOS.
ADDRESS=""
for INTERFACE in en0 en1 en2 bridge100; do
    ADDRESS="$(ipconfig getifaddr "$INTERFACE" 2>/dev/null || true)"
    [ -n "$ADDRESS" ] && break
done
[ -n "$ADDRESS" ] || { echo "this machine has no network address" >&2; exit 1; }
note "the model service is at $ADDRESS:$PORT"

UDID="$(python3 - <<'PY'
import json, re, subprocess
best = None
listed = json.loads(subprocess.run(["xcrun", "simctl", "list", "devices", "available", "--json"], capture_output=True, text=True).stdout)
for runtime, devices in listed["devices"].items():
    m = re.search(r"iOS-(\d+)-(\d+)", runtime)
    for d in devices if m else []:
        if d.get("isAvailable") and d["name"].startswith("iPhone") and "Pro" in d["name"]:
            key = ((int(m.group(1)), int(m.group(2))), d["name"])
            if best is None or key > best[0]:
                best = (key, d["udid"])
print(best[1] if best else "")
PY
)"
[ -n "$UDID" ] || { echo "no iPhone simulator" >&2; exit 1; }
xcrun simctl boot "$UDID" 2>/dev/null || true
xcrun simctl bootstatus "$UDID" -b > /dev/null
xcrun simctl install "$UDID" "$APP"
DATA="$(xcrun simctl get_app_container "$UDID" "$BUNDLE_ID" data)"
FILES="$DATA/Library/Application Support/AgentWorkspace"
DIAG="$FILES/diagnostics"
mkdir -p "$DIAG"
cat > "$FILES/provider-settings.json" <<JSON
{"protocol": "openai-compatible", "base_url": "http://$ADDRESS:$PORT/v1", "model": "test-model", "reasoning_effort": "auto", "autonomy": "workspace", "allow_lan_http": "true"}
JSON

xcrun simctl spawn "$UDID" log stream --level info --style compact \
    --predicate 'process == "AgentWorkspace" OR (process == "nsurlsessiond" AND eventMessage CONTAINS "model-relay")' > "$OUT/app.log" 2>&1 &
LOG_PID=$!
SERVER_PID=""
trap 'kill $LOG_PID $SERVER_PID 2>/dev/null || true' EXIT

engine() {  # method, path, [body]: the app's engine, on this machine's loopback interface
    local port token
    port="$(cat "$FILES/serve.port" 2>/dev/null)"
    token="$(cat "$FILES/serve.token" 2>/dev/null)"
    curl -s --max-time "${LIMIT:-10}" -X "$1" "http://127.0.0.1:$port$2" -H "Authorization: Bearer $token" \
        -H "Content-Type: application/json" ${3:+--data "$3"}
}

wait_ready() {
    local start state
    start=$(date +%s)
    while [ $(( $(date +%s) - start )) -lt 420 ]; do
        state="$(python3 -c 'import json,sys; d=json.load(open(sys.argv[1])); print(d.get("engine",""), d.get("page",""))' "$DIAG/startup.json" 2>/dev/null || true)"
        [ "$state" = "ready ready" ] && return 0
        case "$state" in failed*) break ;; esac
        sleep 2
    done
    note "not ready: $state"
    return 1
}

round() {  # name, seconds to wait, seconds the model thinks, "end" (the process, while it is stopped) or "quiet"
    local name="$1" limit="$2" think="$3" end="${4:-}" log="$OUT/$1-requests.log" session task left pid state since
    note "[$name] starting"
    kill "$SERVER_PID" 2>/dev/null || true
    python3 "$HERE/background_server.py" "$PORT" "$log" "$think" "$end" > /dev/null 2>"$OUT/$name-server-errors.txt" &
    SERVER_PID=$!
    xcrun simctl terminate "$UDID" "$BUNDLE_ID" 2>/dev/null || true
    rm -f "$DIAG/startup.json" "$DIAG/background.log"
    xcrun simctl launch "$UDID" "$BUNDLE_ID" > /dev/null
    wait_ready || return 1
    # What the user answers once for each service: that conversations may go to it.
    engine POST /mobile/approvals/trust-provider "{\"endpoint\": \"http://$ADDRESS:$PORT/v1\"}" > "$OUT/$name-trust.json"
    session="$(engine POST /sessions '{"title": "Background"}' | python3 -c 'import json,sys; print(json.load(sys.stdin).get("id",""))')"
    task="$(engine POST /mobile/tasks "{\"session_id\": \"$session\", \"prompt\": \"BACKGROUND CHECK: list the files\", \"request_id\": \"check-$name\"}" \
        | python3 -c 'import json,sys; d=json.load(sys.stdin); print((d.get("task") or d).get("task_id",""))')"
    [ -n "$task" ] || { note "[$name] the task was not taken"; return 1; }
    note "[$name] task $task"
    # The first request of a fresh simulator takes a while.
    since=$(date +%s)
    while ! grep -q "from app" "$log" 2>/dev/null && [ $(( $(date +%s) - since )) -lt 120 ]; do sleep 1; done
    sleep 5
    state="$(engine GET "/mobile/tasks/$task" | python3 -c 'import json,sys; print(json.load(sys.stdin)["task"]["state"])')"
    if [ "$state" != "running" ] || ! grep -q "from app" "$log" 2>/dev/null; then
        note "[$name] the task is $state before the app is left"
        cat "$log" 2>/dev/null
        return 1
    fi
    xcrun simctl launch "$UDID" com.apple.Preferences > /dev/null
    left=$(date +%s)
    note "[$name] the app was left"
    local ended="" done_at=""
    while [ $(( $(date +%s) - left )) -lt "$limit" ]; do
        sleep 1
        if [ "$end" = "end" ] && [ -z "$ended" ] && grep -q "from iOS" "$log"; then
            sleep 5
            pid="$(pgrep -x AgentWorkspace | head -1)"
            [ -n "$pid" ] && kill -9 "$pid" && note "[$name] the process $pid was ended"
            ended=1
        fi
        # The last of its four answers went out, and the app has had a moment to finish.
        if [ -z "$done_at" ] && [ "$(grep -c answered "$log")" -ge 3 ] && grep -q "turn 4" "$log" && tail -1 "$log" | grep -q answered; then
            done_at=$(date +%s)
            note "[$name] the last request was answered $(( done_at - left )) s after the app was left"
        fi
        [ -n "$done_at" ] && [ $(( $(date +%s) - done_at )) -gt 15 ] && break
    done
    xcrun simctl io "$UDID" screenshot "$OUT/$name-away.png" > /dev/null 2>&1 || true
    cp "$DIAG/background.log" "$OUT/$name-background-away.log" 2>/dev/null || true
    # Read from the database's file, not from the engine: the app is stopped, and stays so.
    state="$(python3 - "$FILES/agent-data" "$task" <<'PY'
import json, shutil, sqlite3, sys, tempfile
from pathlib import Path
for file in Path(sys.argv[1]).rglob("*.db"):
    copy = Path(tempfile.mkdtemp())
    for part in file.parent.glob(file.name + "*"):
        shutil.copy(part, copy)
    try:
        rows = sqlite3.connect(copy / file.name).execute(
            "select type from events where data_json like ? order by rowid", (f"%{sys.argv[2]}%",)).fetchall()
    except sqlite3.Error:
        continue
    kinds = [row[0] for row in rows if row[0].startswith(("mobile.task.", "task.completed"))]
    if kinds:
        print(kinds[-1])
        break
PY
)"
    note "[$name] before the app is opened again: ${state:-nothing recorded}"
    xcrun simctl launch "$UDID" "$BUNDLE_ID" > /dev/null
    sleep 12
    local opened="$state"
    if [ -n "$end" ]; then
        since=$(date +%s)
        while [ $(( $(date +%s) - since )) -lt $(( think * 4 + 90 )) ]; do
            opened="$(LIMIT=20 engine GET "/mobile/tasks/$task" | python3 -c 'import json,sys; print(json.load(sys.stdin)["task"]["state"])' 2>/dev/null)"
            case "$opened" in succeeded|failed|cancelled) break ;; esac
            sleep 3
        done
        note "[$name] after the app was opened again: ${opened:-no answer}"
    fi
    LIMIT=20 engine GET "/mobile/tasks/$task" > "$OUT/$name-task.json"
    cp "$DIAG/background.log" "$OUT/$name-background.log" 2>/dev/null || true
    xcrun simctl io "$UDID" screenshot "$OUT/$name-back.png" > /dev/null 2>&1 || true
    echo "--- $name: requests"; cat "$log"
    echo "--- $name: background.log"; cat "$OUT/$name-background.log" 2>/dev/null
    echo "--- $name: the task"; head -c 1500 "$OUT/$name-task.json"; echo
    if [ "$end" = "quiet" ]; then
        case "$opened" in *succeeded*) return 0 ;; *) return 1 ;; esac
    fi
    if [ "$end" = "end" ]; then
        # What iOS fetched for the ended app is the second turn: nobody asks for it again.
        if [ "$(grep -c 'turn 2' "$log")" -gt 1 ] || grep -q 'turn 1, after a restart' "$log"; then
            note "[$name] the model was asked again for an answer that was there"
            return 1
        fi
        case "$state$opened" in *succeeded*|*completed*) return 0 ;; *) return 1 ;; esac
    fi
    case "$state" in *succeeded*|*completed*) return 0 ;; *) return 1 ;; esac
}

FAILED=0
round stopped 600 12 || { note "[stopped] not finished while the app was away"; FAILED=1; }
round ended 420 45 end || { note "[ended] the task did not finish with the answer iOS had"; FAILED=1; }
round quiet 120 30 quiet || { note "[quiet] the task did not go on when the app was opened again"; FAILED=1; }
mkdir -p "$OUT/diagnostics"
cp -R "$DIAG/." "$OUT/diagnostics/" 2>/dev/null || true
xcrun simctl shutdown "$UDID" 2>/dev/null || true
exit "$FAILED"

#!/bin/bash
# Gives an unsigned App Store archive the entitlements its signed copy needs. The archive is built
# without signing, so no development certificate or registered device is involved; the export signs
# it with the team's cloud-managed distribution certificate and takes the entitlements from the
# signatures it finds. Those are ad hoc here, made from the inside out.
set -euo pipefail

archive="$1"
here="$(cd "$(dirname "$0")" && pwd)"
app="$(ls -d "$archive"/Products/Applications/*.app)"

sign() { codesign --force --sign - --timestamp=none "$@" 2>> "$log" || { cat "$log" >&2; exit 1; }; }
log="$(mktemp)"
trap 'rm -f "$log"' EXIT

count=0
for code in "$app"/Frameworks/*.framework "$app"/Frameworks/*.dylib; do
  [ -e "$code" ] || continue
  sign "$code"
  count=$((count + 1))
done
for extension in "$app"/PlugIns/*.appex; do
  sign --entitlements "$here/widget_data/widgets.entitlements" "$extension"
done
sign "$app/Watch/AgentWatch.app"
sign --entitlements "$here/store.entitlements" "$app"

codesign --verify --deep --strict "$app"
for code in "$app" "$app"/PlugIns/*.appex; do
  entitlements="$(codesign -d --entitlements - --xml "$code" 2> /dev/null)"
  [[ "$entitlements" == *application-groups* ]] || { echo "error: no App Group in $code" >&2; exit 1; }
done
[[ "$(codesign -d --entitlements - --xml "$app" 2> /dev/null)" == *com.apple.developer.healthkit* ]] \
  || { echo "error: no HealthKit in the app" >&2; exit 1; }
[[ "$(codesign -d --entitlements - --xml "$app" 2> /dev/null)" == *iCloud.io.github.whitepepperlambsoup.agentworkspace* ]] \
  || { echo "error: no iCloud container in the app" >&2; exit 1; }
[[ "$(codesign -d --entitlements - --xml "$app" 2> /dev/null)" == *com.apple.developer.kernel.increased-memory-limit* ]] \
  || { echo "error: no larger memory limit in the app" >&2; exit 1; }
echo "ok: $count frameworks, $(ls -d "$app"/PlugIns/*.appex | wc -l | tr -d ' ') extensions, the watch app and the app"

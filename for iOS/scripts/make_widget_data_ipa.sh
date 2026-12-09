#!/bin/bash
# Packs a device build into the unsigned IPA with widget data: the app and its widgets ask for an
# App Group (scripts/widget_data/*.entitlements), so the task and AI card widgets can read what the
# app writes. The signing tool registers the group under the user's own Apple ID when installing;
# where one cannot, the plain IPA (make_unsigned_ipa.sh) installs without it.
set -euo pipefail

APP="$1"
OUT="$2"
here="$(cd "$(dirname "$0")" && pwd)"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

mkdir -p "$work/Payload" "$(dirname "$OUT")"
cp -R "$APP" "$work/Payload/"
app="$work/Payload/$(basename "$APP")"
find "$work/Payload" -name "_CodeSignature" -type d -prune -exec rm -rf {} +

# Entitlements are read from each executable's signature: a placeholder signature carries them.
executable="$(/usr/libexec/PlistBuddy -c 'Print :CFBundleExecutable' "$app/Info.plist")"
ldid "-S$here/widget_data/app.entitlements" "$app/$executable"
for extension in "$app"/PlugIns/*.appex; do
  [ -d "$extension" ] || continue
  name="$(/usr/libexec/PlistBuddy -c 'Print :CFBundleExecutable' "$extension/Info.plist")"
  ldid "-S$here/widget_data/widgets.entitlements" "$extension/$name"
  ldid -e "$extension/$name" | grep -q application-groups
done
ldid -e "$app/$executable" | grep -q application-groups

OUT_ABS="$(cd "$(dirname "$OUT")" && pwd)/$(basename "$OUT")"
rm -f "$OUT_ABS"
(cd "$work" && zip -qry "$OUT_ABS" Payload)
ls -l "$OUT_ABS"
shasum -a 256 "$OUT_ABS"

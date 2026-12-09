#!/bin/bash
# Packs a device build into an unsigned .ipa. Sideloading tools (Sideloadly, AltStore) sign it
# with the user's own Apple ID when installing.
set -euo pipefail

APP="$1"
OUT="$2"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

mkdir -p "$work/Payload" "$(dirname "$OUT")"
cp -R "$APP" "$work/Payload/"
# Leftover ad hoc signatures confuse some re-signing tools; they sign every bundle again anyway.
find "$work/Payload" -name "_CodeSignature" -type d -prune -exec rm -rf {} +
OUT_ABS="$(cd "$(dirname "$OUT")" && pwd)/$(basename "$OUT")"
rm -f "$OUT_ABS"
(cd "$work" && zip -qry "$OUT_ABS" Payload)
ls -l "$OUT_ABS"
shasum -a 256 "$OUT_ABS"

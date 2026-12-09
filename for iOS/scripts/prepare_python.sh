#!/bin/bash
# Downloads the pinned Python 3.12 iOS support package (BeeWare Python-Apple-support) into
# Support/ and installs the pinned pure-Python wheels into build/app_packages.
# Run from anywhere on macOS; needs curl, shasum, tar and a host python3 with pip.
set -euo pipefail

IOS_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SUPPORT_DIR="$IOS_DIR/Support"
BUILD_DIR="$IOS_DIR/build"

PY_SUPPORT_TAG="3.12-b14"
PY_SUPPORT_FILE="Python-3.12-iOS-support.b14.tar.gz"
PY_SUPPORT_SHA256="60eea051ebccdca4fd87121ac61e901fcb1fdfca4220b74f8b743e57afe82d8c"
PY_SUPPORT_URL="https://github.com/beeware/Python-Apple-support/releases/download/${PY_SUPPORT_TAG}/${PY_SUPPORT_FILE}"

HOST_PYTHON="${HOST_PYTHON:-python3}"

mkdir -p "$SUPPORT_DIR" "$BUILD_DIR"

stamp="$SUPPORT_DIR/.python-support-version"
if [ ! -d "$SUPPORT_DIR/Python.xcframework" ] || [ "$(cat "$stamp" 2>/dev/null || true)" != "$PY_SUPPORT_SHA256" ]; then
    archive="$BUILD_DIR/$PY_SUPPORT_FILE"
    if [ ! -f "$archive" ] || ! echo "$PY_SUPPORT_SHA256  $archive" | shasum -a 256 -c - >/dev/null 2>&1; then
        echo "Downloading $PY_SUPPORT_URL"
        curl --fail --location --retry 3 --output "$archive.part" "$PY_SUPPORT_URL"
        mv "$archive.part" "$archive"
    fi
    echo "$PY_SUPPORT_SHA256  $archive" | shasum -a 256 -c -
    rm -rf "$SUPPORT_DIR/Python.xcframework" "$SUPPORT_DIR/platform-site" "$SUPPORT_DIR/VERSIONS"
    tar -xzf "$archive" -C "$SUPPORT_DIR"
    echo "$PY_SUPPORT_SHA256" > "$stamp"
fi
echo "Python support package:"
cat "$SUPPORT_DIR/VERSIONS" 2>/dev/null || true

# All engine dependencies are pure Python, so one package set serves device and simulator.
packages="$BUILD_DIR/app_packages"
rm -rf "$packages"
mkdir -p "$packages"
"$HOST_PYTHON" -m pip install \
    --disable-pip-version-check \
    --no-compile \
    --no-deps \
    --require-hashes \
    --only-binary=:all: \
    --platform any \
    --implementation py \
    --abi none \
    --python-version 3.12 \
    --target "$packages" \
    -r "$IOS_DIR/requirements-ios.txt"
# pip leaves console-script launchers that the app never runs.
rm -rf "$packages/bin"
echo "Installed app packages:"
ls "$packages"

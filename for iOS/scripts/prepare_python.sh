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

# App Review turns down a binary that contains the text "itms-services" (Apple's own install
# scheme), and Python 3.12's urllib.parse lists it among the schemes with a network location;
# CPython 3.13 leaves it out when built with --with-app-store-compliance. Taken out here the same
# way, in every copy of the standard library the package carries (device and simulator).
find "$SUPPORT_DIR/Python.xcframework" -path "*urllib/parse.py" -print0 | while IFS= read -r -d '' parse; do
    if grep -q "itms-services" "$parse"; then
        sed -i '' -e "s/, *'itms-services'//" -e "s/'itms-services', *//" "$parse"
        rm -f "$(dirname "$parse")/__pycache__/parse."*.pyc
        echo "Took 'itms-services' out of $parse"
    fi
done
# The standard library's own tests mention it too; the app never runs them.
grep -rl --binary-files=text "itms-services" "$SUPPORT_DIR/Python.xcframework" 2>/dev/null \
    | grep -E "/(test|tests|idlelib)/" | while IFS= read -r copy; do rm -f "$copy"; echo "Removed $copy"; done || true
if grep -rl --binary-files=text "itms-services" "$SUPPORT_DIR/Python.xcframework" 2>/dev/null; then
    echo "error: 'itms-services' is still in the Python runtime (listed above)" >&2
    exit 1
fi

# Modules that link OpenSSL need its privacy manifest (ITMS-91061): scripts/OpenSSL.xcprivacy is
# OpenSSL's own (os-dep/Apple/PrivacyInfo.xcprivacy), as the package carries it. The package's build copies
# _hashlib.xcprivacy and _ssl.xcprivacy only after the slices' lib-dynload was copied, so the
# released package has none. Python's helper (install_dylib in build/utils.sh) moves a
# <module>.xcprivacy beside the .so into the module's framework as PrivacyInfo.xcprivacy.
find "$SUPPORT_DIR/Python.xcframework" -type d -name lib-dynload -print0 | while IFS= read -r -d '' dynload; do
    for module in _hashlib _ssl; do
        if ls "$dynload/$module".*.so > /dev/null 2>&1; then
            cp "$IOS_DIR/scripts/OpenSSL.xcprivacy" "$dynload/$module.xcprivacy"
            echo "Privacy manifest for $dynload/$module"
        fi
    done
done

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

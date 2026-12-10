#!/bin/bash
# run_python's sandbox (App/Native/PythonSandbox.swift): Pyodide, the packages that come with the
# app, the font Chinese, Japanese and Korean text in charts is drawn with, and the sandbox page.
#
#   Support/pyodide-<version>/       downloads, kept between CI runs (ios.yml caches them)
#   build/Resources/python/          what goes into the app (project.yml), assembled each time:
#     index.html sandbox.js worker.js runner.py   the page (python_sandbox/), NOTICE.txt (licenses)
#     pyodide/                       Pyodide's core and the bundled packages' wheels
#     fonts/DroidSansFallbackFull.ttf
#
# The bundled packages are numpy and matplotlib with what they need, and micropip: charts work
# offline from the first run. Every other package in Pyodide's distribution is fetched by the app
# the first time code imports it (checked against the lock file's SHA-256) and kept.
set -euo pipefail

here="$(cd "$(dirname "$0")/.." && pwd)"
version="314.0.8"
core_sha256="ff3e5f9d9bc8e98ff30b99515535fc24d375994f47a978c61975d653e162ca37"
bundled="numpy matplotlib micropip"
# Droid Sans Fallback (Apache-2.0), the font the Android app's toolchain uses for the same purpose.
font_apk="font-droid-nonlatin-20200215-r4.apk"
font_sha256="8c88b60234033b1b2db175b3eaadc8390a857d00678a32bde38d6fc0a43eb234"
font_mirrors="https://dl-cdn.alpinelinux.org/alpine https://mirrors.tuna.tsinghua.edu.cn/alpine"

support="$here/Support/pyodide-$version"
out="$here/build/Resources/python"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
mkdir -p "$support"

if [ ! -f "$support/core/pyodide.mjs" ]; then
  curl -fsSL --retry 3 -o "$work/core.tar.bz2" \
    "https://github.com/pyodide/pyodide/releases/download/$version/pyodide-core-$version.tar.bz2"
  echo "$core_sha256  $work/core.tar.bz2" | shasum -a 256 -c -
  tar -xjf "$work/core.tar.bz2" -C "$work"
  rm -rf "$support/core"
  mkdir -p "$support/core"
  for name in pyodide.mjs pyodide.asm.mjs pyodide.asm.wasm python_stdlib.zip pyodide-lock.json package.json; do
    cp "$work/pyodide/$name" "$support/core/"
  done
fi

# The bundled packages and everything they depend on, each checked against the lock file.
python3 - "$support" "$version" $bundled <<'PY'
import hashlib
import json
import sys
import urllib.request
from pathlib import Path

support, version, wanted = Path(sys.argv[1]), sys.argv[2], sys.argv[3:]
packages = json.loads((support / "core" / "pyodide-lock.json").read_text())["packages"]
names, stack = [], list(wanted)
while stack:
    name = stack.pop()
    if name not in names:
        names.append(name)
        stack.extend(packages[name]["depends"])
folder = support / "packages"
folder.mkdir(exist_ok=True)
total = 0
for name in sorted(names):
    entry = packages[name]
    target = folder / entry["file_name"]
    if not target.exists() or hashlib.sha256(target.read_bytes()).hexdigest() != entry["sha256"]:
        url = f"https://cdn.jsdelivr.net/pyodide/v{version}/full/{entry['file_name']}"
        data = urllib.request.urlopen(url, timeout=120).read()
        digest = hashlib.sha256(data).hexdigest()
        if digest != entry["sha256"]:
            sys.exit(f"{entry['file_name']}: SHA-256 {digest}, the lock file says {entry['sha256']}")
        target.write_bytes(data)
    total += target.stat().st_size
    print(f"  {entry['file_name']}")
(folder / "bundled.txt").write_text("\n".join(packages[name]["file_name"] for name in sorted(names)) + "\n")
print(f"{len(names)} packages, {total / 1e6:.1f} MB")
PY

if [ ! -f "$support/fonts/DroidSansFallbackFull.ttf" ]; then
  fetched=""
  for mirror in $font_mirrors; do
    if curl -fsSL --retry 2 -o "$work/font.apk" "$mirror/v3.22/main/aarch64/$font_apk"; then
      fetched=1
      break
    fi
  done
  test -n "$fetched"
  echo "$font_sha256  $work/font.apk" | shasum -a 256 -c -
  mkdir -p "$work/font" "$support/fonts"
  tar -xzf "$work/font.apk" -C "$work/font" 2> /dev/null || true
  cp "$work/font/usr/share/fonts/droid-nonlatin/DroidSansFallbackFull.ttf" "$support/fonts/"
fi

rm -rf "$out"
mkdir -p "$out/pyodide" "$out/fonts"
cp "$here/python_sandbox/index.html" "$here/python_sandbox/sandbox.js" "$here/python_sandbox/worker.js" \
  "$here/python_sandbox/runner.py" "$here/python_sandbox/NOTICE.txt" "$out/"
cp "$support/core/"* "$out/pyodide/"
while read -r name; do
  [ -n "$name" ] && cp "$support/packages/$name" "$out/pyodide/"
done < "$support/packages/bundled.txt"
cp "$support/fonts/DroidSansFallbackFull.ttf" "$out/fonts/"
test -f "$out/pyodide/pyodide.asm.wasm"
echo "Pyodide $version ready: $(du -sh "$out" | cut -f1) in the app"

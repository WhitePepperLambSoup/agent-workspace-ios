#!/bin/bash
# The on-device model engine's library: llama.cpp's prebuilt Apple xcframework (Metal, with mtmd for
# pictures) at the revision the Android app builds (for Android/kotlin_app/src/main/cpp/CMakeLists.txt),
# and from that revision's source the headers the engine also uses (vendor/nlohmann/json.hpp).
#
#   Support/llama.xcframework   linked and embedded (project.yml)
#   Support/llama-headers/      the framework's headers, for App/LocalModel/local_model_core.cpp
#   Support/llama-vendor/       nlohmann/json.hpp
set -euo pipefail

here="$(cd "$(dirname "$0")/.." && pwd)"
support="$here/Support"
build="b11146"
revision="7fe450e19305b828c199d602c23a8337aaa1f03b"
xcframework_sha256="1c306afe9fe68a90c4bdc74619d8558d6e0754f085deb105dd2d70293a9a964f"
source_sha256="a6861d549427f814dc591c439e08206f67ffaba0248344d421589abf18199e67"

work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
mkdir -p "$support"

if [ ! -d "$support/llama.xcframework" ]; then
  curl -fsSL --retry 3 -o "$work/xcframework.zip" \
    "https://github.com/ggml-org/llama.cpp/releases/download/$build/llama-$build-xcframework.zip"
  echo "$xcframework_sha256  $work/xcframework.zip" | shasum -a 256 -c -
  unzip -q "$work/xcframework.zip" -d "$work/xcframework"
  found="$(find "$work/xcframework" -maxdepth 4 -type d -name llama.xcframework | head -n 1)"
  if [ -z "$found" ]; then
    echo "The archive has no llama.xcframework:"
    find "$work/xcframework" -maxdepth 3
    exit 1
  fi
  mv "$found" "$support/llama.xcframework"
fi
echo "llama.xcframework slices:"
ls "$support/llama.xcframework"

if [ ! -d "$support/llama-headers" ]; then
  headers="$(find "$support/llama.xcframework" -maxdepth 4 -type d -path '*ios-arm64/llama.framework/Headers' | head -n 1)"
  if [ -z "$headers" ]; then
    echo "No iPhone slice headers in llama.xcframework:"
    find "$support/llama.xcframework" -maxdepth 3
    exit 1
  fi
  mkdir -p "$support/llama-headers"
  cp "$headers"/*.h "$support/llama-headers/"
fi
for header in llama.h mtmd.h mtmd-helper.h ggml.h; do
  test -f "$support/llama-headers/$header"
done

if [ ! -f "$support/llama-vendor/nlohmann/json.hpp" ]; then
  curl -fsSL --retry 3 -o "$work/source.tar.gz" "https://codeload.github.com/ggml-org/llama.cpp/tar.gz/$revision"
  echo "$source_sha256  $work/source.tar.gz" | shasum -a 256 -c -
  tar -xzf "$work/source.tar.gz" -C "$work" "llama.cpp-$revision/vendor/nlohmann"
  mkdir -p "$support/llama-vendor"
  cp -R "$work/llama.cpp-$revision/vendor/nlohmann" "$support/llama-vendor/"
fi
test -f "$support/llama-vendor/nlohmann/json.hpp"
# The engine calls these; a prebuilt library without them would fail only at link time.
grep -q "llama_model_load_from_file_ptr" "$support/llama-headers/llama.h"
grep -q "mtmd_helper_log_set" "$support/llama-headers/mtmd-helper.h"
echo "llama.cpp $build ($revision) ready"

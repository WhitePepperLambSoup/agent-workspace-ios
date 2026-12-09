#!/usr/bin/env python3
"""Assemble the engine code and the web UI that the iOS app bundles.

Writes ``for iOS/build/Resources/app``: the shared core, the mobile gateway and web UI shared with
the Android app (served by the gateway from ``for Android/web_companion``), and the iOS adapter. The
file list follows ``for Android/package_apk_assets.py`` so both apps run the same engine. Python
files are compiled to unchecked-hash .pyc with the host Python 3.12, because the app bundle is
read-only at run time.
"""

from __future__ import annotations

import compileall
import os
import py_compile
import shutil
import sys
from pathlib import Path

IOS_DIR = Path(__file__).resolve().parent.parent
PROJECT_ROOT = IOS_DIR.parent
ANDROID_DIR = PROJECT_ROOT / "for Android"
OUT_DIR = IOS_DIR / "build" / "Resources"

IGNORED_PARTS = {
    "__pycache__",
    ".pytest_cache",
    ".mypy_cache",
    ".git",
    ".idea",
    ".vscode",
    "node_modules",
    "tests",
}
IGNORED_SUFFIXES = {".pyc", ".pyo", ".pyd", ".zip", ".apk", ".ipa", ".tmp", ".so", ".dll", ".exe"}
WEB_SOURCE_SUFFIXES = {".ts", ".mjs"}

# Items under "for Android/" that the engine imports or reads (package_apk_assets.py keeps the
# Android side of this list).
ANDROID_ITEMS = [
    "android_adapter",
    "entrypoint.py",
    "mobile_toolchain_catalog.json",
    "skills/official",
]


def _ignored(path: Path, base: Path) -> bool:
    if any(part in IGNORED_PARTS for part in path.relative_to(base).parts):
        return True
    return path.suffix.lower() in IGNORED_SUFFIXES


def _copy_tree(source: Path, target: Path, base: Path, *, web: bool = False) -> int:
    count = 0
    for root, dirs, files in os.walk(source):
        dirs[:] = sorted(d for d in dirs if d not in IGNORED_PARTS)
        if web:
            # Sources of the bundled scripts (studio/*.ts, *.mjs build entries) are not served.
            dirs[:] = [d for d in dirs if not (Path(root) == source and d == "studio")]
        for name in sorted(files):
            path = Path(root) / name
            if _ignored(path, base):
                continue
            if web and path.suffix.lower() in WEB_SOURCE_SUFFIXES:
                continue
            destination = target / path.relative_to(source)
            destination.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(path, destination)
            count += 1
    return count


def assemble_app(app_dir: Path) -> int:
    count = 0
    src = PROJECT_ROOT / "src"
    count += _copy_tree(src / "agent_workspace", app_dir / "src" / "agent_workspace", PROJECT_ROOT)
    android_items = list(ANDROID_ITEMS)
    android_items.extend(p.name for p in sorted(ANDROID_DIR.glob("mobile_*.py")))
    for item in android_items:
        source = ANDROID_DIR / item
        if not source.exists():
            raise SystemExit(f"missing {source}")
        target = app_dir / "for Android" / item
        if source.is_dir():
            count += _copy_tree(source, target, PROJECT_ROOT)
        else:
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(source, target)
            count += 1
    # The engine's lifecycle module (Chaquopy's source folder on Android).
    shutil.copyfile(
        ANDROID_DIR / "kotlin_app" / "src" / "main" / "python" / "mobile_embedded.py",
        app_dir / "for Android" / "mobile_embedded.py",
    )
    count += 1
    # The gateway serves the web UI from here (entrypoint.py reads "for Android/web_companion").
    count += _copy_tree(
        ANDROID_DIR / "web_companion", app_dir / "for Android" / "web_companion", PROJECT_ROOT,
        web=True,
    )
    count += _copy_tree(IOS_DIR / "ios_adapter", app_dir / "for iOS" / "ios_adapter", PROJECT_ROOT)
    shutil.copyfile(IOS_DIR / "ios_main.py", app_dir / "ios_main.py")
    count += 1
    pyproject = PROJECT_ROOT / "pyproject.toml"
    if pyproject.exists():
        shutil.copyfile(pyproject, app_dir / "pyproject.toml")
        count += 1
    return count


def compile_app(app_dir: Path) -> None:
    if sys.version_info[:2] != (3, 12):
        raise SystemExit(f"compile with Python 3.12 (the bundled runtime), not {sys.version.split()[0]}")
    ok = compileall.compile_dir(
        str(app_dir),
        quiet=1,
        workers=0,
        invalidation_mode=py_compile.PycInvalidationMode.UNCHECKED_HASH,
    )
    if not ok:
        raise SystemExit("compiling the engine code failed")


def main() -> None:
    if OUT_DIR.exists():
        shutil.rmtree(OUT_DIR)
    app_dir = OUT_DIR / "app"
    files = assemble_app(app_dir)
    compile_app(app_dir)
    print(f"engine and web UI: {files} files -> {app_dir.relative_to(IOS_DIR)}")


if __name__ == "__main__":
    main()

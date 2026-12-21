"""Engine file reads under the iOS sandbox, checked on the macOS runner.

On an iPhone the sandbox refuses to open /private/var and the folders below it down to the app's
container, and Apple's systems have no O_PATH, so the shared open_checked (which opens every folder
from / without following links) could not read any engine file and the engine did not start. The
Simulator cannot show this: its containers are ordinary folders on the Mac. Here a folder that can
be passed but not opened (mode 0o111) stands in for /private/var:

1. the shared open_checked fails on it as on the phone (the check reproduces the problem);
2. ios_adapter's open_checked_in_sandbox reads the file;
3. a folder below it swapped for a link is still refused.

    python3 scripts/check_sandbox_reads.py      (from "for iOS")
"""

from __future__ import annotations

import importlib.util
import os
import shutil
import sys
import tempfile
from pathlib import Path

IOS_DIR = Path(__file__).resolve().parents[1]
ROOT = IOS_DIR.parent
# As in the app: the iOS adapter, the phone modules it builds on (mobile_conversation_sync) and the
# engine's package, whose conversation_sync needs nothing beyond the standard library.
for path in (ROOT / "src", ROOT / "for Android", IOS_DIR):
    sys.path.insert(0, str(path))

from ios_adapter import adjustments  # noqa: E402


def _shared_paths():
    # paths.py by itself: importing the package would need the engine's dependencies.
    source = ROOT / "src" / "agent_workspace" / "tools" / "paths.py"
    spec = importlib.util.spec_from_file_location("shared_paths", source)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def main() -> int:
    if os.name == "nt" or getattr(os, "O_PATH", 0):
        print("skipped: this check needs a system without O_PATH (macOS)")
        return 0
    if os.geteuid() == 0:
        print("skipped: root opens any folder")
        return 0
    paths = _shared_paths()
    # Resolved: macOS's temp folder is under /var, a link to /private/var, which both refuse.
    base = Path(tempfile.mkdtemp(prefix="sandbox-reads-")).resolve()
    locked = base / "var"
    data = locked / "Containers" / "Application" / "app" / "agent-data"
    data.mkdir(parents=True)
    target = data / "mobile-workspaces-v1.json"
    target.write_text('{"workspaces": []}', encoding="utf-8")
    outside = base / "elsewhere"
    outside.mkdir()
    (outside / "mobile-workspaces-v1.json").write_text("not this one", encoding="utf-8")
    failures = []
    try:
        os.chmod(locked, 0o111)  # can be passed, cannot be opened: like /private/var on the phone

        try:
            with paths.open_checked(target):
                pass
        except PermissionError as exc:
            print(f"ok: the shared open_checked fails as on the phone: {exc}")
        else:
            failures.append("the shared open_checked read the file: the phone is not reproduced")

        with adjustments.open_checked_in_sandbox(target, paths._refuse_link) as stream:
            content = stream.read()
        if content == b'{"workspaces": []}':
            print("ok: open_checked_in_sandbox reads the file past the folder it cannot open")
        else:
            failures.append(f"open_checked_in_sandbox read {content!r}")

        swapped = data.parent
        os.rename(swapped, swapped.with_name("app-moved"))
        os.symlink(outside, swapped, target_is_directory=True)
        through = swapped / "mobile-workspaces-v1.json"
        try:
            with adjustments.open_checked_in_sandbox(through, paths._refuse_link) as stream:
                failures.append(f"a folder swapped for a link was read through: {stream.read()!r}")
        except paths.UnsafePathError as exc:
            print(f"ok: a folder swapped for a link is refused: {exc}")
    finally:
        os.chmod(locked, 0o755)
        shutil.rmtree(base, ignore_errors=True)
    for failure in failures:
        print(f"FAILED: {failure}")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())

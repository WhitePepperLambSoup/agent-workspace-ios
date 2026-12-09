"""Engine entry point of the iOS app.

Runs the embedded engine the Android app runs (``mobile_embedded.run``: the shared core plus the
mobile gateway that serves the web UI on 127.0.0.1), inside the app's own process. The app starts
this module as ``__main__`` on its engine thread and starts it again after a stop to apply new
settings; the interpreter and its imported modules stay loaded between runs.
"""

from __future__ import annotations

import json
import os
import sys
import threading
from pathlib import Path

import _aw_native

APP_DIR = Path(__file__).resolve().parent
for path in (APP_DIR / "for iOS", APP_DIR / "for Android", APP_DIR / "src"):
    if str(path) not in sys.path:
        sys.path.insert(0, str(path))

from ios_adapter import adjustments, java_shim  # noqa: E402

java_shim.install()
# Before any engine module loads: the parts of the Android engine that are true only on Android.
adjustments.install()


def _native(target: str, *arguments: object) -> object:
    return java_shim.call(target, *arguments)


def _watch_events(engine, finished: threading.Event) -> None:
    """Carries the app's requests (stop for a restart, a settings change) to the running engine."""
    while not finished.is_set():
        event = _aw_native.next_event(1.0)
        if event is None:
            continue
        name, payload = event
        if name == "engine.stop":
            try:
                reason = json.loads(payload) if payload else ""
            except ValueError:
                reason = ""
            engine.stop(str(reason or "the app"))


def main() -> None:
    start = _native("Engine.startInfo")
    if not isinstance(start, dict):
        raise RuntimeError("the app gave no start-up settings")
    files_dir = str(start["files_dir"])
    provider = start.get("provider") or {}
    # Code paths that differ from Android (no shell, no accessibility service) check this.
    os.environ["AGENT_WORKSPACE_MOBILE_OS"] = "ios"
    import mobile_embedded

    finished = threading.Event()
    watcher = threading.Thread(
        target=_watch_events, args=(mobile_embedded, finished), name="app-events", daemon=True
    )
    watcher.start()
    try:
        mobile_embedded.run(files_dir, json.dumps(provider, ensure_ascii=False))
    finally:
        finished.set()


if __name__ == "__main__":
    main()

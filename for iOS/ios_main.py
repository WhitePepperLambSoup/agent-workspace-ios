"""Engine entry point of the iOS app.

Runs the embedded engine the Android app runs (``mobile_embedded.run``: the shared core plus the
mobile gateway that serves the web UI on 127.0.0.1), inside the app's own process. The app starts
this module as ``__main__`` on its engine thread and starts it again after a stop to apply new
settings; the interpreter and its imported modules stay loaded between runs.
"""

from __future__ import annotations

import gc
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

from ios_adapter import adjustments, background, cloud_sync, java_shim, relay  # noqa: E402

java_shim.install()
# Before any engine module loads: the parts of the Android engine that are true only on Android.
adjustments.install()


def _native(target: str, *arguments: object) -> object:
    return java_shim.call(target, *arguments)


def _away(name: str) -> None:
    """Tells mobile_away (loaded with the engine's management routes) the app was left or has time
    again; before that there is nothing to hand over."""
    away = sys.modules.get("mobile_away")
    if away is None:
        return
    try:
        getattr(away, name)()
    except Exception as error:  # this thread also carries engine.stop: it must go on
        print(f"[away] {name}: {type(error).__name__}: {error}", flush=True)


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
        elif name == "engine.listen":
            background.listen_again()
        elif name == "engine.hand_over":
            relay.hand_over()
        elif name == "engine.time":
            relay.time_again()
            _away("time_again")
        elif name == "engine.left":
            # The user left the app (BackgroundRun.left): with the setting on, running tasks go on
            # on the paired computer (mobile_away).
            _away("app_left")
        elif name == "engine.cloud_sync":
            # iCloud brought files, or the switch changed (App/Native/CloudSync.swift).
            cloud_sync.nudge()
        elif name == "engine.idle":
            # The app was left with nothing to do: the less memory it holds, the longer iOS keeps it.
            gc.collect()


def _use_bundled_certificates() -> None:
    """Python's ssl looks for CA certificates where OpenSSL was built to look, and there are none
    there on iOS: every plain HTTPS request (web_fetch, web_search, http_request, download_file,
    paper search: urllib and http.client) failed with "unable to get local issuer certificate".
    httpx (the model providers) already passes certifi's bundle; OpenSSL reads SSL_CERT_FILE, so
    the rest get the same bundle."""
    import ssl

    try:
        import certifi
    except ImportError:
        print("[tls] certifi is missing: HTTPS from Python tools cannot verify servers", flush=True)
        return
    os.environ.setdefault("SSL_CERT_FILE", certifi.where())
    count = ssl.create_default_context().cert_store_stats().get("x509_ca", 0)
    print(f"[tls] CA certificates for Python's ssl: {count}", flush=True)


def main() -> None:
    start = _native("Engine.startInfo")
    if not isinstance(start, dict):
        raise RuntimeError("the app gave no start-up settings")
    files_dir = str(start["files_dir"])
    provider = start.get("provider") or {}
    background.take_up_tasks = bool(start.get("take_up_tasks"))
    # Code paths that differ from Android (no shell, no accessibility service) check this.
    os.environ["AGENT_WORKSPACE_MOBILE_OS"] = "ios"
    # Where the app keeps the user's answers about cloud AI services (ios_adapter/ai_consent).
    os.environ["AGENT_IOS_FILES_DIR"] = files_dir
    _use_bundled_certificates()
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

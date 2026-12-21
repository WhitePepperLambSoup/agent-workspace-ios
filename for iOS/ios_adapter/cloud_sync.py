"""Conversations kept the same on the user's iPhone and iPad through iCloud.

The app (App/Native/CloudSync.swift) holds the switch and the app's iCloud container, and has iCloud
download what other devices wrote. The engine does the rest: the files and the merge are
agent_workspace.conversation_sync's, the engine's side of it mobile_conversation_sync's (shared
with the sync through a paired computer, so a conversation that arrives both ways is taken in
once). Every device writes into a folder of its own in the container, one file per conversation
with the messages the page shows, and reads the folders of the other devices. Nothing is written
into another device's folder, so iCloud never has two versions of one file to choose between.

A conversation keeps one id on every device (the id of the session it began as) and every message
the id of the event it began as. A device adds the messages it does not have yet to its copy, as
history the model reads like the messages a computer sends (mobile_link.import_conversation), and
writes its copy back out, so a third device gets everything from any one of them. Tool steps,
pictures and workspace files stay on the device they belong to, and so do the turns answered by
the on-device model (mobile_private_turns).

A name or an archive mark goes by the time it was set. A deletion is a file that says so and
when: a device deletes its copy unless a message was added to it after that, and a device that
deleted a conversation takes it back only when another device added to it afterwards.
"""

from __future__ import annotations

import contextlib
import json
import threading
import time
from collections.abc import Callable
from pathlib import Path
from types import ModuleType
from typing import Any

from mobile_conversation_sync import MobileConversationSync
from mobile_conversation_sync import data_dir as _shared_data_dir

from agent_workspace import conversation_sync as shared

FORMAT = shared.FORMAT
FOLDER = shared.FOLDER
DEVICE_FILE = shared.DEVICE_FILE
STATE_FILE = shared.STATE_FILE
# How often to look when nothing nudges (the app nudges when iCloud brought something).
ROUND_SECONDS = 20.0
PER_ROUND = shared.PER_ROUND
MAX_MESSAGES = shared.MAX_MESSAGES
MAX_MESSAGE_CHARS = shared.MAX_MESSAGE_CHARS
MAX_FILE_BYTES = shared.MAX_FILE_BYTES
TRANSPORT = "icloud"

visible_messages = shared.visible_messages
parse_conversation = shared.parse_conversation
_now = shared.now
_moment = shared.moment

_current: CloudSync | None = None
_current_lock = threading.Lock()
# When the user deleted a conversation (session id -> time): its deletion file says so, not the
# later round that finds it gone. One record for every way this device syncs.
_deleted_at: dict[str, str] = shared.deleted_times


def _native_status() -> dict[str, Any]:
    from ios_adapter import java_shim

    value = java_shim.call("CloudSync.status")
    return value if isinstance(value, dict) else {}


def _native_call(method: str, *arguments: Any) -> None:
    with contextlib.suppress(Exception):
        from ios_adapter import java_shim

        java_shim.call(f"CloudSync.{method}", *arguments)


class CloudSync(MobileConversationSync):
    """The sync of one running engine: a thread of its own that does a round every
    ROUND_SECONDS, or sooner when nudged."""

    relayed_from = "icloud"

    def __init__(
        self,
        gateway: Any,
        data_dir: Path,
        *,
        status: Callable[[], dict[str, Any]] = _native_status,
        call: Callable[..., None] = _native_call,
        clock: Callable[[], float] = time.time,
    ) -> None:
        super().__init__(gateway, Path(data_dir), clock=clock)
        self._status = status
        self._call = call
        self._wake = threading.Event()
        self._stop = threading.Event()
        self._thread: threading.Thread | None = None
        self._round_lock = threading.Lock()

    # ---- the thread ----------------------------------------------------------------------------

    def start(self) -> None:
        if self._thread is not None:
            return
        self._thread = threading.Thread(target=self._loop, name="cloud-sync", daemon=True)
        self._thread.start()

    def stop(self) -> None:
        self._stop.set()
        self._wake.set()

    def nudge(self) -> None:
        self._wake.set()

    def _loop(self) -> None:
        # The engine settles first: tasks taken up after a restart, the page's first requests.
        self._wake.wait(3.0)
        while not self._stop.is_set():
            self._wake.clear()
            try:
                self.run_once()
            except Exception as error:  # a round that failed is tried again; the engine goes on
                print(f"[cloud-sync] round failed: {type(error).__name__}: {error}", flush=True)
            self._wake.wait(ROUND_SECONDS)

    # ---- a round -------------------------------------------------------------------------------

    def run_once(self) -> dict[str, Any]:
        with self._round_lock:
            try:
                status = self._status() or {}
            except Exception as error:
                status = {"enabled": False, "reason": f"{type(error).__name__}: {error}"}
            folder = status.get("folder")
            if not status.get("enabled") or not isinstance(folder, str) or not folder:
                self.forget_round(TRANSPORT)
                return {"synced": False, "reason": str(status.get("reason") or "off")}
            summary = self.sync_folder(
                Path(folder),
                transport=TRANSPORT,
                name=str(status.get("device") or ""),
                kind=str(status.get("kind") or ""),
            )
            self._call("report", json.dumps(summary, ensure_ascii=False))
            return summary

    # The app is told what changed (it has the page read it again) and what to download.

    def _changed(self, session_ids: set[str]) -> None:
        self._call("changed", json.dumps({"session_ids": sorted(session_ids)}))

    def _placeholders(self, paths: list[str]) -> None:
        self._call("download", json.dumps(paths[:200]))


# ---- the running engine ------------------------------------------------------------------------


def _data_dir(gateway: Any) -> Path:
    return _shared_data_dir(gateway)


def start_for(gateway: Any) -> None:
    global _current
    with _current_lock:
        if _current is not None:
            _current.stop()
        _current = CloudSync(gateway, _data_dir(gateway))
        _current.start()


def stop() -> None:
    global _current
    with _current_lock:
        if _current is not None:
            _current.stop()
            _current = None


def nudge() -> None:
    """The app: iCloud brought files, or the switch changed."""
    with _current_lock:
        if _current is not None:
            _current.nudge()


def adjust_gateway(module: ModuleType) -> None:
    """Sync runs while the gateway that serves the page does."""
    gateway = module.MobileGateway
    start, halt, delete = gateway.start, gateway.stop, gateway.delete_sessions
    if getattr(start, "_ios_cloud_sync", False):
        return

    def started(self: Any) -> None:
        start(self)
        start_for(self)

    def stopped(self: Any) -> None:
        stop()
        halt(self)

    def deleted(self: Any, session_ids: list[str]) -> Any:
        result = delete(self, session_ids)
        shared.note_deleted(session_ids)
        nudge()
        return result

    started._ios_cloud_sync = True  # type: ignore[attr-defined]
    stopped._ios_cloud_sync = True  # type: ignore[attr-defined]
    gateway.start = started
    gateway.stop = stopped
    gateway.delete_sessions = deleted

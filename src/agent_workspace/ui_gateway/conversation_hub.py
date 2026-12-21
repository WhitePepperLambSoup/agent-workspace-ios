"""Conversations kept the same on this computer and its paired phones, with this computer as the
hub (与配对的手机同步对话, off until the user turns it on).

The computer keeps a copy of every device's folder (``<data>/sync-hub/conversations-v1/<device>/``,
the layout of the iCloud sync, agent_workspace.conversation_sync). A paired phone lists the copy,
fetches the files that changed, runs the merge over them on its side and sends back the files of
its own folder; it can write into that folder only. The computer takes part like any device: its
conversations go into a folder of its own, and the phones' conversations come into the open
folder here, marked with the device they came from.

A phone's deletion does not delete a conversation here (it may hold steps and file changes no
phone has): it is archived and left out of the sync, and the deletion goes on to the other phones.
A message added afterwards on another device brings it back out of the archive.
"""

from __future__ import annotations

import hashlib
import json
import logging
import os
import shutil
import sqlite3
import threading
from contextlib import suppress
from pathlib import Path
from typing import TYPE_CHECKING, Any
from uuid import uuid4

from agent_workspace import conversation_sync as shared
from agent_workspace.core.events import Event
from agent_workspace.core.models import Mode
from agent_workspace.core.session import Session
from agent_workspace.storage import SQLiteEventStore
from agent_workspace.ui_gateway.device_link import DeviceLinkError, PairedDevice

if TYPE_CHECKING:
    from agent_workspace.ui_gateway.runtime import GatewayRuntime

_LOGGER = logging.getLogger(__name__)

TRANSPORT = "hub"
ROUND_SECONDS = 20.0
# A phone's upload request (the files of its own folder, as text in JSON).
MAX_UPLOAD_BYTES = 16 * 1024 * 1024
# Bytes of files answered to one fetch (at least one file).
_FETCH_BYTES = 4 * 1024 * 1024
_MAX_PATHS = 200
_MAX_DEVICE_FILES = 20_000
_MAX_DEVICE_FILE_BYTES = 16 * 1024
_SHOWN_TYPES = frozenset({"message.created", "context.rewound"})


def _hub_path(value: object) -> tuple[str, str] | None:
    if not isinstance(value, str) or value.count("/") != 1:
        return None
    device, name = value.split("/")
    if not shared.NAME.fullmatch(device):
        return None
    if name != shared.DEVICE_FILE and not shared.conversation_name(name):
        return None
    return device, name


def _write_beside(path: Path, data: bytes) -> None:
    """The whole file or none of it, moved in from beside it (same volume)."""
    staging = path.with_name(f".{path.name}.{uuid4().hex}.tmp")
    try:
        staging.write_bytes(data)
        os.replace(staging, path)
    finally:
        staging.unlink(missing_ok=True)


class DesktopConversationSync(shared.ConversationSync):
    """This computer's conversations, for the merge."""

    state_file = "desktop-sync.json"

    def __init__(self, gateway: GatewayRuntime, root: Path) -> None:
        super().__init__(root)
        self._gateway = gateway
        self._known: dict[str, Session] | None = None
        self._state: dict[str, Any] = {}
        self._retired: set[str] = set()
        self._workspace_digests: dict[str, str] = {}

    # ---- this computer's conversations ---------------------------------------------------------

    @property
    def _database(self) -> Path:
        return self._gateway._database

    def _sessions(self) -> dict[str, Session]:
        """Every conversation of every folder (sub-agents' runs left out), read once a round."""
        if self._known is None:
            database = self._database
            sessions = (
                SQLiteEventStore.list_sessions_read_only(
                    database, 2_147_483_647, exclude_run_sessions=True
                )
                if database.is_file()
                else []
            )
            self._known = {session.id: session for session in sessions}
        return self._known

    def _key(self, session: Session) -> str:
        """The window's key for a conversation's name, pin and archive mark."""
        digest = self._workspace_digests.get(session.workspace)
        if digest is None:
            resolved = str(Path(session.workspace).resolve())
            digest = hashlib.sha256(resolved.encode("utf-8")).hexdigest()
            self._workspace_digests[session.workspace] = digest
        return f"{digest}:{session.id}"

    def _presentation(self, session: Session) -> dict[str, object]:
        gateway = self._gateway
        with gateway._lock:
            record = gateway._session_presentation.get(self._key(session))
        return dict(record) if record is not None else {}

    def _present(self, session_id: str, **changes: object) -> None:
        """A name or archive mark, kept as the window's own (session.presentation.set)."""
        session = self._sessions().get(session_id)
        if session is None:
            return
        key = self._key(session)
        gateway = self._gateway
        with gateway._lock:
            previous = gateway._session_presentation.get(key) or {
                "alias": None,
                "pinned": False,
                "archived": False,
            }
            record: dict[str, object] = {
                "sessionId": session_id,
                "alias": previous.get("alias"),
                "pinned": previous.get("pinned") is True,
                "archived": previous.get("archived") is True,
                "version": 1,
            }
            record.update(changes)
            updated = {**gateway._session_presentation, key: record}
            gateway._persist_session_presentation(updated)
            gateway._session_presentation = updated
            gateway._pending_host_events.append(
                Event(session_id=session_id, type="session.presentation.changed", data=record)
            )

    def _document_of(self, session: Session) -> dict[str, Any]:
        presentation = self._presentation(session)
        alias = presentation.get("alias")
        return {
            "id": session.id,
            "title": alias if isinstance(alias, str) and alias else session.title,
            "archived": presentation.get("archived") is True,
            "updated_at": session.updated_at,
        }

    # ---- the hooks -----------------------------------------------------------------------------

    def _before_round(self, state: dict[str, Any]) -> None:
        self._known = None
        retired = state.get("retired")
        if not isinstance(retired, dict):
            retired = state["retired"] = {}
        self._state = state
        sessions = self._sessions()
        for sync_id, session_id in list(retired.items()):
            session = sessions.get(str(session_id))
            if session is None:
                del retired[sync_id]
            elif self._presentation(session).get("archived") is not True:
                # Taken out of the archive here: it takes part again (its deletion elsewhere
                # stands there until someone adds to it).
                del retired[sync_id]
                state["deleted"].pop(sync_id, None)
                state["conversations"][sync_id] = {
                    "session": session.id,
                    "title": None,
                    "title_at": "",
                    "archived": None,
                    "archived_at": "",
                }
        self._retired = {str(session_id) for session_id in retired.values()}

    def _exists(self, session_id: str | None) -> bool:
        return (
            bool(session_id) and session_id in self._sessions() and session_id not in self._retired
        )

    def _busy(self, session_id: str) -> bool:
        return self._gateway._session_running(session_id)

    def _events(self, session_id: str) -> list[Any]:
        return SQLiteEventStore.list_session_events_of_types_read_only(
            self._database, session_id, _SHOWN_TYPES
        )

    def _private(self, session_id: str) -> frozenset[str]:
        """Turns of a phone's task whose private details the user let go to this computer only."""
        with suppress(OSError, sqlite3.Error):
            return frozenset(
                task.correlation_id
                for task in self._gateway._device_link.tasks.for_session(session_id)
                if "private" in task.labels and task.correlation_id
            )
        return frozenset()

    def _listing(self) -> list[dict[str, Any]]:
        return [
            self._document_of(session)
            for session in self._sessions().values()
            if session.id not in self._retired
        ]

    def _document(self, session_id: str) -> dict[str, Any] | None:
        session = self._sessions().get(session_id)
        return self._document_of(session) if session is not None else None

    def _fingerprint(self) -> Any:
        sessions = tuple(sorted((item.id, item.updated_at) for item in self._sessions().values()))
        gateway = self._gateway
        with gateway._lock:
            presentation = tuple(
                sorted(
                    (key, str(record.get("alias")), record.get("archived") is True)
                    for key, record in gateway._session_presentation.items()
                )
            )
        return (sessions, presentation, tuple(sorted(self._retired)))

    def _create(self, remote: dict[str, Any], origin: str) -> tuple[str, str] | None:
        retired = self._state.get("retired") or {}
        earlier = retired.get(remote["id"])
        if isinstance(earlier, str) and earlier in self._sessions():
            # Deleted on a phone and archived here; added to since: back out of the archive.
            del retired[remote["id"]]
            self._retired.discard(earlier)
            self._present(earlier, archived=False)
            return earlier, str(self._document_of(self._sessions()[earlier])["title"])
        gateway = self._gateway
        with gateway._lock:
            workspace = gateway._workspace
            autonomy = gateway._autonomy
        if workspace is None:
            return None  # taken in once a folder is open
        first_line = " ".join(remote["messages"][0]["content"].split("\n", 1)[0].split())
        title = (remote["title"] or first_line[:60] or "New session")[:120]
        session = Session(
            workspace=str(workspace.resolve()), mode=Mode.TASK, autonomy=autonomy, title=title
        )
        with SQLiteEventStore(self._database) as store:
            store.create_session(session)
        self._known = None
        data: dict[str, object] = {
            "session_id": session.id,
            "title": session.title,
            "mode": session.mode.value,
            "autonomy": session.autonomy.value,
            "activated": False,
            # Listed in the window; the conversation open there stays open.
            "selected": False,
        }
        if origin:
            data["synced_from"] = origin[:60]
        with gateway._lock:
            gateway._pending_host_events.append(
                Event(session_id=session.id, type="session.created", data=data)
            )
        return session.id, session.title

    def _append(self, session_id: str, messages: list[dict[str, Any]], origin: str) -> int:
        """The messages it lacks as earlier turns (each user message opens a finished turn), the
        first marked with the device it came from, as the window shows a phone's."""
        known: set[str] = set()
        for event in self._events(session_id):
            known.add(event.id)
            sync_id = event.data.get("sync_message_id") if isinstance(event.data, dict) else None
            if isinstance(sync_id, str):
                known.add(sync_id)
        new = [message for message in messages if message["id"] not in known]
        if not new:
            return 0
        stored: list[Event] = []
        with SQLiteEventStore(self._database) as store:
            correlation: str | None = None

            def close() -> None:
                if correlation is not None:
                    store.append(
                        Event(
                            session_id=session_id,
                            type="turn.completed",
                            data={},
                            correlation_id=correlation,
                        )
                    )

            for index, message in enumerate(new):
                role = message["role"]
                if role == "user" or correlation is None:
                    close()
                    correlation = str(uuid4())
                    store.append(
                        Event(
                            session_id=session_id,
                            type="turn.started",
                            data={"continuation": False},
                            correlation_id=correlation,
                        )
                    )
                trust = message.get("trust")
                if trust not in {"derived", "untrusted_data"}:
                    trust = "trusted" if role == "user" else "derived"
                data: dict[str, object] = {
                    "role": role,
                    "content": message["content"],
                    "reasoning": "",
                    "tool_calls": [],
                    "tool_call_id": None,
                    "trust": trust,
                    "sensitivity": message.get("sensitivity") or "normal",
                    "provider_metadata": {},
                    "relayed_from": "sync",
                    "sync_message_id": message["id"],
                    "sync_at": message.get("at") or "",
                    "sync_device": message.get("from") or "",
                }
                device = self.name_of(message.get("from"), origin)
                if index == 0 and device:
                    data["origin"] = {"device": device[:60], "labels": []}
                stored.append(
                    store.append(
                        Event(
                            session_id=session_id,
                            type="message.created",
                            data=data,
                            correlation_id=correlation,
                        )
                    )
                )
            close()
        self._known = None
        with self._gateway._lock:
            self._gateway._pending_host_events.extend(stored)
        return len(new)

    def _delete(self, session_id: str, sync_id: str, state: dict[str, Any]) -> None:
        self._present(session_id, archived=True)
        retired = state.setdefault("retired", {})
        retired[sync_id] = session_id
        self._retired.add(session_id)

    def _rename(self, session_id: str, title: str) -> None:
        self._present(session_id, alias=title[:200])

    def _archive(self, session_id: str, archived: bool) -> None:
        self._present(session_id, archived=archived)


class ConversationHub:
    """The hub's copy, the routes phones use on it, and this computer's own rounds (a thread that
    runs while the setting and the phone connection are on)."""

    def __init__(self, gateway: GatewayRuntime) -> None:
        self._gateway = gateway
        self.root = gateway._database.with_name("sync-hub")
        self.sync = DesktopConversationSync(gateway, self.root)
        self._wake = threading.Event()
        self._stop = threading.Event()
        self._thread: threading.Thread | None = None
        self._thread_lock = threading.Lock()
        self._round_lock = threading.Lock()
        self._digests: dict[str, tuple[int, int, str]] = {}
        self._digest_lock = threading.Lock()
        self.last: dict[str, Any] | None = None

    @property
    def folder(self) -> Path:
        return self.root / shared.FOLDER

    def enabled(self) -> bool:
        """The user's setting, with the phone connection on."""
        try:
            settings = self._gateway._device_link.settings()
        except Exception:
            return False
        return settings.get("enabled") is True and settings.get("sync_conversations") is True

    def own_folder(self) -> str:
        return str(self._gateway._device_link.desktop_id)

    # ---- this computer's rounds ----------------------------------------------------------------

    def apply(self) -> None:
        """The setting changed (or the app started): rounds start when it is on."""
        if not self.enabled():
            self.sync.forget_round(TRANSPORT)
            return
        with self._thread_lock:
            if self._thread is None or not self._thread.is_alive():
                self._stop.clear()
                self._thread = threading.Thread(
                    target=self._loop, name="conversation-hub", daemon=True
                )
                self._thread.start()
        self.nudge()

    def nudge(self) -> None:
        self._wake.set()

    def stop(self) -> None:
        self._stop.set()
        self._wake.set()
        thread = self._thread
        if thread is not None and thread is not threading.current_thread():
            thread.join(timeout=10)

    def _loop(self) -> None:
        self._wake.wait(3.0)
        while not self._stop.is_set():
            self._wake.clear()
            if self.enabled():
                try:
                    self.run_once()
                except Exception:  # tried again in the next round; the app goes on
                    _LOGGER.exception("conversation sync round failed")
            self._wake.wait(ROUND_SECONDS)

    def run_once(self) -> dict[str, Any]:
        with self._round_lock:
            if not self.enabled() or self._gateway._closing:
                self.sync.forget_round(TRANSPORT)
                return {"synced": False, "reason": "off"}
            self._prune()
            link = self._gateway._device_link
            summary = self.sync.sync_folder(
                self.root,
                transport=TRANSPORT,
                folder_name=self.own_folder(),
                name=link.name,
                kind="desktop",
            )
            self.last = summary
            return summary

    def _paired(self) -> set[str] | None:
        """The paired phones' ids; None when the list cannot be read now."""
        try:
            document = json.loads(self._gateway._device_link.registry.path.read_text("utf-8"))
        except FileNotFoundError:
            return set()
        except (OSError, ValueError):
            return None
        devices = document.get("devices") if isinstance(document, dict) else None
        if not isinstance(devices, list):
            return None
        return {str(item.get("id")) for item in devices if isinstance(item, dict)}

    def _prune(self) -> None:
        """A phone that is no longer paired: its folder goes (its conversations stay here)."""
        paired = self._paired()
        if paired is None:
            return
        kept = paired | {self.own_folder()}
        with suppress(OSError):
            for folder in self.folder.iterdir():
                if folder.is_dir() and folder.name not in kept:
                    shutil.rmtree(folder, ignore_errors=True)

    def origins(self) -> dict[str, str]:
        """Conversations that came from another device: id -> that device's name."""
        try:
            return self.sync.origins()
        except Exception:
            return {}

    # ---- what phones ask ----------------------------------------------------------------------

    def _require_on(self) -> None:
        if not self.enabled():
            raise DeviceLinkError("sync_off", 409)

    def _digest(self, path: Path, stat: os.stat_result) -> str:
        key = str(path)
        with self._digest_lock:
            known = self._digests.get(key)
        if known is not None and known[:2] == (stat.st_mtime_ns, stat.st_size):
            return known[2]
        digest = shared.file_digest(path)
        with self._digest_lock:
            self._digests[key] = (stat.st_mtime_ns, stat.st_size, digest)
        return digest

    def listing(self, device: PairedDevice, known: str) -> dict[str, object]:
        """Every file of the copy with its SHA-256, and which folder is the asking phone's."""
        self._require_on()
        paired = self._paired()
        files: list[dict[str, object]] = []
        present: set[str] = set()
        with suppress(OSError):
            for folder in sorted(self.folder.iterdir()):
                if not folder.is_dir() or not shared.NAME.fullmatch(folder.name):
                    continue
                if paired is not None and folder.name not in paired | {self.own_folder()}:
                    continue
                for path in sorted(folder.iterdir()):
                    name = path.name
                    if name != shared.DEVICE_FILE and not shared.conversation_name(name):
                        continue
                    try:
                        stat = path.stat()
                        digest = self._digest(path, stat)
                    except OSError:
                        continue
                    present.add(str(path))
                    files.append(
                        {"path": f"{folder.name}/{name}", "sha256": digest, "size": stat.st_size}
                    )
        with self._digest_lock:
            self._digests = {key: value for key, value in self._digests.items() if key in present}
        version = hashlib.sha256(
            "\n".join(f"{item['path']} {item['sha256']}" for item in files).encode("utf-8")
        ).hexdigest()
        answer: dict[str, object] = {
            "device": device.device_id,
            "name": device.name,
            "version": version,
        }
        if known and known == version:
            answer["unchanged"] = True
        else:
            answer["files"] = files
        return answer

    def fetch(self, device: PairedDevice, payload: dict[str, Any]) -> dict[str, object]:
        """Files of the copy, as text, up to about 4 MiB an answer (the rest asked for again)."""
        self._require_on()
        paths = payload.get("paths")
        if not isinstance(paths, list) or len(paths) > _MAX_PATHS:
            raise DeviceLinkError("invalid_paths")
        files: list[dict[str, object]] = []
        missing: list[str] = []
        spent = 0
        for value in paths:
            parsed = _hub_path(value)
            if parsed is None:
                missing.append(str(value)[:200])
                continue
            try:
                data = (self.folder / parsed[0] / parsed[1]).read_bytes()
            except OSError:
                missing.append(str(value))
                continue
            if files and spent + len(data) > _FETCH_BYTES:
                break
            try:
                text = data.decode("utf-8")
            except UnicodeDecodeError:
                missing.append(str(value))
                continue
            files.append({"path": value, "sha256": hashlib.sha256(data).hexdigest(), "text": text})
            spent += len(data)
        return {"files": files, "missing": missing}

    def upload(self, device: PairedDevice, payload: dict[str, Any]) -> dict[str, object]:
        """The asking phone's own files, into its own folder only: each file must say it is that
        phone's (parse_conversation checks the folder's device id)."""
        self._require_on()
        items = payload.get("files")
        if not isinstance(items, list) or len(items) > _MAX_PATHS:
            raise DeviceLinkError("invalid_files")
        if not shared.NAME.fullmatch(device.device_id):
            raise DeviceLinkError("invalid_device", 400)
        folder = self.folder / device.device_id
        try:
            count = sum(1 for _ in folder.iterdir()) if folder.is_dir() else 0
        except OSError:
            raise DeviceLinkError("storage_unavailable", 503) from None
        written: list[str] = []
        refused: list[str] = []
        for item in items:
            name = item.get("name") if isinstance(item, dict) else None
            text = item.get("text") if isinstance(item, dict) else None
            if not isinstance(name, str) or not isinstance(text, str):
                refused.append(str(name)[:100])
                continue
            if not self._acceptable(device, name, text):
                refused.append(name[:100])
                continue
            target = folder / name
            if not target.exists():
                if count >= _MAX_DEVICE_FILES:
                    refused.append(name)
                    continue
                count += 1
            try:
                folder.mkdir(parents=True, exist_ok=True)
                _write_beside(target, text.encode("utf-8"))
            except OSError:
                raise DeviceLinkError("storage_unavailable", 503) from None
            written.append(name)
        if written:
            self.nudge()
        return {"written": written, "refused": refused}

    @staticmethod
    def _acceptable(device: PairedDevice, name: str, text: str) -> bool:
        if name != shared.DEVICE_FILE and not shared.conversation_name(name):
            return False
        size = len(text.encode("utf-8"))
        if size > (_MAX_DEVICE_FILE_BYTES if name == shared.DEVICE_FILE else shared.MAX_FILE_BYTES):
            return False
        try:
            document = json.loads(text)
        except ValueError:
            return False
        if not isinstance(document, dict):
            return False
        if name == shared.DEVICE_FILE:
            return document.get("format") == shared.FORMAT
        parsed = shared.parse_conversation(document, device.device_id)
        return parsed is not None and parsed["id"] == name[:-5]

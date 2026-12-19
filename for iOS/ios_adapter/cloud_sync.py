"""Conversations kept the same on the user's iPhone and iPad through iCloud.

The app (App/Native/CloudSync.swift) holds the switch and the app's iCloud container, and has iCloud
download what other devices wrote. The engine does the rest here. Every device writes into a
folder of its own in the container, one file per conversation with the messages the page shows,
and reads the folders of the other devices. Nothing is written into another device's folder, so
iCloud never has two versions of one file to choose between.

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
import hashlib
import json
import os
import re
import tempfile
import threading
import time
import uuid
from collections.abc import Callable, Iterable
from datetime import UTC, datetime
from pathlib import Path
from types import ModuleType
from typing import Any

FORMAT = 1
FOLDER = "conversations-v1"
DEVICE_FILE = "device.json"
STATE_FILE = "cloud-sync.json"
# How often to look when nothing nudges (the app nudges when iCloud brought something).
ROUND_SECONDS = 20.0
# A round does at most this many imports and as many exports; the rest follow in the next rounds.
PER_ROUND = 40
MAX_MESSAGES = 1000
MAX_MESSAGE_CHARS = 100_000
MAX_FILE_BYTES = 6 * 1024 * 1024
DEVICE_REFRESH_SECONDS = 6 * 3600
_NAME = re.compile(r"[A-Za-z0-9_-]{1,80}")
_ACTIVE = frozenset({"queued", "running", "waiting_approval"})
_ROLES = frozenset({"user", "assistant"})
_TRUST = frozenset({"trusted", "derived", "untrusted_data"})
_SENSITIVITY = frozenset({"normal", "sensitive"})

_current: CloudSync | None = None
_current_lock = threading.Lock()
# When the user deleted a conversation (session id -> time): its deletion file says so, not the
# later round that finds it gone.
_deleted_at: dict[str, str] = {}


def _now() -> str:
    return datetime.now(UTC).isoformat()


def _moment(value: object) -> float:
    if not isinstance(value, str) or not value:
        return 0.0
    try:
        moment = datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError:
        return 0.0
    if moment.tzinfo is None:
        moment = moment.replace(tzinfo=UTC)
    return moment.timestamp()


def _digest(document: dict[str, Any]) -> str:
    encoded = json.dumps(document, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
    return hashlib.sha256(encoded.encode("utf-8")).hexdigest()


def _write_json(path: Path, document: dict[str, Any]) -> None:
    """The whole file or none of it: written beside the container and moved in, so iCloud never
    uploads half a file and never sees a temporary one."""
    encoded = json.dumps(document, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    descriptor, temporary = tempfile.mkstemp(prefix=".cloud-sync-", suffix=".tmp")
    try:
        with os.fdopen(descriptor, "wb") as handle:
            handle.write(encoded)
        try:
            os.replace(temporary, path)
        except OSError:
            # Another volume: copy next to the file under a name iCloud leaves alone, then move.
            beside = path.with_name(f".{path.name}.nosync")
            beside.write_bytes(encoded)
            os.replace(beside, path)
    finally:
        with contextlib.suppress(OSError):
            os.unlink(temporary)


def _read_json(path: Path) -> dict[str, Any] | None:
    try:
        if path.stat().st_size > MAX_FILE_BYTES:
            return None
        document = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, UnicodeError, ValueError):
        return None
    return document if isinstance(document, dict) else None


def visible_messages(
    events: Iterable[Any], *, private: frozenset[str], device: str
) -> list[dict[str, Any]]:
    """The messages of a conversation as the page shows them (60-timeline.js visibleHistory):
    turns replaced by edit-and-resend or regenerate are out, and so is a reply cut off midway that
    went on in a later message."""
    events = list(events)
    finished: set[str] = set()
    for event in events:
        data = event.data if isinstance(event.data, dict) else {}
        finished.update(
            item for item in data.get("superseded_model_request_ids") or [] if isinstance(item, str)
        )
    shown: list[Any] = []
    for event in events:
        data = event.data if isinstance(event.data, dict) else {}
        if event.type == "context.rewound":
            start = next(
                (index for index, item in enumerate(shown) if item.id == data.get("from_event_id")),
                None,
            )
            if start is not None:
                del shown[start:]
            continue
        metadata = data.get("provider_metadata")
        interrupted = (
            isinstance(metadata, dict)
            and metadata.get("agent_workspace.stream_interrupted") is True
        )
        if (
            event.type == "message.created"
            and interrupted
            and data.get("model_request_id") in finished
        ):
            continue
        shown.append(event)
    messages: list[dict[str, Any]] = []
    for event in shown:
        data = event.data if isinstance(event.data, dict) else {}
        role, content = data.get("role"), data.get("content")
        if (
            event.type != "message.created"
            or role not in _ROLES
            or not isinstance(content, str)
            or not content.strip()
        ):
            continue
        if event.correlation_id and event.correlation_id in private:
            continue
        message = {
            "id": str(data.get("sync_message_id") or event.id),
            "role": role,
            "content": content[:MAX_MESSAGE_CHARS],
            "at": str(data.get("sync_at") or event.created_at),
            "from": str(data.get("sync_device") or device),
        }
        if data.get("trust") in _TRUST:
            message["trust"] = data["trust"]
        if data.get("sensitivity") in _SENSITIVITY:
            message["sensitivity"] = data["sensitivity"]
        messages.append(message)
    return messages[-MAX_MESSAGES:]


def parse_conversation(document: dict[str, Any], device: str) -> dict[str, Any] | None:
    """A conversation file another device wrote, checked; None when it is not one."""
    if document.get("format") != FORMAT or document.get("device") != device:
        return None
    sync_id = document.get("id")
    if not isinstance(sync_id, str) or not _NAME.fullmatch(sync_id):
        return None
    deleted_at = document.get("deleted_at")
    if deleted_at is not None:
        if not _moment(deleted_at):
            return None
        return {"id": sync_id, "deleted_at": deleted_at, "messages": []}
    title = document.get("title")
    messages: list[dict[str, Any]] = []
    for item in document.get("messages") or []:
        if not isinstance(item, dict):
            continue
        message_id, role, content = item.get("id"), item.get("role"), item.get("content")
        if not isinstance(message_id, str) or not message_id or len(message_id) > 100:
            continue
        if role not in _ROLES or not isinstance(content, str) or not content.strip():
            continue
        messages.append(
            {
                "id": message_id,
                "role": role,
                "content": content[:MAX_MESSAGE_CHARS],
                "at": item.get("at") if isinstance(item.get("at"), str) else "",
                "from": item.get("from") if isinstance(item.get("from"), str) else device,
                "trust": item.get("trust") if item.get("trust") in _TRUST else "trusted",
                "sensitivity": item.get("sensitivity")
                if item.get("sensitivity") in _SENSITIVITY
                else "normal",
            }
        )
    return {
        "id": sync_id,
        "deleted_at": None,
        # As long as a title here may be (create_session keeps 120): a copy never differs from it.
        "title": " ".join(title.split())[:120] if isinstance(title, str) else "",
        "title_at": document.get("title_at") if isinstance(document.get("title_at"), str) else "",
        "archived": document.get("archived") is True,
        "archived_at": document.get("archived_at")
        if isinstance(document.get("archived_at"), str)
        else "",
        "messages": messages[-MAX_MESSAGES:],
    }


def _native_status() -> dict[str, Any]:
    from ios_adapter import java_shim

    value = java_shim.call("CloudSync.status")
    return value if isinstance(value, dict) else {}


def _native_call(method: str, *arguments: Any) -> None:
    with contextlib.suppress(Exception):
        from ios_adapter import java_shim

        java_shim.call(f"CloudSync.{method}", *arguments)


class CloudSync:
    """The sync of one running engine: a thread of its own that does a round every
    ROUND_SECONDS, or sooner when nudged."""

    def __init__(
        self,
        gateway: Any,
        data_dir: Path,
        *,
        status: Callable[[], dict[str, Any]] = _native_status,
        call: Callable[..., None] = _native_call,
        clock: Callable[[], float] = time.time,
    ) -> None:
        self.gateway = gateway
        self.data_dir = Path(data_dir)
        self._status = status
        self._call = call
        self._clock = clock
        self._wake = threading.Event()
        self._stop = threading.Event()
        self._thread: threading.Thread | None = None
        self._round_lock = threading.Lock()
        self._fingerprint: tuple[Any, ...] | None = None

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
                self._fingerprint = None
                return {"synced": False, "reason": str(status.get("reason") or "off")}
            summary = self._round(Path(folder), status)
            self._call("report", json.dumps(summary, ensure_ascii=False))
            return summary

    def _round(self, folder: Path, status: dict[str, Any]) -> dict[str, Any]:
        state = self._load_state()
        root = folder / FOLDER
        mine = root / state["device"]
        mine.mkdir(parents=True, exist_ok=True)
        self._write_device(mine, status, state)
        changed: set[str] = set()
        counts = {
            "imported": 0,
            "updated": 0,
            "deleted": 0,
            "waiting": 0,
            "written": 0,
            "problems": 0,
        }
        devices = self._take_in(root, state, changed, counts)
        self._give_out(mine, state, counts)
        self._save_state(state)
        if changed:
            self._call("changed", json.dumps({"session_ids": sorted(changed)}))
        return {
            "synced": True,
            "at": _now(),
            "device": state["device"],
            "devices": devices,
            "conversations": len(state["conversations"]),
            **counts,
        }

    # ---- state ---------------------------------------------------------------------------------

    def _state_path(self) -> Path:
        return self.data_dir / STATE_FILE

    def _load_state(self) -> dict[str, Any]:
        document = _read_json(self._state_path()) or {}
        device = document.get("device")
        if not isinstance(device, str) or not _NAME.fullmatch(device):
            device = uuid.uuid4().hex
        return {
            "device": device,
            "conversations": document.get("conversations")
            if isinstance(document.get("conversations"), dict)
            else {},
            "deleted": document.get("deleted") if isinstance(document.get("deleted"), dict) else {},
            "seen": document.get("seen") if isinstance(document.get("seen"), dict) else {},
            "device_written": document.get("device_written")
            if isinstance(document.get("device_written"), list)
            else [],
        }

    def _save_state(self, state: dict[str, Any]) -> None:
        self.data_dir.mkdir(parents=True, exist_ok=True)
        path = self._state_path()
        temporary = path.with_name(path.name + ".tmp")
        temporary.write_text(json.dumps(state, ensure_ascii=False), encoding="utf-8")
        os.replace(temporary, path)

    def _write_device(self, mine: Path, status: dict[str, Any], state: dict[str, Any]) -> None:
        name = str(status.get("device") or "")[:60]
        kind = str(status.get("kind") or "")[:20]
        written = state["device_written"]
        target = mine / DEVICE_FILE
        if (
            len(written) == 3
            and written[0] == name
            and written[1] == kind
            and self._clock() - float(written[2] or 0) < DEVICE_REFRESH_SECONDS
            and target.exists()
        ):
            return
        _write_json(
            target,
            {
                "format": FORMAT,
                "id": state["device"],
                "name": name,
                "kind": kind,
                "seen_at": _now(),
            },
        )
        state["device_written"] = [name, kind, self._clock()]

    # ---- the engine's conversations ------------------------------------------------------------

    def _store(self) -> Any:
        return self.gateway.runtime.store

    def _exists(self, session_id: str | None) -> bool:
        return bool(session_id) and bool(self.gateway.session_exists(session_id))

    def _busy(self, session_id: str) -> bool:
        with contextlib.suppress(Exception):
            return any(
                str(getattr(task.state, "value", task.state)) in _ACTIVE
                for task in self.gateway.controller.list(session_id)
            )
        return False

    def _helpers(self) -> set[str]:
        with contextlib.suppress(Exception):
            from mobile_subagents import helper_sessions

            return set(helper_sessions())
        return set()

    def _private(self, session_id: str) -> frozenset[str]:
        with contextlib.suppress(Exception):
            from mobile_private_turns import excluded

            return excluded(session_id)
        return frozenset()

    def _events(self, session_id: str) -> list[Any]:
        return self._store().list_events(session_id, omit_types=("model.output.delta",))

    def _run(self, coroutine: Any, timeout: float = 60.0) -> Any:
        return self.gateway._run_coro(coroutine, timeout)

    def _create(self, remote: dict[str, Any]) -> tuple[str, str]:
        """A new conversation in the default workspace: its id and the title it got."""
        from agent_workspace.core.models import Autonomy

        gateway = self.gateway
        catalog = getattr(gateway, "workspace_catalog", None)
        service = gateway.runtime.service
        workspace = catalog.default().path if catalog is not None else service._execution_workspace
        autonomy = getattr(service, "_execution_autonomy", None) or Autonomy.WORKSPACE
        first_line = " ".join(remote["messages"][0]["content"].split("\n", 1)[0].split())
        title = (remote["title"] or first_line[:60])[:120]

        async def create() -> str:
            return service.create_session(workspace, autonomy=autonomy, title=title).id

        return str(self._run(create())), title

    def _append(self, session_id: str, messages: list[dict[str, Any]]) -> int:
        """Adds the messages the conversation does not have, in the order given."""
        from agent_workspace.core.events import Event

        known: set[str] = set()
        for event in self._events(session_id):
            known.add(event.id)
            data = event.data if isinstance(event.data, dict) else {}
            if isinstance(data.get("sync_message_id"), str):
                known.add(data["sync_message_id"])
        new = [message for message in messages if message["id"] not in known]
        if not new:
            return 0
        records = tuple(
            Event(
                session_id=session_id,
                type="message.created",
                data={
                    "role": message["role"],
                    "content": message["content"],
                    "reasoning": "",
                    "tool_calls": [],
                    "trust": message.get("trust") or "trusted",
                    "sensitivity": message.get("sensitivity") or "normal",
                    "provider_metadata": {},
                    "relayed_from": "icloud",
                    "sync_message_id": message["id"],
                    "sync_at": message.get("at") or "",
                    "sync_device": message.get("from") or "",
                },
            )
            for message in new
        )
        store = self._store()

        async def write() -> None:
            async with store.session_lock(session_id):
                store.append_many(records)

        self._run(write())
        return len(new)

    # ---- what the other devices wrote ----------------------------------------------------------

    def _take_in(
        self, root: Path, state: dict[str, Any], changed: set[str], counts: dict[str, int]
    ) -> list[dict[str, Any]]:
        devices: list[dict[str, Any]] = []
        placeholders: list[str] = []
        present: set[str] = set()
        done = 0
        try:
            folders = sorted(root.iterdir())
        except OSError:
            return devices
        for folder in folders:
            if (
                folder.name == state["device"]
                or not _NAME.fullmatch(folder.name)
                or not folder.is_dir()
            ):
                continue
            about = _read_json(folder / DEVICE_FILE) or {}
            devices.append(
                {
                    "name": str(about.get("name") or "")[:60],
                    "kind": str(about.get("kind") or "")[:20],
                    "seen_at": str(about.get("seen_at") or ""),
                }
            )
            try:
                entries = sorted(folder.iterdir())
            except OSError:
                continue
            for path in entries:
                name = path.name
                if name.startswith(".") and name.endswith(".icloud"):
                    # Not downloaded yet: iCloud is asked for it, and it is read in a later round.
                    placeholders.append(str(path))
                    continue
                if (
                    not name.endswith(".json")
                    or name == DEVICE_FILE
                    or not _NAME.fullmatch(name[:-5])
                ):
                    continue
                try:
                    stat = path.stat()
                except OSError:
                    continue
                key = f"{folder.name}/{name}"
                present.add(key)
                mark = [stat.st_mtime_ns, stat.st_size]
                if state["seen"].get(key) == mark:
                    continue
                if done >= PER_ROUND:
                    continue
                document = _read_json(path)
                remote = parse_conversation(document, folder.name) if document is not None else None
                if remote is None:
                    counts["problems"] += 1
                    state["seen"][key] = mark
                    continue
                try:
                    outcome = self._merge(remote, state, changed, counts)
                except Exception as error:
                    print(
                        f"[cloud-sync] {key} not taken in: {type(error).__name__}: {error}",
                        flush=True,
                    )
                    counts["problems"] += 1
                    continue
                if outcome == "later":
                    counts["waiting"] += 1
                    continue
                done += 1
                state["seen"][key] = mark
        # Files gone from iCloud (a device that left) leave the record.
        state["seen"] = {key: mark for key, mark in state["seen"].items() if key in present}
        if placeholders:
            self._call("download", json.dumps(placeholders[:200]))
        return devices

    def _merge(
        self,
        remote: dict[str, Any],
        state: dict[str, Any],
        changed: set[str],
        counts: dict[str, int],
    ) -> str:
        sync_id = remote["id"]
        conversations: dict[str, Any] = state["conversations"]
        entry = conversations.get(sync_id)
        local = (
            entry.get("session")
            if isinstance(entry, dict)
            else (sync_id if self._exists(sync_id) else None)
        )
        if local is not None and not self._exists(local):
            # Deleted here since the last round: the deletion goes out with this round (_give_out).
            return "done"
        if remote["deleted_at"]:
            if local is None:
                return "done"
            if self._busy(local):
                return "later"
            newest = max(
                (
                    _moment(message["at"])
                    for message in visible_messages(
                        self._events(local), private=frozenset(), device=state["device"]
                    )
                ),
                default=0.0,
            )
            if newest > _moment(remote["deleted_at"]):
                return "done"  # added to here after it was deleted there: it stays, and goes back
            self.gateway.delete_sessions([local])
            _deleted_at.pop(local, None)
            conversations.pop(sync_id, None)
            state["deleted"][sync_id] = remote["deleted_at"]
            counts["deleted"] += 1
            changed.add(local)
            return "done"
        deleted_at = state["deleted"].get(sync_id)
        if local is None and deleted_at:
            if not any(
                _moment(message["at"]) > _moment(deleted_at) for message in remote["messages"]
            ):
                return "done"
            del state["deleted"][sync_id]
        if local is None:
            if not remote["messages"]:
                return "done"
            local, title = self._create(remote)
            self._append(local, remote["messages"])
            # The title it got counts as the other device's: an untitled conversation named here
            # after its first line does not rename it there.
            entry = conversations[sync_id] = {
                "session": local,
                "title": title,
                "title_at": remote["title_at"],
                "archived": False,
                "archived_at": "",
            }
            counts["imported"] += 1
            changed.add(local)
        else:
            if self._busy(local):
                return "later"
            if not isinstance(entry, dict):
                entry = conversations[sync_id] = {
                    "session": local,
                    "title": None,
                    "title_at": "",
                    "archived": None,
                    "archived_at": "",
                }
            if self._append(local, remote["messages"]):
                counts["updated"] += 1
                changed.add(local)
        if remote["title"] and _moment(remote["title_at"]) > _moment(entry.get("title_at")):
            if remote["title"] != self._title(local):
                self.gateway.rename_session(local, remote["title"])
                changed.add(local)
            entry["title"], entry["title_at"] = remote["title"], remote["title_at"]
        if _moment(remote["archived_at"]) > _moment(entry.get("archived_at")):
            if remote["archived"] != self._archived(local):
                self.gateway.archive_session(local, remote["archived"])
                changed.add(local)
            entry["archived"], entry["archived_at"] = remote["archived"], remote["archived_at"]
        # The copy here changed: written out again with the next look at this conversation.
        entry.pop("stamp", None)
        return "done"

    def _document(self, session_id: str) -> dict[str, Any] | None:
        for document in self.gateway.list_sessions():
            if document.get("id") == session_id:
                return document
        return None

    def _title(self, session_id: str) -> str:
        document = self._document(session_id) or {}
        return str(document.get("title") or "")

    def _archived(self, session_id: str) -> bool:
        document = self._document(session_id) or {}
        return document.get("archived") is True

    # ---- what this device writes ---------------------------------------------------------------

    def _give_out(self, mine: Path, state: dict[str, Any], counts: dict[str, int]) -> None:
        conversations: dict[str, Any] = state["conversations"]
        # Conversations deleted here: a deletion file in place of the conversation's.
        for sync_id, entry in list(conversations.items()):
            if isinstance(entry, dict) and not self._exists(entry.get("session")):
                conversations.pop(sync_id)
                state["deleted"][sync_id] = (
                    _deleted_at.pop(str(entry.get("session")), None) or _now()
                )
        for sync_id, deleted_at in state["deleted"].items():
            if not _NAME.fullmatch(sync_id):
                continue
            target = mine / f"{sync_id}.json"
            existing = _read_json(target) if target.exists() else None
            if existing is None or existing.get("deleted_at") != deleted_at:
                _write_json(
                    target,
                    {
                        "format": FORMAT,
                        "id": sync_id,
                        "device": state["device"],
                        "deleted_at": deleted_at,
                        "messages": [],
                    },
                )
                counts["written"] += 1
        store_sessions = self._store().list_sessions(limit=2_147_483_647)
        fingerprint = tuple(sorted((session.id, session.updated_at) for session in store_sessions))
        if fingerprint == self._fingerprint and not counts["imported"] and not counts["updated"]:
            return
        helpers = self._helpers()
        by_session = {
            entry["session"]: sync_id
            for sync_id, entry in conversations.items()
            if isinstance(entry, dict) and isinstance(entry.get("session"), str)
        }
        exported = 0
        pending = False
        for document in self.gateway.list_sessions():
            session_id = document.get("id")
            if not isinstance(session_id, str) or session_id in helpers:
                continue
            sync_id = by_session.get(session_id, session_id)
            if not _NAME.fullmatch(sync_id) or sync_id in state["deleted"]:
                continue
            title = str(document.get("title") or "")
            archived = document.get("archived") is True
            stamp = [str(document.get("updated_at") or ""), title, archived]
            entry = conversations.get(sync_id)
            target = mine / f"{sync_id}.json"
            if isinstance(entry, dict) and entry.get("stamp") == stamp and target.exists():
                continue
            if exported >= PER_ROUND:
                pending = True
                continue
            if self._busy(session_id):
                pending = True  # written once the task is over, with its whole reply
                continue
            messages = visible_messages(
                self._events(session_id), private=self._private(session_id), device=state["device"]
            )
            if not messages:
                continue
            if not isinstance(entry, dict):
                entry = conversations[sync_id] = {
                    "session": session_id,
                    "title": None,
                    "title_at": "",
                    "archived": None,
                    "archived_at": "",
                }
            now = _now()
            if entry.get("title") != title:
                entry["title"], entry["title_at"] = title, now
            if entry.get("archived") != archived:
                entry["archived"], entry["archived_at"] = (
                    archived,
                    (now if entry.get("archived") is not None or archived else ""),
                )
            body = {
                "format": FORMAT,
                "id": sync_id,
                "device": state["device"],
                "title": title,
                "title_at": entry["title_at"],
                "archived": archived,
                "archived_at": entry["archived_at"],
                "messages": messages,
            }
            digest = _digest(body)
            if digest != entry.get("digest") or not target.exists():
                encoded_size = len(json.dumps(body, ensure_ascii=False).encode("utf-8"))
                while encoded_size > MAX_FILE_BYTES and len(body["messages"]) > 1:
                    body["messages"] = body["messages"][len(body["messages"]) // 4 or 1 :]
                    encoded_size = len(json.dumps(body, ensure_ascii=False).encode("utf-8"))
                _write_json(target, body)
                counts["written"] += 1
                exported += 1
            entry["digest"] = digest
            entry["stamp"] = stamp
        self._fingerprint = None if pending else fingerprint


# ---- the running engine ------------------------------------------------------------------------


def _data_dir(gateway: Any) -> Path:
    configured = os.environ.get("AGENT_WORKSPACE_DATA_DIR")
    if configured:
        return Path(configured)
    database = getattr(gateway.runtime, "database", None)
    return Path(database).parent if database else Path(".")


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
        when = _now()
        for session_id in session_ids:
            _deleted_at[str(session_id)] = when
        if len(_deleted_at) > 1000:
            for key in list(_deleted_at)[:500]:
                _deleted_at.pop(key, None)
        nudge()
        return result

    started._ios_cloud_sync = True  # type: ignore[attr-defined]
    stopped._ios_cloud_sync = True  # type: ignore[attr-defined]
    gateway.start = started
    gateway.stop = stopped
    gateway.delete_sessions = deleted

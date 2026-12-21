"""Conversations kept the same on the user's devices: the files and the merge, apart from how the
files travel.

Two ways carry them: the iCloud container of the iOS app (for iOS/ios_adapter/cloud_sync.py) and
the paired computer (ui_gateway/conversation_hub.py on the computer, for Android/
mobile_conversation_sync.py on phones). Either way every device writes into a folder of its own,
one file per conversation with the messages the page shows, and reads the folders of the other
devices. Nothing is written into another device's folder, so a file never has two versions to
choose between.

A conversation keeps one id on every device (the id of the session it began as) and every message
the id of the event it began as. A device adds the messages it does not have yet to its copy, as
history the model reads like the messages a computer sends, and writes its copy back out, so a
third device gets everything from any one of them. Tool steps, pictures and workspace files stay
on the device they belong to, and so do the turns answered by a phone's on-device model.

A name or an archive mark goes by the time it was set. A deletion is a file that says so and when:
a device deletes its copy unless a message was added to it after that, and a device that deleted a
conversation takes it back only when another device added to it afterwards.

One device can sync both ways at once (an iPhone with iCloud and a paired computer). The ways
share which local conversation each id stands for, so a conversation that arrives both ways is
taken in once; each way keeps what it read and wrote in its own folders.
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
from typing import Any

FORMAT = 1
FOLDER = "conversations-v1"
DEVICE_FILE = "device.json"
# One device's record of every way it syncs (the name the iCloud sync gave it first).
STATE_FILE = "cloud-sync.json"
# A round does at most this many imports and as many exports; the rest follow in the next rounds.
PER_ROUND = 40
MAX_MESSAGES = 1000
MAX_MESSAGE_CHARS = 100_000
MAX_FILE_BYTES = 6 * 1024 * 1024
DEVICE_REFRESH_SECONDS = 6 * 3600
NAME = re.compile(r"[A-Za-z0-9_-]{1,80}")
ROLES = frozenset({"user", "assistant"})
TRUST = frozenset({"trusted", "derived", "untrusted_data"})
SENSITIVITY = frozenset({"normal", "sensitive"})
COUNTS = ("imported", "updated", "deleted", "waiting", "written", "problems")
_STATE_BYTES = 256 * 1024 * 1024

# When the user deleted a conversation (session id -> time): its deletion file says so, not the
# later round that finds it gone. Filled by the engine's delete (note_deleted).
deleted_times: dict[str, str] = {}

_state_locks: dict[str, threading.Lock] = {}
_state_locks_guard = threading.Lock()


def now() -> str:
    return datetime.now(UTC).isoformat()


def moment(value: object) -> float:
    if not isinstance(value, str) or not value:
        return 0.0
    try:
        when = datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError:
        return 0.0
    if when.tzinfo is None:
        when = when.replace(tzinfo=UTC)
    return when.timestamp()


def digest(document: dict[str, Any]) -> str:
    encoded = json.dumps(document, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
    return hashlib.sha256(encoded.encode("utf-8")).hexdigest()


def file_digest(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def note_deleted(session_ids: Iterable[str], when: str | None = None) -> None:
    """The user deleted these conversations now (the engine's delete calls this)."""
    when = when or now()
    for session_id in session_ids:
        deleted_times[str(session_id)] = when
    if len(deleted_times) > 1000:
        for key in list(deleted_times)[:500]:
            deleted_times.pop(key, None)


def state_lock(path: Path) -> threading.Lock:
    """One round at a time over one device's record, whichever way it syncs."""
    key = os.path.normcase(str(Path(path).absolute()))
    with _state_locks_guard:
        return _state_locks.setdefault(key, threading.Lock())


def write_json(path: Path, document: dict[str, Any]) -> None:
    """The whole file or none of it: written beside the folder and moved in, so iCloud never
    uploads half a file and never sees a temporary one."""
    encoded = json.dumps(document, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    write_bytes(path, encoded)


def write_bytes(path: Path, encoded: bytes) -> None:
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


def read_json(path: Path, limit: int = MAX_FILE_BYTES) -> dict[str, Any] | None:
    try:
        if path.stat().st_size > limit:
            return None
        document = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, UnicodeError, ValueError):
        return None
    return document if isinstance(document, dict) else None


def conversation_name(name: str) -> bool:
    """A conversation's file name in a device folder."""
    return name.endswith(".json") and name != DEVICE_FILE and bool(NAME.fullmatch(name[:-5]))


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
            or role not in ROLES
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
        if data.get("trust") in TRUST:
            message["trust"] = data["trust"]
        if data.get("sensitivity") in SENSITIVITY:
            message["sensitivity"] = data["sensitivity"]
        messages.append(message)
    return messages[-MAX_MESSAGES:]


def parse_conversation(document: dict[str, Any], device: str) -> dict[str, Any] | None:
    """A conversation file another device wrote, checked; None when it is not one."""
    if document.get("format") != FORMAT or document.get("device") != device:
        return None
    sync_id = document.get("id")
    if not isinstance(sync_id, str) or not NAME.fullmatch(sync_id):
        return None
    deleted_at = document.get("deleted_at")
    if deleted_at is not None:
        if not moment(deleted_at):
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
        if role not in ROLES or not isinstance(content, str) or not content.strip():
            continue
        messages.append(
            {
                "id": message_id,
                "role": role,
                "content": content[:MAX_MESSAGE_CHARS],
                "at": item.get("at") if isinstance(item.get("at"), str) else "",
                "from": item.get("from") if isinstance(item.get("from"), str) else device,
                "trust": item.get("trust") if item.get("trust") in TRUST else "trusted",
                "sensitivity": item.get("sensitivity")
                if item.get("sensitivity") in SENSITIVITY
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


def _entry(session_id: str) -> dict[str, Any]:
    return {
        "session": session_id,
        "title": None,
        "title_at": "",
        "archived": None,
        "archived_at": "",
    }


class ConversationSync:
    """One device's side of the merge. The engine it runs on fills in the hooks (the _exists to
    _changed methods); sync_folder does a round over one way's folder."""

    state_file = STATE_FILE

    def __init__(self, data_dir: Path, *, clock: Callable[[], float] = time.time) -> None:
        self.data_dir = Path(data_dir)
        self._clock = clock
        # Per way: the conversations as they were when everything was last written out.
        self._fingerprints: dict[str, Any] = {}
        # This round's device names by id (the "from" of messages and the folders), for hooks.
        self.names: dict[str, str] = {}

    # ---- what the engine fills in --------------------------------------------------------------

    def _exists(self, session_id: str | None) -> bool:
        raise NotImplementedError

    def _busy(self, session_id: str) -> bool:
        return False

    def _events(self, session_id: str) -> list[Any]:
        raise NotImplementedError

    def _private(self, session_id: str) -> frozenset[str]:
        return frozenset()

    def _helpers(self) -> set[str]:
        return set()

    def _listing(self) -> list[dict[str, Any]]:
        """The conversations to write out: id, title, archived and updated_at of each."""
        raise NotImplementedError

    def _fingerprint(self) -> Any:
        """Something that changes whenever a conversation does; None: look every round."""
        return None

    def _create(self, remote: dict[str, Any], origin: str) -> tuple[str, str] | None:
        """A new conversation with the remote's messages: its id and the title it got. None when
        it cannot be made now (tried again in a later round)."""
        raise NotImplementedError

    def _append(self, session_id: str, messages: list[dict[str, Any]], origin: str) -> int:
        """Adds the messages the conversation does not have, in the order given."""
        raise NotImplementedError

    def _delete(self, session_id: str, sync_id: str, state: dict[str, Any]) -> None:
        raise NotImplementedError

    def _rename(self, session_id: str, title: str) -> None:
        raise NotImplementedError

    def _archive(self, session_id: str, archived: bool) -> None:
        raise NotImplementedError

    def _document(self, session_id: str) -> dict[str, Any] | None:
        for document in self._listing():
            if document.get("id") == session_id:
                return document
        return None

    def _before_round(self, state: dict[str, Any]) -> None:
        """Called with the record before anything is read."""

    def _changed(self, session_ids: set[str]) -> None:
        """Conversations that changed here in this round (for the page to read them again)."""

    def _placeholders(self, paths: list[str]) -> None:
        """Files iCloud has not downloaded yet (".name.icloud")."""

    def _title(self, session_id: str) -> str:
        document = self._document(session_id) or {}
        return str(document.get("title") or "")

    def _archived(self, session_id: str) -> bool:
        document = self._document(session_id) or {}
        return document.get("archived") is True

    def name_of(self, device: object, fallback: str = "") -> str:
        """A device's name from its device file, by the id its messages carry."""
        return self.names.get(str(device), fallback) if device else fallback

    # ---- the record ----------------------------------------------------------------------------

    def _state_path(self) -> Path:
        return self.data_dir / self.state_file

    def load_state(self) -> dict[str, Any]:
        document = read_json(self._state_path(), _STATE_BYTES) or {}
        state = dict(document)
        device = document.get("device")
        if not isinstance(device, str) or not NAME.fullmatch(device):
            device = uuid.uuid4().hex
        conversations = document.get("conversations")
        conversations = conversations if isinstance(conversations, dict) else {}
        transports = document.get("transports")
        transports = transports if isinstance(transports, dict) else {}
        if not transports and ("seen" in document or "device_written" in document):
            # Kept by the first iCloud sync, before a device could sync more than one way.
            transports = {
                "icloud": {
                    "seen": document.get("seen"),
                    "device_written": document.get("device_written"),
                }
            }
            for entry in conversations.values():
                if isinstance(entry, dict) and ("digest" in entry or "stamp" in entry):
                    entry["out"] = {
                        "icloud": {
                            "digest": entry.pop("digest", None),
                            "stamp": entry.pop("stamp", None),
                        }
                    }
        state.pop("seen", None)
        state.pop("device_written", None)
        state.update(
            device=device,
            conversations=conversations,
            deleted=document.get("deleted") if isinstance(document.get("deleted"), dict) else {},
            transports=transports,
        )
        return state

    def _save_state(self, state: dict[str, Any]) -> None:
        self.data_dir.mkdir(parents=True, exist_ok=True)
        path = self._state_path()
        temporary = path.with_name(path.name + ".tmp")
        temporary.write_text(json.dumps(state, ensure_ascii=False), encoding="utf-8")
        os.replace(temporary, path)

    @staticmethod
    def _section(state: dict[str, Any], transport: str) -> dict[str, Any]:
        section = state["transports"].get(transport)
        if not isinstance(section, dict):
            section = state["transports"][transport] = {}
        if not isinstance(section.get("seen"), dict):
            section["seen"] = {}
        if not isinstance(section.get("device_written"), list):
            section["device_written"] = []
        return section

    def forget_transport(self, transport: str) -> None:
        """A way that is gone (a computer removed): what it read and wrote is no longer kept."""
        with state_lock(self._state_path()):
            state = self.load_state()
            state["transports"].pop(transport, None)
            for entry in state["conversations"].values():
                if isinstance(entry, dict) and isinstance(entry.get("out"), dict):
                    entry["out"].pop(transport, None)
            self._save_state(state)
        self._fingerprints.pop(transport, None)

    def forget_round(self, transport: str) -> None:
        """Everything is looked at again in the next round of this way."""
        self._fingerprints.pop(transport, None)

    # ---- a round -------------------------------------------------------------------------------

    def sync_folder(
        self,
        folder: Path,
        *,
        transport: str,
        folder_name: str | None = None,
        name: str = "",
        kind: str = "",
    ) -> dict[str, Any]:
        """A round over the folders of one way (``folder``/conversations-v1/<device>/...): what
        the other devices wrote is taken in, then this device's conversations are written into
        its own folder (``folder_name``, by default this device's id)."""
        changed: set[str] = set()
        with state_lock(self._state_path()):
            state = self.load_state()
            own = folder_name or state["device"]
            if not NAME.fullmatch(own):
                raise ValueError("invalid device folder")
            section = self._section(state, transport)
            root = Path(folder) / FOLDER
            mine = root / own
            mine.mkdir(parents=True, exist_ok=True)
            self._write_device(mine, section, state, name, kind)
            counts = dict.fromkeys(COUNTS, 0)
            self._before_round(state)
            devices = self._take_in(root, own, state, section, changed, counts)
            self._give_out(mine, own, state, transport, counts)
            self._save_state(state)
        if changed:
            self._changed(changed)
        return {
            "synced": True,
            "at": now(),
            "device": state["device"],
            "devices": devices,
            "conversations": len(state["conversations"]),
            **counts,
        }

    def _write_device(
        self, mine: Path, section: dict[str, Any], state: dict[str, Any], name: str, kind: str
    ) -> None:
        name, kind = str(name or "")[:60], str(kind or "")[:20]
        written = section["device_written"]
        target = mine / DEVICE_FILE
        if (
            len(written) == 3
            and written[0] == name
            and written[1] == kind
            and self._clock() - float(written[2] or 0) < DEVICE_REFRESH_SECONDS
            and target.exists()
        ):
            return
        write_json(
            target,
            {"format": FORMAT, "id": state["device"], "name": name, "kind": kind, "seen_at": now()},
        )
        section["device_written"] = [name, kind, self._clock()]

    # ---- what the other devices wrote ----------------------------------------------------------

    def _take_in(
        self,
        root: Path,
        own: str,
        state: dict[str, Any],
        section: dict[str, Any],
        changed: set[str],
        counts: dict[str, int],
    ) -> list[dict[str, Any]]:
        devices: list[dict[str, Any]] = []
        placeholders: list[str] = []
        present: set[str] = set()
        done = 0
        try:
            folders = [
                folder
                for folder in sorted(root.iterdir())
                if folder.name != own and NAME.fullmatch(folder.name) and folder.is_dir()
            ]
        except OSError:
            return devices
        names: dict[str, str] = {}
        abouts: dict[str, dict[str, Any]] = {}
        for folder in folders:
            about = read_json(folder / DEVICE_FILE) or {}
            abouts[folder.name] = about
            name = str(about.get("name") or "")[:60]
            devices.append(
                {
                    "name": name,
                    "kind": str(about.get("kind") or "")[:20],
                    "seen_at": str(about.get("seen_at") or ""),
                }
            )
            if name:
                names[folder.name] = name
                if isinstance(about.get("id"), str):
                    names[about["id"]] = name
        self.names = names
        seen: dict[str, Any] = section["seen"]
        for folder in folders:
            try:
                entries = sorted(folder.iterdir())
            except OSError:
                continue
            for path in entries:
                file_name = path.name
                if file_name.startswith(".") and file_name.endswith(".icloud"):
                    # Not downloaded yet: iCloud is asked for it, and it is read in a later round.
                    placeholders.append(str(path))
                    continue
                if not conversation_name(file_name):
                    continue
                try:
                    stat = path.stat()
                except OSError:
                    continue
                key = f"{folder.name}/{file_name}"
                present.add(key)
                mark = [stat.st_mtime_ns, stat.st_size]
                if seen.get(key) == mark:
                    continue
                if done >= PER_ROUND:
                    continue
                document = read_json(path)
                remote = parse_conversation(document, folder.name) if document is not None else None
                if remote is None:
                    counts["problems"] += 1
                    seen[key] = mark
                    continue
                first = remote["messages"][0]["from"] if remote["messages"] else ""
                origin = self.name_of(first, names.get(folder.name, ""))
                try:
                    outcome = self._merge(remote, state, changed, counts, origin)
                except Exception as error:
                    print(
                        f"[conversation-sync] {key} not taken in: {type(error).__name__}: {error}",
                        flush=True,
                    )
                    counts["problems"] += 1
                    continue
                if outcome == "later":
                    counts["waiting"] += 1
                    continue
                done += 1
                seen[key] = mark
        # Files gone (a device that left) leave the record.
        section["seen"] = {key: mark for key, mark in seen.items() if key in present}
        if placeholders:
            self._placeholders(placeholders)
        return devices

    def _merge(
        self,
        remote: dict[str, Any],
        state: dict[str, Any],
        changed: set[str],
        counts: dict[str, int],
        origin: str = "",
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
                    moment(message["at"])
                    for message in visible_messages(
                        self._events(local), private=frozenset(), device=state["device"]
                    )
                ),
                default=0.0,
            )
            if newest > moment(remote["deleted_at"]):
                return "done"  # added to here after it was deleted there: it stays, and goes back
            self._delete(local, sync_id, state)
            deleted_times.pop(local, None)
            conversations.pop(sync_id, None)
            state["deleted"][sync_id] = remote["deleted_at"]
            counts["deleted"] += 1
            changed.add(local)
            return "done"
        deleted_at = state["deleted"].get(sync_id)
        if (
            local is None
            and deleted_at
            and not any(
                moment(message["at"]) > moment(deleted_at) for message in remote["messages"]
            )
        ):
            return "done"
        if local is None:
            if not remote["messages"]:
                return "done"
            made = self._create(remote, origin)
            if made is None:
                return "later"
            state["deleted"].pop(sync_id, None)
            local, title = made
            self._append(local, remote["messages"], origin)
            # The title it got counts as the other device's: an untitled conversation named here
            # after its first line does not rename it there.
            entry = conversations[sync_id] = {
                "session": local,
                "title": title,
                "title_at": remote["title_at"],
                "archived": False,
                "archived_at": "",
            }
            if origin:
                entry["from"] = origin[:60]
            counts["imported"] += 1
            changed.add(local)
        else:
            if self._busy(local):
                return "later"
            if not isinstance(entry, dict):
                entry = conversations[sync_id] = _entry(local)
            if self._append(local, remote["messages"], origin):
                counts["updated"] += 1
                changed.add(local)
        if remote["title"] and moment(remote["title_at"]) > moment(entry.get("title_at")):
            if remote["title"] != self._title(local):
                self._rename(local, remote["title"])
                changed.add(local)
            entry["title"], entry["title_at"] = remote["title"], remote["title_at"]
        if moment(remote["archived_at"]) > moment(entry.get("archived_at")):
            if remote["archived"] != self._archived(local):
                self._archive(local, remote["archived"])
                changed.add(local)
            entry["archived"], entry["archived_at"] = remote["archived"], remote["archived_at"]
        # The copy here changed: written out again, every way, with the next look at it.
        for out in (entry.get("out") or {}).values():
            if isinstance(out, dict):
                out.pop("stamp", None)
        return "done"

    # ---- what this device writes ---------------------------------------------------------------

    def _give_out(
        self,
        mine: Path,
        own: str,
        state: dict[str, Any],
        transport: str,
        counts: dict[str, int],
    ) -> None:
        conversations: dict[str, Any] = state["conversations"]
        # Conversations deleted here: a deletion file in place of the conversation's.
        for sync_id, entry in list(conversations.items()):
            if isinstance(entry, dict) and not self._exists(entry.get("session")):
                conversations.pop(sync_id)
                state["deleted"][sync_id] = (
                    deleted_times.pop(str(entry.get("session")), None) or now()
                )
        for sync_id, deleted_at in state["deleted"].items():
            if not NAME.fullmatch(sync_id):
                continue
            target = mine / f"{sync_id}.json"
            existing = read_json(target) if target.exists() else None
            if existing is None or existing.get("deleted_at") != deleted_at:
                write_json(
                    target,
                    {
                        "format": FORMAT,
                        "id": sync_id,
                        "device": own,
                        "deleted_at": deleted_at,
                        "messages": [],
                    },
                )
                counts["written"] += 1
        fingerprint = self._fingerprint()
        if (
            fingerprint is not None
            and fingerprint == self._fingerprints.get(transport)
            and not counts["imported"]
            and not counts["updated"]
        ):
            return
        helpers = self._helpers()
        by_session = {
            entry["session"]: sync_id
            for sync_id, entry in conversations.items()
            if isinstance(entry, dict) and isinstance(entry.get("session"), str)
        }
        exported = 0
        pending = False
        for document in self._listing():
            session_id = document.get("id")
            if not isinstance(session_id, str) or session_id in helpers:
                continue
            sync_id = by_session.get(session_id, session_id)
            if not NAME.fullmatch(sync_id) or sync_id in state["deleted"]:
                continue
            title = str(document.get("title") or "")
            archived = document.get("archived") is True
            stamp = [str(document.get("updated_at") or ""), title, archived]
            entry = conversations.get(sync_id)
            out = (entry.get("out") or {}).get(transport) if isinstance(entry, dict) else None
            out = out if isinstance(out, dict) else {}
            target = mine / f"{sync_id}.json"
            if out.get("stamp") == stamp and target.exists():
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
                entry = conversations[sync_id] = _entry(session_id)
            moment_now = now()
            if entry.get("title") != title:
                entry["title"], entry["title_at"] = title, moment_now
            if entry.get("archived") != archived:
                entry["archived"], entry["archived_at"] = (
                    archived,
                    (moment_now if entry.get("archived") is not None or archived else ""),
                )
            body = {
                "format": FORMAT,
                "id": sync_id,
                "device": own,
                "title": title,
                "title_at": entry["title_at"],
                "archived": archived,
                "archived_at": entry["archived_at"],
                "messages": messages,
            }
            body_digest = digest(body)
            if body_digest != out.get("digest") or not target.exists():
                encoded_size = len(json.dumps(body, ensure_ascii=False).encode("utf-8"))
                while encoded_size > MAX_FILE_BYTES and len(body["messages"]) > 1:
                    body["messages"] = body["messages"][len(body["messages"]) // 4 or 1 :]
                    encoded_size = len(json.dumps(body, ensure_ascii=False).encode("utf-8"))
                write_json(target, body)
                counts["written"] += 1
                exported += 1
            outs = entry.get("out")
            if not isinstance(outs, dict):
                outs = entry["out"] = {}
            outs[transport] = {"digest": body_digest, "stamp": stamp}
        self._fingerprints[transport] = None if pending else fingerprint

    def origins(self) -> dict[str, str]:
        """Conversations taken in from another device: local id -> that device's name. Read
        without waiting for a round (the record is replaced whole), again only once it changed."""
        path = self._state_path()
        try:
            stat = path.stat()
        except OSError:
            return {}
        mark = (stat.st_mtime_ns, stat.st_size)
        cached = getattr(self, "_origins", None)
        if cached is not None and cached[0] == mark:
            return dict(cached[1])
        document = read_json(path, _STATE_BYTES) or {}
        conversations = document.get("conversations")
        found = {
            str(entry["session"]): str(entry["from"])[:60]
            for entry in (conversations.values() if isinstance(conversations, dict) else ())
            if isinstance(entry, dict)
            and isinstance(entry.get("session"), str)
            and isinstance(entry.get("from"), str)
            and entry["from"]
        }
        self._origins = (mark, found)
        return dict(found)

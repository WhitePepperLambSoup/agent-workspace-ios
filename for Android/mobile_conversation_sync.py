"""Conversations kept the same on the user's devices, on the phone (Android and iOS).

The files and the merge are agent_workspace.conversation_sync's. Here are the phone engine's side
of it (MobileConversationSync: which conversations there are, adding messages, names, archive
marks, deletions) and the way through a paired computer (HubSync): the computer keeps a copy of
every device's folder; each round of the link (mobile_link.py) brings the other devices' changed
files into a folder here, runs the same merge as iCloud over it, and sends this phone's changed
files back into its own folder on the computer. iCloud (ios_adapter/cloud_sync.py) uses the same
engine side, so a conversation that arrives both ways is taken in once.

Nothing here runs unless the user turned on 通过电脑同步对话 for that computer, and only while the
engine runs.
"""

from __future__ import annotations

import asyncio
import contextlib
import hashlib
import json
import os
import shutil
import threading
import time
from collections.abc import Awaitable, Callable
from pathlib import Path
from typing import Any
from urllib.parse import quote

from agent_workspace import conversation_sync as shared

_ACTIVE = frozenset({"queued", "running", "waiting_approval"})
HUB_FOLDER = "hub-sync"
CLIENT_FILE = "client.json"
# Bytes of files fetched in one round (the rest follow in the next), and sent in one request.
_ROUND_FETCH_BYTES = 32 * 1024 * 1024
_UPLOAD_BYTES = 4 * 1024 * 1024
_RESPONSE_BYTES = 32 * 1024 * 1024
_PATHS_PER_FETCH = 100

Request = Callable[..., Awaitable[tuple[int, dict[str, Any]]]]

# Conversations the merge changed here, for the page to read them again (it asks for this).
_changes: dict[str, Any] = {"count": 0, "session_ids": []}
_changes_lock = threading.Lock()


def data_dir(gateway: Any) -> Path:
    """Where a device keeps its record of every way it syncs (the iCloud sync's place)."""
    configured = os.environ.get("AGENT_WORKSPACE_DATA_DIR")
    if configured:
        return Path(configured)
    database = getattr(getattr(gateway, "runtime", None), "database", None)
    return Path(database).parent if database else Path(".")


def platform() -> str:
    return "ios" if os.environ.get("AGENT_WORKSPACE_MOBILE_OS") == "ios" else "android"


def note_changed(session_ids: set[str] | list[str]) -> None:
    with _changes_lock:
        _changes["count"] += 1
        _changes["session_ids"] = sorted(set(session_ids))[:200]


def changes() -> dict[str, Any]:
    with _changes_lock:
        return {"changed": _changes["count"], "session_ids": list(_changes["session_ids"])}


class MobileConversationSync(shared.ConversationSync):
    """The phone engine's conversations, for the merge (the gateway that serves the page)."""

    # What the events taken in say they came by.
    relayed_from = "sync"

    def __init__(self, gateway: Any, data: Path, *, clock: Callable[[], float] = time.time) -> None:
        super().__init__(data, clock=clock)
        self.gateway = gateway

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

    def _listing(self) -> list[dict[str, Any]]:
        return self.gateway.list_sessions()

    def _fingerprint(self) -> Any:
        sessions = self._store().list_sessions(limit=2_147_483_647)
        return tuple(sorted((session.id, session.updated_at) for session in sessions))

    def _create(self, remote: dict[str, Any], origin: str) -> tuple[str, str]:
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

    def _append(self, session_id: str, messages: list[dict[str, Any]], origin: str) -> int:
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
                    "relayed_from": self.relayed_from,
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

    def _delete(self, session_id: str, sync_id: str, state: dict[str, Any]) -> None:
        self.gateway.delete_sessions([session_id])

    def _rename(self, session_id: str, title: str) -> None:
        self.gateway.rename_session(session_id, title)

    def _archive(self, session_id: str, archived: bool) -> None:
        self.gateway.archive_session(session_id, archived)

    def _changed(self, session_ids: set[str]) -> None:
        note_changed(session_ids)


def _host_key(host_id: str) -> str:
    # Host ids may hold ":" (not allowed in file names everywhere).
    return hashlib.sha256(host_id.encode("utf-8")).hexdigest()[:24]


def _sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def _hub_path(value: object) -> tuple[str, str] | None:
    """ "<device>/<file>" as the computer lists it, checked."""
    if not isinstance(value, str) or value.count("/") != 1:
        return None
    device, name = value.split("/")
    if not shared.NAME.fullmatch(device):
        return None
    if name != shared.DEVICE_FILE and not shared.conversation_name(name):
        return None
    return device, name


class HubSync:
    """One paired computer's copy of everyone's conversations, kept on this phone: the other
    devices' files in a folder here (by SHA-256, only those that changed), the merge over that
    folder, and this phone's changed files sent to its own folder on the computer."""

    def __init__(
        self,
        sync: MobileConversationSync,
        host_id: str,
        request: Request,
        *,
        kind: str | None = None,
    ) -> None:
        self.sync = sync
        self.host_id = host_id
        self.request = request
        self.kind = kind or platform()
        self.folder = sync.data_dir / HUB_FOLDER / _host_key(host_id)
        self.transport = f"hub:{host_id}"

    # ---- what this phone knows of the computer's copy ------------------------------------------

    def _client_path(self) -> Path:
        return self.folder / CLIENT_FILE

    def _client(self) -> dict[str, Any]:
        document = shared.read_json(self._client_path(), 64 * 1024 * 1024) or {}
        client = {
            "device": document.get("device") if isinstance(document.get("device"), str) else "",
            "version": document.get("version") if isinstance(document.get("version"), str) else "",
        }
        for key in ("files", "uploaded", "local"):
            value = document.get(key)
            client[key] = value if isinstance(value, dict) else {}
        return client

    def _save_client(self, client: dict[str, Any]) -> None:
        self.folder.mkdir(parents=True, exist_ok=True)
        path = self._client_path()
        temporary = path.with_name(path.name + ".tmp")
        temporary.write_text(json.dumps(client, ensure_ascii=False), encoding="utf-8")
        os.replace(temporary, path)

    def forget(self) -> None:
        """The computer was removed: its copy here and what was recorded about it go."""
        shutil.rmtree(self.folder, ignore_errors=True)
        with contextlib.suppress(Exception):
            self.sync.forget_transport(self.transport)

    # ---- a round -------------------------------------------------------------------------------

    async def run(self) -> dict[str, Any]:
        client = self._client()
        known = quote(client["version"], safe="")
        _, listing = await self.request(
            "GET", f"/mobile/sync?known={known}", timeout=30, max_bytes=_RESPONSE_BYTES
        )
        device = listing.get("device")
        if not isinstance(device, str) or not shared.NAME.fullmatch(device):
            raise ValueError("the computer did not say which folder is this phone's")
        name = " ".join(str(listing.get("name") or "").split())[:60]
        root = self.folder / shared.FOLDER
        if client["device"] != device:
            # Paired anew (a new folder on the computer): start over from the computer's copy.
            shutil.rmtree(root, ignore_errors=True)
            with contextlib.suppress(Exception):
                await asyncio.to_thread(self.sync.forget_transport, self.transport)
            client = {"device": device, "version": "", "files": {}, "uploaded": {}, "local": {}}
            if listing.get("unchanged"):
                self._save_client(client)
                return await self.run()
        downloaded = 0
        if not listing.get("unchanged"):
            downloaded = await self._download(client, root, device, listing)
        self._save_client(client)
        summary = await asyncio.to_thread(
            self.sync.sync_folder,
            self.folder,
            transport=self.transport,
            folder_name=device,
            name=name,
            kind=self.kind,
        )
        uploaded = await self._upload(client, root / device)
        self._save_client(client)
        return {
            "state": "ok",
            "at": time.time(),
            "downloaded": downloaded,
            "uploaded": uploaded,
            "devices": summary.get("devices") or [],
            **{key: summary.get(key, 0) for key in shared.COUNTS},
        }

    async def _download(
        self, client: dict[str, Any], root: Path, device: str, listing: dict[str, Any]
    ) -> int:
        listed: dict[str, str] = {}
        for item in listing.get("files") or []:
            if not isinstance(item, dict):
                continue
            path, sha = item.get("path"), item.get("sha256")
            if _hub_path(path) is not None and isinstance(sha, str) and len(sha) == 64:
                listed[str(path)] = sha
        others = {path: sha for path, sha in listed.items() if not path.startswith(device + "/")}
        # What the computer holds of this phone's own files: sent again when it differs.
        client["uploaded"] = {
            path.split("/", 1)[1]: sha
            for path, sha in listed.items()
            if path.startswith(device + "/")
        }
        # Files and devices gone from the computer leave this copy.
        files: dict[str, str] = client["files"]
        for path in [path for path in files if path not in others]:
            files.pop(path, None)
            with contextlib.suppress(OSError):
                (root / path).unlink()
        folders = {path.split("/", 1)[0] for path in others} | {device}
        with contextlib.suppress(OSError):
            for folder in root.iterdir():
                if folder.is_dir() and folder.name not in folders:
                    shutil.rmtree(folder, ignore_errors=True)
        wanted = [
            path
            for path, sha in others.items()
            if files.get(path) != sha or not (root / path).exists()
        ]
        fetched = spent = 0
        while wanted and spent < _ROUND_FETCH_BYTES:
            batch = wanted[:_PATHS_PER_FETCH]
            _, answer = await self.request(
                "POST",
                "/mobile/sync/fetch",
                {"paths": batch},
                timeout=120,
                max_bytes=_RESPONSE_BYTES,
            )
            handled: set[str] = set()
            for item in answer.get("files") or []:
                if not isinstance(item, dict) or item.get("path") not in batch:
                    continue
                path, text = str(item["path"]), item.get("text")
                if not isinstance(text, str):
                    continue
                data = text.encode("utf-8")
                sha = _sha256(data)
                if sha != item.get("sha256"):
                    continue
                target = root / path
                target.parent.mkdir(parents=True, exist_ok=True)
                await asyncio.to_thread(shared.write_bytes, target, data)
                files[path] = sha
                handled.add(path)
                fetched += 1
                spent += len(data)
            handled.update(str(path) for path in answer.get("missing") or [] if path in batch)
            if not handled:
                break
            wanted = [path for path in wanted if path not in handled]
        # Everything listed is here: the next round asks only whether anything changed.
        client["version"] = str(listing.get("version") or "") if not wanted else ""
        return fetched

    async def _upload(self, client: dict[str, Any], mine: Path) -> int:
        local: dict[str, Any] = client["local"]
        changed: list[tuple[str, bytes, str]] = []
        present: set[str] = set()
        try:
            entries = sorted(mine.iterdir())
        except OSError:
            entries = []
        for path in entries:
            name = path.name
            if name != shared.DEVICE_FILE and not shared.conversation_name(name):
                continue
            try:
                stat = path.stat()
            except OSError:
                continue
            present.add(name)
            mark = [stat.st_mtime_ns, stat.st_size]
            known = local.get(name)
            if isinstance(known, list) and len(known) == 3 and known[:2] == mark:
                sha = str(known[2])
                if client["uploaded"].get(name) == sha:
                    continue
                data = None
            else:
                data = path.read_bytes()
                sha = _sha256(data)
                local[name] = [*mark, sha]
                if client["uploaded"].get(name) == sha:
                    continue
            changed.append((name, data if data is not None else path.read_bytes(), sha))
        for name in [name for name in local if name not in present]:
            local.pop(name, None)
        sent = 0
        while changed:
            batch: list[tuple[str, bytes, str]] = []
            size = 0
            while changed and (not batch or size + len(changed[0][1]) <= _UPLOAD_BYTES):
                item = changed.pop(0)
                batch.append(item)
                size += len(item[1])
            _, answer = await self.request(
                "POST",
                "/mobile/sync/upload",
                {
                    "files": [
                        {"name": name, "text": data.decode("utf-8")} for name, data, _ in batch
                    ]
                },
                timeout=120,
            )
            written = set(answer.get("written") or [])
            # One the computer refused is not sent again until it changes.
            refused = set(answer.get("refused") or [])
            for name, _data, sha in batch:
                if name in written or name in refused:
                    client["uploaded"][name] = sha
                sent += name in written
        if sent:
            client["version"] = ""  # the computer's copy changed with this phone's files
        return sent

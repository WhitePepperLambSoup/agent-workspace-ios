"""Tasks queued to start later ("queue, run later" in the send menu): their conditions, their
order, and one summary when a run of them is done.

A queued task carries ``task.wait_conditions``: charging, an unmetered network (Wi-Fi), idle
(screen off and charging, Android only) and not before a time, in any combination. Its
conversation's controller (mobile_runtime_controller._execute) waits here until the conditions
hold, the task is the first queued task still waiting, and no other queued task runs: queued tasks
start one at a time, in the order queued, across conversations. A cloud task also waits for a
connection. "Start now" skips the conditions and the order.

When the last task of a run ends (done, failed or stopped) and none is waiting, the run's summary
is kept for the app (GET /mobile/queue) and announced once (DeviceLinkNotices "queue"). It is made
from the tasks' own final events; no model is asked.

The order, the current run and the last summaries are kept in task-queue.json beside the other
settings, so a restart keeps them (mobile_workspaces queues the waiting tasks again).
"""

from __future__ import annotations

import asyncio
import json
import os
import re
import threading
import uuid
from collections.abc import Iterable, Iterator
from contextlib import contextmanager, suppress
from datetime import UTC, datetime, timedelta
from pathlib import Path
from typing import Any

CONDITIONS = ("charging", "unmetered", "idle", "after")
# What this device can wait for: iOS cannot tell when the phone is idle (ios_adapter.adjustments).
AVAILABLE: tuple[str, ...] = CONDITIONS
# Where the engine stops while the app is in the background (iOS), the queue waits meanwhile.
SUSPENDS = False
# How often a waiting task looks again. A charger, a Wi-Fi network or the screen going off makes
# it look at once (nudge, from the app's phone events).
RECHECK_SECONDS = 30
_FLAGS = ("charging", "unmetered", "idle")
_MAX_AHEAD = timedelta(days=366)
_SUMMARIES = 20
_FINISHED = 200
_TITLE = 80
_RESULT = 160
_TRIGGER_EVENTS = "com.agentworkspace.mobile.embedded.TriggerEvents"
_NOTICES = "com.agentworkspace.mobile.embedded.DeviceLinkNotices"
_FENCE = re.compile(r"```.*?(```|$)", re.DOTALL)


def _moment(value: Any) -> datetime | None:
    if not isinstance(value, str) or not value.strip() or len(value) > 64:
        return None
    try:
        moment = datetime.fromisoformat(value.strip().replace("Z", "+00:00"))
    except ValueError:
        return None
    return moment if moment.tzinfo is not None else None


def parse_conditions(value: Any, *, now: datetime | None = None) -> dict[str, Any]:
    """The conditions a request asks for, checked: ``{"charging": True, "after": iso}``."""
    if not isinstance(value, dict):
        raise ValueError("wait_conditions must be an object")
    unknown = sorted(set(value) - set(CONDITIONS))
    if unknown:
        raise ValueError(f"unknown wait condition: {unknown[0]}")
    result: dict[str, Any] = {}
    for key in _FLAGS:
        flag = value.get(key, False)
        if not isinstance(flag, bool):
            raise ValueError(f"wait condition {key} must be true or false")
        if flag:
            if key not in AVAILABLE:
                raise ValueError(f"this device cannot wait for {key}")
            result[key] = True
    if value.get("after") is not None:
        moment = _moment(value.get("after"))
        if moment is None:
            raise ValueError("wait condition after must be a date and time with a time zone")
        if moment - (now or datetime.now(UTC)) > _MAX_AHEAD:
            raise ValueError("wait condition after must be within a year")
        result["after"] = moment.isoformat()
    if not result:
        raise ValueError("choose at least one wait condition")
    return result


def conditions_of(events: Iterable[Any]) -> dict[str, Any] | None:
    """A task's queue conditions (its ``task.wait_conditions`` event), or None."""
    for event in events:
        if event.event_type == "task.wait_conditions":
            conditions = event.payload.get("conditions")
            return dict(conditions) if isinstance(conditions, dict) else {}
    return None


def _phone_state(method: str, fallback: bool) -> bool:
    if os.getenv("AGENT_WORKSPACE_EMBEDDED_PYTHON") != "chaquopy":
        return True
    try:
        from java import jclass

        return bool(getattr(jclass(_TRIGGER_EVENTS), method)())
    except Exception:
        return fallback


def platform_state(keys: Iterable[str]) -> dict[str, bool]:
    """The phone's state from the app (TriggerEvents): charging, unmetered, idle, online. Off the
    phone all hold. A state the app cannot tell counts as not met, so a task waits rather than
    start on battery; online counts as met, as for a task sent offline."""
    return {key: _phone_state(key, key == "online") for key in keys}


def missing(
    conditions: dict[str, Any], *, network: bool = True, now: datetime | None = None
) -> list[str]:
    """What a queued task still waits for: condition names, and "online" for a cloud task with no
    connection."""
    keys = [key for key in _FLAGS if conditions.get(key)] + (["online"] if network else [])
    state = platform_state(keys) if keys else {}
    result = [key for key in _FLAGS if conditions.get(key) and not state.get(key)]
    after = _moment(conditions.get("after"))
    if after is not None and (now or datetime.now(UTC)) < after:
        result.append("after")
    if network and not state.get("online", True) and "unmetered" not in result:
        result.append("online")
    return result


def _clip(text: str, limit: int) -> str:
    words = " ".join(str(text or "").split())
    return words if len(words) <= limit else words[: limit - 1].rstrip() + "…"


def _plain(text: Any) -> str:
    """A reply's words without code blocks (cards included) or markdown marks."""
    value = _FENCE.sub(" ", str(text or ""))
    value = re.sub(r"^\s{0,3}#{1,6}\s*", "", value, flags=re.MULTILINE)
    return value.replace("**", "").replace("__", "")


def task_entry(task: Any, events: Iterable[Any]) -> dict[str, Any]:
    """How a queued task ended, for its run's summary: its first line and the start of its result
    (the reply, or why it failed), from its own final events."""
    state = str(getattr(task.state, "value", task.state))
    found = list(events)
    result = ""
    if state == "succeeded":
        completed = next(
            (event.payload for event in reversed(found) if event.event_type == "task.completed"), {}
        )
        result = _plain(completed.get("text"))
    elif state == "failed":
        failed = next(
            (event.payload for event in reversed(found) if event.event_type == "task.failed"), {}
        )
        result = str(failed.get("error") or task.reason or "")
    first = next((line for line in str(task.prompt or "").splitlines() if line.strip()), "")
    return {
        "task_id": task.task_id,
        "session_id": task.session_id,
        "title": _clip(first, _TITLE),
        "state": state,
        "result": _clip(result, _RESULT),
    }


def _summary(run: list[dict[str, Any]], now: datetime) -> dict[str, Any]:
    tasks = [
        {
            "task_id": item["task_id"],
            "session_id": item["session_id"],
            "title": str(item.get("title") or ""),
            # Started and never heard of again (the engine stopped and it was not resumed).
            "state": str(item.get("state") or "interrupted"),
            "result": str(item.get("result") or ""),
        }
        for item in run
    ]
    done = sum(task["state"] == "succeeded" for task in tasks)
    failed = sum(task["state"] == "failed" for task in tasks)
    return {
        "summary_id": uuid.uuid4().hex,
        "finished_at": now.isoformat(),
        "done": done,
        "failed": failed,
        "stopped": len(tasks) - done - failed,
        "tasks": tasks,
    }


def _entry(item: Any) -> bool:
    return (
        isinstance(item, dict)
        and isinstance(item.get("task_id"), str)
        and isinstance(item.get("session_id"), str)
    )


class TaskQueue:
    """The queue of one data folder; shared by every conversation's controller in the process."""

    def __init__(self, path: Path | None) -> None:
        self._path = path
        self._lock = threading.Lock()
        # Waiting tasks whose controller watches for their turn now, with how to wake them.
        self._listening: dict[str, tuple[asyncio.AbstractEventLoop, asyncio.Event]] = {}
        # Queued in this process, not yet watching (its job has not started).
        self._pending: set[str] = set()
        self._running: set[str] = set()
        self._forced: set[str] = set()
        self._missing: dict[str, list[str]] = {}
        self._data = self._read()

    def _read(self) -> dict[str, list[Any]]:
        data: Any = {}
        if self._path is not None:
            with suppress(OSError, ValueError):
                data = json.loads(self._path.read_text("utf-8"))
        if not isinstance(data, dict):
            data = {}

        def items(key: str) -> list[Any]:
            value = data.get(key)
            return value if isinstance(value, list) else []

        return {
            "order": [item for item in items("order") if _entry(item)],
            "run": [item for item in items("run") if _entry(item)],
            "finished": [item for item in items("finished") if isinstance(item, str)][-_FINISHED:],
            "summaries": [
                item
                for item in items("summaries")
                if isinstance(item, dict) and isinstance(item.get("summary_id"), str)
            ][-_SUMMARIES:],
        }

    def _save(self) -> None:
        """Written with the lock held."""
        if self._path is None:
            return
        with suppress(OSError):
            self._path.parent.mkdir(parents=True, exist_ok=True)
            temporary = self._path.with_suffix(".tmp")
            temporary.write_text(
                json.dumps({"version": 1, **self._data}, ensure_ascii=False), encoding="utf-8"
            )
            os.replace(temporary, self._path)

    def _live(self, task_id: str) -> bool:
        return task_id in self._listening or task_id in self._pending

    def add(self, task_id: str, session_id: str, conditions: dict[str, Any]) -> None:
        """A task joins the end of the queue (at submit, before its job starts)."""
        with self._lock:
            self._pending.add(task_id)
            if not any(item["task_id"] == task_id for item in self._data["order"]):
                self._data["order"].append(
                    {
                        "task_id": task_id,
                        "session_id": session_id,
                        "conditions": dict(conditions),
                        "queued_at": datetime.now(UTC).isoformat(),
                    }
                )
                self._save()
        self.nudge()

    @contextmanager
    def listening(self, task_id: str) -> Iterator[asyncio.Event]:
        """While a task waits for its turn: the event that wakes it to look again."""
        wake = asyncio.Event()
        loop = asyncio.get_running_loop()
        with self._lock:
            self._listening[task_id] = (loop, wake)
            self._pending.discard(task_id)
        try:
            yield wake
        finally:
            with self._lock:
                if self._listening.get(task_id, (None, None))[1] is wake:
                    del self._listening[task_id]

    def nudge(self) -> None:
        """Every waiting task looks again now (a task ended, the phone started charging...)."""
        with self._lock:
            waiters = list(self._listening.values())
        for loop, wake in waiters:
            with suppress(RuntimeError):
                loop.call_soon_threadsafe(wake.set)

    def forced(self, task_id: str) -> bool:
        with self._lock:
            return task_id in self._forced

    def note_missing(self, task_id: str, reasons: list[str]) -> None:
        with self._lock:
            self._missing[task_id] = list(reasons)

    def claim(self, task_id: str, session_id: str) -> bool:
        """Whether the task may start now (its conditions hold): it is the first waiting task and no
        other queued task runs, or the user started it. Claimed, it leaves the order and joins the
        run."""
        with self._lock:
            if task_id not in self._forced:
                if self._running:
                    return False
                first = next(
                    (
                        item["task_id"]
                        for item in self._data["order"]
                        if self._live(item["task_id"])
                    ),
                    None,
                )
                if first != task_id:
                    return False
            self._take(task_id, session_id)
            return True

    def resumed(self, task_id: str, session_id: str) -> None:
        """A queued task that had started already goes on (resumed after an interruption)."""
        with self._lock:
            self._take(task_id, session_id)

    def _take(self, task_id: str, session_id: str) -> None:
        self._forced.discard(task_id)
        self._pending.discard(task_id)
        self._missing.pop(task_id, None)
        self._data["order"] = [item for item in self._data["order"] if item["task_id"] != task_id]
        self._running.add(task_id)
        if not any(item["task_id"] == task_id for item in self._data["run"]):
            self._data["run"].append({"task_id": task_id, "session_id": session_id})
        self._save()

    def finished(
        self, task_id: str, entry: dict[str, Any] | None = None, *, stopping: bool = False
    ) -> dict[str, Any] | None:
        """A queued task ended, or was removed before it started. ``entry`` (task_entry): how it
        ended. ``stopping``: its controller is closing; a task still waiting keeps its place for the
        next start. Returns the run's summary when this was the run's last task."""
        summary = None
        with self._lock:
            self._forced.discard(task_id)
            self._pending.discard(task_id)
            self._missing.pop(task_id, None)
            self._running.discard(task_id)
            if not stopping:
                self._data["order"] = [
                    item for item in self._data["order"] if item["task_id"] != task_id
                ]
            if entry is not None:
                for item in self._data["run"]:
                    if item["task_id"] == task_id:
                        item.update({key: entry[key] for key in ("title", "state", "result")})
                        self._data["finished"] = [
                            *[known for known in self._data["finished"] if known != task_id],
                            task_id,
                        ][-_FINISHED:]
            waiting = any(self._live(item["task_id"]) for item in self._data["order"])
            if not stopping and self._data["run"] and not self._running and not waiting:
                summary = _summary(self._data["run"], datetime.now(UTC))
                self._data["run"] = []
                self._data["summaries"] = [*self._data["summaries"], summary][-_SUMMARIES:]
            self._save()
        self.nudge()
        return summary

    def knows(self, task_id: str) -> bool:
        with self._lock:
            return any(
                item["task_id"] == task_id for item in (*self._data["order"], *self._data["run"])
            )

    def start_now(self, task_id: str) -> None:
        """The user wants the task to start now: no conditions, no waiting for its turn."""
        with self._lock:
            if not any(item["task_id"] == task_id for item in self._data["order"]):
                raise ValueError("the task is not waiting in the queue")
            self._forced.add(task_id)
        self.nudge()

    def move(self, task_id: str, direction: str) -> None:
        """One place earlier ("up") or later ("down") in the order."""
        if direction not in {"up", "down"}:
            raise ValueError("direction must be up or down")
        with self._lock:
            order = self._data["order"]
            index = next((i for i, item in enumerate(order) if item["task_id"] == task_id), None)
            if index is None:
                raise ValueError("the task is not waiting in the queue")
            other = index - 1 if direction == "up" else index + 1
            if 0 <= other < len(order):
                order[index], order[other] = order[other], order[index]
                self._save()
        self.nudge()

    def keep_only(self, task_ids: Iterable[str]) -> None:
        """At an engine start: waiting tasks that are not queued again (cancelled, deleted with
        their conversation) leave the order."""
        keep = set(task_ids)
        with self._lock:
            order = [item for item in self._data["order"] if item["task_id"] in keep]
            if len(order) != len(self._data["order"]):
                self._data["order"] = order
                self._save()

    def in_order(self, task_ids: Iterable[str]) -> list[str]:
        """These tasks with the queued ones first, in their queue order."""
        ids = list(dict.fromkeys(task_ids))
        with self._lock:
            ranks = {item["task_id"]: index for index, item in enumerate(self._data["order"])}
        return sorted(ids, key=lambda task_id: (task_id not in ranks, ranks.get(task_id, 0)))

    def quiet_ids(self) -> set[str]:
        """Queued tasks the phone's task watchers leave alone: those still waiting (not running
        work) and those that finished (the run's summary tells of them, once)."""
        with self._lock:
            return {item["task_id"] for item in self._data["order"]} | set(self._data["finished"])

    def waiting(self, task_id: str) -> dict[str, Any] | None:
        """A waiting task's conditions, what it still waits for, and its place in the queue."""
        with self._lock:
            for position, item in enumerate(self._data["order"], start=1):
                if item["task_id"] == task_id:
                    return {
                        "conditions": dict(item.get("conditions") or {}),
                        "missing": list(self._missing.get(task_id, [])),
                        "position": position,
                    }
        return None

    def snapshot(self) -> dict[str, Any]:
        with self._lock:
            return {
                "conditions": list(AVAILABLE),
                "suspends": SUSPENDS,
                "waiting": [
                    {
                        **{key: item.get(key) for key in ("task_id", "session_id", "queued_at")},
                        "conditions": dict(item.get("conditions") or {}),
                        "missing": list(self._missing.get(item["task_id"], [])),
                        "position": position,
                        "starting": item["task_id"] in self._forced,
                    }
                    for position, item in enumerate(self._data["order"], start=1)
                ],
                "running": sorted(self._running),
                "summaries": list(reversed(self._data["summaries"])),
            }

    def dismiss(self, summary_id: str) -> None:
        with self._lock:
            summaries = [
                item for item in self._data["summaries"] if item.get("summary_id") != summary_id
            ]
            if len(summaries) == len(self._data["summaries"]):
                raise KeyError(summary_id)
            self._data["summaries"] = summaries
            self._save()


_queues: dict[str, TaskQueue] = {}
_queues_lock = threading.Lock()


def current() -> TaskQueue:
    """The queue of this engine's data folder (in memory only without one)."""
    folder = os.getenv("AGENT_WORKSPACE_DATA_DIR") or ""
    with _queues_lock:
        queue = _queues.get(folder)
        if queue is None:
            path = Path(folder) / "task-queue.json" if folder else None
            queue = _queues[folder] = TaskQueue(path)
        return queue


def announce(summary: dict[str, Any]) -> None:
    """One notification for a finished run (the app's DeviceLinkNotices, "queue"); tapping it
    opens the conversation when the run had one, else the task center."""
    if os.getenv("AGENT_WORKSPACE_EMBEDDED_PYTHON") != "chaquopy":
        return
    sessions = {task["session_id"] for task in summary["tasks"]}
    payload = {
        "action": "queue",
        "id": summary["summary_id"],
        "done": summary["done"],
        "failed": summary["failed"],
        "stopped": summary["stopped"],
        "tasks": [
            {key: task[key] for key in ("title", "state", "result")}
            for task in summary["tasks"][:8]
        ],
        "session_id": next(iter(sessions)) if len(sessions) == 1 else "",
    }
    with suppress(Exception):
        from java import jclass

        jclass(_NOTICES).execute(json.dumps(payload, ensure_ascii=False))

"""Tasks that go on on the paired computer when the user leaves the app (离开应用时交给电脑继续).

iOS suspends an app soon after the user leaves it, and a long task there stands still until the app
is opened again. With this setting on, a task that runs (or waits for an approval) when the user
leaves goes on on the chosen paired computer: its conversation is relayed there (MobileLink.relay,
with its check of ID and bank card numbers and the computer's autonomy rule) with a prompt to go on
from where the phone was, the task here is stopped (the engine's normal stop), and a card in the
phone conversation says where it went. The computer's answer comes back into the phone conversation
through the outbox (finished), and is read at once when the user comes back (pull).

The conversation is relayed before the task here is stopped: iOS keeps the app's background time
only while a task runs (App/Native/BackgroundRun.swift, update), so stopping first could end that
time before the relay is through. When the relay does not finish in time, or the computer does not
answer, the task goes on on the phone as before. When the user would have to confirm something
first (ID or bank card numbers, a new computer conversation that approves everything, a task kept on
the phone's own model or given notification codes) nothing moves and a notification says so. Each
case is recorded with its reason (snapshot, shown on the Device connections page).

Android has the same setting (useful when the battery is low): the app keeps running there, so a
task moves only once the app has been out of sight for a while (run).

Nothing here starts a process: iOS runs it too.
"""

from __future__ import annotations

import asyncio
import contextlib
import os
import time
import uuid
from collections.abc import Callable, Coroutine
from datetime import datetime
from pathlib import Path
from typing import Any

import httpx
from mobile_connections import connection_database

ACTIVE = frozenset({"running", "waiting_approval"})
TERMINAL_DELIVERIES = frozenset({"completed", "failed", "cancelled"})
BROAD_AUTONOMY = frozenset({"yolo", "full_access"})
# How long the user is away before a task moves: on iOS at once (the app has about 30 s of
# background time left); on Android, where the app keeps running, after a while out of sight.
GRACE_SECONDS = {"ios": 2.0, "android": 30.0}
# All of it within iOS's background time (ModelRelay takes over a model reply at 10 s left).
BUDGET_SECONDS = {"ios": 18.0, "android": 90.0}
ANDROID_CHECK_SECONDS = 10.0
HEALTH_SECONDS = 4.0
STOP_SECONDS = 5.0
PULL_SECONDS = 6.0
MANUAL_SECONDS = 120.0
KEEP_RECORDS = 200
# What goes to the computer with the conversation; the page sends these in the user's language
# with the setting (and with the button), these are the defaults.
LEAD = "从这里继续完成上面的任务；之前的步骤已在手机上做完。"  # noqa: RUF001
REQUEST = "原来的要求：{0}"  # noqa: RUF001
_WORD_LIMITS = {"lead": 300, "request": 120}
# What the button's page is told when the conversation stayed here (the page translates these).
_MANUAL_REASONS = {"timeout": "the computer did not answer in time"}

_current: AwayHandoff | None = None


def current() -> AwayHandoff | None:
    return _current


def platform() -> str:
    return "ios" if os.environ.get("AGENT_WORKSPACE_MOBILE_OS") == "ios" else "android"


def android_in_front() -> bool | None:
    """Whether an activity of this app is in front (Android); None when it cannot tell."""
    if os.environ.get("AGENT_WORKSPACE_EMBEDDED_PYTHON") != "chaquopy" or platform() == "ios":
        return None
    try:
        from java import jclass  # type: ignore[import-not-found]

        info = jclass("android.app.ActivityManager$RunningAppProcessInfo")()
        jclass("android.app.ActivityManager").getMyMemoryState(info)
        # IMPORTANCE_FOREGROUND (100): an activity is shown. The engine's foreground service
        # alone is 125.
        return int(info.importance) <= 100
    except Exception:
        return None


def app_left() -> None:
    """The user left the app (iOS: BackgroundRun.left, through ios_main). Any thread."""
    away = _current
    if away is not None and away.loop is not None:
        with contextlib.suppress(RuntimeError):  # the loop has closed
            away.loop.call_soon_threadsafe(away.left)


def time_again() -> None:
    """The app has time again (iOS: engine.time): results of hand-overs are read now. Any thread."""
    away = _current
    if away is not None and away.loop is not None:
        with contextlib.suppress(RuntimeError):
            away.loop.call_soon_threadsafe(lambda: away.spawn(away.pull()))


def _state(task: Any) -> str:
    return str(getattr(task.state, "value", task.state))


def _created(task: Any) -> float:
    try:
        return datetime.fromisoformat(str(task.created_at)).timestamp()
    except (AttributeError, TypeError, ValueError):
        return 0.0


def _words(value: object, key: str, default: str) -> str:
    text = " ".join(str(value or "").split())[: _WORD_LIMITS[key]]
    if not text:
        return default
    if key == "request" and text.count("{0}") != 1:
        raise ValueError("the words for the original request need one {0}")
    return text


class AwayHandoff:
    def __init__(
        self,
        path: Path,
        link: Any,
        controller: Any,
        *,
        notify: Callable[[dict[str, Any]], None] | None = None,
        in_front: Callable[[], bool | None] | None = None,
        os_name: str | None = None,
        clock: Callable[[], float] = time.time,
    ) -> None:
        self.path = Path(path)
        self.link = link
        self.controller = controller
        self.notify = notify or (lambda _notice: None)
        self.in_front = in_front or android_in_front
        self.os_name = os_name or platform()
        self.clock = clock
        self.grace = GRACE_SECONDS[self.os_name]
        self.budget = BUDGET_SECONDS[self.os_name]
        self.loop: asyncio.AbstractEventLoop | None = None
        self._away = False
        self._out_at = 0.0
        self._watch: asyncio.Task[Any] | None = None
        self._leaving = False
        self._pulling = False
        self._pulled_at = float("-inf")
        self._tasks: set[asyncio.Task[Any]] = set()
        with connection_database(self.path) as db:
            db.execute(
                "CREATE TABLE IF NOT EXISTS away_settings (id INTEGER PRIMARY KEY CHECK (id = 1), "
                "enabled INTEGER NOT NULL DEFAULT 0, host_id TEXT, lead TEXT, request TEXT)"
            )
            db.execute(
                "CREATE TABLE IF NOT EXISTS away_handoffs (handoff_id TEXT PRIMARY KEY, "
                "task_id TEXT, session_id TEXT NOT NULL, host_id TEXT, host TEXT, "
                "source TEXT NOT NULL, state TEXT NOT NULL, reason TEXT, detail TEXT, "
                "delivery_id TEXT, remote_session TEXT, created_at REAL NOT NULL, "
                "updated_at REAL NOT NULL)"
            )

    # ---- the setting ----------------------------------------------------------------------------

    def settings(self) -> dict[str, Any]:
        with connection_database(self.path) as db:
            row = db.execute("SELECT * FROM away_settings WHERE id=1").fetchone()
        if row is None:
            return {"enabled": False, "host_id": None, "lead": LEAD, "request": REQUEST}
        return {
            "enabled": bool(row["enabled"]),
            "host_id": row["host_id"],
            "lead": row["lead"] or LEAD,
            "request": row["request"] or REQUEST,
        }

    def set_settings(self, payload: dict[str, Any]) -> dict[str, Any]:
        current = self.settings()
        enabled = payload.get("enabled", current["enabled"])
        if not isinstance(enabled, bool):
            raise ValueError("enabled must be true or false")
        host_id = payload.get("host_id", current["host_id"])
        if host_id is not None and not isinstance(host_id, str):
            raise ValueError("invalid computer")
        if enabled and self._computer(host_id) is None:
            raise ValueError("choose a paired computer that can take conversations")
        lead = _words(payload["lead"], "lead", LEAD) if "lead" in payload else current["lead"]
        request = (
            _words(payload["request"], "request", REQUEST)
            if "request" in payload
            else current["request"]
        )
        with connection_database(self.path) as db:
            db.execute(
                "INSERT INTO away_settings (id, enabled, host_id, lead, request) "
                "VALUES (1,?,?,?,?) ON CONFLICT(id) DO UPDATE SET enabled=excluded.enabled, "
                "host_id=excluded.host_id, lead=excluded.lead, request=excluded.request",
                (int(enabled), host_id, lead, request),
            )
        return self.snapshot()

    def computers(self) -> list[dict[str, Any]]:
        """Paired computers a conversation can go on on: the phone connection, tasks allowed, and a
        version of the app that takes conversations."""
        found = []
        for host in self.link.computers_for_tasks():
            if "conversations" not in host["features"]:
                continue
            found.append(
                {
                    "host_id": host["host_id"],
                    "name": host["name"],
                    "online": bool(self.link._reachable(host["host_id"])),
                    "autonomy": host.get("new_conversation_autonomy"),
                    "autonomy_ack": "autonomy_ack" in host["features"],
                    "private_ack": "private_ack" in host["features"],
                    # A desktop of device link 1 does not report its scopes: what it did not refuse.
                    "broad_autonomy": not host["scopes"] or "broad_autonomy" in host["scopes"],
                    "model": host.get("model"),
                }
            )
        return found

    def _computer(self, host_id: object) -> dict[str, Any] | None:
        return next((item for item in self.computers() if item["host_id"] == host_id), None)

    def snapshot(self) -> dict[str, Any]:
        settings = self.settings()
        records = self.records()
        return {
            "enabled": settings["enabled"],
            "host_id": settings["host_id"],
            "platform": self.os_name,
            "grace_seconds": self.grace,
            "computers": self.computers(),
            "records": records,
            "pending": sum(record["state"] == "sent" for record in records),
        }

    # ---- what happened ---------------------------------------------------------------------------

    def records(self, limit: int = 20) -> list[dict[str, Any]]:
        with connection_database(self.path) as db:
            rows = db.execute(
                "SELECT * FROM away_handoffs ORDER BY updated_at DESC, created_at DESC LIMIT ?",
                (limit,),
            ).fetchall()
        return [dict(row) for row in rows]

    def _record(
        self,
        session_id: str,
        task_id: str | None,
        host: dict[str, Any] | None,
        source: str,
        state: str,
        reason: str | None = None,
        detail: str | None = None,
        delivery_id: str | None = None,
        remote_session: str | None = None,
    ) -> dict[str, Any]:
        now, handoff_id = self.clock(), uuid.uuid4().hex
        with connection_database(self.path) as db:
            db.execute(
                "INSERT INTO away_handoffs (handoff_id, task_id, session_id, host_id, host, "
                "source, state, reason, detail, delivery_id, remote_session, created_at, "
                "updated_at) "
                "VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)",
                (
                    handoff_id,
                    task_id,
                    session_id,
                    (host or {}).get("host_id"),
                    (host or {}).get("name"),
                    source,
                    state,
                    reason,
                    " ".join(str(detail or "").split())[:500] or None,
                    delivery_id,
                    remote_session,
                    now,
                    now,
                ),
            )
            db.execute(
                "DELETE FROM away_handoffs WHERE state != 'sent' AND handoff_id NOT IN "
                "(SELECT handoff_id FROM away_handoffs ORDER BY updated_at DESC LIMIT ?)",
                (KEEP_RECORDS,),
            )
            row = db.execute(
                "SELECT * FROM away_handoffs WHERE handoff_id=?", (handoff_id,)
            ).fetchone()
        return dict(row)

    def _mark(self, session_id: str, data: dict[str, Any]) -> None:
        """A card in the phone conversation (app/78-away.js draws it)."""
        from agent_workspace.core.events import Event

        with contextlib.suppress(Exception):  # the record says it all the same
            self.link.runtime.store.append(
                Event(session_id=session_id, type="mobile.handoff", data=data)
            )

    def _held(
        self, session_id: str, task_id: str, host: dict[str, Any], why: str
    ) -> dict[str, Any]:
        """Nothing moves without the user's confirmation: the conversation and a notification say
        so (once per task)."""
        with connection_database(self.path) as db:
            earlier = db.execute(
                "SELECT * FROM away_handoffs WHERE task_id=? AND state='held'", (task_id,)
            ).fetchone()
        if earlier is not None:
            return dict(earlier)
        record = self._record(session_id, task_id, host, "away", "held", why)
        self._mark(
            session_id,
            {
                "state": "held",
                "reason": why,
                "handoff_id": record["handoff_id"],
                "task_id": task_id,
                "host_id": host["host_id"],
                "host": host["name"],
            },
        )
        with contextlib.suppress(Exception):
            self.notify(
                {
                    "action": "handoff",
                    "state": "held",
                    "id": record["handoff_id"],
                    "host": host["name"],
                    "host_id": host["host_id"],
                    "session_id": session_id,
                }
            )
        return record

    # ---- leaving the app and coming back ---------------------------------------------------------

    def bind(self, loop: asyncio.AbstractEventLoop) -> None:
        global _current
        self.loop = loop
        _current = self

    def spawn(self, work: Coroutine[Any, Any, Any]) -> asyncio.Task[Any]:
        task = asyncio.get_running_loop().create_task(work)
        self._tasks.add(task)
        task.add_done_callback(self._tasks.discard)
        return task

    def left(self) -> None:
        """The user left the app (iOS says so at once, app_left): after a moment, unless they are
        back, the tasks go to the computer. On the event loop."""
        self._away = True
        if self._watch is None or self._watch.done():
            self._watch = self.spawn(self._after_leaving())

    async def _after_leaving(self) -> None:
        await asyncio.sleep(self.grace)
        if self._away:
            await self.leave()

    async def back(self) -> dict[str, Any]:
        """The page is in front again: a hand-over still in its first moment is dropped, and
        results of earlier ones are read now."""
        self._away = False
        with contextlib.suppress(Exception):
            await self.pull()
        return self.snapshot()

    async def run(self) -> None:
        """Android: a task moves once the app has been out of sight for GRACE_SECONDS (an activity
        of the app in front counts as in sight, the in-app browser too). iOS says when it is
        left."""
        if self.os_name == "ios":
            return
        if (
            self.in_front is android_in_front
            and os.environ.get("AGENT_WORKSPACE_EMBEDDED_PYTHON") != "chaquopy"
        ):
            return  # not in the app: nothing can say whether it is in sight
        out_since: float | None = None
        moved = False
        while True:
            await asyncio.sleep(ANDROID_CHECK_SECONDS)
            try:
                out_since, moved = await self.look(out_since, moved)
            except asyncio.CancelledError:
                raise
            except Exception:
                out_since, moved = None, False

    async def look(self, out_since: float | None, moved: bool) -> tuple[float | None, bool]:
        """One look of run: since when the app is out of sight, and whether its tasks were looked at
        already (once for each time away: the tasks that ran when the user left)."""
        if not self.settings()["enabled"]:
            return None, False
        front = await asyncio.to_thread(self.in_front)
        if front is None or front:
            return None, False
        now = time.monotonic()
        if out_since is None:
            out_since, self._out_at = now, self.clock()
        if not moved and now - out_since >= self.grace:
            await self.leave(before=self._out_at)
            return out_since, True
        return out_since, moved

    def _active_tasks(self, before: float | None = None) -> list[Any]:
        """Tasks that run or wait for an approval; ``before``: only those started before then (a
        task a schedule starts while the user is away stays on the phone)."""
        try:
            tasks = [task for task in self.controller.list() if _state(task) in ACTIVE]
        except Exception:
            return []
        if before is None:
            return tasks
        return [task for task in tasks if _created(task) <= before]

    async def leave(self, before: float | None = None) -> list[dict[str, Any]]:
        """Each task that runs or waits for an approval goes on on the chosen computer, as far as
        the time allows; what stays on the phone is recorded with the reason."""
        settings = self.settings()
        if self._leaving or not settings["enabled"]:
            return []
        tasks = self._active_tasks(before)
        if not tasks:
            return []
        self._leaving = True
        deadline = time.monotonic() + self.budget
        try:
            host = self._computer(settings["host_id"])
            if host is None:
                return [
                    self._record(task.session_id, task.task_id, None, "away", "kept", "no_computer")
                    for task in tasks
                ]
            reachable = await self._reachable(host["host_id"], deadline)
            records = []
            for task in tasks:
                if not reachable:
                    records.append(
                        self._record(
                            task.session_id, task.task_id, host, "away", "kept", "unreachable"
                        )
                    )
                    continue
                try:
                    records.append(
                        await self._hand_over(task.session_id, task, host, settings, deadline)
                    )
                except Exception as error:  # the next task still gets its turn
                    records.append(
                        self._record(
                            task.session_id,
                            task.task_id,
                            host,
                            "away",
                            "kept",
                            "error",
                            f"{type(error).__name__}: {error}",
                        )
                    )
            return records
        finally:
            self._leaving = False

    async def _reachable(self, host_id: str, deadline: float) -> bool:
        remaining = deadline - time.monotonic()
        if remaining <= 0:
            return False
        try:
            await asyncio.wait_for(
                self.link.connections.request(host_id, "GET", "/health", timeout=HEALTH_SECONDS),
                min(HEALTH_SECONDS + 1, remaining),
            )
        except (TimeoutError, httpx.HTTPError, ValueError, KeyError, OSError):
            return False
        return True

    def _kinds(self, task_id: str) -> set[str]:
        try:
            return {event.event_type for event in self.controller.events(task_id)}
        except Exception:
            return set()

    @staticmethod
    def _prompt(original: object, settings: dict[str, Any]) -> str:
        request = " ".join(str(original or "").split())
        return (
            f"{settings['lead']} {settings['request'].replace('{0}', request)}"
            if request
            else settings["lead"]
        )

    async def _hand_over(
        self,
        session_id: str,
        task: Any,
        host: dict[str, Any],
        settings: dict[str, Any],
        deadline: float,
        *,
        confirmed: dict[str, Any] | None = None,
        manual: bool = False,
    ) -> dict[str, Any]:
        """One conversation to the computer, then its task here stopped. ``manual``: the user's own
        button (confirmed on the page): failures are raised for the page instead of recorded."""
        source = "button" if manual else "away"
        task_id = task.task_id if task is not None else None
        running = task is not None and _state(task) in ACTIVE

        def kept(reason: str, detail: str | None = None) -> dict[str, Any]:
            if manual:
                raise ValueError(detail or _MANUAL_REASONS.get(reason, reason))
            return self._record(session_id, task_id, host, source, "kept", reason, detail)

        kinds = self._kinds(task_id) if task_id else set()
        if running and "task.phone_control" in kinds:
            return kept("phone_control", "this task operates the phone; it stays here")
        if not manual and kinds & {"task.on_device", "task.notification_codes"}:
            return self._held(session_id, task_id, host, "private")
        prompt = self._prompt(getattr(task, "prompt", ""), settings)
        try:
            check = self.link.relay_check(host["host_id"], session_id, prompt)
        except (KeyError, ValueError) as error:
            return kept("error", str(error) or type(error).__name__)
        if not manual and (check["private"] or check["autonomy"] in BROAD_AUTONOMY):
            return self._held(
                session_id, task_id, host, "private" if check["private"] else "autonomy"
            )
        remaining = deadline - time.monotonic()
        if remaining < 1:
            return kept("timeout")
        relaying = self.spawn(
            self.link.relay(host["host_id"], session_id, prompt, dict(confirmed or {}))
        )
        try:
            created = await asyncio.wait_for(asyncio.shield(relaying), remaining)
        except TimeoutError:
            # The computer may still take it after the phone stopped waiting (iOS froze the app
            # mid-request): the task goes on here, so one started there is stopped, not done twice.
            self.spawn(self._stop_late(relaying, host["host_id"]))
            return kept("timeout")
        except httpx.HTTPError as error:
            if manual:
                raise
            return kept("unreachable", f"{type(error).__name__}: {error}")
        except ValueError as error:
            # The phone's own check of ID and bank card numbers, or the computer's refusal of a
            # conversation that approves everything: the user decides.
            said = str(error)
            if not manual and ("confirm on the phone" in said or "confirm again" in said):
                why = "private" if "ID or bank card" in said else "autonomy"
                return self._held(session_id, task_id, host, why)
            return kept("error", said)
        remote = created.get("session_id") if isinstance(created.get("session_id"), str) else None
        delivery = created.get("delivery") if isinstance(created.get("delivery"), dict) else {}
        delivery_id = delivery.get("delivery_id")
        if running and not await self._stop(task_id):
            # It ended on its own meanwhile: the computer need not do it again.
            if remote:
                with contextlib.suppress(Exception):
                    await self.link.stop(host["host_id"], remote)
            return self._record(
                session_id, task_id, host, source, "kept", "finished", None, delivery_id, remote
            )
        record = self._record(
            session_id, task_id, host, source, "sent", None, None, delivery_id, remote
        )
        self._mark(
            session_id,
            {
                "state": "sent",
                "handoff_id": record["handoff_id"],
                "task_id": task_id,
                "host_id": host["host_id"],
                "host": host["name"],
                "delivery_id": delivery_id,
                "remote_session_id": remote,
                "source": source,
            },
        )
        return record

    async def _stop_late(self, relaying: asyncio.Task[Any], host_id: str) -> None:
        """A relay that went through after the phone gave up on it: its task there is stopped."""
        with contextlib.suppress(Exception):
            created = await relaying
            remote = created.get("session_id") if isinstance(created, dict) else None
            if isinstance(remote, str):
                await self.link.stop(host_id, remote)

    async def _stop(self, task_id: str) -> bool:
        """The engine's normal stop for a task the computer took over; False when it had ended."""
        try:
            if _state(self.controller.get(task_id)) not in ACTIVE:
                return False
        except Exception:
            return False
        with contextlib.suppress(Exception):
            await self.controller.cancel(task_id)
        with contextlib.suppress(Exception):
            await asyncio.wait_for(self.controller.wait(task_id), STOP_SECONDS)
        return True

    async def now(
        self, host_id: object, session_id: object, confirmed: object = None, words: object = None
    ) -> dict[str, Any]:
        """The 交给电脑继续 button: the conversation goes on on the computer now, with what the user
        confirmed on the page (the same relay-check as the handoff panel)."""
        host = self._computer(host_id)
        if host is None:
            raise ValueError("choose a paired computer that can take conversations")
        if not isinstance(session_id, str) or not session_id:
            raise ValueError("invalid conversation")
        settings = self.settings()
        if isinstance(words, dict):
            settings = {
                **settings,
                **{
                    key: _words(words[key], key, settings[key])
                    for key in ("lead", "request")
                    if key in words
                },
            }
        running = [task for task in self._active_tasks() if task.session_id == session_id]
        task = running[0] if running else self._latest(session_id)
        return await self._hand_over(
            session_id,
            task,
            host,
            settings,
            time.monotonic() + MANUAL_SECONDS,
            confirmed=confirmed if isinstance(confirmed, dict) else None,
            manual=True,
        )

    def _latest(self, session_id: str) -> Any:
        try:
            tasks = list(self.controller.list(session_id))
        except Exception:
            return None
        return max(tasks, key=lambda task: str(getattr(task, "created_at", "")), default=None)

    # ---- the result comes back -------------------------------------------------------------------

    def finished(self, delivery: dict[str, Any]) -> bool:
        """The outbox saw a task end on a computer. One handed over from here: its answer goes into
        the phone conversation and a notification says so. True: nothing else needs to tell the
        user (MobileManagement._handoff_finished)."""
        delivery_id = delivery.get("delivery_id")
        if not delivery_id:
            return False
        with connection_database(self.path) as db:
            row = db.execute(
                "SELECT * FROM away_handoffs WHERE delivery_id=?", (delivery_id,)
            ).fetchone()
        if row is None:
            return False
        if row["state"] != "sent" or delivery.get("state") not in TERMINAL_DELIVERIES:
            return True
        done = delivery["state"] == "completed"
        text = str(delivery.get("result") or "") if done else ""
        error = "" if done else str(delivery.get("error") or "")
        state = "returned" if done else "failed"
        with connection_database(self.path) as db:
            changed = db.execute(
                "UPDATE away_handoffs SET state=?, detail=?, updated_at=? "
                "WHERE handoff_id=? AND state='sent'",
                (state, " ".join(error.split())[:500] or None, self.clock(), row["handoff_id"]),
            ).rowcount
        if not changed:
            return True
        handoff = {"handoff_id": row["handoff_id"], "host_id": row["host_id"], "host": row["host"]}
        if text.strip():
            from agent_workspace.core.events import Event

            with contextlib.suppress(Exception):
                self.link.runtime.store.append(
                    Event(
                        session_id=row["session_id"],
                        type="message.created",
                        data={
                            "role": "assistant",
                            "content": text,
                            "reasoning": "",
                            "tool_calls": [],
                            "trust": "trusted",
                            "sensitivity": "normal",
                            "provider_metadata": {},
                            "relayed_from": "computer",
                            "handoff": handoff,
                        },
                    )
                )
        else:
            self._mark(row["session_id"], {"state": state, **handoff, "error": error[:500]})
        with contextlib.suppress(Exception):
            self.notify(
                {
                    "action": "handoff",
                    "state": state,
                    "id": row["handoff_id"],
                    "host": row["host"] or "",
                    "host_id": row["host_id"] or "",
                    "session_id": row["session_id"],
                    "text": " ".join((text or error).split())[:300],
                }
            )
        return True

    async def pull(self) -> None:
        """Results of tasks handed over, read now: the app is back, or has time again (the outbox
        reads every 20 s, and not while iOS holds the app)."""
        if self._pulling or time.monotonic() - self._pulled_at < 3:
            return
        self._pulling = True
        try:
            with connection_database(self.path) as db:
                rows = db.execute(
                    "SELECT delivery_id FROM away_handoffs "
                    "WHERE state='sent' AND delivery_id IS NOT NULL"
                ).fetchall()
            outbox = self.link.outbox

            async def read(delivery_id: str) -> None:
                try:
                    delivery = outbox.get(delivery_id)
                    if delivery["state"] not in TERMINAL_DELIVERIES:
                        delivery = await asyncio.wait_for(
                            outbox.reconcile(delivery_id), PULL_SECONDS
                        )
                except (KeyError, TimeoutError, httpx.HTTPError, ValueError, OSError):
                    return
                # The outbox told MobileManagement, which told finished; twice does nothing.
                if delivery["state"] in TERMINAL_DELIVERIES:
                    self.finished(delivery)

            # All at once: the page waits for this when the app comes back.
            await asyncio.gather(*(read(row["delivery_id"]) for row in rows))
        finally:
            self._pulling = False
            self._pulled_at = time.monotonic()

    async def aclose(self) -> None:
        global _current
        if _current is self:
            _current = None
        for task in tuple(self._tasks):
            task.cancel()
        if self._tasks:
            await asyncio.gather(*tuple(self._tasks), return_exceptions=True)

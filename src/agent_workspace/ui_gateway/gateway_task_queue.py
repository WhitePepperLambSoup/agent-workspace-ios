"""Messages queued to start later (task_queue.py): the window's commands, the main process's word
on power and idle, and the pass that sends the next one and follows it to its answer."""

from __future__ import annotations

import sqlite3
import threading
from contextlib import suppress
from datetime import UTC, datetime, timedelta

from agent_workspace.policy.redaction import Redactor
from agent_workspace.storage import SQLiteEventStore
from agent_workspace.ui_gateway.gateway_common import (
    _DEVICE_TURN_ENDS,
    _LOGGER,
    _SCHEDULE_TICK_SECONDS,
    GatewayError,
    GatewayReply,
)
from agent_workspace.ui_gateway.gateway_state import GatewayState
from agent_workspace.ui_gateway.protocol import CommandEnvelope
from agent_workspace.ui_gateway.task_queue import (
    HostState,
    QueueBook,
    QueueRuleError,
    missing,
    parse_conditions,
)

TASK_QUEUE_COMMANDS = frozenset(
    {
        "taskqueue.list",
        "taskqueue.add",
        "taskqueue.start",
        "taskqueue.remove",
        "taskqueue.move",
        "taskqueue.dismiss",
        "taskqueue.announced",
        "taskqueue.host",
    }
)
# A sent message whose turn never showed in its conversation is given up after this long.
_NOT_STARTED_AFTER = timedelta(minutes=10)
# Sending failed this many times (its conversation kept refusing): the message fails.
_SEND_ATTEMPTS = 3


class TaskQueueCommands(GatewayState):
    """Messages queued to start later, one at a time in the order queued."""

    _task_queue: QueueBook
    _task_queue_host: HostState | None
    _task_queue_checked: float
    _task_queue_thread: threading.Thread | None
    _task_queue_pass_lock: threading.Lock
    _task_queue_attempts: dict[str, int]

    def _task_queue_command(self, command: CommandEnvelope) -> GatewayReply:
        action = command.type.split(".", 1)[1]
        book = self._task_queue
        try:
            if action == "list":
                self._require_payload(command, set())
            elif action == "add":
                self._require_payload(command, {"sessionId", "prompt", "conditions"})
                session_id, prompt = command.payload["sessionId"], command.payload["prompt"]
                session = self._stored_session(session_id) if isinstance(session_id, str) else None
                if session is None:
                    raise GatewayError("session_not_found")
                if not isinstance(prompt, str):
                    raise GatewayError("invalid_prompt")
                conditions = parse_conditions(command.payload["conditions"])
                book.add(session.id, prompt, conditions, workspace=session.workspace)
            elif action in {"start", "remove", "move"}:
                self._require_payload(
                    command, {"itemId", "direction"} if action == "move" else {"itemId"}
                )
                item_id = command.payload["itemId"]
                if not isinstance(item_id, str):
                    raise GatewayError("queue_item_not_found")
                if action == "start":
                    book.start_now(item_id)
                elif action == "move":
                    book.move(item_id, str(command.payload["direction"]))
                else:
                    book.remove(item_id)
            elif action == "dismiss":
                self._require_payload(command, {"summaryId"})
                summary_id = command.payload["summaryId"]
                if not isinstance(summary_id, str):
                    raise GatewayError("queue_summary_not_found")
                book.dismiss(summary_id)
            elif action == "announced":
                self._require_payload(command, {"summaryIds"})
                ids = command.payload["summaryIds"]
                if (
                    not isinstance(ids, list)
                    or len(ids) > 100
                    or not all(isinstance(item, str) for item in ids)
                ):
                    raise GatewayError("invalid_payload")
                book.mark_announced([str(item) for item in ids])
            elif action == "host":
                self._require_payload(command, {"onBattery", "idleSeconds"})
                on_battery, idle = command.payload["onBattery"], command.payload["idleSeconds"]
                if on_battery is not None and not isinstance(on_battery, bool):
                    raise GatewayError("invalid_payload")
                if idle is not None and (
                    isinstance(idle, bool) or not isinstance(idle, int | float) or idle < 0
                ):
                    raise GatewayError("invalid_payload")
                self._task_queue_host = HostState(
                    on_battery, float(idle) if idle is not None else None, self._clock()
                )
            else:
                raise GatewayError("unsupported_command")
        except QueueRuleError as error:
            raise GatewayError(str(error)) from None
        except (OSError, sqlite3.DatabaseError):
            raise GatewayError("storage_unavailable") from None
        if action != "list":
            self._nudge_task_queue()
        payload: dict[str, object] = {"epoch": self.epoch, **book.snapshot()}
        return self._reply(f"{command.type}.result", payload, session_id=command.session_id)

    # ---- the pass ----
    def _tick_task_queue(self) -> None:
        """Look at the queue every so often (gateway lock held, so no work here)."""
        now = self._clock()
        if now - self._task_queue_checked < _SCHEDULE_TICK_SECONDS or self._closing:
            return
        self._task_queue_checked = now
        self._nudge_task_queue()

    def _nudge_task_queue(self) -> None:
        """A pass in the background now, unless one is under way."""
        if self._closing:
            return
        thread = self._task_queue_thread
        if thread is not None and thread.is_alive():
            return
        thread = threading.Thread(
            target=self._task_queue_pass, name="gateway-task-queue", daemon=True
        )
        self._task_queue_thread = thread
        thread.start()

    def _task_queue_pass(self) -> None:
        """Follow the message being answered; when none is, send the first one whose time came."""
        if not self._task_queue_pass_lock.acquire(blocking=False):
            return  # a pass is under way: it sees the same queue
        try:
            book = self._task_queue
            running = book.running()
            if running is not None:
                self._follow_queued_message(running)
                if book.running() is not None:
                    return
            waiting = book.waiting()
            now, clock = datetime.now(UTC), self._clock()
            for index, item in enumerate(waiting):
                conditions = item.get("conditions")
                lacking = (
                    []
                    if item.get("forced") or not isinstance(conditions, dict)
                    else missing(conditions, self._task_queue_host, now, clock)
                )
                # Ready, but an earlier one goes first.
                book.note_missing(str(item["id"]), ["turn"] if index and not lacking else lacking)
                item["missing"] = lacking
            if waiting and (waiting[0].get("forced") or not waiting[0]["missing"]):
                self._send_queued_message(waiting[0])
        except Exception:
            _LOGGER.exception("queued message pass failed")
        finally:
            self._task_queue_pass_lock.release()

    def _send_queued_message(self, item: dict[str, object]) -> None:
        book = self._task_queue
        item_id, session_id = str(item["id"]), str(item["sessionId"])
        session = self._stored_session(session_id)
        if session is None:
            book.claim(item_id, 0)
            book.finish(item_id, "failed", error="conversation_missing")
            return
        with self._lock:
            ready = self._provider is not None and not self._closing
        if not ready:
            return  # the desktop is not set up yet: it waits
        events = SQLiteEventStore.list_session_events_of_types_read_only(
            self._database, session_id, frozenset({"message.created"})
        )
        book.claim(item_id, max((event.sequence or 0 for event in events), default=0))
        try:
            self._dispatch_prompt(f"queue-{item_id}", session, str(item["prompt"]))
        except GatewayError as error:
            attempts = self._task_queue_attempts.get(item_id, 0) + 1
            self._task_queue_attempts[item_id] = attempts
            if attempts < _SEND_ATTEMPTS:
                book.release(item_id)
            else:
                self._task_queue_attempts.pop(item_id, None)
                book.finish(item_id, "failed", error=str(error))
            return
        self._task_queue_attempts.pop(item_id, None)

    def _follow_queued_message(self, item: dict[str, object]) -> None:
        """Find the sent message in its conversation, then the end of its turn."""
        book = self._task_queue
        item_id = str(item["id"])
        try:
            events = SQLiteEventStore.list_session_events_of_types_read_only(
                self._database,
                str(item["sessionId"]),
                frozenset({"message.created", *_DEVICE_TURN_ENDS}),
            )
        except (OSError, ValueError, sqlite3.DatabaseError):
            return
        correlation = item.get("correlationId")
        if not isinstance(correlation, str):
            after = item.get("afterSequence")
            floor = after if isinstance(after, int) else 0
            correlation = next(
                (
                    event.correlation_id
                    for event in events
                    if (event.sequence or 0) > floor
                    and event.type == "message.created"
                    and event.data.get("role") == "user"
                    and event.data.get("content") == item.get("prompt")
                    and event.correlation_id
                ),
                None,
            )
            if correlation is None:
                started = _moment(item.get("startedAt"))
                if started is not None and datetime.now(UTC) - started > _NOT_STARTED_AFTER:
                    book.finish(item_id, "failed", error="not_started")
                return
            book.note_correlation(item_id, correlation)
        end = next(
            (
                event
                for event in events
                if event.correlation_id == correlation and event.type in _DEVICE_TURN_ENDS
            ),
            None,
        )
        if end is None:
            return
        answers = [
            str(event.data.get("content"))
            for event in events
            if event.correlation_id == correlation
            and event.type == "message.created"
            and event.data.get("role") == "assistant"
            and isinstance(event.data.get("content"), str)
            and str(event.data.get("content")).strip()
        ]
        error = None
        if end.type == "turn.failed":
            message = end.data.get("message")
            error = Redactor().redact(message[:600]) if isinstance(message, str) else "failed"
        book.finish(
            item_id,
            _DEVICE_TURN_ENDS[end.type],
            answer=answers[-1] if answers else None,
            error=error,
        )

    def _settle_task_queue_after_restart(self) -> None:
        """A message being answered when the desktop closed: its answer if the turn ended, else
        it is reported interrupted. Waiting ones keep waiting."""
        with suppress(OSError, sqlite3.DatabaseError, GatewayError):
            book = self._task_queue
            running = book.running()
            if running is None:
                return
            self._follow_queued_message(running)
            if book.running() is not None:
                book.finish(str(running["id"]), "interrupted", error="desktop_restarted")


def _moment(value: object) -> datetime | None:
    if not isinstance(value, str):
        return None
    try:
        moment = datetime.fromisoformat(value)
    except ValueError:
        return None
    return moment if moment.tzinfo is not None else None


__all__ = ["TASK_QUEUE_COMMANDS", "TaskQueueCommands"]

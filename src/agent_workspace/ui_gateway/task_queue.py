"""Messages queued to start later on the desktop: what each waits for (the computer on AC power,
idle for some minutes, a time), the order they start in, and one summary when a run is done.

Queued messages start one at a time in the order queued, each in the conversation it was written
in. The desktop's main process says every so often whether the computer runs on battery and how
long it has been idle (Electron's powerMonitor); without a recent word, power and idle count as
not met. The summary is built from the turns' own answers, without asking a model."""

from __future__ import annotations

import json
import re
import threading
from collections.abc import Callable
from dataclasses import dataclass
from datetime import UTC, datetime, timedelta
from pathlib import Path
from uuid import uuid4

CONDITIONS = ("power", "idle", "after")
# The main process says how the computer is every 15 s; an older word is not trusted.
HOST_STALE_SECONDS = 120.0
MAX_IDLE_MINUTES = 24 * 60
MAX_WAITING = 50
MAX_PROMPT_CHARS = 100_000
SUMMARIES_KEPT = 20
TITLE_CHARS = 80
RESULT_CHARS = 160
FINISHED_STATES = ("succeeded", "failed", "cancelled", "interrupted")
_MARKUP = re.compile(r"[#*_`>|]+")
_FENCE = re.compile(r"```.*?(```|$)", re.DOTALL)


class QueueRuleError(ValueError):
    """A request the queue refuses; the message is the gateway's error code."""


@dataclass(frozen=True, slots=True)
class HostState:
    """How the computer was when the main process last said, on the gateway's clock."""

    on_battery: bool | None
    idle_seconds: float | None
    at: float


def parse_conditions(value: object, now: datetime | None = None) -> dict[str, object]:
    """{"power": true, "idleMinutes": 10, "after": "<time with zone>"}: at least one."""
    if not isinstance(value, dict):
        raise QueueRuleError("invalid_conditions")
    unknown = set(value) - {"power", "idleMinutes", "after"}
    if unknown:
        raise QueueRuleError("invalid_conditions")
    conditions: dict[str, object] = {}
    power = value.get("power", False)
    if not isinstance(power, bool):
        raise QueueRuleError("invalid_conditions")
    if power:
        conditions["power"] = True
    idle = value.get("idleMinutes")
    if idle is not None:
        if type(idle) is not int or not 1 <= idle <= MAX_IDLE_MINUTES:
            raise QueueRuleError("invalid_idle_minutes")
        conditions["idleMinutes"] = idle
    after = value.get("after")
    if after is not None:
        moment = _moment(after)
        current = now or datetime.now(UTC)
        if moment is None or moment > current + timedelta(days=366):
            raise QueueRuleError("invalid_after")
        conditions["after"] = moment.isoformat()
    if not conditions:
        raise QueueRuleError("no_conditions")
    return conditions


def _moment(value: object) -> datetime | None:
    if not isinstance(value, str) or len(value) > 64:
        return None
    try:
        moment = datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError:
        return None
    return moment.astimezone(UTC) if moment.tzinfo is not None else None


def missing(
    conditions: dict[str, object], host: HostState | None, now: datetime, clock_now: float
) -> list[str]:
    """What a queued message still waits for: "power", "idle", "after"."""
    fresh = host is not None and clock_now - host.at <= HOST_STALE_SECONDS
    lacking: list[str] = []
    if conditions.get("power") and not (fresh and host is not None and host.on_battery is False):
        lacking.append("power")
    minutes = conditions.get("idleMinutes")
    if isinstance(minutes, int):
        idle = host.idle_seconds if fresh and host is not None else None
        if idle is None or idle < minutes * 60:
            lacking.append("idle")
    after = _moment(conditions.get("after"))
    if conditions.get("after") is not None and (after is None or now < after):
        lacking.append("after")
    return lacking


def title_of(prompt: str) -> str:
    """The message's first non-empty line, cut for a list."""
    line = next((line.strip() for line in prompt.splitlines() if line.strip()), "")
    return line[:TITLE_CHARS]


def result_of(answer: str | None) -> str:
    """The start of an answer as plain text: code blocks and Markdown marks left out."""
    text = _MARKUP.sub("", _FENCE.sub(" ", answer or ""))
    return " ".join(text.split())[:RESULT_CHARS]


class QueueBook:
    """The queue on disk (one JSON file), safe to use from the gateway's threads."""

    def __init__(self, path: Path, *, clock: Callable[[], datetime] | None = None) -> None:
        self._path = path
        self._now = clock or (lambda: datetime.now(UTC))
        self._lock = threading.RLock()
        self._data = self._load()

    # ---- storage ----
    def _load(self) -> dict[str, list[dict[str, object]]]:
        empty: dict[str, list[dict[str, object]]] = {"items": [], "run": [], "summaries": []}
        try:
            raw = json.loads(self._path.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            return empty
        if not isinstance(raw, dict):
            return empty
        for key in empty:
            value = raw.get(key)
            if isinstance(value, list):
                empty[key] = [item for item in value if isinstance(item, dict)]
        return empty

    def _save(self) -> None:
        self._path.parent.mkdir(parents=True, exist_ok=True)
        temporary = self._path.with_name(f"{self._path.name}.{uuid4().hex}.tmp")
        temporary.write_text(json.dumps(self._data, ensure_ascii=False), encoding="utf-8")
        temporary.replace(self._path)

    def _item(self, item_id: object) -> dict[str, object]:
        found = next((item for item in self._data["items"] if item.get("id") == item_id), None)
        if found is None:
            raise QueueRuleError("queue_item_not_found")
        return found

    # ---- reading ----
    def waiting(self) -> list[dict[str, object]]:
        with self._lock:
            return [dict(item) for item in self._data["items"] if item.get("state") == "waiting"]

    def running(self) -> dict[str, object] | None:
        with self._lock:
            found = next(
                (item for item in self._data["items"] if item.get("state") == "running"), None
            )
            return dict(found) if found is not None else None

    def get(self, item_id: str) -> dict[str, object] | None:
        with self._lock:
            found = next((item for item in self._data["items"] if item.get("id") == item_id), None)
            return dict(found) if found is not None else None

    def snapshot(self) -> dict[str, object]:
        """For the window: the messages without their full text (the title says which)."""

        def listed(item: dict[str, object]) -> dict[str, object]:
            return {key: value for key, value in item.items() if key != "prompt"}

        with self._lock:
            running = self.running()
            return {
                "waiting": [listed(item) for item in self.waiting()],
                "running": listed(running) if running is not None else None,
                "summaries": [dict(item) for item in reversed(self._data["summaries"])],
            }

    def unannounced(self) -> list[dict[str, object]]:
        with self._lock:
            return [dict(item) for item in self._data["summaries"] if not item.get("announced")]

    # ---- changes ----
    def add(
        self, session_id: str, prompt: str, conditions: dict[str, object], workspace: str = ""
    ) -> dict[str, object]:
        if not prompt.strip() or len(prompt) > MAX_PROMPT_CHARS:
            raise QueueRuleError("invalid_prompt")
        with self._lock:
            if len(self.waiting()) >= MAX_WAITING:
                raise QueueRuleError("queue_full")
            item: dict[str, object] = {
                "id": uuid4().hex,
                "sessionId": session_id,
                "workspace": workspace,
                "prompt": prompt,
                "title": title_of(prompt),
                "conditions": conditions,
                "queuedAt": self._now().isoformat(),
                "state": "waiting",
                "missing": [],
                "forced": False,
            }
            self._data["items"].append(item)
            self._save()
            return dict(item)

    def note_missing(self, item_id: str, lacking: list[str]) -> None:
        with self._lock:
            item = self._item(item_id)
            if item.get("missing") != lacking:
                item["missing"] = lacking
                self._save()

    def start_now(self, item_id: str) -> dict[str, object]:
        """Starts as soon as nothing queued runs, whatever it waits for."""
        with self._lock:
            item = self._item(item_id)
            if item.get("state") != "waiting":
                raise QueueRuleError("queue_item_not_waiting")
            item["forced"] = True
            # It goes first among the waiting ones.
            self._data["items"].remove(item)
            first = next(
                (
                    i
                    for i, other in enumerate(self._data["items"])
                    if other.get("state") == "waiting"
                ),
                len(self._data["items"]),
            )
            self._data["items"].insert(first, item)
            self._save()
            return dict(item)

    def move(self, item_id: str, direction: str) -> None:
        if direction not in {"up", "down"}:
            raise QueueRuleError("invalid_direction")
        with self._lock:
            item = self._item(item_id)
            waiting = [other for other in self._data["items"] if other.get("state") == "waiting"]
            if item not in waiting:
                raise QueueRuleError("queue_item_not_waiting")
            index = waiting.index(item)
            target = index - 1 if direction == "up" else index + 1
            if not 0 <= target < len(waiting):
                return
            items = self._data["items"]
            a, b = items.index(item), items.index(waiting[target])
            items[a], items[b] = items[b], items[a]
            self._save()

    def claim(self, item_id: str, after_sequence: int) -> None:
        """The message is sent: what came before it in its conversation is left behind."""
        with self._lock:
            item = self._item(item_id)
            item.update(
                state="running", startedAt=self._now().isoformat(), afterSequence=after_sequence
            )
            item.pop("correlationId", None)
            self._save()

    def release(self, item_id: str) -> None:
        """Could not be sent this time (its conversation was starting): it waits again."""
        with self._lock:
            item = self._item(item_id)
            item["state"] = "waiting"
            self._save()

    def note_correlation(self, item_id: str, correlation_id: str) -> None:
        with self._lock:
            self._item(item_id)["correlationId"] = correlation_id
            self._save()

    def remove(self, item_id: str) -> dict[str, object] | None:
        """A waiting message leaves the queue unsent; the run's summary when it was the last."""
        with self._lock:
            item = self._item(item_id)
            if item.get("state") != "waiting":
                raise QueueRuleError("queue_item_not_waiting")
            self._data["items"].remove(item)
            summary = self._summarize_if_done()
            self._save()
            return summary

    def finish(
        self, item_id: str, state: str, answer: str | None = None, error: str | None = None
    ) -> dict[str, object] | None:
        """A sent message's turn ended; the run's summary when nothing else is queued."""
        if state not in FINISHED_STATES:
            raise QueueRuleError("invalid_state")
        with self._lock:
            item = self._item(item_id)
            item.update(
                state=state,
                finishedAt=self._now().isoformat(),
                result=result_of(answer) if state == "succeeded" else (error or "")[:RESULT_CHARS],
            )
            self._data["items"].remove(item)
            self._data["run"].append(item)
            summary = self._summarize_if_done()
            self._save()
            return summary

    def _summarize_if_done(self) -> dict[str, object] | None:
        if not self._data["run"] or any(
            item.get("state") in {"waiting", "running"} for item in self._data["items"]
        ):
            return None
        run, self._data["run"] = self._data["run"], []
        summary: dict[str, object] = {
            "summaryId": uuid4().hex,
            "finishedAt": self._now().isoformat(),
            "done": sum(1 for item in run if item.get("state") == "succeeded"),
            "failed": sum(1 for item in run if item.get("state") == "failed"),
            "stopped": sum(1 for item in run if item.get("state") in {"cancelled", "interrupted"}),
            "tasks": [
                {
                    "itemId": item.get("id"),
                    "sessionId": item.get("sessionId"),
                    "workspace": item.get("workspace", ""),
                    "title": item.get("title"),
                    "state": item.get("state"),
                    "result": item.get("result", ""),
                }
                for item in run
            ],
            "announced": False,
        }
        self._data["summaries"] = [*self._data["summaries"], summary][-SUMMARIES_KEPT:]
        return dict(summary)

    def mark_announced(self, summary_ids: list[str]) -> None:
        with self._lock:
            for summary in self._data["summaries"]:
                if summary.get("summaryId") in summary_ids:
                    summary["announced"] = True
            self._save()

    def dismiss(self, summary_id: str) -> None:
        with self._lock:
            kept = [item for item in self._data["summaries"] if item.get("summaryId") != summary_id]
            if len(kept) == len(self._data["summaries"]):
                raise QueueRuleError("queue_summary_not_found")
            self._data["summaries"] = kept
            self._save()


__all__ = [
    "CONDITIONS",
    "HostState",
    "QueueBook",
    "QueueRuleError",
    "missing",
    "parse_conditions",
    "result_of",
    "title_of",
]

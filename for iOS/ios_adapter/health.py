"""read_health: workouts, activity, heart rate and sleep from the iPhone's Health app.

An Apple Watch's records arrive there by themselves, so this is also how the agent sees what the watch
recorded. App/Native/HealthReader.swift asks the user, runs the queries and returns plain rows; the
periods, the averages and the nights are worked out here.

The user chooses who may see it: only a model that runs on this phone, or also the AI service they
use. In the first case nothing read_health returned leaves the phone, also not when a conversation
goes on with another model later: what goes to a service then says only that it was kept back
(install_factory).
"""

from __future__ import annotations

import ipaddress
import json
import re
import sys
from contextvars import ContextVar
from dataclasses import replace
from datetime import date, datetime, time, timedelta
from typing import Any
from urllib.parse import urlsplit

from agent_workspace.core.models import Capability, ChatMessage, Role, ToolSpec
from agent_workspace.tools.base import ToolArgumentError, json_result

from .ios_tools import _bridge, _call, _Tool

KINDS = ("activity", "workouts", "sleep", "heart_rate")
# Added up over a day; the others are averages.
_SUMS = ("steps", "walking_running_km", "cycling_km", "swimming_m", "active_kcal", "exercise_min", "flights")
_AVERAGES = ("heart_rate", "resting_heart_rate", "hrv_ms", "vo2max")
METRICS = (*_SUMS, *_AVERAGES, "rings")
_MAX_ROWS = 100
_MAX_DAYS = 800
_HEART_RATE_DAYS = 7
_MINUTE_STEPS = (1, 2, 5, 10, 15, 30, 60)
_ASLEEP = ("asleep", "core", "deep", "rem")

_NOTHING = (
    "Health returned nothing for this period. Either nothing was recorded, or the user has not allowed "
    "this kind of data; iOS does not tell apps which of the two it is. They can check under Settings > "
    "Privacy & Security > Health > Agent Workspace."
)


NAME = "read_health"
# Requests the small on-device models are offered this tool for.
REQUEST = re.compile(
    r"健康|运动|锻炼|健身|跑步|跑了|步数|多少步|走路|走了|骑行|游泳|心率|心跳|睡眠|睡得|睡了|卡路里|千卡|消耗|圆环|"
    r"健康|運動|鍛鍊|步數|睡眠|睡得|睡了|歩数|心拍|운동|걸음|심박|수면|"
    r"\bhealth\b|work(?:ed )?out|exercise|\bsteps?\b|walk|\bran\b|running|heart rate|sle(?:ep|pt)|calorie",
    re.IGNORECASE,
)
_KEPT_BACK = json.dumps(
    {
        "kept_on_this_iphone": True,
        "note": (
            "Health data was read here by a model on this iPhone. The user does not let cloud models see it. "
            "If they ask about it, tell them to switch this conversation to an on-device model, or to allow "
            "it under Device & tools > Health data."
        ),
    }
)
# Whether the model that calls the tool runs somewhere else; None when no model was asked yet.
_asked_from_elsewhere: ContextVar[bool | None] = ContextVar("health_asked_from_elsewhere", default=None)


def _on_this_phone(base_url: str) -> bool:
    host = (urlsplit(base_url).hostname or "").lower()
    if host == "localhost":
        return True
    try:
        return ipaddress.ip_address(host).is_loopback
    except ValueError:
        return False


def _may_leave() -> bool:
    """The user lets the AI service they use see Health data."""
    try:
        return str(_bridge("IosHealth").scope()) == "any"
    except Exception:
        return False


def keep_back(messages: tuple[ChatMessage, ...]) -> tuple[ChatMessage, ...]:
    """The conversation as a model elsewhere may see it."""
    names: dict[str, str] = {}
    readings = []
    for index, message in enumerate(messages):
        # Some services number the calls of each turn anew: the latest one with the id counts.
        names.update({call.id: call.name for call in message.tool_calls})
        if message.role is Role.TOOL and names.get(message.tool_call_id or "") == NAME:
            readings.append(index)
    if not readings or _may_leave():
        return messages
    changed = list(messages)
    for index in readings:
        changed[index] = replace(changed[index], content=_KEPT_BACK)
    return tuple(changed)


def _guard(provider: Any, elsewhere: bool) -> Any:
    """Every request of this provider goes through keep_back, and the tool learns who asks."""
    for name in ("stream", "stream_with_attempts"):
        original = getattr(provider, name, None)
        if original is None:
            continue

        def stream(request: Any, *args: Any, _original: Any = original, **kwargs: Any) -> Any:
            async def deltas() -> Any:
                # An async generator runs in its caller's context: the run that will call the tool.
                _asked_from_elsewhere.set(elsewhere)
                kept = replace(request, messages=keep_back(tuple(request.messages))) if elsewhere else request
                async for delta in _original(kept, *args, **kwargs):
                    yield delta

            return deltas()

        setattr(provider, name, stream)
    return provider


def install_factory() -> None:
    """After apple_model.install_factory: every provider the engine makes is guarded."""
    from agent_workspace import providers
    from agent_workspace.providers import factory

    original = factory.create_provider
    if getattr(original, "_ios_health", False):
        return

    def create(config: Any, **kwargs: Any) -> Any:
        provider = original(config, **kwargs)
        return _guard(provider, not _on_this_phone(str(getattr(config, "base_url", "") or "")))

    create.__dict__.update(original.__dict__)
    create._ios_health = True  # type: ignore[attr-defined]
    factory.create_provider = create
    providers.create_provider = create
    for name, module in tuple(sys.modules.items()):
        if (
            name.startswith("agent_workspace.")
            and module is not None
            and getattr(module, "create_provider", None) is original
        ):
            module.create_provider = create


async def _read(request: dict[str, Any]) -> dict[str, Any]:
    elsewhere = _asked_from_elsewhere.get()
    if elsewhere is not None:
        request = {**request, "elsewhere": elsewhere}
    return await _call("IosHealth", "read", request)


def _today() -> date:
    return datetime.now().date()


def _moment(value: Any, name: str, *, end: bool = False) -> datetime | None:
    """A date, or a date with a time; a bare end date means the end of that day."""
    if value in (None, ""):
        return None
    text = str(value).strip().replace(" ", "T")
    try:
        if len(text) == 10:
            day = date.fromisoformat(text)
            return datetime.combine(day + timedelta(days=1) if end else day, time())
        found = datetime.fromisoformat(text)
    except ValueError:
        raise ToolArgumentError(f"'{name}' must be YYYY-MM-DD or YYYY-MM-DDTHH:MM in local time") from None
    return found.replace(tzinfo=None, second=0, microsecond=0)


def _local(moment: datetime) -> str:
    return moment.strftime("%Y-%m-%dT%H:%M")


def _round(value: float) -> float | int:
    rounded = round(value, 2)
    return int(rounded) if rounded == int(rounded) else rounded


def _clean(row: dict[str, Any]) -> dict[str, Any]:
    return {
        name: _clean(value) if isinstance(value, dict)
        else _round(value) if isinstance(value, float) else value
        for name, value in row.items()
    }


def activity_summary(rows: list[dict[str, Any]], by: str, today: date) -> dict[str, Any]:
    """The rows by their day, with totals, and averages over the finished ones that have records."""
    shaped = []
    for row in rows:
        values = _clean({name: value for name, value in row.items() if name != "start"})
        if any(value not in (0, {}) for value in values.values()):
            shaped.append({"date" if by == "day" else f"{by}_from": str(row.get("start"))[:10], **values})
    result: dict[str, Any] = {"rows": shaped}
    if not shaped:
        return result
    key = "date" if by == "day" else f"{by}_from"

    def over(row: dict[str, Any]) -> bool:
        first = date.fromisoformat(row[key])
        if by == "month":
            return (first.year, first.month) != (today.year, today.month)
        return first + timedelta(days=7 if by == "week" else 1) <= today

    finished = [row for row in shaped if over(row)]
    totals, averages = {}, {}
    for name in _SUMS:
        found = [row[name] for row in shaped if name in row]
        if found:
            totals[name] = _round(sum(found))
        full = [row[name] for row in finished if name in row]
        if full:
            averages[name] = _round(sum(full) / len(full))
    for name in _AVERAGES:
        full = [
            row[name]["average"] if isinstance(row[name], dict) else row[name]
            for row in shaped if name in row
        ]
        if full:
            averages[name] = _round(sum(full) / len(full))
    if totals:
        result["total"] = totals
    if averages:
        result[f"average_per_{by}"] = averages
    if totals and len(finished) < len(shaped):
        current = "today" if by == "day" else f"this {by}"
        result["note"] = f"{current} is not over: it is in the total, but not in the averages of what adds up"
    return result


def workout_list(workouts: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Each workout with its pace (on foot) or speed (other distances)."""
    shaped = []
    for workout in workouts:
        entry = _clean(workout)
        distance, minutes = entry.get("distance_km") or 0, entry.get("minutes") or 0
        if distance > 0 and minutes > 0:
            if entry.get("type") in ("running", "walking", "hiking"):
                seconds = round(minutes * 60 / distance)
                entry["pace_per_km"] = f"{seconds // 60}:{seconds % 60:02d}"
            elif entry.get("type") != "swimming":
                entry["speed_kmh"] = _round(distance / (minutes / 60))
        shaped.append(entry)
    return shaped


def _minutes(spans: list[tuple[datetime, datetime]]) -> int:
    """The time covered, with what overlaps counted once."""
    total, reached = timedelta(), datetime.min
    for start, end in sorted(spans):
        if end > reached:
            total += end - max(start, reached)
            reached = end
    return round(total.total_seconds() / 60)


def nights(segments: list[dict[str, Any]], first: date, last: date) -> list[dict[str, Any]]:
    """One entry per night, named by the day it ends on. Where several devices recorded the same night,
    the one with sleep stages counts, else the one that saw the most sleep."""
    grouped: dict[date, dict[str, list[tuple[str, datetime, datetime]]]] = {}
    for segment in segments:
        try:
            start = datetime.fromisoformat(str(segment["start"]))
            end = datetime.fromisoformat(str(segment["end"]))
        except (KeyError, ValueError):
            continue
        # From six in the evening on, it belongs to the next day.
        night = (start + timedelta(hours=6)).date()
        if end > start and first <= night <= last:
            by_source = grouped.setdefault(night, {})
            by_source.setdefault(str(segment.get("source") or ""), []).append((str(segment.get("stage")), start, end))
    result = []
    for night in sorted(grouped):
        sources = grouped[night]

        def worth(item: tuple[str, list[tuple[str, datetime, datetime]]]) -> tuple[bool, int, int]:
            parts = item[1]
            return (
                any(stage in ("core", "deep", "rem") for stage, _, _ in parts),
                _minutes([(start, end) for stage, start, end in parts if stage in _ASLEEP]),
                _minutes([(start, end) for _, start, end in parts]),
            )

        source, parts = max(sources.items(), key=worth)
        # Sleep apart from the night by more than two hours is a nap.
        blocks: list[list[tuple[str, datetime, datetime]]] = []
        for part in sorted(parts, key=lambda item: item[1]):
            if blocks and part[1] - max(end for _, _, end in blocks[-1]) <= timedelta(hours=2):
                blocks[-1].append(part)
            else:
                blocks.append([part])
        asleep = [_minutes([(start, end) for stage, start, end in block if stage in _ASLEEP]) for block in blocks]
        longest = max(range(len(blocks)), key=lambda index: (asleep[index], len(blocks[index])))
        main = blocks[longest]
        entry: dict[str, Any] = {
            "night_to": night.isoformat(),
            "from": _local(min(start for _, start, _ in main)),
            "to": _local(max(end for _, _, end in main)),
            "source": source,
        }
        if asleep[longest]:
            entry["asleep_min"] = asleep[longest]
        for stage in ("core", "deep", "rem", "awake", "in_bed"):
            spans = [(start, end) for name, start, end in main if name == stage]
            if spans:
                entry[f"{stage}_min"] = _minutes(spans)
        naps = sum(asleep) - asleep[longest]
        if naps:
            entry["naps_min"] = naps
        result.append(entry)
    return result


class ReadHealthTool(_Tool):
    _SPEC = ToolSpec(
        name=NAME,
        description=(
            "Read the user's workouts, activity, heart rate and sleep from the iPhone's Health app, "
            "which also holds what their Apple Watch recorded. kind activity: steps, distances, energy, "
            "exercise minutes, heart rate, rings (Apple Watch goals) and so on by day, week or month, with "
            "totals and averages; name the metrics you need. workouts: each workout with duration, "
            "distance, pace, energy and heart rate, latest first. sleep: each night with its stages. "
            "heart_rate: average, lowest and highest through a day or a workout (start and end may have "
            "a time). Dates are local, YYYY-MM-DD, end included; without them, the last 7 days. The user "
            "is asked the first time. Read only what the question needs, give the numbers as recorded, "
            "and do not diagnose."
        ),
        input_schema={
            "type": "object",
            "properties": {
                "kind": {"type": "string", "enum": list(KINDS)},
                "start": {"type": "string", "maxLength": 20},
                "end": {"type": "string", "maxLength": 20},
                "by": {"type": "string", "enum": ["day", "week", "month"]},
                "metrics": {
                    "type": "array",
                    "items": {"type": "string", "enum": list(METRICS)},
                    "maxItems": len(METRICS),
                },
                "limit": {"type": "integer", "minimum": 1, "maximum": 100},
            },
            "required": ["kind"],
            "additionalProperties": False,
        },
        side_effect="none",
        capability=Capability.MEMORY_READ,
        sensitive_result=True,
    )

    async def execute(self, arguments: dict[str, Any]) -> str:
        kind = arguments.get("kind")
        if kind not in KINDS:
            raise ToolArgumentError(f"'kind' must be one of {', '.join(KINDS)}")
        today = _today()
        tomorrow = datetime.combine(today + timedelta(days=1), time())
        end = min(_moment(arguments.get("end"), "end", end=True) or tomorrow, tomorrow)
        start = _moment(arguments.get("start"), "start")
        if start is None:
            start = end - timedelta(days=1 if kind == "heart_rate" else 7)
        if start >= end:
            raise ToolArgumentError("'start' must be before 'end', and not in the future")
        days = (end - start).total_seconds() / 86400
        if days > _MAX_DAYS:
            raise ToolArgumentError(f"at most {_MAX_DAYS} days at a time")
        if kind == "activity":
            return json_result(await self._activity(arguments, start, end, today))
        if kind == "workouts":
            return json_result(await self._workouts(arguments, start, end))
        if kind == "sleep":
            return json_result(await self._sleep(start, end))
        return json_result(await self._heart_rate(start, end, days))

    async def _activity(self, arguments: dict[str, Any], start: datetime, end: datetime, today: date) -> dict[str, Any]:
        by = arguments.get("by") or "day"
        if by not in ("day", "week", "month"):
            raise ToolArgumentError("'by' must be day, week or month")
        asked = arguments.get("metrics") or [name for name in METRICS if name != "rings"]
        if not isinstance(asked, list) or any(name not in METRICS for name in asked):
            raise ToolArgumentError(f"'metrics' must be from {', '.join(METRICS)}")
        if by != "day":
            if asked == ["rings"]:
                raise ToolArgumentError("rings are by day")
            asked = [name for name in asked if name != "rings"]
        start = datetime.combine(start.date(), time())
        if by == "month":
            start = start.replace(day=1)
        length = {"day": 1, "week": 7, "month": 28}[by]
        if (end - start).days / length > _MAX_ROWS:
            raise ToolArgumentError(f"that is more than {_MAX_ROWS} rows; use by week or month, or a shorter period")
        answer = await _read({
            "kind": "activity", "from": _local(start), "to": _local(end), "by": by, "metrics": asked,
        })
        shaped = activity_summary(answer.get("rows") or [], by, today)
        result: dict[str, Any] = {"kind": "activity", "from": _local(start)[:10], "by": by, **shaped}
        if not shaped["rows"]:
            result["note"] = _NOTHING
            return result
        absent = [name for name in asked if not any(name in row for row in shaped["rows"])]
        if absent:
            result["no_records_of"] = absent
        return result

    async def _workouts(self, arguments: dict[str, Any], start: datetime, end: datetime) -> dict[str, Any]:
        limit = arguments.get("limit", 30)
        if type(limit) is not int or not 1 <= limit <= 100:
            raise ToolArgumentError("'limit' must be 1 to 100")
        answer = await _read({
            "kind": "workouts", "from": _local(start), "to": _local(end), "limit": limit,
        })
        workouts = workout_list(answer.get("workouts") or [])
        result: dict[str, Any] = {"kind": "workouts", "workouts": workouts}
        if answer.get("more"):
            result["note"] = "There are more; ask for an earlier end date to see them."
        elif not workouts:
            result["note"] = _NOTHING
        return result

    async def _sleep(self, start: datetime, end: datetime) -> dict[str, Any]:
        first, last = start.date(), (end - timedelta(minutes=1)).date()
        if (last - first).days >= _MAX_ROWS:
            raise ToolArgumentError(f"at most {_MAX_ROWS} nights at a time")
        answer = await _read({
            "kind": "sleep",
            "from": _local(datetime.combine(first, time()) - timedelta(hours=6)),
            "to": _local(datetime.combine(last, time()) + timedelta(hours=18)),
        })
        found = nights(answer.get("segments") or [], first, last)
        result: dict[str, Any] = {"kind": "sleep", "nights": found}
        slept = [night["asleep_min"] for night in found if "asleep_min" in night]
        if slept:
            result["average_asleep_min"] = round(sum(slept) / len(slept))
        if not found:
            result["note"] = _NOTHING
        return result

    async def _heart_rate(self, start: datetime, end: datetime, days: float) -> dict[str, Any]:
        if days > _HEART_RATE_DAYS:
            raise ToolArgumentError(f"at most {_HEART_RATE_DAYS} days of heart rate; for longer use kind activity")
        minutes = next((step for step in _MINUTE_STEPS if days * 1440 / step <= _MAX_ROWS), 120)
        answer = await _read({
            "kind": "heart_rate", "from": _local(start), "to": _local(end), "minutes": minutes,
        })
        rows = []
        for row in answer.get("rows") or []:
            found = row.get("heart_rate")
            if isinstance(found, dict):
                rows.append({"start": row.get("start"), **_clean(found)})
        result: dict[str, Any] = {"kind": "heart_rate", "minutes_per_row": minutes, "rows": rows}
        if rows:
            result["lowest"] = min(row["min"] for row in rows)
            result["highest"] = max(row["max"] for row in rows)
        else:
            result["note"] = _NOTHING
        return result


def health_tools() -> dict[str, Any]:
    """read_health where the device has Health data (the iPhone, and iPads from iPadOS 17)."""
    try:
        _bridge("IosHealth")
    except Exception:
        return {}
    return {NAME: ReadHealthTool}

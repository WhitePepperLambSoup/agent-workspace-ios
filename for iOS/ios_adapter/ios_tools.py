"""Tools only the iOS app has, in place of what Android does directly.

- run_shortcut runs one of the user's shortcuts (Shortcuts app) and returns its text output:
  volume, Focus, Wi-Fi, Bluetooth, Home accessories and other apps' actions are out of an iOS
  app's reach, but a shortcut the user made can do them (App/Native/Shortcuts.swift). Asks for
  approval each time, since a shortcut can do anything the user allowed it.
- list_alarms and cancel_alarm manage the alarms and timers set_alarm and set_timer made on
  iOS 26, which are system alarms the Clock app does not list (App/Native/SystemAlarms.swift).

They join the personal tools (adjustments._adjust_personal_tools).
"""

from __future__ import annotations

import asyncio
import json
from typing import Any

from agent_workspace.core.models import Capability, ToolSpec
from agent_workspace.tools.base import ToolArgumentError, ToolError, json_result

_classes: dict[str, Any] = {}


def _bridge(name: str) -> Any:
    if name not in _classes:
        from java import jclass  # type: ignore[import-not-found]

        _classes[name] = jclass(f"com.agentworkspace.ios.{name}")
    return _classes[name]


async def _call(bridge: str, method: str, request: dict[str, Any] | None = None) -> dict[str, Any]:
    target = getattr(_bridge(bridge), method)
    try:
        args = () if request is None else (json.dumps(request),)
        raw = await asyncio.to_thread(target, *args)
        result = json.loads(str(raw))
    except Exception as exc:
        raise ToolError(f"the phone could not do that: {exc}") from None
    if not isinstance(result, dict):
        raise ToolError("the phone returned an invalid result")
    if result.get("ok") is not True:
        raise ToolError(str(result.get("error") or "the phone refused the request"))
    result.pop("ok", None)
    return result


class _Tool:
    _SPEC: ToolSpec
    hard_cancellable = False

    @property
    def spec(self) -> ToolSpec:
        return self._SPEC

    async def execute_with_context(self, arguments: dict[str, Any], _context: Any) -> str:
        return await self.execute(arguments)

    async def execute(self, arguments: dict[str, Any]) -> str:  # pragma: no cover - overridden
        raise NotImplementedError


class RunShortcutTool(_Tool):
    _SPEC = ToolSpec(
        name="run_shortcut",
        description=(
            "Run one of the user's shortcuts from the Shortcuts app by its exact name, optionally "
            "with text input, and get its text output. Use it for what iOS does not let apps do "
            "directly, when the user has a shortcut for it: volume, Focus or Do Not Disturb, "
            "Wi-Fi, Bluetooth, Low Power Mode, Home accessories, another app's actions. Ask the "
            "user for the name if you do not know it; if there is no such shortcut, tell them "
            "which actions to put in one (for example Set Volume, Set Focus, Set Wi-Fi). The "
            "Shortcuts app opens while it runs and then this app comes back; it works only while "
            "this app is on screen."
        ),
        input_schema={
            "type": "object",
            "properties": {
                "name": {"type": "string", "minLength": 1, "maxLength": 120},
                "input": {"type": "string", "maxLength": 4000},
                "timeout_seconds": {"type": "integer", "minimum": 10, "maximum": 600},
            },
            "required": ["name"],
            "additionalProperties": False,
        },
        side_effect="external",
        capability=Capability.PROCESS_EXECUTE,
    )

    async def execute(self, arguments: dict[str, Any]) -> str:
        name = str(arguments.get("name") or "").strip()
        if not name:
            raise ToolArgumentError("'name' must be the shortcut's name")
        request: dict[str, Any] = {"name": name, "input": str(arguments.get("input") or "")}
        if arguments.get("timeout_seconds") is not None:
            request["timeout_seconds"] = int(arguments["timeout_seconds"])
        result = await _call("IosShortcuts", "run", request)
        return json_result({"shortcut": name, "output": result.get("output", "")})


class ListAlarmsTool(_Tool):
    _SPEC = ToolSpec(
        name="list_alarms",
        description=(
            "List the alarms and timers you set on this iPhone that have not rung yet or repeat: "
            "id, title, kind (alarm or timer), time (HH:MM) and days (1 = Sunday … 7 = Saturday) "
            "or the timer's end (Unix seconds). They are system alarms the Clock app does not show."
        ),
        input_schema={"type": "object", "properties": {}, "additionalProperties": False},
        side_effect="none",
        capability=Capability.MEMORY_READ,
    )

    async def execute(self, arguments: dict[str, Any]) -> str:
        return json_result(await _call("IosAlarms", "list"))


class CancelAlarmTool(_Tool):
    _SPEC = ToolSpec(
        name="cancel_alarm",
        description="Remove an alarm or timer you set, by its id from list_alarms.",
        input_schema={
            "type": "object",
            "properties": {"id": {"type": "string", "minLength": 1, "maxLength": 64}},
            "required": ["id"],
            "additionalProperties": False,
        },
        # Like setting one: the user asked for it and sees the result in the chat.
        side_effect="session_state",
        capability=Capability.PROCESS_EXECUTE,
    )

    async def execute(self, arguments: dict[str, Any]) -> str:
        alarm_id = str(arguments.get("id") or "").strip()
        if not alarm_id:
            raise ToolArgumentError("'id' must be an id from list_alarms")
        result = await _call("IosAlarms", "cancel", {"id": alarm_id})
        return json_result({"removed": result["id"]})


def ios_tools() -> dict[str, Any]:
    """The tools the running app backs: run_shortcut always, the alarm tools on iOS 26."""
    tools: dict[str, Any] = {}
    try:
        _bridge("IosShortcuts")
        tools["run_shortcut"] = RunShortcutTool
    except Exception:
        pass
    try:
        if bool(_bridge("IosAlarms").available()):
            tools["list_alarms"] = ListAlarmsTool
            tools["cancel_alarm"] = CancelAlarmTool
    except Exception:
        pass
    return tools

"""Tools only the iOS app has, in place of what Android does directly.

- run_shortcut runs one of the user's shortcuts (Shortcuts app) and returns its text output:
  volume, Focus, Wi-Fi, Bluetooth, Home accessories and other apps' actions are out of an iOS
  app's reach, but a shortcut the user made can do them (App/Native/Shortcuts.swift). Asks for
  approval each time, since a shortcut can do anything the user allowed it.
- list_alarms and cancel_alarm manage the alarms and timers set_alarm and set_timer made on
  iOS 26, which are system alarms the Clock app does not list (App/Native/SystemAlarms.swift).
- list_reminders, add_reminder and complete_reminder use the Reminders app's lists
  (App/Native/PhoneReminders.swift).
- translate_text is Apple's offline translation on iOS 26 (App/Native/PhoneTranslation.swift).
- read_health reads workouts, activity, heart rate and sleep (health.py).

They join the personal tools (adjustments._adjust_personal_tools). read_image_text, which reads a
workspace picture's text, QR codes and barcodes on the phone (App/Native/PhoneVision.swift), is a
workspace tool: add_workspace_tools puts it in the registry next to run_python.
"""

from __future__ import annotations

import asyncio
import json
import re
from pathlib import Path
from typing import Any

from agent_workspace.core.models import Capability, ToolSpec
from agent_workspace.tools.base import ToolArgumentError, ToolError, json_result
from agent_workspace.tools.paths import StrPath, WorkspacePaths, is_sensitive_workspace_path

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


_DUE = re.compile(r"^\d{4}-\d{2}-\d{2}([T ]\d{1,2}:\d{2})?$")


class ListRemindersTool(_Tool):
    _SPEC = ToolSpec(
        name="list_reminders",
        description=(
            "List reminders from the iPhone's Reminders app: id, title, list, due (local "
            "YYYY-MM-DD or YYYY-MM-DDTHH:MM), notes, priority, completed. Open ones only unless "
            "include_completed; list limits it to one Reminders list. Also returns the names of "
            "all lists. The first use asks the user for access."
        ),
        input_schema={
            "type": "object",
            "properties": {
                "list": {"type": "string", "maxLength": 120},
                "include_completed": {"type": "boolean"},
            },
            "additionalProperties": False,
        },
        side_effect="none",
        capability=Capability.MEMORY_READ,
        sensitive_result=True,
    )

    async def execute(self, arguments: dict[str, Any]) -> str:
        request: dict[str, Any] = {"include_completed": bool(arguments.get("include_completed"))}
        name = str(arguments.get("list") or "").strip()
        if name:
            request["list"] = name
        return json_result(await _call("IosReminders", "list", request))


class AddReminderTool(_Tool):
    _SPEC = ToolSpec(
        name="add_reminder",
        description=(
            "Add a reminder to the iPhone's Reminders app, where the user sees it on all their "
            "Apple devices. due is local time as YYYY-MM-DD, or YYYY-MM-DDTHH:MM to also be "
            "alerted then; list is a Reminders list name (default: the user's default list). "
            "For an alarm that rings, use set_alarm instead."
        ),
        input_schema={
            "type": "object",
            "properties": {
                "title": {"type": "string", "minLength": 1, "maxLength": 500},
                "notes": {"type": "string", "maxLength": 4000},
                "due": {"type": "string", "maxLength": 20},
                "list": {"type": "string", "maxLength": 120},
                "priority": {"type": "string", "enum": ["high", "medium", "low"]},
            },
            "required": ["title"],
            "additionalProperties": False,
        },
        # Like add_calendar_event: approved each time so the user sees it first.
        side_effect="process",
        capability=Capability.PROCESS_EXECUTE,
    )

    async def execute(self, arguments: dict[str, Any]) -> str:
        title = str(arguments.get("title") or "").strip()
        if not title:
            raise ToolArgumentError("'title' must say what to be reminded of")
        request: dict[str, Any] = {"title": title}
        due = str(arguments.get("due") or "").strip()
        if due:
            if not _DUE.match(due):
                raise ToolArgumentError("'due' must be YYYY-MM-DD or YYYY-MM-DDTHH:MM (local time)")
            request["due"] = due.replace(" ", "T")
        for key in ("notes", "list", "priority"):
            value = str(arguments.get(key) or "").strip()
            if value:
                request[key] = value
        return json_result(await _call("IosReminders", "add", request))


class CompleteReminderTool(_Tool):
    _SPEC = ToolSpec(
        name="complete_reminder",
        description=(
            "Mark a reminder done by its id from list_reminders, or open again with completed "
            "false."
        ),
        input_schema={
            "type": "object",
            "properties": {
                "id": {"type": "string", "minLength": 1, "maxLength": 200},
                "completed": {"type": "boolean"},
            },
            "required": ["id"],
            "additionalProperties": False,
        },
        side_effect="session_state",
        capability=Capability.PROCESS_EXECUTE,
    )

    async def execute(self, arguments: dict[str, Any]) -> str:
        reminder_id = str(arguments.get("id") or "").strip()
        if not reminder_id:
            raise ToolArgumentError("'id' must be an id from list_reminders")
        completed = arguments.get("completed", True)
        request = {"id": reminder_id, "completed": completed is not False}
        return json_result(await _call("IosReminders", "complete", request))


class TranslateTextTool(_Tool):
    _SPEC = ToolSpec(
        name="translate_text",
        description=(
            "Translate text with the iPhone's own offline translation (iOS 26), nothing uploaded: "
            "for long text or when the user wants it kept on the phone. target and source are "
            "language codes such as zh-Hans, zh-Hant, en, ja, ko, fr, de, es (source is detected "
            "when left out). Works for languages the user downloaded in Settings > Apps > "
            "Translate; otherwise it says which to download. Up to 20000 characters a call."
        ),
        input_schema={
            "type": "object",
            "properties": {
                "text": {"type": "string", "minLength": 1, "maxLength": 20000},
                "target": {"type": "string", "minLength": 2, "maxLength": 16},
                "source": {"type": "string", "maxLength": 16},
            },
            "required": ["text", "target"],
            "additionalProperties": False,
        },
        side_effect="none",
        capability=Capability.MEMORY_READ,
    )

    async def execute(self, arguments: dict[str, Any]) -> str:
        text = str(arguments.get("text") or "")
        if not text.strip():
            raise ToolArgumentError("'text' must be the text to translate")
        target = str(arguments.get("target") or "").strip()
        if not re.fullmatch(r"[A-Za-z]{2,3}([-_][A-Za-z0-9]{2,8})*", target):
            raise ToolArgumentError("'target' must be a language code such as en or zh-Hans")
        request: dict[str, Any] = {"text": text, "target": target}
        source = str(arguments.get("source") or "").strip()
        if source:
            request["source"] = source
        return json_result(await _call("IosTranslation", "translate", request))


IMAGE_SUFFIXES = frozenset(
    {".png", ".jpg", ".jpeg", ".heic", ".heif", ".gif", ".webp", ".bmp", ".tif", ".tiff"}
)
_MAX_TEXT = 60_000


class ReadImageTextTool:
    hard_cancellable = False
    _SPEC = ToolSpec(
        name="read_image_text",
        description=(
            "Read the text, QR codes and barcodes in a workspace picture (png, jpg, heic, webp, "
            "gif, tiff...) on the phone, without uploading it: screenshots, photos of signs, "
            "receipts, whiteboards, menus, business cards. Chinese, English, Japanese and Korean. "
            "Returns the text top to bottom, each line with its box (fractions of the picture "
            "from its top left) and confidence, and any codes found. Use it when you cannot see "
            "pictures yourself or need the exact characters. For PDFs use read_document."
        ),
        input_schema={
            "type": "object",
            "properties": {
                "path": {"type": "string", "minLength": 1, "maxLength": 1024},
                "languages": {
                    "type": "array",
                    "items": {"type": "string", "maxLength": 16},
                    "maxItems": 8,
                },
                "include_lines": {"type": "boolean"},
            },
            "required": ["path"],
            "additionalProperties": False,
        },
        side_effect="read",
        capability=Capability.WORKSPACE_READ,
        sensitive_result=True,
    )

    def __init__(self, workspace: WorkspacePaths | StrPath) -> None:
        self.paths = (
            workspace if isinstance(workspace, WorkspacePaths) else WorkspacePaths(workspace)
        )

    @property
    def spec(self) -> ToolSpec:
        return self._SPEC

    async def execute_with_context(self, arguments: dict[str, Any], _context: Any) -> str:
        return await self.execute(arguments)

    async def execute(self, arguments: dict[str, Any]) -> str:
        raw = arguments.get("path")
        if not isinstance(raw, str) or not raw.strip():
            raise ToolArgumentError("'path' must be a picture in the workspace")
        path = self.paths.resolve(raw)
        relative = self.paths.relative(path)
        if is_sensitive_workspace_path(relative):
            raise ToolError("sensitive files cannot be read")
        if not Path(path).is_file():
            raise ToolError(f"not a file: {relative}")
        if Path(path).suffix.lower() not in IMAGE_SUFFIXES:
            hint = "; for PDFs use read_document" if Path(path).suffix.lower() == ".pdf" else ""
            raise ToolError(f"{relative} is not a picture this tool reads{hint}")
        request: dict[str, Any] = {"path": str(path)}
        languages = arguments.get("languages")
        if isinstance(languages, list) and languages:
            request["languages"] = [str(item) for item in languages if str(item).strip()][:8]
        result = await _call("IosVision", "recognize", request)
        text = str(result.get("text") or "")
        shaped: dict[str, Any] = {
            "path": relative,
            "text": text[:_MAX_TEXT],
            "barcodes": result.get("barcodes") or [],
            "size": [result.get("width"), result.get("height")],
        }
        if len(text) > _MAX_TEXT or result.get("truncated"):
            shaped["truncated"] = True
        if arguments.get("include_lines"):
            shaped["lines"] = (result.get("lines") or [])[:400]
        if not text and not shaped["barcodes"]:
            shaped["note"] = "no text or codes were found in this picture"
        return json_result(shaped)


def add_workspace_tools(registry: Any) -> None:
    """Offers read_image_text in the registry the capabilities just configured (adjustments)."""
    tools = getattr(registry, "_tools", None)
    workspace = getattr(registry, "_android_workspace", None)
    if not isinstance(tools, dict) or not workspace:
        return
    try:
        _bridge("IosVision")
        tools["read_image_text"] = ReadImageTextTool(workspace)
    except Exception:
        tools.pop("read_image_text", None)


def ios_tools() -> dict[str, Any]:
    """The tools the running app backs: run_shortcut and reminders always, alarms on iOS 26."""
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
    try:
        _bridge("IosReminders")
        tools["list_reminders"] = ListRemindersTool
        tools["add_reminder"] = AddReminderTool
        tools["complete_reminder"] = CompleteReminderTool
    except Exception:
        pass
    try:
        _bridge("IosTranslation")  # registered on iOS 26 and later only
        tools["translate_text"] = TranslateTextTool
    except Exception:
        pass
    from .health import health_tools

    tools.update(health_tools())
    return tools

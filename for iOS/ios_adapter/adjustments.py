"""Where the shared engine says or does something that is true only on Android.

The engine is the Android app's (``for Android``), unchanged. A few of its modules describe the
platform to the model (an Android app, Android's shell, a toolchain the user can install) or
register tools that only Android can back (operating other apps through accessibility). On iOS
those parts are adjusted as each module loads: ``install()`` runs before any engine module is
imported, and each adjustment is applied right after its module's own code has run.
"""

from __future__ import annotations

import asyncio
import base64
import contextlib
import dataclasses
import importlib.abc
import importlib.machinery
import json
import os
import posixpath
import sys
from collections.abc import Callable
from pathlib import Path
from types import ModuleType
from typing import Any, BinaryIO

from ios_adapter import ai_consent, background, cloud_sync, container_move, larger_models

# Android's accessibility tools: iOS does not let an app read or operate other apps.
ANDROID_SCREEN_TOOLS = ("android_observe", "android_action", "android_verify", "android_screenshot")
# Tools with nothing to work on here: notes about operating other apps, and the programs
# start_service would have started (it is listed with the iOS reason).
_IDLE_TOOLS = ("app_note", "list_services", "service_logs", "stop_service")

# Sentences of the Android system prompt and what iOS says instead (mobile_runtime_controller).
_PROMPT_CHANGES = (
    (
        "This runtime is embedded in an Android app.",
        "This runtime is embedded in an iOS app on an iPhone or iPad.",
    ),
    (
        "Do not assume Windows cmd, PowerShell, desktop binaries, or a separately installed Termux "
        "environment are available.",
        "There is no shell: iOS apps cannot start other processes, so there are no commands or "
        "system package installs. Python code runs in a sandbox with run_python when it is in the "
        "tool list.",
    ),
    (
        "embedded document parsing works without a Python executable in the shell. ",
        "embedded document parsing works on the device. ",
    ),
    (
        "When advertised, Android read_document automatically uses on-device OCR for scanned or "
        "unmapped PDFs; use next_page",
        "When advertised, read_document automatically uses on-device text recognition for scanned "
        "or unmapped PDFs; use next_page",
    ),
    (" or keep inspecting raw PDF bytes in the shell when", " or inspect raw PDF bytes when"),
)

# Lines of the environment section and what iOS says instead (mobile_environment).
_ENVIRONMENT_CHANGES = (
    (
        "- No Python, Git or Node executable is installed (the app's own Python is not available to "
        "commands). The user can add them under Device & tools → Developer toolchain.",
        "- There is no shell and no way to run programs, scripts or package installs: iOS apps "
        "cannot start other processes.",
    ),
    ("- Not on this phone:", "- Not on this device:"),
    ("; the user can add it to the home screen from the file", ""),
)

# With run_python (python_tool.py) in the tool list, in place of the lines above that say no code
# runs here.
_PYTHON_CHANGES = (
    (
        "- There is no shell and no way to run programs, scripts or package installs: iOS apps "
        "cannot start other processes.",
        "- There is no shell: iOS apps cannot start other processes, so there are no commands, Git "
        "or system package installs. Python 3 runs with run_python in a sandbox on the device: "
        "numpy and matplotlib are ready, other packages load when imported (pandas, scipy, "
        "scikit-learn, sympy, pillow and more; the first use downloads them once), pure-Python "
        "PyPI packages through its packages list. The code reaches the network only at the hosts "
        "its network_hosts lists, which the user approves with the run, and cannot start "
        "processes. In matplotlib charts Chinese, Japanese and Korean text shows without setting a "
        "font (do not set SimHei or Microsoft YaHei); for Pillow use "
        "/usr/share/fonts/truetype/droid/DroidSansFallbackFull.ttf.",
    ),
    (
        "a chart or diagram → an HTML file with inline SVG (or a ```mermaid block in the reply)",
        "a chart from data → run_python with matplotlib, saved with plt.savefig as a PNG in the "
        "workspace; a diagram → an HTML file with inline SVG (or a ```mermaid block in the reply)",
    ),
    ("editing pictures → not possible here", "editing pictures → run_python with Pillow"),
)

_missed: list[str] = []


def _replace_all(text: str, changes: tuple[tuple[str, str], ...], where: str) -> str:
    for old, new in changes:
        if old in text:
            text = text.replace(old, new)
        elif where not in _missed:
            # The Android wording changed; the rest still applies. Reported in the start-up log.
            _missed.append(where)
    return text


def _adjust_runtime_controller(module: ModuleType) -> None:
    suffix = getattr(module, "_ANDROID_SYSTEM_SUFFIX", None)
    if isinstance(suffix, str):
        module._ANDROID_SYSTEM_SUFFIX = _replace_all(suffix, _PROMPT_CHANGES, "system prompt")


def _adjust_environment(module: ModuleType) -> None:
    original = module.environment_section

    def environment_section(registry: Any | None) -> str:
        text = _replace_all(original(registry), _ENVIRONMENT_CHANGES, "environment section")
        tools = getattr(registry, "_tools", None) if registry is not None else None
        if isinstance(tools, dict) and "run_python" in tools:
            text = _replace_all(text, _PYTHON_CHANGES, "environment section (Python)")
        return text

    environment_section.__doc__ = original.__doc__
    module.environment_section = environment_section


def _adjust_android_system(module: ModuleType) -> None:
    def register_android_system_tools(registry: Any, bridge: Any | None = None) -> dict[str, Any]:
        """iOS: the screen tools are neither offered nor listed as waiting for a setting."""
        tools = getattr(registry, "_tools", None)
        if isinstance(tools, dict):
            for name in ANDROID_SCREEN_TOOLS:
                tools.pop(name, None)
        unavailable = dict(getattr(registry, "_android_unavailable", {}) or {})
        for name in ANDROID_SCREEN_TOOLS:
            unavailable.pop(name, None)
        registry._android_unavailable = unavailable
        return {
            "available": False,
            "enabled": False,
            "connected": False,
            "screenshot_supported": False,
            "reason": "iOS does not let apps operate other apps",
        }

    module.register_android_system_tools = register_android_system_tools

    def get_android_system_status(bridge: Any | None = None) -> dict[str, Any]:
        """iOS: nothing to connect, so no Android reason for the 设备与工具 page to show; the
        phone's memory, which the page and the hardware summary read."""
        status: dict[str, Any] = {
            "available": False,
            "enabled": False,
            "connected": False,
            "screenshot_supported": False,
            "reason": "",
        }
        memory = _physical_memory()
        if memory:
            status["memory_total_bytes"] = memory
        return status

    module.get_android_system_status = get_android_system_status


def _physical_memory() -> int | None:
    import os

    try:
        return int(os.sysconf("SC_PAGE_SIZE")) * int(os.sysconf("SC_PHYS_PAGES"))
    except (AttributeError, OSError, ValueError):
        return None


_ALARM_NOTE = (
    "This iPhone shows a notification with a sound at that time (silent mode or a Focus can quiet "
    "it): iOS before 26 does not let apps set real alarms. Tell the user."
)
_ALARMS_OFF_NOTE = (
    "Alarms are turned off for this app (iOS Settings → Agent Workspace → Alarms), so the phone "
    "shows a notification with a sound at that time instead, which silent mode or a Focus can "
    "quiet. Tell the user, and how to turn alarms on."
)
_SYSTEM_ALARM_NOTE = (
    "It is a system alarm: it rings in silent mode and fills the Lock Screen, like the Clock app's, "
    "but the Clock app does not list it. list_alarms shows it and cancel_alarm removes it."
)


def _adjust_clock_calendar(module: ModuleType) -> None:
    """Alarms and timers are system alarms on iOS 26 and notifications before (App/Native/ClockCalendar.swift)."""
    original = module._delivery

    def _delivery(summary: dict[str, Any], result: dict[str, Any]) -> dict[str, Any]:
        delivered = result.get("delivered")
        if delivered == "system_alarm":
            summary["delivered"] = "system_alarm"
            summary["id"] = result.get("id")
            summary["note"] = _SYSTEM_ALARM_NOTE
            return summary
        if delivered == "notification_at_time":
            summary["delivered"] = "notification_at_time"
            summary["note"] = _ALARMS_OFF_NOTE if result.get("alarms_off") else _ALARM_NOTE
            return summary
        return original(summary, result)

    module._delivery = _delivery
    descriptions = {
        "SetAlarmTool": (
            "Set an alarm. On iOS 26 and later it is a system alarm that rings in silent mode "
            "(not listed in the Clock app: list_alarms and cancel_alarm manage it); on older iOS, "
            "or when alarms are off for this app, it is a notification with a sound. Give time as HH:MM "
            "(24-hour) for a time of day, or in_minutes for an alarm that many minutes from now. "
            "days repeats it on those weekdays. For a countdown use set_timer instead."
        ),
        "SetTimerTool": (
            "Start a countdown. On iOS 26 and later it ends with a system alarm (list_alarms "
            "and cancel_alarm manage it); before that with a notification and a sound, since apps "
            "cannot start the Clock app's timer."
        ),
    }
    for name, description in descriptions.items():
        _describe(module, name, description)

def _describe(module: ModuleType, tool_name: str, description: str) -> None:
    tool = getattr(module, tool_name, None)
    spec = getattr(tool, "_SPEC", None)
    if spec is not None:
        tool._SPEC = dataclasses.replace(spec, description=description)


def _adjust_speech(module: ModuleType) -> None:
    """speak_text uses the system voices (App/Native/TextToSpeech.swift)."""
    _describe(module, "AndroidSpeakTool", "Read bounded text aloud with the iPhone's system voice.")


def _adjust_speech_tools(module: ModuleType) -> None:
    """transcribe_audio is Apple's on-device recognition (App/Native/AudioTranscriber.swift)."""
    module.AUDIO_SUFFIXES = frozenset({".m4a", ".aac", ".mp3", ".wav", ".flac", ".caf", ".aiff", ".mp4", ".mov"})
    module._MODEL_HELP = (
        "This iPhone has no on-device speech model for its language; the audio is never uploaded, "
        "so it cannot be transcribed here."
    )
    _describe(
        module,
        "TranscribeAudioTool",
        "Transcribe speech in a workspace audio or video file (m4a, aac, mp3, wav, flac, caf, mp4, "
        "mov) to text with the iPhone's on-device speech recognition, in the language chosen for voice "
        "input (the app's language unless the user picked another); the "
        "audio is not uploaded. Returns the text and timed segments. For long recordings it covers "
        "max_seconds per call; continue from next_start_seconds when complete is false.",
    )


def _adjust_personal_tools(module: ModuleType) -> None:
    """What iOS lets an app read and change (App/Native/PersonalInfo.swift, SystemSettings.swift).

    recent_notifications is dropped: iOS gives no app other apps' notifications to keep.
    """
    original = module.personal_tools

    def personal_tools() -> dict[str, Any]:
        from .ios_tools import ios_tools

        tools = dict(original())
        tools.pop("recent_notifications", None)
        # run_shortcut in place of the switches iOS keeps from apps; the alarm list for iOS 26.
        tools.update(ios_tools())
        return tools

    module.personal_tools = personal_tools
    _describe(
        module,
        "SystemStatusTool",
        "Read the phone's state: battery (percent, charging, Low Power Mode, how hot it runs), "
        "media volume and screen brightness (percent), and whether other audio is playing. iOS "
        "does not tell apps whether Wi-Fi, Bluetooth or a Focus is on.",
    )
    settings = getattr(module, "SystemSettingsTool", None)
    if settings is not None:
        settings._SPEC = dataclasses.replace(
            settings._SPEC,
            description=(
                "Set the screen brightness (action brightness, percent). iOS does not let apps change "
                "volume, Do Not Disturb, Wi-Fi or Bluetooth, or control another app's playback: for "
                "those use run_shortcut with a shortcut the user has for it, or tell the user to use "
                "Control Center."
            ),
            input_schema={
                "type": "object",
                "properties": {
                    "action": {"type": "string", "enum": ["brightness"]},
                    "percent": {"type": "integer", "minimum": 0, "maximum": 100},
                },
                "required": ["action", "percent"],
                "additionalProperties": False,
            },
        )
    _describe(
        module,
        "CurrentLocationTool",
        "Where the phone is now: latitude, longitude, accuracy and, when available, the street "
        "address (asks the user the first time). For directions or places nearby, give the user an "
        "Apple Maps link such as https://maps.apple.com/?q=<place>&sll=<lat>,<lon>.",
    )
    _describe(
        module,
        "ComposeSmsTool",
        "Open a text message to these numbers in a Messages sheet with the text filled in. It is not "
        "sent: the user reads it and taps send. Use find_contacts for a number.",
    )


def _adjust_semantic(module: ModuleType) -> None:
    """Knowledge-base vectors cross the iOS bridge as base64: its arguments and answers are JSON,
    which has no bytes (App/Native/LocalModels.swift: embedBase64, similaritiesBase64)."""
    engine_class = getattr(module, "_Engine", None)
    if engine_class is None:
        _missed.append("semantic engine")
        return

    def embed(self: Any, texts: list[str]) -> list[bytes]:
        size = module.DIMENSIONS
        raw = self.bridge().embedBase64(module.MODEL_ID, json.dumps(texts, ensure_ascii=False), size)
        data = base64.b64decode(str(raw))
        return [data[index:index + size] for index in range(0, len(data), size)]

    def similarities(self: Any, query: bytes, matrix: bytes) -> list[float]:
        scores = self.bridge().similaritiesBase64(
            base64.b64encode(bytes(query)).decode("ascii"),
            base64.b64encode(bytes(matrix)).decode("ascii"),
            module.DIMENSIONS,
        )
        return [float(score) for score in scores]

    engine_class.embed = embed
    engine_class.similarities = similarities


_NO_PROCESSES = "iOS apps cannot start other processes"


def computer_hint() -> str:
    """What a refused command or tool adds when a paired computer can take the conversation: the
    model may suggest handing the task over (the page shows a Continue on computer button on the
    tool's card, mobile_away). Empty without such a computer."""
    link_module = sys.modules.get("mobile_link")
    link = link_module.current() if link_module is not None else None
    if link is None:
        return ""
    try:
        names = [
            str(host.get("name") or "")
            for host in link.computers_for_tasks()
            if "conversations" in (host.get("features") or ())
        ]
    except Exception:
        return ""
    if not names:
        return ""
    return (
        f" A paired computer can do it: {', '.join(name for name in names if name) or 'paired'}."
        " You may suggest that the user hands the task over with the Continue on computer button"
        " on this step (the conversation goes on there and the result comes back here); do not"
        " hand it over yourself."
    )


def _adjust_runner(module: ModuleType) -> None:
    """A tool iOS does not have (a command, git) was called anyway: the model is told why instead of
    "Unknown tool", and that a paired computer could do it (computer_hint)."""
    original = module._tool_message
    if getattr(original, "_ios_unknown", False):
        return

    def _tool_message(call: Any, content: str, **options: Any) -> Any:
        name = str(getattr(call, "name", "") or "")
        if (
            content == f"Unknown tool: {name}"
            and (name in _PROCESS_TOOLS or name.startswith("git_"))
            and os.environ.get("AGENT_WORKSPACE_MOBILE_OS") == "ios"
        ):
            content = (
                f"{name} is not available: {_NO_PROCESSES}, so commands, scripts and git do "
                "not run on this device." + computer_hint()
            )
        return original(call, content, **options)

    _tool_message._ios_unknown = True  # type: ignore[attr-defined]
    module._tool_message = _tool_message


def _adjust_command_guard(module: ModuleType) -> None:
    """There is nothing to guard: no command can start on iOS. Android probes the guard and, while
    it is off, tells the user to restart the app and the model to try again in a few minutes; here
    the state stays "unknown" (the page shows no guard row or warning) and a command is refused at
    once with the reason."""
    state = {"state": "unknown", "reason": _NO_PROCESSES}

    def status() -> dict[str, Any]:
        return dict(state)

    def known() -> dict[str, Any]:
        return dict(state)

    def guard(argv: list[str], cwd: Any, workspace: Any | None = None) -> None:
        if not argv:
            return None
        raise module.ToolError(
            f"This command was not run: {_NO_PROCESSES}, so there are no commands, scripts or "
            "package installs on this device. Do the task with the other tools, or tell the user "
            "it needs a computer." + computer_hint()
        )

    module.status = status
    module.known = known
    module.guard = guard


# Tools that start programs (and the git_* family, which runs git): none can work on iOS.
_PROCESS_TOOLS = frozenset({
    "run_terminal", "run_process", "start_service", "preview_process", "discover_executables",
    "start_background_job", "background_job_status", "background_job_logs", "stop_background_job",
    "lsp_diagnostics", "run_diagnostics", "run_sandbox", "sandbox_status",
    "apply_sandbox_change", "inspect_sandbox_change", "review_sandbox_change",
    "sandbox_change_status", "list_sandbox_changesets",
})


def _adjust_capabilities(module: ModuleType) -> None:
    """The tools above are left out with the iOS reason (the 设备与工具 list shows it) instead of
    Android's ("Android shell /system/bin/sh is unavailable", "Git is not installed in the APK");
    discover_executables, which Android keeps, would only ever find nothing."""
    original = module._tool_reason

    def _tool_reason(name: str, executables: dict[str, dict[str, str]]) -> str | None:
        if name in _PROCESS_TOOLS or name.startswith("git_"):
            return _NO_PROCESSES
        return original(name, executables)

    module._tool_reason = _tool_reason
    configure = module.configure_android_registry

    def configure_android_registry(registry: Any, workspace: Any | None = None) -> dict[str, Any]:
        """Android's tools, then run_python, the sandbox iOS has in place of commands, and
        read_image_text."""
        result = configure(registry, workspace)
        tools = getattr(registry, "_tools", None)
        if isinstance(tools, dict):
            for name in _IDLE_TOOLS:
                tools.pop(name, None)
        from .ios_tools import add_workspace_tools
        from .python_tool import add_python_tool

        add_python_tool(registry)
        add_workspace_tools(registry)
        if isinstance(result, dict):
            result["unavailable"] = dict(getattr(registry, "_android_unavailable", {}) or {})
        return result

    module.configure_android_registry = configure_android_registry


def open_checked_in_sandbox(
    path: Any, refuse_link: Callable[[OSError, str, str], None], system: Any = os
) -> BinaryIO:
    """``open_checked`` for iOS. The shared one opens every folder from ``/`` down without
    following links, so a folder swapped for a link after the path was checked is not read
    through. Apple's systems have no O_PATH, so a folder must be readable to be opened, and the iOS
    sandbox refuses ``/private/var`` and the folders below it down to the app's own container: no
    engine file could be read and the engine did not start ("Operation not permitted: 'var'").

    Here a folder the app may not open is passed by its whole path, and the walk goes on from the
    next folder that opens (the app's container, or a Files folder the user picked); from there
    each folder is opened without following links, as before. The folders passed are the system's,
    and no other process runs for an iOS app, so nothing can swap one of them.
    """
    flags = system.O_RDONLY | getattr(system, "O_DIRECTORY", 0) | system.O_NOFOLLOW
    flags |= getattr(system, "O_CLOEXEC", 0)
    text = posixpath.normpath(system.fspath(path))
    if not text.startswith("/"):
        text = posixpath.join(system.getcwd(), text)
    parts = ["/"] + [part for part in text.split("/") if part]
    folder: int | None = None
    try:
        for index in range(len(parts) - 1):
            whole = posixpath.join(*parts[: index + 1])
            try:
                if folder is None:
                    inner = system.open(whole, flags)
                else:
                    inner = system.open(parts[index], flags, dir_fd=folder)
            except PermissionError:
                if folder is not None:
                    system.close(folder)
                    folder = None
                continue
            except OSError as exc:
                refuse_link(exc, whole, text)
                raise
            if folder is not None:
                system.close(folder)
            folder = inner
        if folder is None:
            return open(text, "rb")  # the file's own folder cannot be opened
        try:
            # Non-blocking: a FIFO put in the file's place does not hang the reader.
            descriptor = system.open(
                parts[-1],
                system.O_RDONLY | system.O_NOFOLLOW | getattr(system, "O_CLOEXEC", 0)
                | getattr(system, "O_NONBLOCK", 0),
                dir_fd=folder,
            )
        except OSError as exc:
            refuse_link(exc, text, text)
            raise
    finally:
        if folder is not None:
            system.close(folder)
    return system.fdopen(descriptor, "rb")


def _adjust_paths(module: ModuleType) -> None:
    _translate_workspace_paths(module.WorkspacePaths)
    if os.name == "nt" or os.open not in os.supports_dir_fd:
        return  # these tests on Windows: no folder descriptors, the shared function stays
    refuse_link = module._refuse_link

    def open_checked(path: Any) -> BinaryIO:
        return open_checked_in_sandbox(path, refuse_link)

    open_checked.__doc__ = open_checked_in_sandbox.__doc__
    module.open_checked = open_checked


# An update may move the app's files to a new container (container_move): stored paths are moved
# before each engine start, and read in the current container where they enter the engine.


def _wrap_once(owner: Any, name: str, make: Callable[[Any], Any]) -> None:
    original = getattr(owner, name)
    if getattr(original, "_ios_container_move", False):
        return
    wrapper = make(original)
    wrapper._ios_container_move = True
    wrapper.__wrapped__ = original
    wrapper.__doc__ = original.__doc__
    setattr(owner, name, wrapper)


def _translate_workspace_paths(cls: Any) -> None:
    """A workspace root, or an absolute path checked against one, in an earlier container."""

    def make_init(original: Any) -> Any:
        def __init__(self: Any, root: Any) -> None:
            original(self, container_move.current(root))

        return __init__

    def make_resolve(original: Any) -> Any:
        def resolve(self: Any, path: Any = ".") -> Any:
            return original(self, container_move.current(path))

        return resolve

    _wrap_once(cls, "__init__", make_init)
    _wrap_once(cls, "resolve", make_resolve)


def _adjust_session(module: ModuleType) -> None:
    """A conversation's folder, as every part of the engine reads it from storage."""

    def make(original: Any) -> Any:
        def __init__(self: Any, *args: Any, **kwargs: Any) -> None:
            original(self, *args, **kwargs)
            moved = container_move.current(self.workspace)
            if moved != self.workspace:
                self.workspace = moved

        return __init__

    _wrap_once(module.Session, "__init__", make)


def _adjust_workspaces(module: ModuleType) -> None:
    """The workspace list, read in the current container (the default first when two meet), and
    tasks going on after iOS ended the app."""
    background.adjust_workspaces(module)

    def make(original: Any) -> Any:
        def _decode(self: Any, document: object) -> None:
            original(self, document)
            kept: dict[str, Any] = {}
            taken: dict[str, str] = {}
            ordered = sorted(self._workspaces.values(), key=lambda item: not item.is_default)
            for item in ordered:
                path = container_move.current(item.path)
                key = os.path.normcase(path)
                if key in taken:
                    continue
                taken[key] = item.workspace_id
                kept[item.workspace_id] = dataclasses.replace(item, path=path)
            self._workspaces = {
                workspace_id: kept[workspace_id]
                for workspace_id in self._workspaces
                if workspace_id in kept
            }

        return _decode

    _wrap_once(module.MobileWorkspaceCatalog, "_decode", make)


def _adjust_entrypoint(module: ModuleType) -> None:
    """Before each engine start (after a restore from a backup is swapped in): stored paths."""

    def make(original: Any) -> Any:
        async def _run_mobile_web_server(*args: Any, **kwargs: Any) -> None:
            background.install(asyncio.get_running_loop())
            database = kwargs.get("database")
            if database is not None:
                move_container_paths(Path(database).resolve().parent.parent)
            return await original(*args, **kwargs)

        return _run_mobile_web_server

    _wrap_once(module, "_run_mobile_web_server", make)


def _adjust_local_provider(module: ModuleType) -> None:
    """Apple's on-device model next to the embedded Qwen one (apple_model)."""

    def make(original: Any) -> Any:
        def install_local_provider_factory() -> None:
            original()
            from ios_adapter import apple_model, health_access

            apple_model.install_factory()
            health_access.install_factory()

        return install_local_provider_factory

    _wrap_once(module, "install_local_provider_factory", make)
    larger_models.adjust_local_provider(module)


def move_container_paths(files_dir: Path) -> dict[str, Any] | None:
    """Runs container_move and notes what it did in the start-up log; never stops the start."""
    try:
        report = container_move.move_stored_paths(files_dir)
    except Exception as exc:
        report = {"moved": True, "failed": [f"{type(exc).__name__}: {exc}"[:300]]}
    if report and (report.get("rows") or report.get("files") or report.get("failed")):
        line = (
            "stored paths moved to the app's current folder "
            f"({report.get('rows', 0)} database rows, {report.get('files', 0)} files"
            + (f"; not done: {'; '.join(report['failed'][:3])}" if report.get("failed") else "")
            + ")"
        )
        embedded = sys.modules.get("mobile_embedded")
        log = getattr(embedded, "_startup_log", None)
        if callable(log):
            with contextlib.suppress(Exception):  # only the note is lost
                log(str(files_dir), line)
        print(f"[container] {line}", flush=True)
    return report


def _adjust_browser(module: ModuleType) -> None:
    """What the iOS app's browser can do beyond Android's (App/Native/AgentBrowser.swift)."""
    module.FEATURES = frozenset({"desktop", "zoom", "hand_over"})


def _adjust_office_pdf(module: ModuleType) -> None:
    """images_to_pdf takes every picture iOS reads, the camera's HEIC and screenshots (PNG) among
    them: it took JPEG only, and said the others are converted on Windows."""

    def convert(paths: list[Path], folder: Path) -> list[Path]:
        from java import jclass  # type: ignore[import-not-found]

        pictures = jclass("com.agentworkspace.ios.IosPictures")
        out = []
        for index, path in enumerate(paths):
            target = folder / f"{index}.jpg"
            if not pictures.toJpeg(str(path), str(target)):
                raise module.OfficeError(f"{path.name} is not a picture iOS can read")
            out.append(target)
        return out

    module.picture_converter = convert
    module.PICTURES = module.PICTURES | {".heic", ".heif", ".webp"}


def _adjust_skills(module: ModuleType) -> None:
    """The 技能 page lists the skills that work on an iPhone. The official pack also has some for
    Android only (they operate other apps): the agent was never offered them here, and the page
    showed them switched off. The published list has names without platforms, so those are
    recognised by the installed pack's."""
    store = module.SkillStore
    snapshot, with_installed = store.snapshot, store._with_installed

    def elsewhere(packs: Any) -> set[str]:
        return {
            str(skill.get("name"))
            for pack in packs or []
            for skill in pack.get("skills") or []
            if not module.runs_here(skill)
        }

    def _with_installed(self: Any, release: dict[str, Any]) -> dict[str, Any]:
        value = with_installed(self, release)
        names = elsewhere(pack for pack in self._index()["packs"] if pack["id"] == module.OFFICIAL_PACK_ID)
        value["skills"] = [item for item in value.get("skills") or [] if item.get("name") not in names]
        return value

    def skills_snapshot(self: Any) -> dict[str, Any]:
        value = snapshot(self)
        for pack in value["packs"]:
            pack["skills"] = [skill for skill in pack.get("skills") or [] if module.runs_here(skill)]
        return value

    store._with_installed = _with_installed
    store.snapshot = skills_snapshot


def _adjust_privacy_route(module: ModuleType) -> None:
    """Without a downloaded model, Apple's answers a message that stays on the phone or is sent with
    no network."""
    from ios_adapter import apple_model

    larger_models.adjust_privacy_route(module)
    apple_model.adjust_privacy_route(module)


def _adjust_task_queue(module: ModuleType) -> None:
    """Tasks queued to start later: iOS tells charging and Wi-Fi (Automation.swift TriggerEvents)
    but not whether the phone is idle, and the engine runs only while the app does or iOS gives it
    background time, so a queued task waits until then (the queue sheet says so)."""
    module.AVAILABLE = tuple(name for name in module.CONDITIONS if name != "idle")
    module.SUSPENDS = True


ADJUSTMENTS: dict[str, Callable[[ModuleType], None]] = {
    "agent_workspace.core.session": _adjust_session,
    "mobile_workspaces": _adjust_workspaces,
    "entrypoint": _adjust_entrypoint,
    "agent_workspace.tools.paths": _adjust_paths,
    "android_adapter.capabilities": _adjust_capabilities,
    "android_adapter.local_provider": _adjust_local_provider,
    "android_adapter.personal_tools": _adjust_personal_tools,
    "android_adapter.command_guard": _adjust_command_guard,
    "agent_workspace.application.runner": _adjust_runner,
    "mobile_runtime_controller": _adjust_runtime_controller,
    "mobile_environment": _adjust_environment,
    "android_adapter.android_system": _adjust_android_system,
    "android_adapter.clock_calendar": _adjust_clock_calendar,
    "android_adapter.speech": _adjust_speech,
    "android_adapter.speech_tools": _adjust_speech_tools,
    "mobile_semantic": _adjust_semantic,
    "mobile_skills": _adjust_skills,
    "mobile_privacy_route": _adjust_privacy_route,
    "mobile_task_queue": _adjust_task_queue,
    # Qwen3.5 4B and 9B and Gemma 4 E4B where the device has the memory (larger_models).
    "mobile_model_catalog": larger_models.adjust_catalog,
    "agent_workspace.office.pdf": _adjust_office_pdf,
    "android_adapter.browser": _adjust_browser,
    # Going on after iOS stopped the app for a while.
    "mobile_embedded": background.adjust_embedded,
    "mobile_gateway": lambda module: (background.adjust_gateway(module), cloud_sync.adjust_gateway(module)),
    "mobile_task_store": background.adjust_task_store,
    "agent_workspace.application.service": background.adjust_service,
    # Nothing goes to a cloud AI service before the user agreed to it (ai_consent).
    **{name: ai_consent.adjust_provider_module for name in ai_consent.PROVIDER_MODULES},
}


class _AdjustingLoader(importlib.abc.Loader):
    """Runs the module's own loader, then its iOS adjustment."""

    def __init__(self, loader: importlib.abc.Loader, adjust: Callable[[ModuleType], None]) -> None:
        self._loader = loader
        self._adjust = adjust

    def create_module(self, spec: importlib.machinery.ModuleSpec) -> ModuleType | None:
        return self._loader.create_module(spec)

    def exec_module(self, module: ModuleType) -> None:
        self._loader.exec_module(module)
        self._adjust(module)

    def __getattr__(self, name: str) -> Any:
        # get_data, get_resource_reader and the like: the original loader's.
        return getattr(self._loader, name)


class _AdjustingFinder(importlib.abc.MetaPathFinder):
    def find_spec(self, name: str, path: Any, target: ModuleType | None = None) -> Any:
        adjust = ADJUSTMENTS.get(name)
        if adjust is None:
            return None
        for finder in sys.meta_path:
            if finder is self or not hasattr(finder, "find_spec"):
                continue
            spec = finder.find_spec(name, path, target)
            if spec is not None:
                break
        else:
            return None
        if spec.loader is not None:
            spec.loader = _AdjustingLoader(spec.loader, adjust)
        return spec


def install() -> None:
    """Applies the adjustments to modules loaded from now on (and to any already loaded)."""
    if not any(isinstance(finder, _AdjustingFinder) for finder in sys.meta_path):
        sys.meta_path.insert(0, _AdjustingFinder())
    for name, adjust in ADJUSTMENTS.items():
        module = sys.modules.get(name)
        if module is not None:
            adjust(module)


def missed() -> list[str]:
    """Parts whose Android wording was not found (the engine changed since this was written)."""
    return list(_missed)

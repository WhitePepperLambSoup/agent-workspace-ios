"""run_python: Python code in the app's sandbox (App/Native/PythonSandbox.swift).

iOS lets an app start no other program, so Android's run_terminal and developer toolchain have no
counterpart. The app runs code in Pyodide (CPython compiled to WebAssembly) in a separate WebKit
process instead: away from the engine and its keys, and stopped with its process when it runs too
long. Workspace files go in before a run and what it writes comes back. It reaches no network unless
the run names its hosts (network_hosts): the user approves the run with them, and the app makes the
code's requests to those hosts only (App/Native/SandboxNetwork.swift).

The tool polls the app for output, which the user sees live as with run_terminal on Android.
"""

from __future__ import annotations

import asyncio
import contextlib
import json
import re
from typing import Any

from agent_workspace.core.models import Capability, ToolSpec
from agent_workspace.tools.base import ToolArgumentError, ToolError, json_result
from agent_workspace.tools.paths import WorkspacePathError, WorkspacePaths

MAX_TIMEOUT_SECONDS = 600
# Copying workspace files in and loading packages (fetched the first time) come before the code's
# own time; the sandbox page allows them 300 s.
_PREPARE_SECONDS = 330
_POLL_SECONDS = 0.15
_MAX_INPUT_CHARS = 1_000_000
_PACKAGE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._\-\[\]=<>!~, ]{0,99}$")
_MAX_HOSTS = 10
_HOST = re.compile(r"^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{0,62}$")
_LOCAL_SUFFIXES = (".localhost", ".local", ".internal", ".home.arpa")

_native_class: Any = None


def _native() -> Any:
    global _native_class
    if _native_class is None:
        from java import jclass  # type: ignore[import-not-found]

        _native_class = jclass("com.agentworkspace.ios.IosPython")
    return _native_class


def python_available() -> bool:
    try:
        return bool(_native().available())
    except Exception:
        return False


def _answer(raw: Any) -> dict[str, Any]:
    try:
        value = json.loads(str(raw))
    except (TypeError, ValueError):
        value = None
    if not isinstance(value, dict):
        raise ToolError("the app returned an invalid answer")
    if value.get("ok") is not True:
        raise ToolError(f"Python could not run: {value.get('error') or 'unknown error'}")
    return value


def _shape(result: dict[str, Any], timeout: int) -> dict[str, Any]:
    """The app's report as the model reads it."""
    if result.get("error") and result.get("exit_code") is None and not result.get("timed_out"):
        raise ToolError(f"Python could not run: {result['error']}")
    files = result.get("files") if isinstance(result.get("files"), dict) else {}
    packages = files.get("packages") if isinstance(files.get("packages"), dict) else {}
    shaped: dict[str, Any] = {
        "exit_code": result.get("exit_code"),
        "stdout": result.get("stdout") or "",
        "stderr": result.get("stderr") or "",
    }
    notes = []
    if result.get("timed_out"):
        shaped["timed_out"] = True
        notes.append(
            f"Stopped after {timeout} s. Files it wrote were not saved; give timeout_seconds more "
            "time or make the work smaller."
        )
    if result.get("stopped"):
        shaped["stopped"] = True
    for key, label in (("written", "files_written"), ("removed", "files_removed")):
        if files.get(key):
            shaped[label] = files[key]
    if files.get("not_saved"):
        shaped["files_not_saved"] = files["not_saved"]
        notes.append("Files over 32 MB (64 MB in all) are not copied back to the workspace.")
    if result.get("write_errors"):
        shaped["files_not_saved"] = [*shaped.get("files_not_saved", []), *result["write_errors"]]
    if result.get("kept"):
        notes.append(f"Not deleted because they changed meanwhile: {', '.join(result['kept'])}.")
    if result.get("left_out_count"):
        notes.append(
            f"{result['left_out_count']} workspace files were not copied in (over 32 MB each, past "
            f"128 MB or 5000 files in all), for example: {', '.join(result.get('left_out') or [])}."
        )
    if packages.get("loaded"):
        shaped["packages_loaded"] = packages["loaded"]
    if packages.get("failed"):
        shaped["packages_failed"] = packages["failed"]
    timings = {
        key: result[key] for key in ("sync_ms", "prepare_ms", "run_ms") if isinstance(result.get(key), int)
    }
    if timings:
        shaped["timings_ms"] = timings
    if notes:
        shaped["note"] = " ".join(notes)
    return shaped


def _hosts(value: Any) -> list[str]:
    """network_hosts as host names on the internet, lowercased, each once."""
    if not isinstance(value, list) or len(value) > _MAX_HOSTS:
        raise ToolArgumentError(f"'network_hosts' must be a list of at most {_MAX_HOSTS} host names")
    hosts: list[str] = []
    for item in value:
        host = item.strip().lower() if isinstance(item, str) else ""
        if (
            not _HOST.match(host)
            or len(host) > 253
            or host == "localhost"
            or host.endswith(_LOCAL_SUFFIXES)
        ):
            raise ToolArgumentError(
                "'network_hosts' takes host names such as api.github.com: no scheme, path, port, "
                "IP address or local name"
            )
        if host not in hosts:
            hosts.append(host)
    return hosts


class RunPythonTool:
    hard_cancellable = False
    _SPEC = ToolSpec(
        name="run_python",
        description=(
            "Run Python 3 on this device in an isolated sandbox (Pyodide: CPython compiled to "
            "WebAssembly). Give code (like python -c) or script (a .py file in the workspace) with "
            "args; input goes to standard input. Workspace files are copied in first (the working "
            "directory is cwd) and files the code writes or deletes are copied back. numpy and "
            "matplotlib are ready: save charts with plt.savefig (Chinese, Japanese and Korean text "
            "draws without setting a font). Other packages of Pyodide's distribution (pandas, scipy, "
            "sympy, scikit-learn, statsmodels, pillow, beautifulsoup4, lxml, networkx, pyyaml and "
            "many more) load when the code imports them; pure-Python packages from PyPI (openpyxl, "
            "seaborn, python-docx, plotly) are installed by listing them in packages. The first use "
            "of a package downloads it once. The code reaches no network unless network_hosts names "
            "the hosts it needs (api.github.com, example.org; each also covers its subdomains): the "
            "user approves the run with them and requests, urllib and pyodide.http.pyfetch reach those "
            "hosts only. Otherwise download data with the web tools first. No subprocess or shell and "
            "no C compiler. timeout_seconds limits the code itself (default 60, up to 600). The user "
            "sees the output live."
        ),
        input_schema={
            "type": "object",
            "properties": {
                "code": {"type": "string", "minLength": 1, "maxLength": 200_000},
                "script": {"type": "string", "minLength": 1, "maxLength": 4096},
                "args": {
                    "type": "array",
                    "items": {"type": "string", "maxLength": 32767},
                    "maxItems": 256,
                },
                "cwd": {"type": "string", "minLength": 1, "default": "."},
                "input": {"type": "string", "maxLength": _MAX_INPUT_CHARS},
                "packages": {
                    "type": "array",
                    "items": {"type": "string", "minLength": 1, "maxLength": 100},
                    "maxItems": 20,
                },
                "timeout_seconds": {"type": "integer", "minimum": 1, "maximum": MAX_TIMEOUT_SECONDS},
                "network_hosts": {
                    "type": "array",
                    "items": {"type": "string", "minLength": 3, "maxLength": 253},
                    "maxItems": _MAX_HOSTS,
                },
            },
            "additionalProperties": False,
        },
        side_effect="process",
        capability=Capability.PROCESS_EXECUTE,
        # Output can be any file the code prints, as with read_file and run_terminal.
        sensitive_result=True,
    )

    def __init__(self, workspace: WorkspacePaths | str) -> None:
        self.paths = workspace if isinstance(workspace, WorkspacePaths) else WorkspacePaths(workspace)

    @property
    def spec(self) -> ToolSpec:
        return self._SPEC

    def execution_timeout_seconds(self, arguments: dict[str, Any]) -> float:
        """Room for copying files in, loading packages, the code's own time and stopping it."""
        timeout = arguments.get("timeout_seconds", 60)
        if type(timeout) is not int or not 1 <= timeout <= MAX_TIMEOUT_SECONDS:
            return 0.0
        return timeout + _PREPARE_SECONDS + 15.0

    def _request(self, arguments: dict[str, Any]) -> tuple[dict[str, Any], int]:
        code, script = arguments.get("code"), arguments.get("script")
        if (code is None) == (script is None):
            raise ToolArgumentError("give either 'code' or 'script'")
        timeout = arguments.get("timeout_seconds", 60)
        if type(timeout) is not int or not 1 <= timeout <= MAX_TIMEOUT_SECONDS:
            raise ToolArgumentError(f"'timeout_seconds' must be 1 to {MAX_TIMEOUT_SECONDS}")
        args = arguments.get("args", [])
        if not isinstance(args, list) or any(not isinstance(item, str) or "\x00" in item for item in args):
            raise ToolArgumentError("'args' must be an array of strings")
        packages = arguments.get("packages", [])
        if not isinstance(packages, list) or any(
            not isinstance(item, str) or not _PACKAGE.match(item) for item in packages
        ):
            raise ToolArgumentError("'packages' must be package names such as pandas or openpyxl")
        hosts = _hosts(arguments.get("network_hosts", []))
        user_input = arguments.get("input", "")
        if not isinstance(user_input, str) or len(user_input) > _MAX_INPUT_CHARS:
            raise ToolArgumentError("'input' must be text of at most 1,000,000 characters")
        try:
            folder = self.paths.resolve(arguments.get("cwd", "."))
        except (WorkspacePathError, ValueError) as error:
            raise ToolArgumentError(str(error)) from None
        if not folder.is_dir():
            raise ToolArgumentError("'cwd' must be a folder in the workspace")
        request: dict[str, Any] = {
            "root": str(self.paths.root),
            "cwd": self.paths.relative(folder),
            "args": args,
            "packages": packages,
            "input": user_input,
            "timeout_seconds": timeout,
        }
        if hosts:
            request["network_hosts"] = hosts
        if code is not None:
            if not isinstance(code, str) or not code.strip():
                raise ToolArgumentError("'code' must be Python source")
            request.update(mode="code", code=code)
        else:
            try:
                path = self.paths.resolve(script)
            except (WorkspacePathError, ValueError) as error:
                raise ToolArgumentError(str(error)) from None
            if not path.is_file():
                raise ToolArgumentError(f"{script} is not a file in the workspace")
            request.update(mode="script", script=self.paths.relative(path))
        return request, timeout

    async def execute(self, arguments: dict[str, Any], on_output: Any = None) -> str:
        request, timeout = self._request(arguments)
        native = _native()
        started = _answer(await asyncio.to_thread(native.start, json.dumps(request, ensure_ascii=False)))
        run_id = str(started.get("run_id") or "")
        if not run_id:
            raise ToolError("Python could not run: the app gave no run")
        loop = asyncio.get_running_loop()
        looked = loop.time()
        deadline = looked + timeout + _PREPARE_SECONDS + 10
        try:
            while True:
                await asyncio.sleep(_POLL_SECONDS)
                answer = _answer(await asyncio.to_thread(native.poll, run_id))
                now = loop.time()
                if answer.get("paused"):
                    # iOS stopped the sandbox while the app is away: it goes on when the app is back.
                    deadline += now - looked
                looked = now
                text = answer.get("output") or ""
                if text and on_output is not None:
                    with contextlib.suppress(Exception):
                        on_output(str(text).encode("utf-8"))
                if answer.get("done"):
                    result = answer.get("result")
                    return json_result(_shape(result if isinstance(result, dict) else {}, timeout))
                if loop.time() > deadline:
                    native.stop(run_id)
                    raise ToolError("Python did not finish in time and was stopped")
        except asyncio.CancelledError:
            # The task was stopped: so is the code (its worker is replaced).
            with contextlib.suppress(Exception):
                native.stop(run_id)
            raise

    async def execute_with_context(self, arguments: dict[str, Any], context: Any) -> str:
        key = getattr(context, "attempt_id", None)
        try:
            from mobile_services import live_output_close, live_output_open
        except ImportError:
            key = None
        if not isinstance(key, str) or not key:
            return await self.execute(arguments)
        writer = live_output_open(key)
        try:
            return await self.execute(arguments, writer)
        finally:
            live_output_close(key)


def add_python_tool(registry: Any) -> None:
    """Offers run_python in the registry the capabilities just configured (adjustments)."""
    tools = getattr(registry, "_tools", None)
    workspace = getattr(registry, "_android_workspace", None)
    if not isinstance(tools, dict) or not workspace:
        return
    unavailable = dict(getattr(registry, "_android_unavailable", {}) or {})
    if python_available():
        try:
            tools["run_python"] = RunPythonTool(workspace)
            unavailable.pop("run_python", None)
        except Exception as error:  # the workspace folder went away
            unavailable["run_python"] = str(error)
    else:
        tools.pop("run_python", None)
        unavailable["run_python"] = "Python is not part of this build of the app"
    registry._android_unavailable = unavailable

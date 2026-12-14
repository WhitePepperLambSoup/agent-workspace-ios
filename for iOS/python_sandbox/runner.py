"""Runs one script or snippet inside the sandbox's Pyodide, as `python script.py` would.

Loaded once per worker (worker.js). The interpreter stays up between runs so imported packages
(numpy, matplotlib) do not load again; everything a run could leave behind for the next one is put
back: __main__, sys.argv, sys.path, the working directory, environment variables, modules imported
from the workspace and open matplotlib figures.
"""

from __future__ import annotations

import ast
import builtins
import gc
import http.client
import importlib.abc
import importlib.util
import io
import os
import runpy
import sys
import traceback
import types
import urllib.error
import urllib.request
import urllib.response
import warnings
from email.parser import Parser

WORKSPACE = "/workspace"
FALLBACK_FONT = "/usr/share/fonts/truetype/droid/DroidSansFallbackFull.ttf"

sys.dont_write_bytecode = True
# matplotlib 3.10 in Pyodide warns about its own float pixel positions on every savefig; the model
# would read it as a problem in the chart code.
warnings.filterwarnings("ignore", message=r"The [xy] parameter as float was deprecated in Matplotlib")
_BASE_PATH = [entry for entry in sys.path if entry not in ("", ".")]
_BASE_ENVIRON = dict(os.environ)
_BASE_MODULES = frozenset(sys.modules)


def _patch_font_manager(module: types.ModuleType) -> None:
    """Chinese, Japanese and Korean text draws in charts without choosing a font: the fallback font
    is added after whatever fonts the chart asks for. Asking for SimHei or Microsoft YaHei (not
    here) only falls through to it, without the warnings matplotlib prints for missing fonts."""
    import logging

    logging.getLogger("matplotlib.font_manager").setLevel(logging.ERROR)
    if not os.path.exists(FALLBACK_FONT):
        return
    try:
        if not any(entry.fname == FALLBACK_FONT for entry in module.fontManager.ttflist):
            module.fontManager.addfont(FALLBACK_FONT)
    except Exception:
        return
    original = module.FontManager._find_fonts_by_props

    def _find_fonts_by_props(self, prop, fallback_to_default=True):
        paths = original(self, prop, fallback_to_default)
        if FALLBACK_FONT not in [os.fspath(path) for path in paths]:
            paths = [*paths, FALLBACK_FONT]
        return paths

    module.FontManager._find_fonts_by_props = _find_fonts_by_props


class _AfterImport(importlib.abc.MetaPathFinder):
    """Patches a module right after its own code has run."""

    def __init__(self, patches: dict[str, object]) -> None:
        self._patches = patches

    def find_spec(self, name, path, target=None):
        patch = self._patches.get(name)
        if patch is None:
            return None
        for finder in sys.meta_path:
            if finder is self or not hasattr(finder, "find_spec"):
                continue
            spec = finder.find_spec(name, path, target)
            if spec is not None:
                break
        else:
            return None
        loader = spec.loader
        if loader is None or not hasattr(loader, "exec_module"):
            return spec

        class Loader(importlib.abc.Loader):
            def create_module(self, spec):
                return loader.create_module(spec)

            def exec_module(self, module):
                loader.exec_module(module)
                try:
                    patch(module)
                except Exception:
                    pass

        spec.loader = Loader()
        return spec


sys.meta_path.insert(0, _AfterImport({"matplotlib.font_manager": _patch_font_manager}))


def imports(paths: list[str], code: object) -> list[str]:
    """Top-level module names the code imports, so their packages load before it runs."""
    sources = []
    # A script run passes JavaScript's null, which arrives as pyodide's jsnull, not None.
    if isinstance(code, str):
        sources.append(code)
    total = 0
    for path in paths[:64]:
        try:
            with open(path, encoding="utf-8", errors="replace") as handle:
                text = handle.read(1_000_000)
        except OSError:
            continue
        total += len(text)
        if total > 4_000_000:
            break
        sources.append(text)
    names: set[str] = set()
    for source in sources:
        try:
            tree = ast.parse(source)
        except (SyntaxError, ValueError):
            continue
        for node in ast.walk(tree):
            if isinstance(node, ast.Import):
                names.update(alias.name.split(".")[0] for alias in node.names)
            elif isinstance(node, ast.ImportFrom) and node.module and not node.level:
                names.add(node.module.split(".")[0])
    return sorted(names)


def _exit_code(value: object) -> int:
    if value is None:
        return 0
    if isinstance(value, int):
        return value
    print(value, file=sys.stderr)
    return 1


def _forget_workspace_modules() -> None:
    prefix = WORKSPACE + "/"
    for name, module in list(sys.modules.items()):
        location = getattr(module, "__file__", None) or ""
        if isinstance(location, str) and location.startswith(prefix):
            sys.modules.pop(name, None)


def _close_figures() -> None:
    pyplot = sys.modules.get("matplotlib.pyplot")
    if pyplot is not None:
        try:
            pyplot.close("all")
        except Exception:
            pass


class _AppHandler(urllib.request.BaseHandler):
    """urllib.request over the worker's XMLHttpRequest, which worker.js sends through the app while
    a run has approved hosts (network_hosts); the app answers 403 for any other host. requests and
    pyodide.http.pyfetch go the same way on their own."""

    handler_order = 100

    def http_open(self, req):
        return self._open(req)

    def https_open(self, req):
        return self._open(req)

    def _open(self, req):
        import js
        from pyodide.ffi import to_js

        data = req.data
        if data is not None and not isinstance(data, (bytes, bytearray)):
            data = data.read() if hasattr(data, "read") else b"".join(bytes(part) for part in data)
        xhr = js.XMLHttpRequest.new()
        try:
            xhr.open(req.get_method(), req.full_url, False)
            xhr.responseType = "arraybuffer"
            timeout = getattr(req, "timeout", None)
            if isinstance(timeout, (int, float)) and timeout > 0:
                xhr.timeout = int(timeout * 1000)
            for name, value in req.header_items():
                lower = name.lower()
                if lower in ("host", "content-length", "connection", "accept-encoding"):
                    continue
                xhr.setRequestHeader("X-AW-User-Agent" if lower == "user-agent" else name, value)
            xhr.send(to_js(bytes(data)) if data else None)
        except Exception as error:
            raise urllib.error.URLError(str(error)) from None
        if not xhr.status:
            raise urllib.error.URLError("the request did not complete")
        body = bytes(js.Uint8Array.new(xhr.response).to_py()) if xhr.response else b""
        headers = Parser(_class=http.client.HTTPMessage).parsestr(str(xhr.getAllResponseHeaders() or ""), headersonly=True)
        final = headers.get("X-AW-Final-URL") or req.full_url
        response = urllib.response.addinfourl(io.BytesIO(body), headers, final, int(xhr.status))
        response.msg = str(xhr.statusText or "")
        return response


_DEFAULT_OPENER = urllib.request._opener


def _network(enabled: bool) -> None:
    urllib.request.install_opener(urllib.request.build_opener(_AppHandler) if enabled else _DEFAULT_OPENER)


def run(mode: str, source: str, script: str, argv: list[str], cwd: str, network: bool = False) -> int:
    """Runs a snippet (mode "code") or a script file (mode "script"); returns the exit code."""
    _network(bool(network))
    script_dir = os.path.dirname(script) if mode == "script" else cwd
    sys.argv = list(argv)
    sys.path[:] = [script_dir, *_BASE_PATH]
    os.environ.clear()
    os.environ.update(_BASE_ENVIRON)
    os.chdir(cwd)
    main = types.ModuleType("__main__")
    main.__dict__["__builtins__"] = builtins
    saved_main = sys.modules.get("__main__")
    sys.modules["__main__"] = main
    code = 0
    try:
        if mode == "code":
            main.__file__ = "<string>"
            exec(compile(source, "<string>", "exec"), main.__dict__)
        else:
            runpy.run_path(script, run_name="__main__")
    except SystemExit as exc:
        code = _exit_code(exc.code)
    except KeyboardInterrupt:
        traceback.print_exc()
        code = 130
    except BaseException:
        traceback.print_exc()
        code = 1
    finally:
        for stream in (sys.stdout, sys.stderr):
            try:
                stream.flush()
            except Exception:
                pass
        _close_figures()
        _forget_workspace_modules()
        _network(False)
        if saved_main is not None:
            sys.modules["__main__"] = saved_main
        os.chdir("/")
        gc.collect()
    return code


def top_level(distribution: str) -> list[str]:
    """The modules a package installed from PyPI provides, so a later `import` finds it again."""
    from importlib import metadata

    try:
        dist = metadata.distribution(distribution)
    except metadata.PackageNotFoundError:
        return []
    text = dist.read_text("top_level.txt")
    if text:
        return sorted({line.strip() for line in text.splitlines() if line.strip().isidentifier()})
    names = set()
    for item in dist.files or []:
        top = item.parts[0] if item.parts else ""
        if top.endswith((".dist-info", ".data")):
            continue
        if top.endswith(".py"):
            top = top[:-3]
        if top.isidentifier():
            names.add(top)
    return sorted(names)


def warm(names: list[str]) -> None:
    """Imports packages ahead of the first run (their import time is most of a cold start)."""
    for name in names:
        try:
            module = __import__(name)
            if name == "matplotlib":
                module.use("Agg")
                import matplotlib.pyplot  # noqa: F401
        except Exception:
            pass

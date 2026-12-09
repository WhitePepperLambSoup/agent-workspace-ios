"""A stand-in for Chaquopy's ``java`` module, backed by the iOS app.

The engine code shared with the Android app reaches native code only through
``from java import jclass`` and calls on ``@JvmStatic`` objects, with strings, numbers and booleans
in and out (``for Android/android_adapter``). On iOS the same calls go to Swift handlers registered
under the class's simple name and the method name (``EmbeddedSecrets.getCredential``), through the
``_aw_native`` module that the app builds into the interpreter.

A class the iOS app does not implement raises ``ClassNotFoundException`` from ``jclass``, as
Chaquopy does for a missing class, so the engine's availability checks see the feature as absent.
"""

from __future__ import annotations

import json
import sys
import threading
import types
from typing import Any

import _aw_native


class JavaException(Exception):
    """A native handler failed; carries its message like a Java exception."""


class ClassNotFoundException(JavaException):
    pass


_classes_lock = threading.Lock()
_classes: frozenset[str] | None = None


def _available_classes() -> frozenset[str]:
    global _classes
    with _classes_lock:
        if _classes is None:
            raw = _aw_native.call("Bridge.classes", "[]")
            _classes = frozenset(json.loads(raw or "[]"))
        return _classes


def call(target: str, *arguments: Any) -> Any:
    """Call a native handler and return its result as plain Python values."""
    raw = _aw_native.call(target, json.dumps(list(arguments), ensure_ascii=False))
    if raw is None:
        return None
    envelope = json.loads(raw)
    if not isinstance(envelope, dict):
        raise JavaException(f"{target}: invalid native answer")
    if not envelope.get("ok", False):
        raise JavaException(str(envelope.get("error") or f"{target} failed"))
    return envelope.get("value")


class _NativeClass:
    __slots__ = ("_name",)

    def __init__(self, name: str) -> None:
        self._name = name

    def __getattr__(self, method: str) -> Any:
        if method.startswith("__"):
            raise AttributeError(method)
        target = f"{self._name}.{method}"

        def invoke(*arguments: Any) -> Any:
            return call(target, *arguments)

        invoke.__name__ = method
        return invoke

    def __repr__(self) -> str:
        return f"<native class {self._name}>"


def jclass(name: str) -> _NativeClass:
    simple = str(name).rsplit(".", 1)[-1]
    if simple not in _available_classes():
        raise ClassNotFoundException(f"{name} is not available on iOS")
    return _NativeClass(simple)


def install() -> None:
    """Make ``from java import jclass`` resolve to this shim."""
    if "java" in sys.modules and getattr(sys.modules["java"], "_aw_ios_shim", False):
        return
    module = types.ModuleType("java")
    module.__doc__ = __doc__
    module.jclass = jclass  # type: ignore[attr-defined]
    module.JavaException = JavaException  # type: ignore[attr-defined]
    module._aw_ios_shim = True  # type: ignore[attr-defined]
    sys.modules["java"] = module

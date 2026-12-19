"""The agent's browser as the user sees it in the desktop app.

The ``browser`` tool drives a headless Chrome/Edge that has no window. The app shows the page the
agent last worked on in a conversation as a picture taken when the window asks for one
(``capture``), passes the user's clicks, scrolling and typing to that page (``send_input``), and
lets the agent hand the page to the user for a step that is theirs (``hand_over``: signing in, a
verification code, a CAPTCHA) until they say they are done.

The state is kept per conversation here, apart from the tool, because the window's commands and
the turn that drives the browser run on different threads.
"""

from __future__ import annotations

import base64
import threading
import time
from dataclasses import dataclass, field
from typing import Any, Final

from .base import ToolError

# How long the agent waits for the user on a page handed to them.
HAND_OVER_SECONDS: Final = 900.0
_MAX_FRAME_WIDTH: Final = 1280
_FRAME_QUALITY: Final = 60
_MAX_TEXT: Final = 2000
# Keys the window passes on, with their Windows virtual-key codes (CDP Input.dispatchKeyEvent).
_KEYS: Final = {
    "Enter": 13,
    "Backspace": 8,
    "Tab": 9,
    "Escape": 27,
    "Delete": 46,
    "ArrowLeft": 37,
    "ArrowUp": 38,
    "ArrowRight": 39,
    "ArrowDown": 40,
    "Home": 36,
    "End": 35,
    "PageUp": 33,
    "PageDown": 34,
}


@dataclass(slots=True)
class LivePage:
    """The page the agent last worked on in a conversation."""

    uri: str
    target_id: str
    updated: float = field(default_factory=time.monotonic)


@dataclass(slots=True)
class _HandOver:
    reason: str
    started: float = field(default_factory=time.time)
    answer: str | None = None


_lock = threading.Lock()
_pages: dict[str, LivePage] = {}
_hand_overs: dict[str, _HandOver] = {}
_viewer = False


def enable_viewer() -> None:
    """A window shows the agent's browser (the desktop app): the tool may hand pages over."""
    global _viewer
    _viewer = True


def viewer_enabled() -> bool:
    return _viewer


def note_page(session_id: str, uri: str, target_id: str) -> None:
    with _lock:
        _pages[session_id] = LivePage(uri, target_id)


def forget_browser(uri: str) -> None:
    """The browser closed: its pages are gone from every conversation."""
    with _lock:
        for session_id in [key for key, page in _pages.items() if page.uri == uri]:
            del _pages[session_id]


def page(session_id: str) -> LivePage | None:
    with _lock:
        return _pages.get(session_id)


def start_hand_over(session_id: str, reason: str) -> None:
    with _lock:
        _hand_overs[session_id] = _HandOver(reason)


def hand_over_answer(session_id: str) -> str | None:
    """None while the user is still on the page; then "done" or "closed"."""
    with _lock:
        hand_over = _hand_overs.get(session_id)
        return "closed" if hand_over is None else hand_over.answer


def end_hand_over(session_id: str) -> None:
    with _lock:
        _hand_overs.pop(session_id, None)


def finish_hand_over(session_id: str, answer: str) -> bool:
    """The user is done with a page handed to them; False when none was waiting."""
    if answer not in {"done", "closed"}:
        raise ValueError("answer must be done or closed")
    with _lock:
        hand_over = _hand_overs.get(session_id)
        if hand_over is None or hand_over.answer is not None:
            return False
        hand_over.answer = answer
        return True


def hand_over_state(session_id: str) -> dict[str, Any] | None:
    with _lock:
        hand_over = _hand_overs.get(session_id)
        if hand_over is None or hand_over.answer is not None:
            return None
        return {"reason": hand_over.reason, "startedAt": hand_over.started}


async def _attached(live: LivePage) -> Any:
    from .browser import BrowserError, CdpSession

    session = CdpSession(live.uri, timeout=8.0)
    try:
        await session.connect()
        response = await session.command(
            "Target.attachToTarget", {"targetId": live.target_id, "flatten": True}
        )
    except BrowserError:
        await session.aclose()
        raise ToolError("browser_gone") from None
    session_id = response.get("sessionId")
    if not isinstance(session_id, str) or not session_id:
        await session.aclose()
        raise ToolError("browser_gone")
    session.session_id = session_id
    session.target_id = live.target_id
    return session


async def capture(live: LivePage) -> dict[str, Any]:
    """A JPEG of what the page shows now, with its address and title and the size of its
    viewport in CSS pixels (to place the user's clicks)."""
    session = await _attached(live)
    try:
        metrics = await session.command("Page.getLayoutMetrics")
        viewport = metrics.get("cssVisualViewport") or metrics.get("layoutViewport") or {}
        width = float(viewport.get("clientWidth") or 0)
        height = float(viewport.get("clientHeight") or 0)
        parameters: dict[str, Any] = {"format": "jpeg", "quality": _FRAME_QUALITY}
        if width > 0 and height > 0:
            parameters["clip"] = {
                "x": float(viewport.get("pageX") or 0),
                "y": float(viewport.get("pageY") or 0),
                "width": width,
                "height": height,
                "scale": min(1.0, _MAX_FRAME_WIDTH / width),
            }
        shot = await session.command("Page.captureScreenshot", parameters)
        data = shot.get("data")
        if not isinstance(data, str):
            raise ToolError("browser_gone")
        page_session, session.session_id = session.session_id, None
        try:
            info = await session.command("Target.getTargetInfo", {"targetId": live.target_id})
        finally:
            session.session_id = page_session
        target = info.get("targetInfo") or {}
        base64.b64decode(data, validate=True)
        return {
            "image": data,
            "url": str(target.get("url") or "")[:2048],
            "title": str(target.get("title") or "")[:300],
            "width": round(width),
            "height": round(height),
        }
    except ToolError:
        raise
    except Exception:
        raise ToolError("browser_gone") from None
    finally:
        await session.aclose()


def _number(event: dict[str, Any], name: str, low: float, high: float) -> float:
    value = event.get(name)
    if isinstance(value, bool) or not isinstance(value, int | float) or not low <= value <= high:
        raise ValueError(f"{name} is out of range")
    return float(value)


async def send_input(live: LivePage, event: dict[str, Any]) -> None:
    """One step of the user's on the page: a click or scroll at a point of the viewport (CSS
    pixels), text typed into what has the focus, a key, or back/reload."""
    kind = event.get("kind")
    if kind not in {"click", "scroll", "text", "key", "back", "reload"}:
        raise ValueError("unknown input")
    commands: list[tuple[str, dict[str, Any]]] = []
    if kind in {"click", "scroll"}:
        x = _number(event, "x", 0, 20_000)
        y = _number(event, "y", 0, 20_000)
        if kind == "click":
            point = {"x": x, "y": y, "button": "left", "clickCount": 1}
            commands += [
                ("Input.dispatchMouseEvent", {"type": "mouseMoved", "x": x, "y": y}),
                ("Input.dispatchMouseEvent", {"type": "mousePressed", **point}),
                ("Input.dispatchMouseEvent", {"type": "mouseReleased", **point}),
            ]
        else:
            commands.append(
                (
                    "Input.dispatchMouseEvent",
                    {
                        "type": "mouseWheel",
                        "x": x,
                        "y": y,
                        "deltaX": _number(event, "deltaX", -5000, 5000)
                        if "deltaX" in event
                        else 0.0,
                        "deltaY": _number(event, "deltaY", -5000, 5000),
                    },
                )
            )
    elif kind == "text":
        text = event.get("text")
        if not isinstance(text, str) or not text or len(text) > _MAX_TEXT:
            raise ValueError("text is empty or too long")
        commands.append(("Input.insertText", {"text": text}))
    elif kind == "key":
        key = event.get("key")
        if not isinstance(key, str) or key not in _KEYS:
            raise ValueError("unknown key")
        code = _KEYS[key]
        up: dict[str, Any] = {
            "type": "keyUp",
            "key": key,
            "code": key,
            "windowsVirtualKeyCode": code,
            "nativeVirtualKeyCode": code,
        }
        # Enter also types its character, so a form submits as it does from a keyboard.
        down = {**up, "type": "keyDown", **({"text": "\r"} if key == "Enter" else {})}
        commands += [("Input.dispatchKeyEvent", down), ("Input.dispatchKeyEvent", up)]
    elif kind == "back":
        commands.append(("Runtime.evaluate", {"expression": "history.back()"}))
    else:
        commands.append(("Page.reload", {}))
    session = await _attached(live)
    try:
        for method, parameters in commands:
            await session.command(method, parameters)
    except ToolError:
        raise
    except Exception:
        raise ToolError("browser_gone") from None
    finally:
        await session.aclose()


__all__ = [
    "HAND_OVER_SECONDS",
    "LivePage",
    "capture",
    "enable_viewer",
    "end_hand_over",
    "finish_hand_over",
    "forget_browser",
    "hand_over_answer",
    "hand_over_state",
    "note_page",
    "page",
    "send_input",
    "start_hand_over",
    "viewer_enabled",
]

"""Requests to the model that iOS carries on while it has stopped the app.

A task mostly waits for the model. When the app's time in the background is nearly over, the reply
under way would die with the app's connection, and the task would stand still until the user comes
back. So shortly before that (hand_over) the connection is closed, and the engine sends its request
again, as it does after every dropped connection. With no time left, that request goes to iOS
itself (App/Native/ModelRelay.swift, a background URLSession): it runs while the app is stopped, also
after iOS ended the app, and iOS wakes the app when the answer is there. The app then has about 30 s
for the next step of the task, and its next request goes the same way.

The answer comes whole, not word by word, and iOS decides when a request sent from the background
starts. So everything goes to the model directly for as long as the app has time (_through), and a
request iOS has not begun with is taken back when the app has time again.

An answer that arrived after iOS ended the app is there at the next start: the task goes on
(background.adjust_workspaces) and asks the model again, and the request that continues the one
iOS answered gets that answer (_kept) instead of a second one the user would pay for.
"""

from __future__ import annotations

import asyncio
import contextlib
import contextvars
import functools
import ipaddress
import json
import uuid
from collections.abc import AsyncIterator, Awaitable, Callable
from pathlib import Path
from typing import TYPE_CHECKING, Any

from ios_adapter import ai_consent

if TYPE_CHECKING:
    import httpx

POLL_SECONDS = 0.5
# In front again while iOS receives the answer: it is nearly there, and asking again would start
# from nothing. Longer than this and the reply is better seen as it is written.
FINISH_SECONDS = 45.0
# And only while it goes on arriving: iOS may have given the transfer up, to try it again later.
STILL_SECONDS = 10.0
# Woken because the answer is there, the app knows that it has time before it hears of the answer.
HEAR_SECONDS = 4.0
CHUNK_BYTES = 64 * 1024
# The addresses of a model's reply (providers/*.py), whatever comes before them.
_ENDINGS = ("/chat/completions", "/responses", "/messages", ":streamGenerateContent")
# The system writes these itself.
_NOT_SENT = frozenset(
    {"host", "connection", "content-length", "transfer-encoding", "accept-encoding"}
)
# The file holds the decoded answer.
_NOT_RETURNED = frozenset(
    {"connection", "content-length", "transfer-encoding", "content-encoding"}
)

# What the engine tells the model between the parts of a reply that was cut off or ended early. Not
# kept in the database (application/runner.py).
_REPAIRS = (
    "The model stream was interrupted by a temporary provider failure.",
    "The previous tool call was ",
    "The previous response hit the output limit",
    "The previous model response contained no final answer.",
    "Before the final answer, these checks are still open in the todo list:",
)
# How it goes on with a task that was cut off (mobile_runtime_controller.py).
_RESUMES = "Resume the interrupted Android task from its durable history."

# The request that the connection being read belongs to is one to the model.
model_call: contextvars.ContextVar[bool] = contextvars.ContextVar("ios_model_call", default=False)

_streams: Any = None
_loop: asyncio.AbstractEventLoop | None = None
# Requests this run waits for, and hosts iOS does not take requests for (plain HTTP elsewhere).
_waiting: set[str] = set()
_refused: set[str] = set()


def _native(method: str, *arguments: Any) -> Any:
    from java import jclass  # type: ignore[import-not-found]

    return getattr(jclass("com.agentworkspace.ios.ModelRelay"), method)(*arguments)


def _through() -> bool:
    """Whether the app has no time left to wait for an answer itself."""
    try:
        return bool(_native("through"))
    except Exception:
        return False


def _is_loopback(host: str) -> bool:
    host = host.strip("[]").lower()
    if host == "localhost" or host.endswith(".localhost"):
        return True
    with contextlib.suppress(ValueError):
        return ipaddress.ip_address(host).is_loopback
    return False


def is_model_request(request: httpx.Request) -> bool:
    """A request for a model's reply that iOS can send: not one to this phone's own model, whose
    server is stopped together with the app."""
    url = request.url
    if request.method != "POST" or not url.path.endswith(_ENDINGS) or _is_loopback(url.host):
        return False
    if url.host in _refused:
        return False
    # iOS sends plain HTTP only within the local network (NSAllowsLocalNetworking).
    return url.scheme == "https" or (
        url.scheme == "http" and ai_consent.is_own_device(url.host)
    )


def install(loop: asyncio.AbstractEventLoop, streams: Any) -> None:
    """For the engine's loop: every model provider's HTTP client asks here first."""
    global _loop, _streams
    import httpx

    _loop, _streams = loop, streams
    _waiting.clear()
    transport = httpx.AsyncHTTPTransport
    original = transport.handle_async_request
    if not getattr(original, "_ios_relay", False):

        @functools.wraps(original)
        async def handle_async_request(self: Any, request: httpx.Request) -> httpx.Response:
            return await _answer(request, functools.partial(original, self))

        handle_async_request._ios_relay = True  # type: ignore[attr-defined]
        transport.handle_async_request = handle_async_request  # type: ignore[method-assign]


async def _answer(
    request: httpx.Request,
    directly: Callable[[httpx.Request], Awaitable[httpx.Response]],
) -> httpx.Response:
    if not is_model_request(request):
        model_call.set(False)
        return await directly(request)
    body = await request.aread()
    identifier = await asyncio.to_thread(_kept, request, body)
    if identifier is None and await asyncio.to_thread(_through):
        identifier = await asyncio.to_thread(_send, request, body)
    if identifier is not None:
        response = await _wait(identifier, request)
        if response is not None:
            return response
    if _streams is not None:
        _streams.cutting = False  # the app has time again, whether or not it has said so
    model_call.set(True)
    return await directly(request)


def _send(request: httpx.Request, body: bytes) -> str | None:
    identifier = uuid.uuid4().hex
    headers = {
        name: value for name, value in request.headers.items() if name.lower() not in _NOT_SENT
    }
    try:
        folder = Path(str(_native("folder")))
        (folder / f"{identifier}.request").write_bytes(body)
        _native("send", identifier, str(request.url), json.dumps(headers))
    except Exception as error:
        print(f"[relay] iOS did not take the request: {error}", flush=True)
        with contextlib.suppress(Exception):
            _native("cancel", identifier)
        return None
    print("[relay] the request to the model goes on without the app", flush=True)
    return identifier


async def _wait(identifier: str, request: httpx.Request) -> httpx.Response | None:
    """The answer, or None when the request is better sent directly now."""
    import httpx

    _waiting.add(identifier)
    in_time: float | None = None
    loop = asyncio.get_running_loop()
    size, grew = 0, 0.0
    try:
        while True:
            state = await asyncio.to_thread(_native, "state", identifier)
            kind = state.get("state") if isinstance(state, dict) else "failed"
            if kind == "done":
                return await asyncio.to_thread(_response, identifier, state)
            through = await asyncio.to_thread(_through)
            if kind == "failed":
                problem = str((state or {}).get("error") or "no answer")
                print(f"[relay] no answer: {problem}", flush=True)
                await asyncio.to_thread(_native, "cancel", identifier)
                if (state or {}).get("refused"):
                    _refused.add(request.url.host)
                    return None
                if not through:
                    return None
                raise httpx.ReadError(problem, request=request)
            if through:
                in_time = None
            else:
                now = loop.time()
                if in_time is None:
                    in_time = grew = now
                received = int(state.get("received") or 0)
                if received != size:
                    size, grew = received, now
                # "hearing": it is over, and iOS is about to say so.
                waits = bool(state.get("hearing")) or (received > 0 and now - grew < STILL_SECONDS)
                if now - in_time > (FINISH_SECONDS if waits else HEAR_SECONDS):
                    await asyncio.to_thread(_native, "cancel", identifier)
                    return None
            await asyncio.sleep(POLL_SECONDS)
    except asyncio.CancelledError:
        with contextlib.suppress(Exception):
            _native("cancel", identifier)
        raise
    finally:
        _waiting.discard(identifier)


def _response(identifier: str, state: dict[str, Any]) -> httpx.Response:
    import httpx

    try:
        data = (Path(str(_native("folder"))) / f"{identifier}.reply").read_bytes()
    except OSError:
        data = b""
    with contextlib.suppress(Exception):
        _native("cancel", identifier)  # both files go
    headers = [
        (str(name), str(value))
        for name, value in (state.get("headers") or {}).items()
        if str(name).lower() not in _NOT_RETURNED
    ]
    print(f"[relay] the answer came without the app ({len(data)} bytes)", flush=True)

    class Whole(httpx.AsyncByteStream):
        async def __aiter__(self) -> AsyncIterator[bytes]:
            for start in range(0, len(data), CHUNK_BYTES):
                yield data[start : start + CHUNK_BYTES]
                await asyncio.sleep(0)

    return httpx.Response(int(state.get("status") or 502), headers=headers, stream=Whole())


# An answer from an earlier run of the app


def _kept(request: httpx.Request, body: bytes) -> str | None:
    """The request an earlier run handed to iOS that this one continues, if any."""
    try:
        items = [item for item in _native("kept") or [] if isinstance(item, dict)]
    except Exception:
        return None
    for item in items:
        identifier = str(item.get("id") or "")
        if not identifier or identifier in _waiting or item.get("url") != str(request.url):
            continue
        try:
            before = (Path(str(_native("folder"))) / f"{identifier}.request").read_bytes()
        except (OSError, ValueError):
            continue
        if continues(before, body):
            print("[relay] the answer to this request was asked for before the app ended", flush=True)
            return identifier
    return None


def continues(before: bytes, now: bytes) -> bool:
    """Whether `now` asks the same model for the same reply: the same conversation, with nothing
    added but the words the engine resumes a task with."""
    try:
        old, new = json.loads(before), json.loads(now)
    except ValueError:
        return False
    if not isinstance(old, dict) or not isinstance(new, dict) or old.get("model") != new.get("model"):
        return False
    old_said, new_said = _said(old), _said(new)
    if not old_said or new_said[: len(old_said)] != old_said:
        return False
    # A new question of the user is not answered by this one's answer, and an answer in what is new
    # means that this one was used.
    return all(
        kind == "user" and str(what).startswith(_RESUMES) for kind, what in new_said[len(old_said) :]
    )


def _said(document: dict[str, Any]) -> list[tuple[str, Any]]:
    """What was said in a request, in order: the user's words, the model's, calls and results.

    The same conversation looks different once it was read from the database again. A reply cut off
    midway and its end are one message then, without the engine's words between them (_REPAIRS). The
    instructions in front, the model's thoughts and the marks for the provider's cache change too."""
    said: list[tuple[str, Any]] = []

    def say(kind: str, what: Any) -> None:
        if kind == "assistant" and said and said[-1][0] == "assistant":
            what = said.pop()[1] + what
        said.append((kind, what))

    items = next(
        (document[key] for key in ("messages", "input", "contents") if isinstance(document.get(key), list)),
        [],
    )
    for item in items:
        if not isinstance(item, dict):
            return []
        role = str(item.get("role") or "")
        if role in {"system", "developer"} or item.get("type") == "reasoning":
            continue
        speaker = "assistant" if role in {"assistant", "model"} else "user"
        if not role or role == "tool":  # a call or a result by itself
            say("other", _unmarked(item))
            continue
        content = item.get("content", item.get("parts"))
        for part in [content] if isinstance(content, str) else content or []:
            text = part if isinstance(part, str) else part.get("text")
            if isinstance(part, dict) and (part.get("thought") or "thinking" in str(part.get("type"))):
                continue
            if not isinstance(text, str):
                say("other", _unmarked(part))
            elif text and not (speaker == "user" and text.startswith(_REPAIRS)):
                say(speaker, text)
        for call in item.get("tool_calls") or []:
            say("other", _unmarked(call))
    return said


def _unmarked(value: Any) -> Any:
    if isinstance(value, dict):
        return {name: _unmarked(item) for name, item in value.items() if name != "cache_control"}
    if isinstance(value, list):
        return [_unmarked(item) for item in value]
    return value


# What the app says (ios_main, from its own thread)


def hand_over() -> None:
    """The app's time in the background is nearly over: replies under way are closed, and the engine
    asks for them again through iOS."""
    _tell("cut")


def time_again() -> None:
    """The app is in front again, or iOS gave it time."""
    _tell("go_on")


def _tell(method: str) -> None:
    loop, streams = _loop, _streams
    if loop is None or streams is None:
        return
    with contextlib.suppress(RuntimeError):  # the loop is closed
        loop.call_soon_threadsafe(getattr(streams, method))


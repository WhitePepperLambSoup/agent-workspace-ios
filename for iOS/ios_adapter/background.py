"""The engine of an app that iOS suspends and wakes again.

Android keeps the engine in a foreground service. On iOS a task keeps running after the user leaves
the app only for as long as the system allows (App/Native/BackgroundRun.swift); then every thread
stops, for minutes or for hours, and goes on when the user comes back. A task must not notice:

- The time the app was stopped does not count (AppClock): a tool's time limit, the turn's limit and
  a wait for an approval would all have passed at once on waking.
- A model reply whose connection died meanwhile is tried again (StreamWatch). The connection often
  says nothing: the server gave up long ago and its goodbye never arrived.
- iOS takes back the listening socket. The gateway takes its port again (listen_again) instead of
  the whole engine starting anew, which marked every running task 已中断.
- The app hears of a task the moment it starts (task_changed), not at its next look: background
  time has to be asked for while the app is still in front.
"""

from __future__ import annotations

import asyncio
import contextlib
import functools
import os
import threading
import time
import weakref
from collections.abc import Callable
from types import ModuleType
from typing import Any

# The loop wakes at least this often, so a longer silence means the process did not run.
BEAT_SECONDS = 2.0
SUSPENDED_AFTER_SECONDS = 10.0
# After a stop this long, a read that was waiting before it and still has nothing this much later
# is on a dead connection. Servers send keep-alives while a model thinks.
STALE_AFTER_SECONDS = 20.0
STALE_GRACE_SECONDS = 15.0
# Tries for a reply cut off midway: on waking, the phone may need a while to be online again.
RECOVERY_DELAYS = "1,2,4,8,15"

_gateway: weakref.ref[Any] | None = None


class AppClock:
    """The event loop's time without the time the app was stopped."""

    def __init__(
        self,
        source: Callable[[], float] = time.monotonic,
        woke: Callable[[float], None] | None = None,
    ) -> None:
        self._source = source
        self._woke = woke
        self._lock = threading.Lock()
        self._last = source()
        self._stopped = 0.0

    def time(self) -> float:
        with self._lock:
            now = self._source()
            gap = now - self._last
            self._last = now
            if gap < SUSPENDED_AFTER_SECONDS:
                return now - self._stopped
            self._stopped += gap - BEAT_SECONDS
            value = now - self._stopped
        if self._woke is not None:
            self._woke(gap)
        return value


class StreamWatch:
    """Model connections waiting for data, and the ones that died while the app was stopped."""

    def __init__(self) -> None:
        self._wakes = 0
        self._reading: dict[Any, int] = {}

    def install(self) -> bool:
        """Wraps the reads of httpx's connections; False when its inside looks different."""
        try:
            from httpcore._backends.anyio import AnyIOStream
        except ImportError:
            return False
        original = AnyIOStream.read
        if getattr(original, "_ios_stream_watch", None) is not None:
            original = original.__wrapped__
        watch = self

        @functools.wraps(original)
        async def read(stream: Any, *args: Any, **kwargs: Any) -> bytes:
            watch._reading[stream] = watch._wakes
            try:
                return await original(stream, *args, **kwargs)
            finally:
                watch._reading.pop(stream, None)

        read._ios_stream_watch = watch  # type: ignore[attr-defined]
        AnyIOStream.read = read  # type: ignore[method-assign]
        return True

    def woke(self, loop: asyncio.AbstractEventLoop, gap: float) -> None:
        self._wakes += 1
        if gap >= STALE_AFTER_SECONDS and self._reading:
            loop.call_later(STALE_GRACE_SECONDS, self._check, loop, self._wakes)

    def _check(self, loop: asyncio.AbstractEventLoop, wake: int) -> None:
        for stream, started in list(self._reading.items()):
            if started < wake and not _on_this_device(stream):
                loop.create_task(self._close(stream))

    @staticmethod
    async def _close(stream: Any) -> None:
        # The read under way fails as a dropped connection does, and the reply goes on from there.
        print("[background] a connection from before the app was stopped is closed", flush=True)
        with contextlib.suppress(Exception):
            await stream.aclose()


def _on_this_device(stream: Any) -> bool:
    """The phone's own model answers on the loopback interface, and may think in silence."""
    with contextlib.suppress(Exception):
        return str(stream.get_extra_info("server_addr")[0]) in {"127.0.0.1", "::1"}
    return False


def install(loop: asyncio.AbstractEventLoop) -> None:
    """Puts the app's clock into the engine's event loop. Once per loop."""
    if getattr(loop, "_ios_app_clock", None) is not None:
        return
    streams = StreamWatch()
    if not streams.install():
        print("[background] connections are not watched: httpcore changed", flush=True)

    def woke(gap: float) -> None:
        print(f"[background] the app did not run for {gap:.0f} s", flush=True)
        streams.woke(loop, gap)

    def tell(gap: float) -> None:
        with contextlib.suppress(RuntimeError):  # the loop is closed
            loop.call_soon_threadsafe(woke, gap)

    clock = AppClock(woke=tell)

    def beat() -> None:
        # A timer of its own, not a task: the engine cancels its tasks when it stops, and without
        # the beat a long quiet wait would look like a stop and never end.
        loop.call_later(BEAT_SECONDS, beat)

    loop.time = clock.time  # type: ignore[method-assign]
    loop._ios_app_clock = clock  # type: ignore[attr-defined]
    beat()


def task_changed() -> None:
    """Tells the app to look at the tasks now (TaskMonitor.lookNow)."""
    with contextlib.suppress(Exception):
        from java import jclass  # type: ignore[import-not-found]

        jclass("com.agentworkspace.ios.TaskWatch").changed()


def adjust_task_store(module: ModuleType) -> None:
    """Every change of a task's state reaches the app at once."""
    store = module.MobileTaskStore
    for name in ("create", "transition", "complete"):
        original = getattr(store, name)
        if getattr(original, "_ios_task_watch", False):
            continue

        def make(original: Any) -> Any:
            @functools.wraps(original)
            def changed(*args: Any, **kwargs: Any) -> Any:
                value = original(*args, **kwargs)
                task_changed()
                return value

            changed._ios_task_watch = True  # type: ignore[attr-defined]
            return changed

        setattr(store, name, make(original))


def adjust_gateway(module: ModuleType) -> None:
    """Remembers the gateway that serves the page, for listen_again."""
    original = module.MobileGateway.start
    if getattr(original, "_ios_background", False):
        return

    @functools.wraps(original)
    def start(self: Any) -> None:
        global _gateway
        original(self)
        _gateway = weakref.ref(self)

    start._ios_background = True  # type: ignore[attr-defined]
    module.MobileGateway.start = start


def adjust_embedded(module: ModuleType) -> None:
    original = module.configure_environment
    if getattr(original, "_ios_background", False):
        return

    @functools.wraps(original)
    def configure_environment(*args: Any, **kwargs: Any) -> Any:
        value = original(*args, **kwargs)
        os.environ["AGENT_WORKSPACE_STREAM_RECOVERY_DELAYS"] = RECOVERY_DELAYS
        return value

    configure_environment._ios_background = True  # type: ignore[attr-defined]
    module.configure_environment = configure_environment


def listen_again() -> bool:
    """The app found its port refusing connections: the gateway takes it again. The app starts the
    engine anew only when this did not help (EngineController.becameActive)."""
    gateway = _gateway() if _gateway is not None else None
    if gateway is None:
        return False
    try:
        gateway.listen_again()
    except Exception as error:
        text = f"{type(error).__name__}: {error}"
        print(f"[background] the port was not taken again: {text}", flush=True)
        return False
    print("[background] listening again on the same port", flush=True)
    return True

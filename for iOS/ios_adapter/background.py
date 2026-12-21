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
- iOS often ends a suspended app, to free memory. The tasks it was working on go on at the next
  start (adjust_workspaces), as the notice about the pause says, instead of waiting for 恢复任务.
- Before the app is stopped, the request a task waits for goes to iOS itself, and iOS wakes the app
  when the model has answered (relay.py).
"""

from __future__ import annotations

import asyncio
import contextlib
import dataclasses
import functools
import os
import sys
import threading
import time
import weakref
from collections.abc import Callable
from datetime import UTC, datetime, timedelta
from types import ModuleType
from typing import Any

from ios_adapter import relay

# The loop wakes at least this often, so a longer silence means the process did not run.
BEAT_SECONDS = 2.0
SUSPENDED_AFTER_SECONDS = 10.0
# After a stop this long, a read that was waiting before it and still has nothing this much later
# is on a dead connection. Servers send keep-alives while a model thinks.
STALE_AFTER_SECONDS = 20.0
STALE_GRACE_SECONDS = 15.0
# Tries for a reply cut off midway: on waking, the phone may need a while to be online again.
RECOVERY_DELAYS = "1,2,4,8,15"
# A task cut off with the app goes on by itself on the day it was given, and not without end: one
# that brings the app down each time waits for the user after this many interruptions.
TAKE_UP_WITHIN = timedelta(days=1)
MAX_INTERRUPTIONS = 5
# How long a start waits for the tasks to be taken up.
TAKE_UP_SECONDS = 3.0

# Set by ios_main for each start: the last run was ended while the user was away (RunRecord.swift),
# or the engine starts anew because the app could not reach it (EngineController.becameActive).
take_up_tasks = False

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
        self._reading: dict[Any, tuple[int, bool]] = {}
        # The app is about to be stopped: replies from the model are cut off now (relay.hand_over).
        self.cutting = False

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
            of_model = relay.model_call.get()
            if watch.cutting and of_model and not _on_this_device(stream):
                await watch._close(stream, "the app is about to be stopped")
            watch._reading[stream] = (watch._wakes, of_model)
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
        for stream, (started, _) in list(self._reading.items()):
            if started < wake and not _on_this_device(stream):
                loop.create_task(self._close(stream, "it is from before the app was stopped"))

    def cut(self) -> None:
        """Closes the model's replies under way, and any that begins before go_on."""
        self.cutting = True
        for stream, (_, of_model) in list(self._reading.items()):
            if of_model and not _on_this_device(stream):
                asyncio.ensure_future(self._close(stream, "the app is about to be stopped"))

    def go_on(self) -> None:
        self.cutting = False

    @staticmethod
    async def _close(stream: Any, why: str) -> None:
        # The read under way fails as a dropped connection does, and the reply goes on from there.
        print(f"[background] a connection is closed: {why}", flush=True)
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
    relay.install(loop, streams)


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


# A task the user starts runs until it is done or the user stops it. The engine's own limits on a
# turn (64M input tokens, 256 model calls, 2 h, USD 50) stopped long tasks: each request sends the
# whole task so far, near the model's context window, and every reply cut off when iOS stops the
# app is sent again in full and counted again, so the input tokens ran out after about 250
# requests. Only limits the user sets stay: the per-task limit (mobile_task_limits), a task's step
# limit, the hosted limits.
_NEVER = 10**15
NO_LIMITS: dict[str, int | float] = {
    "max_model_calls": _NEVER,
    "max_provider_attempts": _NEVER,
    "max_tool_calls": _NEVER,
    "max_turn_seconds": float(_NEVER),
    "max_input_tokens": _NEVER,
    "max_output_tokens": _NEVER,
    "max_reasoning_steps": _NEVER,
    "max_cost_usd": float(_NEVER),
}


def adjust_service(module: ModuleType) -> None:
    """A task without a budget of its own gets NO_LIMITS. Budgets that a task sets itself (a step
    limit, hosted phone work, helpers) stay as they are."""
    service = module.ApplicationService
    original = service.default_budget
    if getattr(original, "_ios_long_tasks", False):
        return

    @functools.wraps(original)
    def default_budget(self: Any, model: str, reasoning_effort: str | None = None) -> Any:
        budget = original(self, model, reasoning_effort)
        return dataclasses.replace(budget, **NO_LIMITS)

    default_budget._ios_long_tasks = True  # type: ignore[attr-defined]
    service.default_budget = default_budget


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


def adjust_workspaces(module: ModuleType) -> None:
    """Tasks the app was ended with go on at the next start."""
    controller = module.MobileWorkspaceController
    original = controller.start
    if getattr(original, "_ios_background", False):
        return

    @functools.wraps(original)
    async def start(self: Any) -> Any:
        global take_up_tasks
        recovered = await original(self)
        wanted, take_up_tasks = take_up_tasks, False
        tasks = _cut_off(self, module, recovered) if wanted else []
        if tasks:
            # aclose cancels this one task, and with it the one for messages sent offline.
            self._requeue = asyncio.create_task(_take_up(self, tasks, self._requeue))
            # The page that loads next finds them running, not 任务已中断 with a button that fails.
            await asyncio.wait({self._requeue}, timeout=TAKE_UP_SECONDS)
        return recovered

    start._ios_background = True  # type: ignore[attr-defined]
    controller.start = start


def _cut_off(controller: Any, module: ModuleType, recovered: list[Any]) -> list[str]:
    """Ids of the tasks that were under way when the app or the engine ended, oldest first."""
    ended = {task.task_id for task in recovered}
    now = datetime.now(UTC)

    def age(text: str) -> timedelta:
        try:
            return now - datetime.fromisoformat(text)
        except (TypeError, ValueError):
            return timedelta.max

    found = []
    for task in controller._tasks():
        if str(task.state) != "interrupted" or not task.resume_available:
            continue
        # Stopped in an orderly way moments ago: the engine was started anew.
        if task.task_id not in ended and age(task.updated_at) > timedelta(minutes=1):
            continue
        if age(task.created_at) > TAKE_UP_WITHIN or controller._sent_offline(task):
            continue
        # Queued to start later and never started: queued again with its conditions instead.
        waiting = getattr(controller, "_waiting_in_queue", None)
        if callable(waiting) and waiting(task):
            continue
        store = module.MobileTaskStore(controller.store, session_id=task.session_id)
        kinds = [event.event_type for event in store.events(task.task_id, stream=False)]
        if kinds.count("mobile.task.interrupted") <= MAX_INTERRUPTIONS:
            found.append((str(task.created_at), task.task_id))
    return [task_id for _, task_id in sorted(found)]


async def _take_up(controller: Any, tasks: list[str], earlier: asyncio.Task[None] | None) -> None:
    if earlier is not None:
        await earlier
    # Started behind for something else (a Shortcuts automation, the watch), the app has seconds,
    # which are not for this. When iOS gives it time for its tasks, or the user comes, it goes on.
    while not await asyncio.to_thread(_may_take_up):
        await asyncio.sleep(0.5)
    count = 0
    for task_id in tasks:
        # One that cannot go now (a workflow replay, stopped meanwhile) stays for the user.
        with contextlib.suppress(Exception):
            await controller.resume(task_id)
            count += 1
    _note(f"{count} of {len(tasks)} task(s) cut off with the app go on")


def _may_take_up() -> bool:
    """The app is in front, or iOS woke it for its tasks (BackgroundRun.mayTakeUp)."""
    with contextlib.suppress(Exception):
        from java import jclass  # type: ignore[import-not-found]

        return bool(jclass("com.agentworkspace.ios.TaskWatch").mayTakeUp())
    return False


def _note(message: str) -> None:
    """A line in engine-startup.log, after the one that counts the interrupted tasks."""
    phase = getattr(sys.modules.get("entrypoint"), "_startup_phase", None)
    if callable(phase):
        phase(message)
    else:
        print(f"[background] {message}", flush=True)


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

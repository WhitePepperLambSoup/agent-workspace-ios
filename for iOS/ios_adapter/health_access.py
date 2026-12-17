"""Who may see what read_health read (health.py): the user lets either only models on this phone see
it, or also the AI service they use.

In the first case nothing read_health returned leaves the phone, also not when a conversation goes
on with another model later: what goes to a service then says only that it was kept back.

Loaded while the engine starts, before the engine's tools can be: they need what the Android part of
the start puts in place of multiprocessing, which iOS does not have. So this file imports none of them.
"""

from __future__ import annotations

import ipaddress
import json
import re
import sys
from contextvars import ContextVar
from dataclasses import replace
from typing import Any
from urllib.parse import urlsplit

from agent_workspace.core.models import ChatMessage, Role

NAME = "read_health"
# Requests the small on-device models are offered this tool for.
REQUEST = re.compile(
    r"健康|运动|锻炼|健身|跑步|跑了|步数|多少步|走路|走了|骑行|游泳|心率|心跳|睡眠|睡得|睡了|卡路里|千卡|消耗|圆环|"
    r"健康|運動|鍛鍊|步數|睡眠|睡得|睡了|歩数|心拍|운동|걸음|심박|수면|"
    r"\bhealth\b|work(?:ed )?out|exercise|\bsteps?\b|walk|\bran\b|running|heart rate|sle(?:ep|pt)|calorie",
    re.IGNORECASE,
)
_KEPT_BACK = json.dumps(
    {
        "kept_on_this_iphone": True,
        "note": (
            "Health data was read here by a model on this iPhone. The user does not let cloud models see it. "
            "If they ask about it, tell them to switch this conversation to an on-device model, or to allow "
            "it under Device & tools > Health data."
        ),
    }
)
# Whether the model that calls the tool runs somewhere else; None when no model was asked yet.
asked_from_elsewhere: ContextVar[bool | None] = ContextVar("healthasked_from_elsewhere", default=None)


def _on_this_phone(base_url: str) -> bool:
    host = (urlsplit(base_url).hostname or "").lower()
    if host == "localhost":
        return True
    try:
        return ipaddress.ip_address(host).is_loopback
    except ValueError:
        return False


def _may_leave() -> bool:
    """The user lets the AI service they use see Health data."""
    try:
        from .ios_tools import _bridge

        return str(_bridge("IosHealth").scope()) == "any"
    except Exception:
        return False


def keep_back(messages: tuple[ChatMessage, ...]) -> tuple[ChatMessage, ...]:
    """The conversation as a model elsewhere may see it."""
    names: dict[str, str] = {}
    readings = []
    for index, message in enumerate(messages):
        # Some services number the calls of each turn anew: the latest one with the id counts.
        names.update({call.id: call.name for call in message.tool_calls})
        if message.role is Role.TOOL and names.get(message.tool_call_id or "") == NAME:
            readings.append(index)
    if not readings or _may_leave():
        return messages
    changed = list(messages)
    for index in readings:
        changed[index] = replace(changed[index], content=_KEPT_BACK)
    return tuple(changed)


def _guard(provider: Any, elsewhere: bool) -> Any:
    """Every request of this provider goes through keep_back, and the tool learns who asks."""
    for name in ("stream", "stream_with_attempts"):
        original = getattr(provider, name, None)
        if original is None:
            continue

        def stream(request: Any, *args: Any, _original: Any = original, **kwargs: Any) -> Any:
            async def deltas() -> Any:
                # An async generator runs in its caller's context: the run that will call the tool.
                asked_from_elsewhere.set(elsewhere)
                kept = replace(request, messages=keep_back(tuple(request.messages))) if elsewhere else request
                async for delta in _original(kept, *args, **kwargs):
                    yield delta

            return deltas()

        setattr(provider, name, stream)
    return provider


def install_factory() -> None:
    """After apple_model.install_factory: every provider the engine makes is guarded."""
    from agent_workspace import providers
    from agent_workspace.providers import factory

    original = factory.create_provider
    if getattr(original, "_ios_health", False):
        return

    def create(config: Any, **kwargs: Any) -> Any:
        provider = original(config, **kwargs)
        return _guard(provider, not _on_this_phone(str(getattr(config, "base_url", "") or "")))

    create.__dict__.update(original.__dict__)
    create._ios_health = True  # type: ignore[attr-defined]
    factory.create_provider = create
    providers.create_provider = create
    for name, module in tuple(sys.modules.items()):
        if (
            name.startswith("agent_workspace.")
            and module is not None
            and getattr(module, "create_provider", None) is original
        ):
            module.create_provider = create

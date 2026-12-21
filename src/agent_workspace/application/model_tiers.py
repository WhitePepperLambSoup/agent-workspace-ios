"""A cheaper model of the same provider for light steps.

Light steps are work that does not need the main model: helpers that only look things up, read,
search or summarize, and the engine's housekeeping calls (the summary of compacted history, a
dictation tidied, a commit message drafted). ``lighter_model`` names the lighter sibling of a model
from a small table of rules, and only when the provider's own model list offers it: with no list,
or no sibling in it, the main model stays. The list given must be the one the same provider, at
the same address, returned; nothing here crosses to another provider. On-device models (the phone's
own model, Apple's model, Ollama) have no sibling.

A light model the provider refuses (unknown, not found, not allowed) is remembered for the rest of
the process (``remember_unavailable``): the call that failed goes again on the main model, and later
calls do not try the light model again.
"""

from __future__ import annotations

import re
import threading
from collections.abc import Callable, Iterable

# Addresses and names of models that run on the device itself.
_ON_DEVICE_PATHS = ("/embedded-qwen", "/apple-intelligence")
_ON_DEVICE_MODELS = frozenset({"apple-on-device"})
_ON_DEVICE_PROVIDERS = frozenset(
    {"ollama", "embedded-qwen", "apple", "apple-intelligence", "local"}
)
# A date or alias a model id may end with: -20250929, -2024-08-06, -0813, -latest, @20250219.
_SUFFIX = re.compile(r"(?:[-@](?:\d{8}|\d{4}-\d{2}-\d{2}|\d{4}|latest))$")


def _strip_suffix(name: str) -> str:
    previous = None
    while previous != name:
        previous = name
        name = _SUFFIX.sub("", name)
    return name


def _deepseek(name: str, _listed: dict[str, str]) -> list[str] | None:
    if not name.startswith("deepseek"):
        return None
    if name == "deepseek-reasoner":
        return ["deepseek-chat"]
    base = _strip_suffix(name)
    match = re.fullmatch(r"deepseek(-v\d+(?:\.\d+)?)?(?:-pro)?", base)
    if match is None or base in {"deepseek", "deepseek-chat"}:
        return []
    version = match.group(1) or ""
    return [f"deepseek{version}-flash", "deepseek-flash"]


def _openai(name: str, _listed: dict[str, str]) -> list[str] | None:
    reasoning = re.fullmatch(r"o(\d+)(?:-pro)?(?:-\d{4}-\d{2}-\d{2})?", name)
    if reasoning is not None:
        return [f"o{reasoning.group(1)}-mini"]
    match = re.fullmatch(r"gpt-(\d+(?:\.\d+)?o?)(-.+)?", name)
    if match is None:
        return None
    if any(word in name for word in ("mini", "nano")):
        return []
    version = match.group(1)
    base = _strip_suffix(name)
    for tail in ("-pro", "-chat"):
        base = base.removesuffix(tail)
    return [f"{base}-mini", f"gpt-{version}-mini"]


def _gemini(name: str, _listed: dict[str, str]) -> list[str] | None:
    if not name.startswith("gemini"):
        return None
    if name == "gemini-pro-latest":
        return ["gemini-flash-latest"]
    match = re.fullmatch(r"gemini-(\d+(?:\.\d+)?)-pro(?:-.*)?", name)
    if match is None:
        return []
    return [f"gemini-{match.group(1)}-flash"]


_CLAUDE_NEW = re.compile(r"claude-(opus|sonnet|fable|haiku)-(\d+)(?:-(\d{1,2}))?(?:-(\d{8}))?")
_CLAUDE_OLD = re.compile(r"claude-(\d+)(?:-(\d{1,2}))?-(opus|sonnet|haiku)(?:-(\d{8}|latest))?")


def _claude_parts(name: str) -> tuple[str, int, int, str] | None:
    """(tier, major, minor, date) of a Claude model id, in either naming style."""
    match = _CLAUDE_NEW.fullmatch(name)
    if match is not None:
        tier, major, minor, day = match.groups()
        return tier, int(major), int(minor or 0), day or ""
    match = _CLAUDE_OLD.fullmatch(name)
    if match is not None:
        major, minor, tier, day = match.groups()
        return tier, int(major), int(minor or 0), "" if day in (None, "latest") else day
    return None


def _anthropic(name: str, listed: dict[str, str]) -> list[str] | None:
    """Opus, Sonnet or Fable: the Haiku of the same generation (the same minor version first,
    else the newest of that generation)."""
    if not name.startswith("claude"):
        return None
    parts = _claude_parts(name)
    if parts is None or parts[0] == "haiku":
        return []
    _tier, major, minor = parts[0], parts[1], parts[2]
    siblings: list[tuple[int, int, str, str]] = []
    for candidate in listed:
        other = _claude_parts(candidate.rpartition("/")[2])
        if other is not None and other[0] == "haiku" and other[1] == major:
            siblings.append((int(other[2] == minor), other[2], other[3], candidate))
    siblings.sort(reverse=True)
    return [item[3].rpartition("/")[2] for item in siblings]


def _qwen(name: str, _listed: dict[str, str]) -> list[str] | None:
    match = re.fullmatch(r"qwen(\d+(?:\.\d+)?)?-max(-.*)?", name)
    if match is None:
        return None if not name.startswith("qwen") else []
    version = match.group(1) or ""
    latest = "-latest" if name.endswith("-latest") else ""
    candidates = [f"qwen{version}-plus{latest}", f"qwen{version}-flash{latest}"]
    if version:
        candidates += [f"qwen-plus{latest}", f"qwen-flash{latest}"]
    return candidates


def _glm(name: str, _listed: dict[str, str]) -> list[str] | None:
    if not name.startswith("glm"):
        return None
    match = re.fullmatch(r"glm-(\d+(?:\.\d+)?)", _strip_suffix(name))
    if match is None:
        return []
    version = match.group(1)
    return [f"glm-{version}-air", f"glm-{version}-flashx", f"glm-{version}-flash"]


def _mistral(name: str, _listed: dict[str, str]) -> list[str] | None:
    if not name.startswith("mistral-"):
        return None
    if name.startswith("mistral-large"):
        return ["mistral-medium-latest", "mistral-small-latest", "mistral-medium", "mistral-small"]
    if name.startswith("mistral-medium"):
        return ["mistral-small-latest", "mistral-small"]
    return []


def _grok(name: str, _listed: dict[str, str]) -> list[str] | None:
    if not name.startswith("grok"):
        return None
    match = re.fullmatch(r"grok-(\d+(?:\.\d+)?)", _strip_suffix(name))
    if match is None:
        return []
    return [f"grok-{match.group(1)}-fast", f"grok-{match.group(1)}-mini"]


def _highspeed(name: str, _listed: dict[str, str]) -> list[str] | None:
    """A "-highspeed" variant costs more than the model it speeds up (Kimi, MiniMax)."""
    if not name.endswith("-highspeed"):
        return None
    return [name.removesuffix("-highspeed")]


_Rule = Callable[[str, dict[str, str]], list[str] | None]
# Checked in order; the first family a model belongs to decides (an empty list: no sibling).
RULES: tuple[_Rule, ...] = (
    _highspeed,
    _deepseek,
    _openai,
    _gemini,
    _anthropic,
    _qwen,
    _glm,
    _mistral,
    _grok,
)


def on_device(provider: str | None, base_url: str | None, model: str | None) -> bool:
    """A model that runs on this device (or Ollama on the local network): no lighter sibling."""
    if (provider or "").strip().casefold() in _ON_DEVICE_PROVIDERS:
        return True
    if (model or "").strip().casefold() in _ON_DEVICE_MODELS:
        return True
    address = (base_url or "").strip().rstrip("/").casefold()
    return any(path in address for path in _ON_DEVICE_PATHS)


def lighter_model(
    provider: str | None,
    base_url: str | None,
    model: str | None,
    available_models: Iterable[str] | None,
    *,
    skip_unavailable: bool = True,
) -> str | None:
    """The lighter sibling of ``model`` that the provider lists, or None (use the main model).

    ``provider`` is the provider's protocol or id, ``available_models`` the provider's own model
    list for this ``base_url``. A sibling the provider refused earlier in this process is skipped
    (unless ``skip_unavailable`` is false: to say why the main model is used).
    """
    if not model or available_models is None or on_device(provider, base_url, model):
        return None
    listed: dict[str, str] = {}
    for item in available_models:
        if isinstance(item, str) and item.strip():
            listed.setdefault(item.strip().casefold(), item.strip())
    if not listed:
        return None
    vendor, _, name = model.strip().casefold().rpartition("/")
    prefix = f"{vendor}/" if vendor else ""
    for rule in RULES:
        candidates = rule(name, listed)
        if candidates is None:
            continue
        for candidate in dict.fromkeys(candidates):
            key = f"{prefix}{candidate}".casefold()
            if key == model.strip().casefold() or key not in listed:
                continue
            chosen = listed[key]
            if not (skip_unavailable and known_unavailable(chosen)):
                return chosen
        return None
    return None


# --- light models the provider refused ---------------------------------------------------------

_unavailable: set[str] = set()
_unavailable_lock = threading.Lock()

# What a provider says when it does not have or does not allow a model.
_UNAVAILABLE_MARKERS = (
    "model not found",
    "model_not_found",
    "model does not exist",
    "model not exist",
    "does not exist",
    "no such model",
    "unknown model",
    "invalid model",
    "invalid_model",
    "model is not supported",
    "unsupported model",
    "model not supported",
    "not available for",
    "model_not_available",
    "do not have access",
    "does not have access",
    "no access to model",
    "模型不存在",
    "不支持该模型",
    "无权访问",
)


def remember_unavailable(model: str) -> None:
    """The provider refused this light model: later light steps use the main model."""
    if model:
        with _unavailable_lock:
            _unavailable.add(model.strip().casefold())


def known_unavailable(model: str | None) -> bool:
    if not model:
        return False
    with _unavailable_lock:
        return model.strip().casefold() in _unavailable


def forget_unavailable() -> None:
    """For tests: the process starts over."""
    with _unavailable_lock:
        _unavailable.clear()


def model_unavailable(error: BaseException) -> bool:
    """Whether a provider error says the model itself cannot be used (404, unknown or refused
    model), as opposed to a limit, the context, the network or the request's content."""
    if any(
        getattr(error, flag, False)
        for flag in ("context_exceeded", "quota_exceeded", "balance_exceeded", "retryable")
    ):
        return False
    status = getattr(error, "status_code", None)
    text = f"{error} {getattr(error, 'detail', '') or ''}".casefold()
    if status == 404:
        return True
    if status in (400, 403, 422, None):
        return any(marker in text for marker in _UNAVAILABLE_MARKERS) or (
            status == 403 and "model" in text
        )
    return False


__all__ = [
    "RULES",
    "forget_unavailable",
    "known_unavailable",
    "lighter_model",
    "model_unavailable",
    "on_device",
    "remember_unavailable",
]

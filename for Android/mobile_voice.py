"""Voice input on the phone (Android and iOS): the user's choices, the words a recognizer should
expect, and a dictation fixed and tidied before it reaches the composer (voice_text).

Stored as <data>/voice-input.json:
- ``words``: the user's list, one per line; ``听错的 -> 正确的`` corrects a word often misheard.
- ``tidy``: the model the conversation uses cleans each dictation up (filler words, the last
  version of what the speaker corrected, misheard terms). Not with a model on this phone: the
  small ones are slow at it and change the meaning.
- ``pause``: how long a pause ends listening: "short" (about 2 s), "long" (about 4 s) or
  "manual" (only the Done button, up to five minutes).
"""

from __future__ import annotations

import asyncio
import contextlib
import json
import os
from pathlib import Path
from typing import Any

from agent_workspace import voice_text

PAUSES = ("short", "long", "manual")
_DEFAULTS: dict[str, Any] = {"words": "", "tidy": True, "pause": "long"}
_MAX_WORDS_CHARS = 6_000
_TIDY_SECONDS = 25.0
# Models that run on this phone (embedded Qwen, Apple's on-device model): no tidying with them.
_ON_DEVICE_PATHS = ("/embedded-qwen/v1", "/apple-intelligence/v1")


def _path(data: Path) -> Path:
    return Path(data) / "voice-input.json"


def get_settings(data: Path) -> dict[str, Any]:
    """The saved choices, with defaults for what is missing. Never raises."""
    try:
        saved = json.loads(_path(data).read_text(encoding="utf-8"))
    except (OSError, ValueError):
        saved = {}
    if not isinstance(saved, dict):
        saved = {}
    words = saved.get("words")
    tidy = saved.get("tidy")
    pause = saved.get("pause")
    return {
        "words": words[:_MAX_WORDS_CHARS] if isinstance(words, str) else _DEFAULTS["words"],
        "tidy": tidy if isinstance(tidy, bool) else _DEFAULTS["tidy"],
        "pause": pause if pause in PAUSES else _DEFAULTS["pause"],
    }


def set_settings(data: Path, payload: Any) -> dict[str, Any]:
    """Saves the choices given; raises ValueError for a wrong one."""
    if not isinstance(payload, dict):
        raise ValueError("request body must be an object")
    settings = get_settings(data)
    if "words" in payload:
        words = payload["words"]
        if not isinstance(words, str) or len(words) > _MAX_WORDS_CHARS:
            raise ValueError(f"words must be text of at most {_MAX_WORDS_CHARS} characters")
        settings["words"] = words
    if "tidy" in payload:
        if not isinstance(payload["tidy"], bool):
            raise ValueError("tidy must be true or false")
        settings["tidy"] = payload["tidy"]
    if "pause" in payload:
        if payload["pause"] not in PAUSES:
            raise ValueError("pause must be short, long or manual")
        settings["pause"] = payload["pause"]
    path = _path(data)
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_suffix(".tmp")
    temporary.write_text(json.dumps(settings, ensure_ascii=False), encoding="utf-8")
    os.replace(temporary, path)
    return settings


def _context(payload: dict[str, Any]) -> str:
    context = payload.get("context")
    return context[-voice_text.MAX_CONTEXT_CHARS :] if isinstance(context, str) else ""


def _language(payload: dict[str, Any]) -> str | None:
    """The page's language ("zh", "zh-Hant", "en", ...): for Chinese, Chinese coding words join
    the hints and the tidy step keeps the script (voice_text.speech_language)."""
    value = payload.get("language")
    return voice_text.speech_language(value) if isinstance(value, str) and len(value) <= 20 else None


def _terms(data: Path, workspace: Path | None, payload: dict[str, Any]) -> tuple[list[str], list[tuple[str, str]]]:
    words, rules = voice_text.parse_user_words(get_settings(data)["words"])
    terms = voice_text.vocabulary(
        user_words=words, context=_context(payload), workspace=workspace, language=_language(payload)
    )
    return terms, rules


def hints(data: Path, workspace: Path | None, payload: Any) -> dict[str, Any]:
    """What the app's voice input is opened with: phrases for the recognizer and the pause."""
    payload = payload if isinstance(payload, dict) else {}
    terms, _ = _terms(data, workspace, payload)
    settings = get_settings(data)
    return {
        "hints": voice_text.recognizer_hints(terms, language=_language(payload)),
        "pause": settings["pause"],
        "tidy": settings["tidy"],
    }


def _on_device(base_url: str) -> bool:
    return base_url.rstrip("/").endswith(_ON_DEVICE_PATHS)


async def _ask(system: str, user: str, max_tokens: int) -> str:
    """One request to the provider in use, on the engine's own loop (the iOS relay and the
    Android transport belong to it)."""
    from agent_workspace.config import ProviderConfig
    from agent_workspace.core.models import ChatMessage, DeltaKind, ProviderRequest, Role
    from agent_workspace.providers import create_provider

    config = ProviderConfig.from_environment()
    if _on_device(config.base_url):
        raise LookupError("on_device")
    request = ProviderRequest(
        model=config.model,
        messages=(ChatMessage(role=Role.SYSTEM, content=system), ChatMessage(role=Role.USER, content=user)),
        max_output_tokens=max_tokens,
        temperature=0.0,
    )
    provider = create_provider(config)
    chunks: list[str] = []
    try:
        async for delta in provider.stream(request):
            if delta.kind is DeltaKind.TEXT and delta.text:
                chunks.append(delta.text)
    finally:
        close = getattr(provider, "aclose", None)
        if callable(close):
            with contextlib.suppress(Exception):
                await close()
    return "".join(chunks)


async def fix(data: Path, workspace: Path | None, payload: Any, *, ask: Any = None) -> dict[str, Any]:
    """The dictation with the user's corrections and the vocabulary's spellings, then tidied
    when the user chose that (``tidy`` in the request overrides the saved choice)."""
    if not isinstance(payload, dict):
        raise ValueError("request body must be an object")
    raw = payload.get("text")
    if not isinstance(raw, str) or not raw.strip() or len(raw) > 32_768:
        raise ValueError("text must be the dictation")
    terms, rules = await asyncio.to_thread(_terms, data, workspace, payload)
    text = voice_text.polish(raw, terms, rules)
    result: dict[str, Any] = {"text": text, "raw": raw, "tidied": False}
    tidy = payload.get("tidy", get_settings(data)["tidy"])
    if tidy is not True:
        return result
    system, user = voice_text.tidy_messages(text, terms, language=_language(payload))
    try:
        answer = await asyncio.wait_for(
            (ask or _ask)(system, user, voice_text.tidy_output_tokens(text)), _TIDY_SECONDS
        )
    except LookupError as error:
        result["tidy_error"] = str(error)
        return result
    except TimeoutError:
        result["tidy_error"] = "tidy_timeout"
        return result
    except Exception:
        result["tidy_error"] = "tidy_failed"
        return result
    accepted = voice_text.accept_tidied(text, answer)
    if accepted is None:
        result["tidy_error"] = "tidy_rejected"
    else:
        result.update(text=accepted, tidied=accepted != text)
    return result


__all__ = ["PAUSES", "fix", "get_settings", "hints", "set_settings"]

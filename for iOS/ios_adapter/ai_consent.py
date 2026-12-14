"""Consent before anything goes to a cloud AI service (App Store guideline 5.1.2(i)).

The app asks once per service, saying what is sent and to whom (App/Native/AiConsent.swift), and
keeps the answers in ``ai-consent.json`` in its files folder. Every model provider's HTTP client
checks the host before each request, so nothing reaches a service the user has not agreed to:
the main model, a sub-agent's model, a model comparison and a scheduled task alike. A service on
this phone or on the local network (the on-device model, Ollama on a computer at home) is the
user's own and needs no consent.
"""

from __future__ import annotations

import contextlib
import ipaddress
import json
import os
import threading
from collections.abc import Callable
from pathlib import Path
from types import ModuleType
from typing import TYPE_CHECKING, Any

if TYPE_CHECKING:  # the engine has it; the CI's file-read check imports this without it
    import httpx

CONSENT_FILE = "ai-consent.json"
FILES_DIR_VARIABLE = "AGENT_IOS_FILES_DIR"
PROVIDER_MODULES = (
    "agent_workspace.providers.openai_compatible",
    "agent_workspace.providers.anthropic",
    "agent_workspace.providers.gemini",
    "agent_workspace.providers.ollama",
)

_lock = threading.Lock()
_cache: tuple[float, frozenset[str]] | None = None
_asked: set[str] = set()


def consent_path() -> Path | None:
    files_dir = os.environ.get(FILES_DIR_VARIABLE)
    return Path(files_dir) / CONSENT_FILE if files_dir else None


def agreed_hosts() -> frozenset[str]:
    """Hosts the user agreed to, re-read only when the app has written the file again."""
    global _cache
    path = consent_path()
    if path is None:
        return frozenset()
    try:
        modified = path.stat().st_mtime
    except OSError:
        return frozenset()
    with _lock:
        if _cache is not None and _cache[0] == modified:
            return _cache[1]
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
            hosts = data.get("hosts") if isinstance(data, dict) else None
            agreed = frozenset(
                str(host).lower() for host in (hosts if isinstance(hosts, dict) else {})
            )
        except (OSError, ValueError):
            agreed = frozenset()
        _cache = (modified, agreed)
        return agreed


def _plain_host(host: str) -> str:
    return host.strip().strip("[]").rstrip(".").lower()


def is_own_device(host: str) -> bool:
    """This phone or the local network: the on-device model, a computer at home."""
    host = _plain_host(host)
    if not host or host == "localhost" or host.endswith((".local", ".localhost", ".home.arpa")):
        return True
    try:
        address = ipaddress.ip_address(host)
    except ValueError:
        return False
    return address.is_loopback or address.is_private or address.is_link_local


def needs_consent(host: str) -> bool:
    return not is_own_device(host) and _plain_host(host) not in agreed_hosts()


def consent_message(host: str) -> str:
    return (
        f"还没有同意把对话内容发给 {host}。App 已弹出说明，点“同意”后重新发送即可"  # noqa: RUF001
        "（设置 → 模型服务 里保存一次也会再问）。"  # noqa: RUF001
        f" Agree to sending the conversation to {host} in the app's prompt first, then send again."
    )


def _ask_app(host: str) -> None:
    """Has the app show its consent sheet for this host (once per engine run and host)."""
    with _lock:
        if host in _asked:
            return
        _asked.add(host)
    with contextlib.suppress(Exception):  # no sheet: the error message still says what to do
        from java import jclass  # type: ignore[import-not-found]

        jclass("com.agentworkspace.ios.AiConsent").ask(host)


def forget_asked() -> None:
    """A new answer may have been given: ask again next time (tests, a changed file)."""
    with _lock:
        _asked.clear()


async def check_request(request: httpx.Request) -> None:
    host = _plain_host(request.url.host)
    if not needs_consent(host):
        return
    from agent_workspace.providers.base import ProviderError

    _ask_app(host)
    raise ProviderError(consent_message(host), status_code=None, retryable=False)


def gated(make_client: Callable[[str], httpx.AsyncClient]) -> Callable[[str], httpx.AsyncClient]:
    """The provider client factory with the consent check in front of every request."""

    def provider_http_client(base_url: str) -> httpx.AsyncClient:
        client = make_client(base_url)
        hooks = client.event_hooks
        requests = list(hooks.get("request", []))
        if check_request not in requests:
            requests.insert(0, check_request)
        client.event_hooks = {**hooks, "request": requests}
        return client

    provider_http_client._aw_consent_gate = True  # type: ignore[attr-defined]
    return provider_http_client


def adjust_provider_module(module: ModuleType) -> None:
    """Each provider module imported provider_http_client by name: replace it there."""
    original: Any = getattr(module, "provider_http_client", None)
    if original is None or getattr(original, "_aw_consent_gate", False):
        return
    module.provider_http_client = gated(original)  # type: ignore[attr-defined]


__all__ = [
    "CONSENT_FILE",
    "FILES_DIR_VARIABLE",
    "PROVIDER_MODULES",
    "adjust_provider_module",
    "agreed_hosts",
    "check_request",
    "consent_message",
    "forget_asked",
    "gated",
    "is_own_device",
    "needs_consent",
]

"""The models a provider offers, read from its own model list and kept for a day.

Used to find a cheaper model of the same provider for light steps (application/model_tiers.py).
The list is read with the provider's key from the provider's own address (``GET {base}/models``;
Anthropic and Gemini each in their own way), never sent anywhere else, and kept per protocol and
address, without the key. Ollama runs on the user's own machine and is not asked.
"""

from __future__ import annotations

import asyncio
import hashlib
import json
import os
import threading
import time
import uuid
from collections.abc import Callable
from pathlib import Path
from typing import Any

from agent_workspace.config import ProviderConfig, ProviderProtocol
from agent_workspace.providers.base import gateway_headers, provider_http_client

FRESH_SECONDS = 24 * 3600
_RETRY_SECONDS = 3600
_TIMEOUT_SECONDS = 8.0
_MAX_BYTES = 4 * 1024 * 1024
_MAX_MODELS = 2000
_MAX_ADDRESSES = 32


class ModelListError(RuntimeError):
    """The provider's model list could not be read; the message is a short code."""


def _request(config: ProviderConfig) -> tuple[str, dict[str, str]]:
    base = config.base_url.rstrip("/")
    headers = {"Accept": "application/json", **gateway_headers(base)}
    key = config.api_key
    if config.protocol is ProviderProtocol.ANTHROPIC:
        headers["anthropic-version"] = "2023-06-01"
        if key:
            headers["x-api-key"] = key
        return f"{base}/models?limit=1000", headers
    if config.protocol is ProviderProtocol.GEMINI:
        if key:
            headers["x-goog-api-key"] = key
        return f"{base}/models?pageSize=1000", headers
    if config.protocol is ProviderProtocol.OPENAI_COMPATIBLE:
        if key:
            headers["Authorization"] = f"Bearer {key}"
        return f"{base}/models", headers
    raise ModelListError("model_list_unsupported")


def parse_model_ids(protocol: ProviderProtocol, document: Any) -> list[str]:
    """The model ids in a provider's answer (``data[].id``, or Gemini's ``models[].name``)."""
    if not isinstance(document, dict):
        raise ModelListError("model_list_unreadable")
    ids: list[str] = []
    listed = document.get("models" if protocol is ProviderProtocol.GEMINI else "data")
    listed = listed if isinstance(listed, list) else []
    if protocol is ProviderProtocol.GEMINI:
        for item in listed:
            if not isinstance(item, dict) or not isinstance(item.get("name"), str):
                continue
            methods = item.get("supportedGenerationMethods")
            if isinstance(methods, list) and methods and "generateContent" not in methods:
                continue
            ids.append(item["name"].removeprefix("models/"))
    else:
        for item in listed:
            if isinstance(item, dict) and isinstance(item.get("id"), str):
                ids.append(item["id"])
    ids = [value.strip() for value in ids if value.strip() and len(value) <= 200]
    return list(dict.fromkeys(ids))[:_MAX_MODELS]


async def fetch_model_ids(
    config: ProviderConfig, *, timeout: float = _TIMEOUT_SECONDS
) -> list[str]:
    """Read the provider's model list. Raises ModelListError."""
    url, headers = _request(config)
    try:
        async with provider_http_client(config.base_url) as client:
            response = await client.get(
                url, headers=headers, timeout=timeout, follow_redirects=False
            )
    except Exception:
        raise ModelListError("model_list_unreachable") from None
    if response.status_code != 200:
        raise ModelListError(f"model_list_http_{response.status_code}")
    if len(response.content) > _MAX_BYTES:
        raise ModelListError("model_list_too_large")
    try:
        document = json.loads(response.content)
    except ValueError:
        raise ModelListError("model_list_unreadable") from None
    return parse_model_ids(config.protocol, document)


def _fetch_blocking(config: ProviderConfig) -> list[str]:
    # Tests turn reading lists off (AGENT_WORKSPACE_MODEL_LISTS=0): no request leaves the machine.
    if os.environ.get("AGENT_WORKSPACE_MODEL_LISTS") == "0":
        raise ModelListError("model_list_off")
    return asyncio.run(fetch_model_ids(config))


def list_key(protocol: str, base_url: str) -> str:
    return hashlib.sha256(f"{protocol} {base_url.strip().rstrip('/').lower()}".encode()).hexdigest()


class ModelListCache:
    """Provider model lists by protocol and address, in one JSON file. Thread-safe."""

    def __init__(
        self,
        path: Path,
        fetch: Callable[[ProviderConfig], list[str]] = _fetch_blocking,
        *,
        clock: Callable[[], float] = time.time,
    ) -> None:
        self._path = path
        self._fetch = fetch
        self._clock = clock
        self._lock = threading.Lock()
        # When reading a provider's list last failed, by list key (not kept on disk).
        self._failed: dict[str, float] = {}
        # Lists being read in the background (current_in_background).
        self._reading: set[str] = set()

    def _read(self) -> dict[str, Any]:
        try:
            document = json.loads(self._path.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            return {}
        return document if isinstance(document, dict) else {}

    def _entry(self, config: ProviderConfig) -> tuple[list[str], float] | None:
        entry = self._read().get(list_key(config.protocol.value, config.base_url))
        if not isinstance(entry, dict) or not isinstance(entry.get("models"), list):
            return None
        fetched = entry.get("fetched_at")
        models = [item for item in entry["models"] if isinstance(item, str) and item]
        return models, float(fetched) if isinstance(fetched, int | float) else 0.0

    def cached(self, config: ProviderConfig) -> list[str] | None:
        """The list last read for this provider (however old), or None."""
        if config.protocol is ProviderProtocol.OLLAMA:
            return None
        entry = self._entry(config)
        return entry[0] if entry is not None and entry[0] else None

    def stale(self, config: ProviderConfig) -> bool:
        if config.protocol is ProviderProtocol.OLLAMA:
            return False
        entry = self._entry(config)
        return entry is None or self._clock() - entry[1] > FRESH_SECONDS

    def refresh(self, config: ProviderConfig) -> list[str]:
        """Read the list again and keep it. Raises ModelListError."""
        if config.protocol is ProviderProtocol.OLLAMA:
            raise ModelListError("model_list_unsupported")
        models = self._fetch(config)
        key = list_key(config.protocol.value, config.base_url)
        with self._lock:
            document = self._read()
            document[key] = {"fetched_at": self._clock(), "models": models}
            # The most recent addresses only.
            if len(document) > _MAX_ADDRESSES:
                ordered = sorted(
                    document.items(),
                    key=lambda item: (
                        float(item[1].get("fetched_at") or 0) if isinstance(item[1], dict) else 0.0
                    ),
                )
                document = dict(ordered[-_MAX_ADDRESSES:])
            self._path.parent.mkdir(parents=True, exist_ok=True)
            temporary = self._path.with_name(f".{self._path.name}.{uuid.uuid4().hex}.tmp")
            try:
                temporary.write_text(json.dumps(document, ensure_ascii=False), encoding="utf-8")
                os.replace(temporary, self._path)
            finally:
                temporary.unlink(missing_ok=True)
        return models

    def current(self, config: ProviderConfig) -> list[str] | None:
        """The list, read again first when it is missing or older than a day; an older list
        when the provider cannot be asked (asked again an hour after a failed read)."""
        key = list_key(config.protocol.value, config.base_url)
        failed = self._failed.get(key)
        retry = failed is None or self._clock() - failed > _RETRY_SECONDS
        if retry and self.stale(config):
            try:
                models = self.refresh(config)
            except (ModelListError, OSError):
                self._failed[key] = self._clock()
            else:
                self._failed.pop(key, None)
                return models
        return self.cached(config)

    def current_in_background(self, config: ProviderConfig) -> None:
        """``current`` in a thread when the list is missing or old; nothing waits for it."""
        if not self.stale(config):
            return
        key = list_key(config.protocol.value, config.base_url)
        with self._lock:
            if key in self._reading:
                return
            self._reading.add(key)

        def read() -> None:
            try:
                self.current(config)
            except Exception:
                pass  # read again next time
            finally:
                with self._lock:
                    self._reading.discard(key)

        threading.Thread(target=read, name="provider-model-list", daemon=True).start()


__all__ = [
    "FRESH_SECONDS",
    "ModelListCache",
    "ModelListError",
    "fetch_model_ids",
    "list_key",
    "parse_model_ids",
]

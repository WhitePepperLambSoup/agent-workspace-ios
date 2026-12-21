"""One request to the conversation's model with a system and a user message, for the coding
desk's small model jobs (a review, a commit message): the answer's text, or an error code."""

from __future__ import annotations

import asyncio
import contextlib
from dataclasses import replace

from agent_workspace.application.model_tiers import model_unavailable, remember_unavailable
from agent_workspace.config import ProviderConfig
from agent_workspace.core.models import ChatMessage, DeltaKind, ProviderRequest, Role
from agent_workspace.providers import create_provider
from agent_workspace.providers.base import ProviderError


class ModelCallError(RuntimeError):
    pass


def ask_model(
    config: ProviderConfig,
    system: str,
    user: str,
    *,
    max_output_tokens: int,
    seconds: float,
    temperature: float = 0.1,
    error_prefix: str = "model",
    fallback_model: str | None = None,
) -> str:
    """Raises ModelCallError(f"{error_prefix}_timeout" or f"{error_prefix}_failed").

    ``fallback_model`` is the main model when ``config`` names a light one: a request the provider
    refuses for the model itself goes once more to it (application/model_tiers.py)."""

    async def stream(chosen: ProviderConfig) -> str:
        request = ProviderRequest(
            model=chosen.model,
            messages=(
                ChatMessage(role=Role.SYSTEM, content=system),
                ChatMessage(role=Role.USER, content=user),
            ),
            max_output_tokens=max_output_tokens,
            temperature=temperature,
        )
        provider = create_provider(chosen)
        chunks: list[str] = []
        try:
            async for delta in provider.stream(request):
                if delta.kind is DeltaKind.TEXT and delta.text:
                    chunks.append(delta.text)
        finally:
            if hasattr(provider, "aclose"):
                with contextlib.suppress(Exception):
                    await provider.aclose()
        return "".join(chunks)

    async def answer() -> str:
        try:
            return await stream(config)
        except ProviderError as error:
            if not fallback_model or fallback_model == config.model or not model_unavailable(error):
                raise
            remember_unavailable(config.model)
            return await stream(replace(config, model=fallback_model))

    try:
        return asyncio.run(asyncio.wait_for(answer(), seconds))
    except TimeoutError:
        raise ModelCallError(f"{error_prefix}_timeout") from None
    except Exception:
        raise ModelCallError(f"{error_prefix}_failed") from None


__all__ = ["ModelCallError", "ask_model"]

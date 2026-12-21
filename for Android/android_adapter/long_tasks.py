"""Tasks run without the app's own caps, as on iOS (ios_adapter/background.py).

A turn that sets no budget of its own got the engine's TaskBudget defaults: 256 model calls, 256
tool calls, two hours, 64M input tokens, USD 50. Long tasks stopped at them ("input token budget
exhausted") although the user set no limit. Only limits the user sets stay: the per-task limit
(mobile_task_limits), a task's step limit, hosted phone work (mobile_hosted_limits) and the
helpers' own budgets, which all bring a TaskBudget of their own.
"""

from __future__ import annotations

import dataclasses
import functools
from typing import Any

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


def remove_task_caps(service: type[Any]) -> None:
    """``ApplicationService.default_budget`` returns NO_LIMITS; what one call may write and when
    the history is compacted stay as the engine sets them."""
    original = service.default_budget
    if getattr(original, "_no_task_caps", False):
        return

    @functools.wraps(original)
    def default_budget(self: Any, model: str, reasoning_effort: str | None = None) -> Any:
        return dataclasses.replace(original(self, model, reasoning_effort), **NO_LIMITS)

    default_budget._no_task_caps = True  # type: ignore[attr-defined]
    service.default_budget = default_budget

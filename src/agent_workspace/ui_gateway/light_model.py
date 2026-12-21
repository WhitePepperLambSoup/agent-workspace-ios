"""The model for light steps: one choice for sub-agent parts marked light and one for housekeeping
calls (a commit message drafted, and other short requests that do not answer the user).

Each is "auto" (a cheaper model of the same provider, from the provider's own model list; the
main model when the list has none), "model" (a model the user names, on the same provider) or
"main" (the main model). Stored as light-model.json beside the gateway database; what is missing
is "auto", the default.
"""

from __future__ import annotations

import json
import os
import re
from dataclasses import dataclass
from pathlib import Path
from typing import Any
from uuid import uuid4

MODES = ("auto", "model", "main")
USES = ("helpers", "housekeeping")
_MODEL = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._:/@+-]{0,127}$")


@dataclass(frozen=True, slots=True)
class LightChoice:
    mode: str = "auto"
    # The model named for "model"; None otherwise.
    model: str | None = None


@dataclass(frozen=True, slots=True)
class LightModel:
    helpers: LightChoice = LightChoice()
    housekeeping: LightChoice = LightChoice()

    def choice(self, use: str) -> LightChoice:
        return self.helpers if use == "helpers" else self.housekeeping


def valid_model(value: object) -> bool:
    return isinstance(value, str) and bool(_MODEL.match(value))


def _choice(value: Any) -> LightChoice:
    if not isinstance(value, dict) or value.get("mode") not in MODES:
        return LightChoice()
    if value["mode"] == "model":
        model = value.get("model")
        return LightChoice("model", model) if valid_model(model) else LightChoice()
    return LightChoice(value["mode"])


def load(path: Path) -> LightModel:
    """The saved choices; "auto" for what is missing or unreadable. Never raises."""
    try:
        document = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return LightModel()
    if not isinstance(document, dict):
        return LightModel()
    return LightModel(_choice(document.get("helpers")), _choice(document.get("housekeeping")))


def save(path: Path, choice: LightModel) -> None:
    staging = path.with_name(f".{path.name}.{uuid4().hex}.tmp")
    document = {
        use: {"mode": item.mode, "model": item.model}
        for use, item in (("helpers", choice.helpers), ("housekeeping", choice.housekeeping))
    }
    try:
        path.parent.mkdir(parents=True, exist_ok=True)
        staging.write_text(json.dumps(document), encoding="utf-8")
        os.replace(staging, path)
    finally:
        staging.unlink(missing_ok=True)


__all__ = ["MODES", "USES", "LightChoice", "LightModel", "load", "save", "valid_model"]

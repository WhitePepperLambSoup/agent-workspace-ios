"""Models by purpose: a cheaper model of the same provider for phone control, for summarizing
long conversations and for helpers (mobile_subagents), while ordinary conversations keep the main
model. Helpers also have a thinking effort of their own.

Stored as <data>/model-roles.json. An empty role uses the main model, an empty effort the effort of
the task that started the helpers. A model the user picks for one task (the panel's model picker,
the chat's model sheet) always wins over a role.

The summary and helper roles can be "auto": a cheaper model of the same provider, found in the
provider's own model list (application/model_tiers.py), or the main model when the list has none.
For helpers, "auto" applies to the parts the task marks light (looking up, reading, searching,
summarizing); the other parts keep the main model. "auto" is what a role is until the user saves
one: a file saved before "auto" existed has every role written, and an empty one keeps meaning the
main model.
"""

from __future__ import annotations

import hashlib
import json
import os
import re
import threading
from collections.abc import Callable, Iterable
from pathlib import Path
from typing import Any
from urllib.parse import urlsplit

from agent_workspace.application.model_tiers import lighter_model, on_device
from mobile_protocol import REASONING_EFFORTS

ROLES = ("phone", "summary", "subagent")
# Roles that can be "auto" (a cheaper model of the same provider), and are until saved.
LIGHT_ROLES = ("summary", "subagent")
AUTO = "auto"
# Roles with a thinking effort of their own.
EFFORT_ROLES = ("subagent",)
_MODEL = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._:/@+-]{0,127}$")
_lock = threading.Lock()


def _path() -> Path:
    return Path(os.getenv("AGENT_WORKSPACE_DATA_DIR") or ".") / "model-roles.json"


def _document() -> dict[str, Any]:
    try:
        document = json.loads(_path().read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}
    return document if isinstance(document, dict) else {}


def _effort(value: Any) -> str:
    return value if isinstance(value, str) and value in REASONING_EFFORTS else ""


def get_roles() -> dict[str, str]:
    """The saved roles, each a model name, "" (use the main model) or, for the summary and helper
    roles, "auto" (also when never saved). Never raises."""
    document = _document()
    roles: dict[str, str] = {}
    for role in ROLES:
        value = document.get(role)
        if role in LIGHT_ROLES and (role not in document or value == AUTO):
            roles[role] = AUTO
        else:
            roles[role] = value if isinstance(value, str) and _MODEL.match(value) else ""
    return roles


def get_efforts() -> dict[str, str]:
    """The saved thinking efforts by role, each an effort or "" (the task's own). Never raises."""
    saved = _document().get("efforts")
    saved = saved if isinstance(saved, dict) else {}
    return {role: _effort(saved.get(role)) for role in EFFORT_ROLES}


def set_roles(
    changes: dict[str, Any],
    efforts: dict[str, Any] | None = None,
    *,
    supported: Callable[[str], Iterable[str]] | None = None,
) -> dict[str, str]:
    """Saves the roles given ("" or null: the main model; "auto" for the summary and helper roles)
    and the efforts given ("" or null: the task's own); refuses names that cannot be model ids, and
    an effort the role's model does not offer (``supported`` gives a model's efforts, "" standing
    for the main model, which "auto" is checked against too)."""
    efforts = efforts or {}
    unknown = set(changes) - set(ROLES)
    if unknown:
        raise ValueError(f"unknown model roles: {', '.join(sorted(unknown))}")
    unknown = set(efforts) - set(EFFORT_ROLES)
    if unknown:
        raise ValueError(f"unknown effort roles: {', '.join(sorted(unknown))}")
    with _lock:
        roles = get_roles()
        chosen = get_efforts()
        for role, value in changes.items():
            value = "" if value is None else str(value).strip()
            if value and not _MODEL.match(value):
                raise ValueError(f"{role}: not a model name")
            if value == AUTO and role not in LIGHT_ROLES:
                raise ValueError(f"{role}: needs a model name")
            roles[role] = value
        for role, value in efforts.items():
            value = "" if value is None else str(value).strip()
            if value and not _effort(value):
                raise ValueError(f"{role}: not a thinking effort")
            chosen[role] = value
        if supported is not None:
            for role, value in chosen.items():
                model = "" if roles[role] == AUTO else roles[role]
                if value and value != "auto" and value not in tuple(supported(model)):
                    raise ValueError("the sub-task model does not offer this thinking effort")
        path = _path()
        path.parent.mkdir(parents=True, exist_ok=True)
        temporary = path.with_suffix(".tmp")
        temporary.write_text(json.dumps({**roles, "efforts": chosen}, ensure_ascii=False), encoding="utf-8")
        os.replace(temporary, path)
    return roles


def model_for_task(
    *, requested: str | None, default: str | None, phone_control: bool, local: bool
) -> str | None:
    """The model a task runs on: what was picked for it when that differs from the main model,
    else the phone-control role for phone tasks, else the main model. An on-device model has no
    other models to pick from."""
    if local or (requested and requested != default):
        return requested or default
    if phone_control:
        role = get_roles()["phone"]
        if role:
            return role
    return requested or default


def _models_folder() -> Path:
    # The app keeps each provider's model list beside the engine's data folder (Android:
    # ProviderModelCatalog, iOS: ProviderCatalog), in <files>/provider-models.
    return Path(os.getenv("AGENT_WORKSPACE_DATA_DIR") or ".").resolve().parent / "provider-models"


def _list_names(protocol: str, base_url: str) -> list[str]:
    base = base_url.strip().rstrip("/")
    android = hashlib.sha256(f"{protocol} {base.lower()}".encode()).hexdigest()
    names = [f"{android}.json"]
    try:
        parts = urlsplit(base)
        scheme = parts.scheme or "https"
        port = parts.port or (443 if scheme == "https" else 80)
        origin = f"{scheme}://{(parts.hostname or '').lower()}:{port}"
    except ValueError:
        return names
    ios = hashlib.sha256(origin.encode()).hexdigest()
    names.append(f"mobile-provider_{protocol}_{ios}.json")
    return names


def provider_models(protocol: str | None, base_url: str | None) -> list[str] | None:
    """The provider's own model list as the app last read it, or None when it has none. Never
    raises."""
    if not protocol or not base_url:
        return None
    folder = _models_folder()
    for name in _list_names(protocol, base_url):
        try:
            document = json.loads((folder / name).read_text(encoding="utf-8"))
        except (OSError, ValueError):
            continue
        models = document.get("models") if isinstance(document, dict) else None
        if isinstance(models, list):
            listed = [
                item["id"] for item in models
                if isinstance(item, dict) and isinstance(item.get("id"), str) and item["id"]
            ]
            if listed:
                return listed
    return None


def light_model(
    *, main_model: str, protocol: str | None, base_url: str | None, local: bool
) -> str | None:
    """The cheaper model of the same provider for light steps, or None (the main model)."""
    if local or not main_model or on_device(protocol, base_url, main_model):
        return None
    return lighter_model(protocol, base_url, main_model, provider_models(protocol, base_url))


def summary_model(
    *, local: bool, task_model: str = "", protocol: str | None = None, base_url: str | None = None
) -> str | None:
    """The model that summarizes dropped history, or None for the task's own model."""
    if local:
        return None
    role = get_roles()["summary"]
    if role == AUTO:
        return light_model(main_model=task_model, protocol=protocol, base_url=base_url, local=local)
    return role or None


def subagent_model(
    *,
    task_model: str,
    local: bool,
    light: bool = False,
    protocol: str | None = None,
    base_url: str | None = None,
) -> str:
    """The model a helper runs on: the helper role; on "auto", the cheaper model of the same
    provider for a ``light`` part and the task's own model for the others; else the task's."""
    if local:
        return task_model
    role = get_roles()["subagent"]
    if role == AUTO:
        if not light:
            return task_model
        found = light_model(
            main_model=task_model, protocol=protocol, base_url=base_url, local=local
        )
        return found or task_model
    return role or task_model


def resolved(
    *, task_model: str, protocol: str | None, base_url: str | None, local: bool
) -> dict[str, str]:
    """What "auto" stands for now, by role ("" when it is the main model), and why it is the main
    model ("reason": on_device, no_list, refused, no_sibling; "" otherwise): for the settings
    page."""
    found = light_model(main_model=task_model, protocol=protocol, base_url=base_url, local=local)
    listed = None if found else provider_models(protocol, base_url)
    if found:
        reason = ""
    elif local or on_device(protocol, base_url, task_model):
        reason = "on_device"
    elif listed is None:
        reason = "no_list"
    elif lighter_model(protocol, base_url, task_model, listed, skip_unavailable=False):
        # The provider refused the cheaper one earlier while the engine ran.
        reason = "refused"
    else:
        reason = "no_sibling"
    return {**{role: found or "" for role in LIGHT_ROLES}, "reason": reason}


def subagent_effort(
    *,
    task_effort: str,
    helper_model: str,
    supported: Callable[[str], Iterable[str]] | None,
    local: bool,
) -> str:
    """How hard helpers think: their own effort, else the task's, as long as the helpers' model
    offers it (else automatic: a cheaper helper model often has no effort levels). An on-device
    model keeps the task's."""
    if local:
        return task_effort
    effort = get_efforts()["subagent"] or task_effort
    if effort == "auto" or supported is None or effort in tuple(supported(helper_model)):
        return effort
    return "auto"

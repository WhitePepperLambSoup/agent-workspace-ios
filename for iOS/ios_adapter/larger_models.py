"""Larger on-device models for the iPhones and iPads with the memory for them (iOS only).

Qwen3.5 4B and 9B and Gemma 4 E4B join the shared catalog (for Android/mobile_model_catalog.py) on
a device whose memory limit for the app can hold them at the 4096-token baseline: about 8 GB of
memory for the 4B model, 12 GB or more for the 9B one, depending on how much iOS lets the app use
(the App Store build asks for the larger limit, scripts/store.entitlements). A model already
downloaded stays listed, so it can always be removed. Loading checks memory again
(App/Native/LocalModelSupport.swift: the same shapes as here).

The weights were checked against the publishers' repositories on 2026-12-20: sizes and SHA-256 from
the Hugging Face file listing at the pinned revision, shapes from the original models' config.json.
"""

from __future__ import annotations

import contextlib
import os
from pathlib import Path
from types import ModuleType
from typing import Any

MIB = 1024**2
_QUANTUM = 64 * MIB
# Python, the page's server and the rest of the app while a model loads, and the headroom the loader
# keeps free (LocalModelMemory.ramHeadroomBytes): a model is offered only with this much spare.
SPARE_BYTES = 1024 * MIB
# Attention compute at 4096 tokens: 384 MiB plus 6 KiB a token (LocalModelMemory).
_COMPUTE = (384 + 24) * MIB


def _rounded(value: int) -> int:
    return ((value + _QUANTUM - 1) // _QUANTUM) * _QUANTUM


def _qwen_large(size: int) -> int:
    # Qwen3.5 4B and 9B: eight full-attention layers with four 256-wide KV heads, 32 KiB a token in
    # F16 (128 MiB at 4096); the other 24 layers keep a recurrent state of 50.25 MiB (32 value heads
    # of 128 x 128 in F32, plus the convolution), reserved over 3x as for the smaller ones.
    return _rounded(size + 128 * MIB + 160 * MIB + _COMPUTE)


def _gemma_e4b(size: int) -> int:
    # Gemma 4 E4B: 4 of its 24 cache-owning layers attend to the whole context (two 512-wide KV
    # heads, 16 KiB a token in F16); 20 use a 512-token window. 64 MiB covers the windows.
    return _rounded(size + 64 * MIB + 64 * MIB + _COMPUTE)


_QWEN = (
    # id, title, repository, revision, file, size, sha256
    (
        "qwen3.5-4b-q4-k-m",
        "Qwen3.5 4B · Q4_K_M · 内存较大的设备",
        "unsloth/Qwen3.5-4B-GGUF",
        "e87f176479d0855a907a41277aca2f8ee7a09523",
        "Qwen3.5-4B-Q4_K_M.gguf",
        2740937888,
        "00fe7986ff5f6b463e62455821146049db6f9313603938a70800d1fb69ef11a4",
    ),
    (
        "qwen3.5-9b-q4-k-m",
        "Qwen3.5 9B · Q4_K_M · 内存很大的设备",
        "unsloth/Qwen3.5-9B-GGUF",
        "3885219b6810b007914f3a7950a8d1b469d598a5",
        "Qwen3.5-9B-Q4_K_M.gguf",
        5680522464,
        "03b74727a860a56338e042c4420bb3f04b2fec5734175f4cb9fa853daf52b7e8",
    ),
)

_VISION = (
    # family, repository, revision, size, sha256 (mmproj-F16.gguf)
    (
        "qwen3.5-4b",
        "unsloth/Qwen3.5-4B-GGUF",
        "e87f176479d0855a907a41277aca2f8ee7a09523",
        672423616,
        "cd88edcf8d031894960bb0c9c5b9b7e1fea6ebee02b9f7ce925a00d12891f864",
    ),
    (
        "qwen3.5-9b",
        "unsloth/Qwen3.5-9B-GGUF",
        "3885219b6810b007914f3a7950a8d1b469d598a5",
        918166080,
        "f70dc3509053962b0d0d3ee8a7eacebf5d60aa560cad78254ae8698516ae029f",
    ),
)

_GEMMA = (
    "gemma-4-e4b-q4-0",
    "Gemma 4 E4B · Q4_0 · 多语言 · 内存较大的设备",
    "ggml-org/gemma-4-E4B-it-GGUF",
    "8903cb408c7df39cde2ed15fac397e6d7be92951",
    "gemma-4-E4B-it-Q4_0.gguf",
    4590807392,
    "a555b900214b477d8880e7832e0b8925e139b0159640036b09fe472b6f2097f2",
)

MODEL_IDS = (*(row[0] for row in _QWEN), _GEMMA[0])
# The most capable first, ahead of the shared ranking (mobile_privacy_route._PREFERENCE).
PREFERENCE = ("qwen3.5-9b-q4-k-m", "qwen3.5-4b-q4-k-m")

_NOTE = (
    "Conservative 4096-token baseline estimate for this device; choose automatic or a larger "
    "context in Local Models. Actual memory is checked when loading."
)


def _entries(catalog: ModuleType) -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    models: list[dict[str, Any]] = []
    for model_id, title, repository, revision, filename, size, digest in _QWEN:
        entry = catalog._model(
            model_id, title, repository, revision, filename, size, digest, "Q4_K_M", 0
        )
        entry["minimum_available_ram_bytes"] = _qwen_large(size)
        entry["memory_note"] = _NOTE
        entry["verified_at"] = "2026-12-20"
        models.append(entry)
    model_id, title, repository, revision, filename, size, digest = _GEMMA
    gemma = dict(catalog._gemma_model())
    url = f"https://huggingface.co/{repository}/resolve/{revision}/{filename}?download=true"
    gemma.update(
        {
            "model_id": model_id,
            "title": title,
            "repository": repository,
            "revision": revision,
            "filename": filename,
            "size_bytes": size,
            "sha256": digest,
            "source_page": f"https://huggingface.co/{repository}/tree/{revision}",
            "download_url": url,
            # ModelScope's copy is not pinned for this one: Hugging Face only.
            "download_sources": [{"id": "huggingface", "title": "Hugging Face", "url": url}],
            "minimum_available_ram_bytes": _gemma_e4b(size),
            "memory_note": _NOTE,
            "verified_at": "2026-12-20",
        }
    )
    models.append(gemma)
    projections = [
        {
            **catalog._projection(family, repository, revision, size, digest),
            "verified_at": "2026-12-20",
        }
        for family, repository, revision, size, digest in _VISION
    ]
    return models, projections


def memory_limit() -> int | None:
    """What iOS lets the app use in all, from the app (App/Native/LocalModels.swift), or None."""
    with contextlib.suppress(Exception):
        from ios_adapter import java_shim

        value = java_shim.call("LocalModelBridge.memoryLimit")
        limit = value.get("limit") if isinstance(value, dict) else None
        if isinstance(limit, int) and limit > 0:
            return limit
    return None


def _downloaded(model_id: str) -> bool:
    data = os.environ.get("AGENT_WORKSPACE_DATA_DIR")
    return bool(data) and (Path(data) / "local-models" / model_id).exists()


def offered(models: list[dict[str, Any]], limit: int | None) -> list[dict[str, Any]]:
    """The models this device can load, and any already downloaded."""
    return [
        model
        for model in models
        if (limit is not None and model["minimum_available_ram_bytes"] + SPARE_BYTES <= limit)
        or _downloaded(model["model_id"])
    ]


def adjust_catalog(module: ModuleType, limit: int | None = None) -> None:
    """Adds the larger models this device can hold to the catalog the model manager reads."""
    listed = {item["model_id"] for item in (*module.MODEL_CATALOG, *module.VISION_CATALOG)}
    models, projections = _entries(module)
    chosen = [
        model
        for model in offered(models, memory_limit() if limit is None else limit)
        if model["model_id"] not in listed
    ]
    if not chosen:
        return
    families = {"-".join(model["model_id"].split("-")[:2]) for model in chosen}
    module.MODEL_CATALOG = (*module.MODEL_CATALOG, *chosen)
    module.VISION_CATALOG = (
        *module.VISION_CATALOG,
        *(
            item
            for item in projections
            if item["model_id"].rsplit("-vision", 1)[0] in families
            and item["model_id"] not in listed
        ),
    )


def adjust_local_provider(module: ModuleType) -> None:
    """The embedded engine takes the larger models and their vision projections."""
    module.SUPPORTED_MODELS = frozenset(module.SUPPORTED_MODELS | set(MODEL_IDS))
    provider = module.EmbeddedQwenProvider
    original = provider._expected_projection_path
    if getattr(original, "_ios_larger_models", False):
        return

    def expected_projection_path(self: Any, model_id: str) -> Path:
        for family in ("qwen3.5-4b", "qwen3.5-9b"):
            if model_id.startswith(family + "-"):
                root = self._expected_model_path(model_id).parent.parent
                return root / f"{family}-vision-f16" / "model.gguf"
        return original(self, model_id)

    expected_projection_path._ios_larger_models = True  # type: ignore[attr-defined]
    provider._expected_projection_path = expected_projection_path


def adjust_privacy_route(module: ModuleType) -> None:
    """A larger model, when downloaded, answers a message that stays on the device first."""
    if not set(PREFERENCE) & set(module._PREFERENCE):
        module._PREFERENCE = (*PREFERENCE, *module._PREFERENCE)

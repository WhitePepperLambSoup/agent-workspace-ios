"""Model provider profiles: listing, saving, testing and the default one; prompt optimization and
transcription with a saved profile.
"""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import replace
from pathlib import Path

from agent_workspace import voice_text
from agent_workspace.application.model_tiers import known_unavailable, lighter_model, on_device
from agent_workspace.coding.model_call import ModelCallError, ask_model
from agent_workspace.config import (
    ProviderConfig,
    ProviderProtocol,
    is_loopback_endpoint,
)
from agent_workspace.credentials import CredentialStore, credential_target
from agent_workspace.providers.health import (
    ProviderHealthResult,
)
from agent_workspace.providers.reasoning import supported_reasoning_efforts
from agent_workspace.settings import (
    ProviderProfile,
    ProviderSettings,
    ProviderSettingsError,
    ProviderSettingsStore,
    default_provider_settings_store,
)
from agent_workspace.ui_gateway.gateway_common import (
    _LIFECYCLE_TIMEOUT_SECONDS,
    _MAX_PROMPT_CHARS,
    _MAX_PROVIDER_BASE_URL_CHARS,
    _MAX_PROVIDER_CREDENTIAL_BYTES,
    _MAX_PROVIDER_MODEL_CHARS,
    _MAX_PROVIDER_NAME_CHARS,
    _PROVIDER_TEST_TIMEOUT_SECONDS,
    GatewayError,
    GatewayReply,
)
from agent_workspace.ui_gateway.gateway_state import GatewayState
from agent_workspace.ui_gateway.light_model import MODES as LIGHT_MODES
from agent_workspace.ui_gateway.light_model import USES as LIGHT_USES
from agent_workspace.ui_gateway.light_model import LightChoice, valid_model
from agent_workspace.ui_gateway.light_model import load as load_light_model
from agent_workspace.ui_gateway.light_model import save as save_light_model
from agent_workspace.ui_gateway.protocol import (
    CommandEnvelope,
)
from agent_workspace.ui_gateway.subagent_model import EFFORTS as SUBAGENT_EFFORTS
from agent_workspace.ui_gateway.subagent_model import SubagentModel
from agent_workspace.ui_gateway.subagent_model import effort_for as subagent_effort_for
from agent_workspace.ui_gateway.subagent_model import load as load_subagent_model
from agent_workspace.ui_gateway.subagent_model import save as save_subagent_model
from agent_workspace.ui_gateway.transcription import decode_recording


class ProviderCommands(GatewayState):
    """Model provider profiles: listing, saving, testing and the default one; prompt optimization
    and transcription with a saved profile.
    """

    def _list_providers(self, command: CommandEnvelope) -> GatewayReply:
        self._require_payload(command, set())
        settings = self._load_provider_settings()
        providers = [
            self._provider_document(profile, settings) for profile in settings.profiles.values()
        ]
        return self._reply(
            "provider.list.result",
            {
                "epoch": self.epoch,
                "defaultProviderId": settings.default_provider_id,
                "providers": providers,
                # Entries of config.toml that cannot be read: left out, and kept in the file.
                "invalidProviders": [
                    {"id": entry.id, "name": entry.name, "error": entry.error[:500]}
                    for entry in settings.invalid_profiles
                ],
            },
            session_id=None,
        )

    def _get_provider(self, command: CommandEnvelope) -> GatewayReply:
        self._require_payload(command, {"providerId"})
        provider_id = self._provider_id(command.payload.get("providerId"))
        settings = self._load_provider_settings()
        profile = self._saved_provider(settings, provider_id)
        return self._reply(
            "provider.get.result",
            {
                "epoch": self.epoch,
                "provider": self._provider_document(profile, settings),
            },
            session_id=None,
        )

    def _set_provider(self, command: CommandEnvelope) -> GatewayReply:
        self._require_payload(
            command,
            {"providerId", "name", "protocol", "baseUrl", "model"},
            optional={"apiKey", "makeDefault"},
        )
        provider_id = self._provider_id(command.payload.get("providerId"))
        name = self._provider_text(
            command.payload.get("name"),
            max_chars=_MAX_PROVIDER_NAME_CHARS,
            allow_empty=False,
        )
        base_url = self._provider_text(
            command.payload.get("baseUrl"),
            max_chars=_MAX_PROVIDER_BASE_URL_CHARS,
            allow_empty=False,
        )
        model = self._provider_text(
            command.payload.get("model"),
            max_chars=_MAX_PROVIDER_MODEL_CHARS,
            allow_empty=True,
        )
        raw_protocol = command.payload.get("protocol")
        if not isinstance(raw_protocol, str):
            raise GatewayError("invalid_provider")
        try:
            protocol = ProviderProtocol(raw_protocol)
            target = credential_target(provider_id, base_url)
        except (TypeError, ValueError):
            raise GatewayError("invalid_provider") from None

        raw_default = command.payload.get("makeDefault", False)
        if not isinstance(raw_default, bool):
            raise GatewayError("invalid_provider")
        raw_secret = command.payload.get("apiKey")
        secret: str | None = None
        if "apiKey" in command.payload:
            if (
                not isinstance(raw_secret, str)
                or not raw_secret.strip()
                or raw_secret != raw_secret.strip()
                or not raw_secret.isprintable()
            ):
                raise GatewayError("invalid_provider_credential")
            try:
                credential_bytes = len(raw_secret.encode("utf-8"))
            except UnicodeEncodeError:
                raise GatewayError("invalid_provider_credential") from None
            if credential_bytes > _MAX_PROVIDER_CREDENTIAL_BYTES:
                raise GatewayError("invalid_provider_credential")
            secret = raw_secret

        profile = ProviderProfile(
            id=provider_id,
            name=name,
            protocol=protocol,
            base_url=base_url,
            model=model,
            credential_target=target,
        )
        try:
            has_credential = (
                True if secret is not None else self._settings_store().has_credential(profile)
            )
        except (OSError, ProviderSettingsError, ValueError):
            raise GatewayError("provider_settings_unavailable") from None
        try:
            settings = self._settings_store().upsert(
                profile,
                secret=secret,
                make_default=raw_default,
            )
        except (OSError, ProviderSettingsError, ValueError):
            raise GatewayError("provider_settings_failed") from None
        return self._reply(
            "provider.set.result",
            {
                "epoch": self.epoch,
                "defaultProviderId": settings.default_provider_id,
                "provider": self._provider_document(
                    profile,
                    settings,
                    has_credential=has_credential,
                ),
            },
            session_id=None,
        )

    def _clear_provider(self, command: CommandEnvelope) -> GatewayReply:
        self._require_payload(command, {"providerId"})
        provider_id = self._provider_id(command.payload.get("providerId"))
        settings = self._load_provider_settings()
        profile = self._saved_provider(settings, provider_id)
        active = self._provider is not None and self._provider.id == provider_id
        if active and self._busy:
            raise GatewayError("runtime_busy")
        previous_provider = self._provider
        previous_session_id = self._selected_session_id
        if active:
            self._stop_host()
        try:
            self._settings_store().clear_credential(profile)
        except (OSError, ProviderSettingsError, ValueError):
            if active:
                assert previous_provider is not None
                credential_restored = previous_provider.api_key is None
                if previous_provider.api_key is not None:
                    try:
                        self._settings_store().set_credential(
                            provider_id,
                            previous_provider.api_key,
                        )
                        credential_restored = True
                    except (KeyError, OSError, ProviderSettingsError, ValueError):
                        credential_restored = False
                if credential_restored:
                    self._provider = previous_provider
                    self._start_host(session_id=previous_session_id)
                else:
                    self._provider = None
                    self._host = None
                    self._runtime_state = "unconfigured"
            raise GatewayError("provider_settings_failed") from None
        if active:
            self._provider = None
            self._host = None
            self._runtime_state = "unconfigured"
        return self._reply(
            "provider.clear.result",
            {
                "epoch": self.epoch,
                "provider": self._provider_document(
                    profile,
                    settings,
                    has_credential=False,
                ),
            },
            session_id=None,
        )

    def _delete_provider(self, command: CommandEnvelope) -> GatewayReply:
        self._require_payload(command, {"providerId"})
        provider_id = self._provider_id(command.payload.get("providerId"))
        settings = self._load_provider_settings()
        self._saved_provider(settings, provider_id)
        if provider_id == settings.default_provider_id or (
            self._provider is not None and provider_id == self._provider.id
        ):
            raise GatewayError("provider_in_use")
        try:
            updated = self._settings_store().delete(provider_id)
        except KeyError:
            raise GatewayError("unknown_provider") from None
        except (OSError, ProviderSettingsError, ValueError):
            raise GatewayError("provider_settings_failed") from None
        return self._reply(
            "provider.delete.result",
            {
                "epoch": self.epoch,
                "deletedProviderId": provider_id,
                "defaultProviderId": updated.default_provider_id,
            },
            session_id=None,
        )

    def _set_default_provider(self, command: CommandEnvelope) -> GatewayReply:
        self._require_payload(command, {"providerId"})
        provider_id = self._provider_id(command.payload.get("providerId"))
        settings = self._load_provider_settings()
        profile = self._saved_provider(settings, provider_id)
        try:
            provider = self._settings_store().resolve_config(provider_id)
            provider.validate()
        except KeyError:
            raise GatewayError("unknown_provider") from None
        except (OSError, ProviderSettingsError, ValueError):
            raise GatewayError("provider_settings_unavailable") from None
        if self._busy:
            raise GatewayError("runtime_busy")

        previous_default_id = settings.default_provider_id
        previous_provider = self._provider
        previous_session_id = self._selected_session_id
        try:
            updated = self._settings_store().set_default(provider_id)
        except KeyError:
            raise GatewayError("unknown_provider") from None
        except (OSError, ProviderSettingsError, ValueError):
            raise GatewayError("provider_settings_failed") from None

        applied = self._workspace is not None
        if applied:
            deadline = self._clock() + _LIFECYCLE_TIMEOUT_SECONDS
            replacement_attempted = False
            try:
                if self._host is not None:
                    self._stop_host_for_lifecycle(deadline=deadline)
                self._provider = provider
                replacement_attempted = True
                self._start_host(session_id=previous_session_id, deadline=deadline)
            except GatewayError as error:
                failure_code = "runtime_start_failed" if replacement_attempted else str(error)
                replacement_cleanup_failed = False
                if replacement_attempted and self._host is not None:
                    try:
                        self._stop_host_for_lifecycle()
                    except GatewayError:
                        replacement_cleanup_failed = True
                rollback_settings_failed = False
                if previous_default_id is None:
                    rollback_settings_failed = True
                else:
                    try:
                        self._settings_store().set_default(previous_default_id)
                    except (KeyError, OSError, ProviderSettingsError, ValueError):
                        rollback_settings_failed = True
                if not replacement_attempted:
                    self._provider = previous_provider
                elif not replacement_cleanup_failed:
                    self._provider = previous_provider
                    if previous_provider is None:
                        self._host = None
                        self._runtime_state = "unconfigured"
                    else:
                        try:
                            self._start_host(session_id=previous_session_id)
                        except GatewayError:
                            raise GatewayError("runtime_start_failed") from None
                if rollback_settings_failed:
                    raise GatewayError("provider_settings_failed") from None
                raise GatewayError(failure_code) from None

        return self._reply(
            "provider.default.result",
            {
                "epoch": self.epoch,
                "defaultProviderId": updated.default_provider_id,
                "applied": applied,
                "provider": self._provider_document(
                    profile,
                    updated,
                    has_credential=provider.api_key is not None,
                ),
            },
            session_id=None,
        )

    def _provider_trust_command(self, command: CommandEnvelope) -> GatewayReply:
        trust = self._provider_trust
        try:
            if command.type == "provider.trust.add":
                self._require_payload(command, {"endpoint"})
                endpoint = command.payload.get("endpoint")
                if not isinstance(endpoint, str) or len(endpoint) > _MAX_PROVIDER_BASE_URL_CHARS:
                    raise GatewayError("invalid_provider")
                try:
                    trust.add(endpoint)
                except ValueError:
                    raise GatewayError("invalid_provider") from None
            elif command.type == "provider.trust.remove":
                self._require_payload(command, {"origin"})
                origin = command.payload.get("origin")
                if not isinstance(origin, str):
                    raise GatewayError("invalid_provider")
                trust.remove(origin)
            else:
                self._require_payload(command, set())
        except OSError:
            raise GatewayError("provider_settings_failed") from None
        return self._reply(
            f"{command.type}.result",
            {"epoch": self.epoch, "origins": trust.origins()},
            session_id=None,
        )

    def _bootstrap_provider(self, command: CommandEnvelope) -> GatewayReply:
        self._require_payload(command, set(), optional={"providerId"})
        raw_provider_id = command.payload.get("providerId")
        provider_id = self._provider_id(raw_provider_id) if raw_provider_id is not None else None
        settings = self._load_provider_settings()
        selected_id = provider_id or settings.default_provider_id
        providers = [
            self._provider_document(profile, settings) for profile in settings.profiles.values()
        ]
        if selected_id is None:
            return self._reply(
                "provider.bootstrap.result",
                {
                    "epoch": self.epoch,
                    "status": "needs_setup",
                    "ready": False,
                    "nextAction": "select_provider",
                    "defaultProviderId": None,
                    "provider": None,
                    "providers": providers,
                },
                session_id=None,
            )
        profile = self._saved_provider(settings, selected_id)
        has_credential = self._settings_store().has_credential(profile)
        # Local servers (Ollama, llama.cpp, LM Studio, vLLM) on loopback need no key.
        try:
            local_endpoint = profile.protocol is ProviderProtocol.OLLAMA or is_loopback_endpoint(
                profile.base_url
            )
        except ValueError:
            # Plain HTTP to a LAN address this process may not use; starting it says why.
            local_endpoint = False
        status = "ready" if has_credential or local_endpoint else "needs_credential"
        next_action = None if status == "ready" else "enter_api_key"
        return self._reply(
            "provider.bootstrap.result",
            {
                "epoch": self.epoch,
                "status": status,
                "ready": status == "ready",
                "nextAction": next_action,
                "defaultProviderId": settings.default_provider_id,
                "provider": self._provider_document(
                    profile, settings, has_credential=has_credential
                ),
                "providers": providers,
            },
            session_id=None,
        )

    def _health_saved_provider(self, command: CommandEnvelope) -> GatewayReply:
        with self._lock:
            self._require_payload(command, set(), optional={"providerId"})
            raw_provider_id = command.payload.get("providerId")
            provider_id = (
                self._provider_id(raw_provider_id) if raw_provider_id is not None else None
            )
            settings = self._load_provider_settings()
            if provider_id is not None:
                self._saved_provider(settings, provider_id)
            elif settings.default_provider_id is None:
                raise GatewayError("provider_unconfigured")
            try:
                config = self._settings_store().resolve_config(provider_id)
            except KeyError:
                raise GatewayError("unknown_provider") from None
            except (OSError, ProviderSettingsError, ValueError):
                raise GatewayError("provider_unconfigured") from None
        result = self._provider_health_checker(config)
        if not isinstance(result, ProviderHealthResult):
            raise GatewayError("provider_health_failed")
        return self._reply(
            "provider.health.result",
            {"epoch": self.epoch, **result.to_document()},
            session_id=None,
        )

    def _test_saved_provider(self, command: CommandEnvelope) -> GatewayReply:
        with self._lock:
            self._require_payload(command, set(), optional={"providerId"})
            raw_provider_id = command.payload.get("providerId")
            provider_id = (
                self._provider_id(raw_provider_id) if raw_provider_id is not None else None
            )
            settings = self._load_provider_settings()
            if provider_id is not None:
                self._saved_provider(settings, provider_id)
            elif settings.default_provider_id is None:
                raise GatewayError("provider_unconfigured")
            try:
                config = self._settings_store().resolve_config(provider_id)
            except KeyError:
                raise GatewayError("unknown_provider") from None
            except (OSError, ProviderSettingsError, ValueError):
                raise GatewayError("provider_unconfigured") from None
        try:
            self._provider_tester(config)
        except Exception:
            raise GatewayError("provider_test_failed") from None
        with self._lock:
            return self._reply(
                "provider.test.result",
                {"epoch": self.epoch, "providerId": config.id, "ok": True},
                session_id=None,
            )

    def _transcribe_audio(self, command: CommandEnvelope) -> GatewayReply:
        """Turn a composer recording into text with a saved OpenAI-compatible profile.

        Optional: ``words`` (the user's list, voice_text.parse_user_words), ``context`` (the
        conversation's recent text), ``tidy`` (ask the conversation's model to clean the
        dictation up) and ``language`` (``zh-Hans``, ``zh-Hant`` or ``en``: what is spoken; left
        out, the endpoint tells). The words to expect go to the endpoint as its prompt, written in
        Chinese for Chinese speech; the text that comes back has the user's corrections and the
        vocabulary's spellings applied (voice_text).
        """
        with self._lock:
            self._require_payload(
                command,
                {"providerId", "model", "mediaType", "data"},
                optional={"words", "context", "tidy", "language"},
            )
            words_text = command.payload.get("words", "")
            context = command.payload.get("context", "")
            tidy = command.payload.get("tidy", False)
            spoken = command.payload.get("language")
            language = voice_text.speech_language(spoken)
            if (
                (spoken is not None and spoken not in {"zh-Hans", "zh-Hant", "en"})
                or not isinstance(words_text, str)
                or len(words_text) > 20_000
                or not isinstance(context, str)
                or len(context) > 2 * voice_text.MAX_CONTEXT_CHARS
                or type(tidy) is not bool
            ):
                raise GatewayError("invalid_payload")
            provider_id = self._provider_id(command.payload.get("providerId"))
            model = command.payload.get("model")
            if not isinstance(model, str) or not model.strip() or len(model) > 200:
                raise GatewayError("invalid_model")
            settings = self._load_provider_settings()
            profile = self._saved_provider(settings, provider_id)
            if profile.protocol is not ProviderProtocol.OPENAI_COMPATIBLE:
                raise GatewayError("transcription_unsupported")
            try:
                config = self._settings_store().resolve_config(provider_id)
            except KeyError:
                raise GatewayError("unknown_provider") from None
            except (OSError, ProviderSettingsError, ValueError):
                raise GatewayError("provider_unconfigured") from None
        try:
            audio, filename, media_type = decode_recording(
                command.payload.get("mediaType"), command.payload.get("data")
            )
        except ValueError:
            raise GatewayError("invalid_recording") from None
        words, rules = voice_text.parse_user_words(words_text)
        try:
            workspace: Path | None = self._open_folder()
        except GatewayError:
            workspace = None
        terms = voice_text.vocabulary(
            user_words=words, context=context, workspace=workspace, language=language
        )
        try:
            raw = self._audio_transcriber(
                config,
                model.strip(),
                audio,
                filename,
                media_type,
                voice_text.whisper_prompt(terms, language=language),
                {"zh-Hans": "zh", "zh-Hant": "zh", "en": "en"}.get(language or "", ""),
            )
        except Exception:
            raise GatewayError("transcription_failed") from None
        text = voice_text.polish(raw, terms, rules)
        result: dict[str, object] = {"epoch": self.epoch, "text": text, "raw": raw, "tidied": False}
        if tidy and text.strip():
            tidied, problem = self._tidy_dictation(text, terms, language)
            if tidied is not None:
                result.update(text=tidied, tidied=tidied != text)
            else:
                result["tidyError"] = problem
        with self._lock:
            result["epoch"] = self.epoch
            return self._reply("audio.transcribe.result", result, session_id=None)

    def _tidy_dictation(
        self, text: str, terms: list[str], language: str | None = None
    ) -> tuple[str | None, str]:
        """The dictation cleaned up by the conversation's model, or None and why not."""
        try:
            config = self._quick_provider()
        except GatewayError as error:
            return None, str(error)
        system, user = voice_text.tidy_messages(text, terms, language=language)
        try:
            answer = ask_model(
                config,
                system,
                user,
                max_output_tokens=voice_text.tidy_output_tokens(text),
                seconds=25.0,
                temperature=0.0,
                error_prefix="tidy",
            )
        except ModelCallError as error:
            return None, str(error)
        accepted = voice_text.accept_tidied(text, answer)
        return (accepted, "") if accepted is not None else (None, "tidy_rejected")

    def _load_provider_settings(self) -> ProviderSettings:
        try:
            return self._settings_store().load()
        except (OSError, ProviderSettingsError, ValueError):
            raise GatewayError("provider_settings_unavailable") from None

    def _settings_store(self) -> ProviderSettingsStore:
        store = self._provider_settings_store
        if store is None:
            store = default_provider_settings_store()
            self._provider_settings_store = store
        return store

    def _mcp_credentials(self) -> CredentialStore:
        # Opened by a runtime only when one of its MCP servers names a credential.
        return self._settings_store().credential_store

    @staticmethod
    def _saved_provider(settings: ProviderSettings, provider_id: str) -> ProviderProfile:
        try:
            return settings.profiles[provider_id]
        except KeyError:
            raise GatewayError("unknown_provider") from None

    def _provider_document(
        self,
        profile: ProviderProfile,
        settings: ProviderSettings,
        *,
        has_credential: bool | None = None,
    ) -> dict[str, object]:
        if has_credential is None:
            try:
                has_credential = self._settings_store().has_credential(profile)
            except (OSError, ProviderSettingsError, ValueError):
                raise GatewayError("provider_settings_unavailable") from None
        return {
            "id": profile.id,
            "name": profile.name,
            "protocol": profile.protocol.value,
            "baseUrl": profile.base_url,
            "model": profile.model,
            "isDefault": profile.id == settings.default_provider_id,
            "hasCredential": has_credential,
            "supportedReasoningEfforts": list(self._supported_turn_reasoning_efforts(profile)),
        }

    def _subagent_model_path(self) -> Path:
        return self._database.with_name("subagent-model.json")

    def _subagent_efforts(
        self, choice: SubagentModel, settings: ProviderSettings
    ) -> tuple[str, ...]:
        """The thinking efforts the sub-agents' model offers."""
        profile = settings.profiles.get(choice.provider_id) if choice.provider_id else None
        if profile is not None:
            return self._supported_turn_reasoning_efforts(
                replace(profile, model=choice.model or profile.model)
            )
        with self._lock:
            provider = self._provider
        return self._supported_turn_reasoning_efforts(provider) if provider is not None else ()

    def _subagent_model_document(
        self, choice: SubagentModel, settings: ProviderSettings
    ) -> dict[str, object]:
        if choice.provider_id is not None and choice.provider_id not in settings.profiles:
            # A profile removed since: sub-agents run on the conversation's model.
            choice = SubagentModel(effort=choice.effort)
        efforts = self._subagent_efforts(choice, settings)
        return {
            "providerId": choice.provider_id,
            "model": choice.model,
            "effort": choice.effort if choice.effort in efforts else None,
            "supportedReasoningEfforts": list(efforts),
            "providers": [
                {"id": profile.id, "name": profile.name, "model": profile.model}
                for profile in settings.profiles.values()
            ],
        }

    def _subagent_model_command(self, command: CommandEnvelope) -> GatewayReply:
        """Read or set the model sub-agents run on and their thinking effort; null follows the
        conversation. An effort the newly chosen model does not offer goes back to following."""
        if command.session_id is not None:
            raise GatewayError("invalid_session")
        path = self._subagent_model_path()
        if command.type == "subagents.model.get":
            self._require_payload(command, set())
            settings = self._load_provider_settings()
            return self._reply(
                "subagents.model.get.result",
                {
                    "epoch": self.epoch,
                    **self._subagent_model_document(load_subagent_model(path), settings),
                },
                session_id=None,
            )
        self._require_payload(command, {"providerId", "model", "effort"})
        provider_id = command.payload.get("providerId")
        model = command.payload.get("model")
        effort = command.payload.get("effort")
        if provider_id is not None:
            provider_id = self._provider_id(provider_id)
        if model is not None:
            if provider_id is None:
                raise GatewayError("invalid_model")
            model = self._turn_model_override(model)
        if effort is not None and effort not in SUBAGENT_EFFORTS:
            raise GatewayError("invalid_reasoning_effort")
        settings = self._load_provider_settings()
        if provider_id is not None and model == self._saved_provider(settings, provider_id).model:
            model = None
        choice = SubagentModel(provider_id, model, effort)
        reset = effort is not None and effort not in self._subagent_efforts(choice, settings)
        if reset:
            choice = replace(choice, effort=None)
        try:
            save_subagent_model(path, choice)
        except OSError:
            raise GatewayError("storage_unavailable") from None
        return self._reply(
            "subagents.model.set.result",
            {
                "epoch": self.epoch,
                **self._subagent_model_document(choice, settings),
                "effortReset": reset,
            },
            session_id=None,
        )

    def _subagent_provider(
        self, conversation: ProviderConfig, delegating_effort: str | None
    ) -> tuple[ProviderConfig, str | None]:
        """What a sub-agent runs on, and the effort its turns ask for (None: the model's own).

        A profile that is gone or cannot be read leaves the sub-agent on the conversation's model.
        """
        choice = load_subagent_model(self._subagent_model_path())
        provider = conversation
        if choice.provider_id is not None:
            try:
                provider = self._settings_store().resolve_config(choice.provider_id)
            except (KeyError, OSError, ProviderSettingsError, ValueError):
                provider = conversation
            else:
                if choice.model is not None:
                    provider = replace(provider, model=choice.model)
        efforts = self._supported_turn_reasoning_efforts(provider)
        return provider, subagent_effort_for(choice, delegating_effort, efforts)

    # ---- the model for light steps (light_model.py, application/model_tiers.py) ----

    def _light_model_path(self) -> Path:
        return self._database.with_name("light-model.json")

    def _light_model_for(
        self, provider: ProviderConfig, choice: LightChoice, *, read_list: bool = True
    ) -> tuple[str | None, str, list[str] | None]:
        """The model a light step runs on (None: the main model), why it is the main model
        ("" when it is not), and the provider's model list as far as it is known."""
        if choice.mode == "main":
            return None, "", self._model_lists.cached(provider)
        if choice.mode == "model" and choice.model:
            model = None if choice.model == provider.model else choice.model
            return model, "", self._model_lists.cached(provider)
        if on_device(provider.protocol.value, provider.base_url, provider.model):
            return None, "on_device", None
        listed = (
            self._model_lists.current(provider) if read_list else self._model_lists.cached(provider)
        )
        found = lighter_model(provider.protocol.value, provider.base_url, provider.model, listed)
        if found is not None:
            return found, "", listed
        if listed is None:
            return None, "no_list", None
        sibling = lighter_model(
            provider.protocol.value,
            provider.base_url,
            provider.model,
            listed,
            skip_unavailable=False,
        )
        return None, "refused" if sibling is not None else "no_sibling", listed

    def _light_subagent_provider(
        self, provider: ProviderConfig, effort: str | None, delegating_effort: str | None
    ) -> tuple[ProviderConfig, str | None, str | None]:
        """A light part's provider, its effort, and the model to fall back on (None when the
        part keeps the sub-agents' model). Reads the provider's model list when it is old."""
        choice = load_light_model(self._light_model_path()).helpers
        try:
            light, _, _ = self._light_model_for(provider, choice)
        except Exception:
            light = None
        if light is None or light == provider.model or known_unavailable(light):
            return provider, effort, None
        chosen = replace(provider, model=light)
        efforts = self._supported_turn_reasoning_efforts(chosen)
        sub = load_subagent_model(self._subagent_model_path())
        return chosen, subagent_effort_for(sub, delegating_effort, efforts), provider.model

    def _housekeeping_provider(self) -> tuple[ProviderConfig, str | None]:
        """What a housekeeping call (a commit message drafted) goes to, and the main model to fall
        back on (None when it is the main model)."""
        main = self._quick_provider()
        choice = load_light_model(self._light_model_path()).housekeeping
        try:
            light, _, _ = self._light_model_for(main, choice)
        except Exception:
            light = None
        if light is None or light == main.model or known_unavailable(light):
            return main, None
        return replace(main, model=light), main.model

    def _housekeeping_summary(self, provider: ProviderConfig) -> Callable[[str], str | None]:
        """For a host on ``provider``: the model that summarizes dropped history of a turn on a
        given model (housekeeping), asked each turn. Uses the model list as last read and never
        waits for the provider; an old or missing list is read again in the background."""

        def choose(model: str) -> str | None:
            config = provider if model == provider.model else replace(provider, model=model)
            choice = load_light_model(self._light_model_path()).housekeeping
            if choice.mode == "auto":
                self._model_lists.current_in_background(config)
            light, _, _ = self._light_model_for(config, choice, read_list=False)
            return None if light is None or known_unavailable(light) else light

        return choose

    def _light_conversation_provider(self) -> ProviderConfig | None:
        with self._lock:
            config = self._provider
        if config is not None:
            return config
        try:
            return self._quick_provider()
        except GatewayError:
            return None

    def _light_model_document(self) -> dict[str, object]:
        saved = load_light_model(self._light_model_path())
        conversation = self._light_conversation_provider()
        bases: dict[str, ProviderConfig | None] = {
            "helpers": (
                self._subagent_provider(conversation, None)[0] if conversation is not None else None
            ),
            "housekeeping": conversation,
        }
        document: dict[str, object] = {"epoch": self.epoch}
        for use in LIGHT_USES:
            choice = saved.choice(use)
            base = bases[use]
            entry: dict[str, object] = {"mode": choice.mode, "model": choice.model}
            if base is None:
                entry.update(mainModel=None, resolved=None, reason="no_provider", models=[])
            else:
                try:
                    light, reason, listed = self._light_model_for(base, choice)
                except Exception:
                    light, reason, listed = None, "no_list", None
                entry.update(
                    mainModel=base.model,
                    resolved=light,
                    reason=reason,
                    models=(listed or [])[:300],
                )
            document[use] = entry
        return document

    def _light_model_command(self, command: CommandEnvelope) -> GatewayReply:
        """Read or set the model for light steps: "auto" (a cheaper model of the same provider),
        "model" (one the user names) or "main", for sub-agent parts marked light and for
        housekeeping calls. The answer says what each stands for now."""
        if command.session_id is not None:
            raise GatewayError("invalid_session")
        if command.type == "models.light.get":
            self._require_payload(command, set())
            return self._reply(
                "models.light.get.result", self._light_model_document(), session_id=None
            )
        self._require_payload(command, {"use", "mode", "model"})
        use = command.payload.get("use")
        mode = command.payload.get("mode")
        model = command.payload.get("model")
        if use not in LIGHT_USES or mode not in LIGHT_MODES:
            raise GatewayError("invalid_payload")
        if mode == "model":
            if not valid_model(model):
                raise GatewayError("invalid_model")
        elif model is not None:
            raise GatewayError("invalid_model")
        path = self._light_model_path()
        saved = load_light_model(path)
        choice = LightChoice(str(mode), str(model) if mode == "model" else None)
        saved = (
            replace(saved, helpers=choice)
            if use == "helpers"
            else replace(saved, housekeeping=choice)
        )
        try:
            save_light_model(path, saved)
        except OSError:
            raise GatewayError("storage_unavailable") from None
        return self._reply("models.light.set.result", self._light_model_document(), session_id=None)

    @staticmethod
    def _supported_turn_reasoning_efforts(
        provider: ProviderConfig | ProviderProfile,
    ) -> tuple[str, ...]:
        if provider.protocol not in {
            ProviderProtocol.OPENAI_COMPATIBLE,
            ProviderProtocol.ANTHROPIC,
        }:
            return ()
        try:
            native = supported_reasoning_efforts(
                provider.protocol.value, provider.base_url, provider.model
            )
        except ValueError:
            # A saved LAN endpoint this process may not use over plain HTTP; it is refused when
            # chosen, and must not take the rest of the provider list down with it.
            return ()
        supported = {"none", "low", "medium", "high", "xhigh", "max"}
        return tuple(
            "off" if effort == "none" else effort for effort in native if effort in supported
        )

    @staticmethod
    def _provider_id(value: object) -> str:
        if not isinstance(value, str):
            raise GatewayError("invalid_provider")
        try:
            credential_target(value, "https://validation.invalid")
        except ValueError:
            raise GatewayError("invalid_provider") from None
        return value

    @staticmethod
    def _provider_text(value: object, *, max_chars: int, allow_empty: bool) -> str:
        if not isinstance(value, str) or len(value) > max_chars:
            raise GatewayError("invalid_provider")
        normalized = value.strip()
        if not allow_empty and not normalized:
            raise GatewayError("invalid_provider")
        try:
            normalized.encode("utf-8")
        except UnicodeEncodeError:
            raise GatewayError("invalid_provider") from None
        return normalized

    def _optimize_prompt(self, command: CommandEnvelope) -> GatewayReply:
        self._require_payload(command, {"prompt"}, optional={"providerId", "model"})
        self._require_selected_session(command.session_id, allow_unselected=True)
        prompt = command.payload.get("prompt")
        if not isinstance(prompt, str) or not prompt.strip() or len(prompt) > _MAX_PROMPT_CHARS:
            raise GatewayError("invalid_prompt")
        raw_provider_id = command.payload.get("providerId")
        raw_model = command.payload.get("model")
        if raw_provider_id is not None and not isinstance(raw_provider_id, str):
            raise GatewayError("invalid_provider")
        if raw_model is not None and (not isinstance(raw_model, str) or not raw_model.strip()):
            raise GatewayError("invalid_provider")
        host = self._host
        if host is None or self._runtime_state != "ready":
            raise GatewayError("runtime_unavailable")
        provider_config: ProviderConfig | None = None
        if raw_provider_id is not None:
            provider_id = self._provider_id(raw_provider_id)
            try:
                self._saved_provider(self._load_provider_settings(), provider_id)
                config = self._settings_store().resolve_config(provider_id)
            except (KeyError, OSError, ProviderSettingsError, ValueError):
                raise GatewayError("unknown_provider") from None
            if raw_model is not None:
                config = replace(config, model=raw_model.strip())
                config.validate()
            provider_config = config
        elif raw_model is not None:
            if self._provider is None:
                raise GatewayError("runtime_unavailable")
            provider_config = replace(self._provider, model=raw_model.strip())
            provider_config.validate()
        try:
            future = host.optimize_prompt(prompt, provider_config=provider_config)
            optimized = future.result(timeout=_PROVIDER_TEST_TIMEOUT_SECONDS)
        except TimeoutError:
            raise GatewayError("prompt_optimization_timeout") from None
        except GatewayError:
            raise
        except Exception as exc:
            code = str(exc).strip()
            if code == "runtime_busy":
                raise GatewayError("runtime_busy") from None
            if code in {"prompt_optimization_empty", "runtime_unavailable"}:
                raise GatewayError(code) from None
            raise GatewayError("prompt_optimization_failed") from exc
        active_provider = provider_config or host.settings.provider
        active_provider_id = active_provider.id
        active_model = active_provider.model
        return self._reply(
            "prompt.optimize.result",
            {
                "epoch": self.epoch,
                "optimizedPrompt": optimized,
                "providerId": active_provider_id,
                "model": active_model,
            },
            session_id=command.session_id,
        )

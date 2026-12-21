"""Settings > Mail: the mailboxes the mail tools use, kept in the credential store.

The authorization code goes from the window to the store and is never sent back: replies carry
the accounts (address, servers, user name), the providers the window offers, and what signing in
to each server found.
"""

from __future__ import annotations

from collections.abc import Mapping
from typing import Any

from agent_workspace.tools import mail_tools as _mail
from agent_workspace.ui_gateway.gateway_common import GatewayError, GatewayReply
from agent_workspace.ui_gateway.gateway_state import GatewayState
from agent_workspace.ui_gateway.protocol import CommandEnvelope

MAIL_COMMANDS = frozenset({"mail.status", "mail.check", "mail.account.add", "mail.account.delete"})
# Signing in to the servers (seconds): on the threads that wait for the network, off the reader.
MAIL_NETWORK_COMMANDS = frozenset({"mail.check", "mail.account.add"})
_ERRORS = {
    "rejected": "mail_login_rejected",
    "unsupported": "mail_provider_unsupported",
    "invalid": "invalid_mail_account",
    "missing": "unknown_mail_account",
    "storage": "mail_storage_failed",
}


class MailCommands(GatewayState):
    def _mail_command(self, command: CommandEnvelope) -> GatewayReply:
        if command.session_id is not None:
            raise GatewayError("invalid_session")
        kind = command.type
        required = {
            "mail.status": set(),
            "mail.check": {"accountId"},
            "mail.account.add": {"account", "secret"},
            "mail.account.delete": {"accountId"},
        }[kind]
        self._require_payload(command, required)
        # The store the provider keys and MCP credentials are kept in (the system's).
        store = self._mcp_credentials()
        payload = command.payload
        try:
            if kind == "mail.account.add":
                fields = payload.get("account")
                if not isinstance(fields, Mapping):
                    raise GatewayError("invalid_mail_account")
                result: dict[str, Any] = _mail.add_account(fields, payload.get("secret"), store)
            elif kind == "mail.check":
                result = _mail.check_account(payload.get("accountId"), store)
            elif kind == "mail.account.delete":
                result = _mail.remove_account(payload.get("accountId"), store)
            else:
                result = _mail.account_list(store)
        except _mail.MailError as error:
            raise GatewayError(_ERRORS.get(error.code, "mail_failed")) from None
        except OSError:
            raise GatewayError("mail_storage_failed") from None
        return self._reply(f"{kind}.result", {"epoch": self.epoch, "mail": result}, session_id=None)


__all__ = ["MAIL_COMMANDS", "MAIL_NETWORK_COMMANDS", "MailCommands"]

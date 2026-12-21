"""Settings > GitHub: the token the github tools use, kept in the credential store.

The token goes from the window to the store and is never sent back: replies carry the account
GitHub named (login, token kind, expiry) and the permissions a token needs.
"""

from __future__ import annotations

from typing import Any

from agent_workspace.tools import github as _github
from agent_workspace.ui_gateway.gateway_common import GatewayError, GatewayReply
from agent_workspace.ui_gateway.gateway_state import GatewayState
from agent_workspace.ui_gateway.protocol import CommandEnvelope

GITHUB_COMMANDS = frozenset(
    {"github.status", "github.check", "github.token.set", "github.token.delete"}
)
# A request to GitHub (seconds): on the threads that wait for GitHub, off the reader thread.
GITHUB_NETWORK_COMMANDS = frozenset({"github.check", "github.token.set"})


class GitHubCommands(GatewayState):
    def _github_command(self, command: CommandEnvelope) -> GatewayReply:
        if command.session_id is not None:
            raise GatewayError("invalid_session")
        kind = command.type
        self._require_payload(command, {"secret"} if kind == "github.token.set" else set())
        # The store the provider keys and MCP credentials are kept in (the system's).
        store = self._mcp_credentials()
        try:
            if kind == "github.token.set":
                try:
                    token = _github.clean_token(command.payload.get("secret"))
                except ValueError:
                    raise GatewayError("invalid_github_token") from None
                try:
                    account: dict[str, Any] = _github.save_token(token, store)
                except ValueError:
                    raise GatewayError("github_token_rejected") from None
            elif kind == "github.token.delete":
                account = _github.remove_token(store)
            elif kind == "github.check":
                account = _github.check_account(store)
            else:
                account = _github.account_status(store)
        except (OSError, _github.GitHubError):
            raise GatewayError("github_token_failed") from None
        return self._reply(
            f"{kind}.result", {"epoch": self.epoch, "github": account}, session_id=None
        )


__all__ = ["GITHUB_COMMANDS", "GITHUB_NETWORK_COMMANDS", "GitHubCommands"]

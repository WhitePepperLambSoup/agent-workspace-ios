"""Answers the app's model requests with recorded replies of a real model, for the store screenshots.

    python3 replay_server.py <replies.json> [port]

The app in the Simulator runs each task itself (tools, files, the Python sandbox); only the model's
turns come from the recording, so no key is needed on the build machine. replies.json is a list of
{"prompt": the user's message, "replies": [one server-sent-events text per model turn]}. A request is
answered with the turn that follows the assistant messages already in it.
"""

from __future__ import annotations

import json
import sys
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


def text_of(content: object) -> str:
    if isinstance(content, str):
        return content
    if isinstance(content, list):
        return "\n".join(str(part.get("text") or "") for part in content if isinstance(part, dict))
    return ""


def place(messages: list[dict], prompts: list[str]) -> tuple[str, int] | None:
    """The recorded prompt this request continues and how many model turns it already has."""
    for index in range(len(messages) - 1, -1, -1):
        if messages[index].get("role") != "user":
            continue
        text = text_of(messages[index].get("content"))
        for prompt in prompts:
            if prompt in text:
                turns = sum(1 for message in messages[index + 1 :] if message.get("role") == "assistant")
                return prompt, turns
    return None


class Handler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    recorded: dict[str, list[str]] = {}

    def log_message(self, format: str, *args: object) -> None:
        print(time.strftime("%H:%M:%S"), format % args, flush=True)

    def _send(self, status: int, kind: str, body: bytes) -> None:
        self.send_response(status)
        self.send_header("Content-Type", kind)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self) -> None:
        self._send(200, "application/json", json.dumps({"object": "list", "data": []}).encode())

    def do_POST(self) -> None:
        request = json.loads(self.rfile.read(int(self.headers.get("Content-Length") or 0)) or b"{}")
        found = place(request.get("messages") or [], list(self.recorded))
        replies = self.recorded.get(found[0], []) if found else []
        if not found or found[1] >= len(replies):
            print("no recorded reply:", found, flush=True)
            self._send(400, "application/json", b'{"error": {"message": "no recorded reply"}}')
            return
        print(f"turn {found[1] + 1} of {len(replies)}: {found[0][:40]}", flush=True)
        self._send(200, "text/event-stream; charset=utf-8", replies[found[1]].encode("utf-8"))


def main() -> None:
    entries = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    Handler.recorded = {entry["prompt"]: entry["replies"] for entry in entries}
    port = int(sys.argv[2]) if len(sys.argv) > 2 else 8899
    print(f"replaying {len(entries)} conversations on 127.0.0.1:{port}", flush=True)
    ThreadingHTTPServer(("127.0.0.1", port), Handler).serve_forever()


if __name__ == "__main__":
    main()

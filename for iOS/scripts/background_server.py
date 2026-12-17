"""A stand-in for a model service, for scripts/background_check.sh: it answers a task in slow steps
and writes down who asked and when.

    python3 background_server.py <port> <log file> [seconds to think]

A conversation is answered by how many answers it has had already:
1. words, one a second for a minute (the app is left meanwhile);
2. after `THINK` seconds, a call of list_files;
3. after `THINK` seconds, another one;
4. after `THINK` seconds, the final answer.
An answer that was cut off midway and is asked for again counts as had: it goes on with the next.
The log says "app" for a request the app's engine made and "iOS" for one the system made for it.
"""

from __future__ import annotations

import json
import sys
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

THINK = 12
WORDS = 60


def event(delta: dict, finish: str | None = None) -> bytes:
    choice = {"index": 0, "delta": delta, "finish_reason": finish}
    return b"data: " + json.dumps({"choices": [choice]}).encode() + b"\n\n"


class Handler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    log: Path
    count = 0
    think = THINK

    def log_message(self, format: str, *args: object) -> None:
        pass

    def note(self, text: str) -> None:
        line = f"{time.time():.1f} {time.strftime('%H:%M:%S')} {text}"
        print(line, flush=True)
        with self.log.open("a", encoding="utf-8") as file:
            file.write(line + "\n")

    def do_GET(self) -> None:
        body = json.dumps({"object": "list", "data": [{"id": "test-model", "object": "model"}]}).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self) -> None:
        request = json.loads(self.rfile.read(int(self.headers.get("Content-Length") or 0)) or b"{}")
        messages = request.get("messages") or []
        turn = 1 + sum(1 for item in messages if item.get("role") == "assistant")
        # The words the engine resumes a task with after the app was ended.
        resumed = any("Resume the interrupted" in str(item.get("content")) for item in messages)
        # The engine's own headers go along with either; this one only iOS adds.
        who = "iOS" if self.headers.get("Accept-Language") else "app"
        Handler.count += 1
        number = Handler.count
        self.note(f"request {number} from {who}: turn {turn}{', after a restart' if resumed else ''}")
        self.send_response(200)
        self.send_header("Content-Type", "text/event-stream")
        self.send_header("Connection", "close")
        self.end_headers()
        self.close_connection = True
        try:
            if turn == 1:
                for word in range(WORDS):
                    self.wfile.write(event({"content": f"word {word + 1}, "}))
                    self.wfile.flush()
                    time.sleep(1)
                self.wfile.write(event({}, "stop"))
            else:
                # Servers send a comment now and then while the model thinks.
                for _ in range(self.think):
                    self.wfile.write(b": keep-alive\n\n")
                    self.wfile.flush()
                    time.sleep(1)
                if turn < 4:
                    call = {"index": 0, "id": f"call-{number}", "type": "function",
                            "function": {"name": "list_files", "arguments": "{}"}}
                    self.wfile.write(event({"tool_calls": [call]}) + event({}, "tool_calls"))
                else:
                    self.wfile.write(event({"content": "All steps are done."}) + event({}, "stop"))
            self.wfile.write(b"data: [DONE]\n\n")
            self.wfile.flush()
            self.note(f"request {number} answered")
        except OSError:
            self.note(f"request {number} was dropped")


def main() -> None:
    Handler.log = Path(sys.argv[2])
    if len(sys.argv) > 3:
        Handler.think = int(sys.argv[3])
    ThreadingHTTPServer(("0.0.0.0", int(sys.argv[1])), Handler).serve_forever()


if __name__ == "__main__":
    main()

from __future__ import annotations

import importlib.util
from http.server import ThreadingHTTPServer
from pathlib import Path

HOST = "127.0.0.1"
PORT = 5328
CHAT_PATH = Path(__file__).resolve().parent.parent / "api" / "chat.py"


def load_handler():
    spec = importlib.util.spec_from_file_location("maurya_chat", CHAT_PATH)
    if spec is None or spec.loader is None:
        raise RuntimeError(f"Could not load {CHAT_PATH}")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module.handler


def main() -> None:
    server = ThreadingHTTPServer((HOST, PORT), load_handler())
    print(f"Chat API listening on http://{HOST}:{PORT}/api/chat", flush=True)
    server.serve_forever()


if __name__ == "__main__":
    main()

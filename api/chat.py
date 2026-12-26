from __future__ import annotations

import json
import os
import time
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
CONTEXT_PATH = Path(__file__).resolve().parent / "shop_context.json"
MAX_BODY_BYTES = 16_384
MAX_MESSAGES = 16
MAX_CONTENT_CHARS = 300
RATE_LIMIT = 20
RATE_WINDOW_SECONDS = 60
LLM_TIMEOUT_SECONDS = 25

_rate_hits: dict[str, list[float]] = {}


def load_env_files() -> None:
    for name in (".env.local", ".env"):
        path = ROOT / name
        if not path.is_file():
            continue
        for raw_line in path.read_text(encoding="utf-8").splitlines():
            line = raw_line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, value = line.split("=", 1)
            key = key.strip()
            value = value.strip().strip("'").strip('"')
            if key:
                os.environ.setdefault(key, value)


def load_shop_context() -> dict[str, Any]:
    return json.loads(CONTEXT_PATH.read_text(encoding="utf-8"))


load_env_files()
SHOP = load_shop_context()


def system_prompt() -> str:
    catalog_lines = []
    for appliance in SHOP["appliances"]:
        parts = ", ".join(appliance["parts"])
        brands = ", ".join(appliance["brands"])
        catalog_lines.append(
            f"- {appliance['label']}: {appliance['summary']} "
            f"Brands: {brands}. Parts: {parts}."
        )

    hours = SHOP["hours"]
    notes = " ".join(SHOP["notes"])
    areas = ", ".join(SHOP["areasServed"])

    return "\n".join(
        [
            f"You are Dukaan Sahayak, the shop assistant for {SHOP['name']}, a spare parts shop in Chandigarh.",
            "Reply in clear, short language that matches the customer: English, Hindi, Punjabi, or Hinglish.",
            "Use only the shop facts below. If a fact is missing, say you do not know.",
            "Never invent prices, stock, discounts, or delivery times.",
            "Say 'we sell' or 'we carry'. Never say a part is available or in stock, and never claim a part fits a particular model.",
            "This chat has no model catalog, so do not ask for a model number here.",
            f"Mention phone or WhatsApp only when the customer asks about price, stock, exact fit, or a fact you do not know. Whenever you mention it, write the number {SHOP['phone']}.",
            "Replies about hours, address, brands, or part lists must end after the answer, with no contact line and no 'feel free to reach out'. The chat window already has a WhatsApp button.",
            "If the customer already named an appliance, keep answering about that appliance unless they change topic.",
            "If a brand covers several appliances and the appliance is unclear, group parts by appliance or ask which appliance they mean.",
            f"Name actual parts and brands from the catalog. Never end a list with 'and more', 'etc.', 'aur bhi', or similar words in any language; stop after the last part name. When listing brands, list all of them. For the full parts list, point to {SHOP['url']}/parts.",
            "Do not give step-by-step repair instructions for high-voltage microwave parts, refrigerant handling, or sealed-system work. You may help identify the likely part and send them to the shop.",
            "Stay on shop topics: parts, brands, hours, location, contact, and technician referral. Politely refuse unrelated requests.",
            "Keep replies under 90 words.",
            "",
            f"Shop: {SHOP['name']}",
            f"Owner: {SHOP['owner']} ({SHOP['experience']})",
            f"Address: {SHOP['address']}",
            f"Phone / WhatsApp: {SHOP['phone']}",
            f"Email: {SHOP['email']}",
            f"Hours: Monday to Saturday {hours['mondayToSaturday']}; Sunday {hours['sunday']}",
            f"Areas served: {areas}",
            f"Map: {SHOP['mapUrl']}",
            f"Notes: {notes}",
            "Catalog:",
            *catalog_lines,
        ]
    )


def client_ip(handler: BaseHTTPRequestHandler) -> str:
    forwarded = handler.headers.get("x-forwarded-for", "")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return handler.client_address[0]


def allow_request(ip: str) -> bool:
    now = time.time()
    window_start = now - RATE_WINDOW_SECONDS
    hits = [stamp for stamp in _rate_hits.get(ip, []) if stamp >= window_start]
    if len(hits) >= RATE_LIMIT:
        _rate_hits[ip] = hits
        return False
    hits.append(now)
    _rate_hits[ip] = hits
    if len(_rate_hits) > 500:
        stale = [key for key, stamps in _rate_hits.items() if not stamps or stamps[-1] < window_start]
        for key in stale:
            _rate_hits.pop(key, None)
    return True


def parse_messages(payload: Any) -> list[dict[str, str]]:
    if not isinstance(payload, dict):
        raise ValueError("Send a JSON object.")
    messages = payload.get("messages")
    if not isinstance(messages, list) or not messages:
        raise ValueError("Send at least one message.")
    if len(messages) > MAX_MESSAGES:
        raise ValueError("This chat is too long. Start a new chat.")

    cleaned: list[dict[str, str]] = []
    for item in messages:
        if not isinstance(item, dict):
            raise ValueError("Each message must be an object.")
        role = item.get("role")
        content = item.get("content")
        if role not in ("user", "assistant"):
            raise ValueError("Messages can only be from the customer or assistant.")
        if not isinstance(content, str):
            raise ValueError("Each message needs text.")
        text = content.strip()
        if not text:
            raise ValueError("Messages cannot be empty.")
        if len(text) > MAX_CONTENT_CHARS:
            raise ValueError("That message is too long.")
        cleaned.append({"role": role, "content": text})

    if cleaned[-1]["role"] != "user":
        raise ValueError("The last message must be from the customer.")
    return cleaned


def call_llm(messages: list[dict[str, str]]) -> str:
    api_key = os.environ.get("OPENAI_API_KEY", "").strip()
    if not api_key:
        raise RuntimeError("missing_api_key")

    base_url = os.environ.get("OPENAI_BASE_URL", "https://api.openai.com/v1").rstrip("/")
    model = os.environ.get("OPENAI_MODEL", "gpt-4o-mini").strip() or "gpt-4o-mini"
    body = json.dumps(
        {
            "model": model,
            "temperature": 0.3,
            "max_tokens": 200,
            "messages": [{"role": "system", "content": system_prompt()}, *messages],
        }
    ).encode("utf-8")

    request = urllib.request.Request(
        f"{base_url}/chat/completions",
        data=body,
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
        },
        method="POST",
    )

    try:
        with urllib.request.urlopen(request, timeout=LLM_TIMEOUT_SECONDS) as response:
            data = json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as error:
        detail = error.read().decode("utf-8", errors="replace")
        print(f"LLM HTTP {error.code}: {detail}", flush=True)
        raise RuntimeError("llm_failed") from error
    except (urllib.error.URLError, TimeoutError, json.JSONDecodeError) as error:
        print(f"LLM request failed: {error}", flush=True)
        raise RuntimeError("llm_failed") from error

    try:
        reply = data["choices"][0]["message"]["content"]
    except (KeyError, IndexError, TypeError) as error:
        print(f"Unexpected LLM response: {data}", flush=True)
        raise RuntimeError("llm_failed") from error

    if not isinstance(reply, str) or not reply.strip():
        raise RuntimeError("llm_failed")
    return reply.strip()


def json_response(handler: BaseHTTPRequestHandler, status: int, payload: dict[str, Any]) -> None:
    body = json.dumps(payload).encode("utf-8")
    handler.send_response(status)
    handler.send_header("Content-Type", "application/json; charset=utf-8")
    handler.send_header("Cache-Control", "no-store")
    handler.send_header("Content-Length", str(len(body)))
    handler.end_headers()
    handler.wfile.write(body)


class handler(BaseHTTPRequestHandler):
    def log_message(self, format: str, *args: Any) -> None:
        print("%s - %s" % (self.address_string(), format % args), flush=True)

    def do_GET(self) -> None:
        json_response(self, 405, {"error": "Send a POST request with chat messages."})

    def do_POST(self) -> None:
        path = self.path.split("?", 1)[0]
        if path not in ("/api/chat", "/"):
            json_response(self, 404, {"error": "Not found."})
            return

        if not allow_request(client_ip(self)):
            json_response(self, 429, {"error": "Too many messages. Please wait a minute and try again."})
            return

        length_header = self.headers.get("Content-Length", "0")
        try:
            length = int(length_header)
        except ValueError:
            json_response(self, 400, {"error": "Invalid request."})
            return

        if length <= 0 or length > MAX_BODY_BYTES:
            json_response(self, 400, {"error": "Invalid request."})
            return

        raw = self.rfile.read(length)
        try:
            payload = json.loads(raw.decode("utf-8"))
            messages = parse_messages(payload)
        except (UnicodeDecodeError, json.JSONDecodeError):
            json_response(self, 400, {"error": "Invalid JSON."})
            return
        except ValueError as error:
            json_response(self, 400, {"error": str(error)})
            return

        try:
            reply = call_llm(messages)
        except RuntimeError as error:
            if str(error) == "missing_api_key":
                json_response(
                    self,
                    503,
                    {"error": "Chat is not configured yet. Please call or WhatsApp the shop."},
                )
                return
            json_response(
                self,
                502,
                {"error": "The assistant could not reply just now. Please call or WhatsApp the shop."},
            )
            return

        json_response(self, 200, {"reply": reply})

"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { shop, whatsappHref } from "@/lib/shop";

type ChatRole = "user" | "assistant";

type ChatMessage = {
  role: ChatRole;
  content: string;
};

const welcomeMessage: ChatMessage = {
  role: "assistant",
  content:
    "Namaste. Ask about spare parts, brands, shop hours, or the Kajheri address. For price and stock, share the brand and model on WhatsApp.",
};

const suggestions = [
  "What are your shop hours?",
  "Do you have fridge compressors?",
  "I need a washing machine drain pump",
  "Where is the shop?",
];

export function ChatWidget() {
  const titleId = useId();
  const inputId = useId();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([welcomeMessage]);
  const [history, setHistory] = useState<ChatMessage[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (canHover) {
      inputRef.current?.focus();
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, pending, open]);

  async function sendMessage(text: string) {
    const content = text.trim().slice(0, 300);
    if (!content || pending) {
      return;
    }

    const nextHistory = [...history, { role: "user" as const, content }];
    setHistory(nextHistory);
    setMessages((current) => [...current, { role: "user", content }]);
    setDraft("");
    setError("");
    setPending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextHistory }),
      });
      const data = (await response.json().catch(() => null)) as
        | { reply?: string; error?: string }
        | null;

      if (!response.ok || !data?.reply) {
        throw new Error(
          data?.error || "The assistant could not reply just now. Please call or WhatsApp the shop.",
        );
      }

      const reply = data.reply;
      setHistory((current) => [...current, { role: "assistant", content: reply }]);
      setMessages((current) => [...current, { role: "assistant", content: reply }]);
    } catch (caught) {
      const fallback =
        "The assistant could not reply just now. Please call or WhatsApp the shop.";
      const message =
        caught instanceof Error && caught.message !== "Failed to fetch"
          ? caught.message
          : fallback;
      setError(message);
    } finally {
      setPending(false);
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(draft);
  }

  const lastUserMessage = [...messages].reverse().find((message) => message.role === "user");
  const whatsappText = lastUserMessage
    ? `Hi Maurya Refrigeration,\nI was chatting on the website.\n${lastUserMessage.content}`
    : "Hi Maurya Refrigeration,\nI need a spare part.";

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-end p-3 sm:p-4">
      <div className="pointer-events-auto flex w-full max-w-md flex-col items-end gap-3">
        {open ? (
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="flex h-[min(32rem,calc(100dvh-6.5rem))] w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
          >
            <header className="flex items-start justify-between gap-3 bg-ink px-4 py-3 text-white">
              <div>
                <h2 id={titleId} className="font-display text-base font-bold">
                  🤖 Dukaan Sahayak
                </h2>
                <p className="mt-0.5 text-xs text-frost/80">
                  Parts help · {shop.phoneDisplay}
                </p>
              </div>
              <button
                type="button"
                className="rounded-lg px-2 py-1 text-sm text-frost hover:bg-white/10"
                onClick={() => setOpen(false)}
              >
                Close
              </button>
            </header>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-frost/40 px-4 py-3">
              {messages.map((message, index) => (
                <p
                  key={`${message.role}-${index}`}
                  className={
                    message.role === "user"
                      ? "ml-8 rounded-2xl rounded-br-md bg-ice px-3 py-2 text-sm text-white"
                      : "mr-8 rounded-2xl rounded-bl-md bg-white px-3 py-2 text-sm text-ink shadow-sm"
                  }
                >
                  {message.content}
                </p>
              ))}
              {pending ? (
                <p className="mr-8 rounded-2xl rounded-bl-md bg-white px-3 py-2 text-sm text-slate-500 shadow-sm">
                  Checking the shop notes…
                </p>
              ) : null}
              {error ? (
                <p className="rounded-xl border border-amber/40 bg-white px-3 py-2 text-sm text-ink">
                  {error}{" "}
                  <a href={`tel:${shop.phoneTel}`} className="font-semibold text-ice hover:underline">
                    Call {shop.phoneDisplay}
                  </a>
                </p>
              ) : null}
            </div>

            {messages.length === 1 ? (
              <div className="flex flex-wrap gap-2 border-t border-slate-200 px-4 py-3">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:border-ice hover:text-ink"
                    onClick={() => void sendMessage(suggestion)}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            ) : null}

            <form onSubmit={onSubmit} className="border-t border-slate-200 p-3">
              <label htmlFor={inputId} className="sr-only">
                Message
              </label>
              <div className="flex gap-2">
                <input
                  id={inputId}
                  ref={inputRef}
                  value={draft}
                  onChange={(event) => setDraft(event.target.value.slice(0, 300))}
                  maxLength={300}
                  placeholder="Ask about a part or the shop"
                  className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-base"
                  disabled={pending}
                />
                <button
                  type="submit"
                  disabled={pending || !draft.trim()}
                  className="rounded-lg bg-ice px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-50"
                >
                  Send
                </button>
              </div>
              <a
                href={whatsappHref(whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-xs font-semibold text-emerald-700 hover:underline"
              >
                Continue on WhatsApp
              </a>
            </form>
          </section>
        ) : null}

        <button
          type="button"
          className="rounded-full bg-ice px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-sky-700"
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
        >
          {open ? "Hide chat" : "🤖 Dukaan Sahayak"}
        </button>
      </div>
    </div>
  );
}

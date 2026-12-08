"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Message = { role: "user" | "assistant"; content: string; error?: boolean };

const SUGGESTIONS = [
  "What does Eljan work on now?",
  "Best projects?",
  "Experience with AI?",
];

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm an AI assistant that knows Eljan's experience, projects and skills. What would you like to know?",
    },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Keep the log scrolled to the newest line (only the log, not the page).
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function send(text: string) {
    const question = text.trim();
    if (!question || busy) return;
    setInput("");
    setBusy(true);

    const history = [...messages.filter((m) => !m.error), { role: "user" as const, content: question }];
    setMessages([...history, { role: "assistant", content: "" }]);

    const setLast = (fn: (m: Message) => Message) =>
      setMessages((ms) => [...ms.slice(0, -1), fn(ms[ms.length - 1])]);

    const ctrl = new AbortController();
    abortRef.current = ctrl;
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // The greeting is UI only; the API wants the conversation to start with the visitor.
        body: JSON.stringify({
          messages: history.slice(1).map(({ role, content }) => ({ role, content })),
        }),
        signal: ctrl.signal,
      });
      if (!res.ok || !res.body) {
        const err = await res.json().catch(() => null);
        throw new Error(err?.error ?? "Something went wrong.");
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        setLast((m) => ({ ...m, content: m.content + chunk }));
      }
    } catch (e) {
      if ((e as Error).name === "AbortError") return;
      setLast(() => ({
        role: "assistant",
        content: (e as Error).message || "Something went wrong.",
        error: true,
      }));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-2 p-1 max-md:h-[440px]">
      <div
        ref={listRef}
        role="log"
        aria-live="polite"
        className="field98 min-h-0 flex-1 overflow-y-auto overscroll-contain p-2! text-[13px] leading-relaxed"
      >
        {messages.map((m, i) => (
          <p key={i} className="mb-1.5 whitespace-pre-wrap">
            <b className={m.role === "user" ? "text-[#800000]" : "text-navy"}>
              {m.role === "user" ? "You" : "Eljan.bot"}:
            </b>{" "}
            <span className={cn(m.error && "text-[#c00000]")}>
              {m.content || (busy && i === messages.length - 1 ? "typing…" : "")}
            </span>
          </p>
        ))}
      </div>

      <div className="flex flex-wrap gap-1">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            disabled={busy}
            onClick={() => send(s)}
            className="btn98 min-w-0! px-2! text-[12px]!"
          >
            {s}
          </button>
        ))}
      </div>

      <form
        className="flex gap-1.5"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <label htmlFor="chat-input" className="sr-only">
          Ask a question about Eljan
        </label>
        <input
          id="chat-input"
          value={input}
          maxLength={1000}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything about Eljan…"
          autoComplete="off"
          className="field98 min-w-0 flex-1"
        />
        <button type="submit" disabled={busy || !input.trim()} className="btn98">
          Send
        </button>
      </form>
    </div>
  );
}

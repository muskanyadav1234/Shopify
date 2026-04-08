"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** One message in the conversation (matches API / OpenAI roles). */
export type ChatRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
}

interface ChatWidgetProps {
  /** When true, used inside the embed iframe (transparent background). */
  embedded?: boolean;
}

/**
 * Floating chat UI: launcher button, expandable panel, message list, input.
 * Beginner-friendly: state is local; API is called from the client to `/api/chat`.
 */
export function ChatWidget({ embedded = false }: ChatWidgetProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Keep the latest messages visible when new content arrives.
  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isLoading, open]);

  const sendMessage = useCallback(async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    setError(null);
    setInput("");

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      // Build payload: full history so the model has context.
      const history = [...messages, userMsg].map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });

      const data = (await res.json()) as { reply?: string; error?: string };

      if (!res.ok) {
        throw new Error(data.error || `Request failed (${res.status})`);
      }

      if (!data.reply) {
        throw new Error("No reply from server");
      }

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: data.reply!,
        },
      ]);
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Something went wrong";
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading, messages]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void sendMessage();
    }
  };

  const shellClass = embedded
    ? "pointer-events-none fixed inset-0 z-[2147483646] bg-transparent"
    : "pointer-events-none fixed inset-0 z-50";

  return (
    <div className={shellClass}>
      {/* Launcher: stays bottom-right; pointer-events auto only on interactive layer */}
      <div className="pointer-events-none fixed bottom-0 right-0 flex flex-col items-end gap-3 p-4 sm:p-6">
        <div className="pointer-events-auto flex max-w-[100vw] flex-col items-end">
          {/* Chat panel */}
          {open && (
            <div
              className="mb-2 flex h-[min(28rem,calc(100vh-8rem))] w-[min(100vw-2rem,22rem)] flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xl shadow-slate-900/10 ring-1 ring-slate-900/5"
              role="dialog"
              aria-label="Chat"
            >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-3 text-white">
              <div>
                <p className="text-sm font-semibold">Assistant</p>
                <p className="text-xs text-white/80">We typically reply instantly</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-white/90 transition hover:bg-white/10 hover:text-white"
                aria-label="Close chat"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div
              ref={listRef}
              className="flex-1 space-y-3 overflow-y-auto bg-slate-50/80 px-3 py-3"
            >
              {messages.length === 0 && !isLoading && (
                <p className="rounded-xl bg-white px-3 py-2 text-sm text-slate-600 shadow-sm ring-1 ring-slate-100">
                  Hi! Ask anything — I use your OpenAI key on the server.
                </p>
              )}

              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed shadow-sm ${
                      m.role === "user"
                        ? "bg-indigo-600 text-white"
                        : "border border-slate-100 bg-white text-slate-800"
                    }`}
                  >
                    <span className="whitespace-pre-wrap break-words">{m.content}</span>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-2 rounded-2xl border border-slate-100 bg-white px-3 py-2 text-sm text-slate-500 shadow-sm">
                    <span
                      className="inline-flex h-2 w-2 animate-bounce rounded-full bg-indigo-400 [animation-delay:-0.3s]"
                      aria-hidden
                    />
                    <span
                      className="inline-flex h-2 w-2 animate-bounce rounded-full bg-indigo-400 [animation-delay:-0.15s]"
                      aria-hidden
                    />
                    <span className="inline-flex h-2 w-2 animate-bounce rounded-full bg-indigo-400" aria-hidden />
                    <span className="sr-only">Assistant is typing</span>
                  </div>
                </div>
              )}

              {error && (
                <div
                  className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800"
                  role="alert"
                >
                  {error}
                </div>
              )}
            </div>

            {/* Input */}
            <div className="border-t border-slate-100 bg-white p-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  placeholder="Type a message…"
                  disabled={isLoading}
                  className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-60"
                  aria-label="Message"
                />
                <button
                  type="button"
                  onClick={() => void sendMessage()}
                  disabled={isLoading || !input.trim()}
                  className="shrink-0 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
          )}

          {/* Floating toggle button */}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-700 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-indigo-500/40"
            aria-expanded={open}
            aria-label={open ? "Close chat" : "Open chat"}
          >
            {open ? (
              <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            ) : (
              <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

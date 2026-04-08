import OpenAI from "openai";
import type { ChatCompletionMessageParam } from "openai/resources/chat/completions";
import { NextResponse } from "next/server";

/**
 * Server-side OpenAI client. The API key never leaves the server.
 * Set OPENAI_API_KEY in `.env.local` for local development.
 */
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY ?? "",
});

type IncomingMessage = { role?: string; content?: unknown };

/**
 * POST /api/chat
 * Body: { messages: { role: "user" | "assistant", content: string }[] }
 * Returns: { reply: string } on success, or { error: string } with 4xx/5xx.
 */
export async function POST(request: Request) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        {
          error:
            "Server misconfiguration: OPENAI_API_KEY is not set. Add it to .env.local and restart.",
        },
        { status: 500 },
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    const messagesRaw = (body as { messages?: unknown }).messages;
    if (!Array.isArray(messagesRaw)) {
      return NextResponse.json(
        { error: 'Expected JSON body: { "messages": [...] }' },
        { status: 400 },
      );
    }

    const messages: ChatCompletionMessageParam[] = (
      messagesRaw as IncomingMessage[]
    )
      .map((m) => {
        const role: "user" | "assistant" =
          m.role === "assistant" ? "assistant" : "user";
        const content = typeof m.content === "string" ? m.content : "";
        return { role, content };
      })
      .filter((m) => m.content.trim().length > 0);

    if (messages.length === 0) {
      return NextResponse.json(
        { error: "No non-empty messages to send" },
        { status: 400 },
      );
    }

    const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

    const completion = await openai.chat.completions.create({
      model,
      messages: [
        {
          role: "system",
          content:
            "You are a helpful assistant for a website chat widget. Keep answers concise and friendly.",
        },
        ...messages,
      ],
    });

    const reply = completion.choices[0]?.message?.content?.trim() ?? "";
    if (!reply) {
      return NextResponse.json(
        { error: "Empty response from model" },
        { status: 502 },
      );
    }

    return NextResponse.json({ reply });
  } catch (err) {
    console.error("[api/chat]", err);
    const message =
      err instanceof Error ? err.message : "Unexpected error calling OpenAI";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

import { ChatWidget } from "@/components/ChatWidget";

/**
 * Demo page: same chat widget as `/widget`, shown inline for local testing.
 */
export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col bg-slate-50 px-4 py-16">
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
        AI Chat Widget
      </h1>
      <p className="mt-3 text-slate-600">
        Floating widget (bottom right). Click the button to open the chat. Add{" "}
        <code className="rounded bg-slate-200 px-1.5 py-0.5 text-sm">
          OPENAI_API_KEY
        </code>{" "}
        to <code className="rounded bg-slate-200 px-1.5 py-0.5 text-sm">.env.local</code>{" "}
        for live replies.
      </p>
      <ChatWidget />
    </main>
  );
}

import { ChatWidget } from "@/components/ChatWidget";

/**
 * Standalone page loaded inside an iframe from `public/embed.js`.
 * Styles are isolated from the parent site because the iframe is a separate document.
 */
export default function WidgetEmbedPage() {
  return <ChatWidget embedded />;
}

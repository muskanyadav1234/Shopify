import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Chat Widget Demo",
  description: "Floating chat widget with Next.js and OpenAI",
};

/**
 * Root layout for the demo site.
 * The embeddable widget uses `/widget` with its own minimal layout.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* Transparent body so `/widget` iframe has no solid strip; demo page sets its own bg on <main>. */}
      <body className="min-h-screen bg-transparent antialiased">{children}</body>
    </html>
  );
}

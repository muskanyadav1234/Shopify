/**
 * Wraps `/widget` only. Does not define <html>/<body> — those come from `app/layout.tsx`.
 * Keeps the embed page visually empty aside from the floating widget.
 */
export default function WidgetLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-transparent">{children}</div>
  );
}

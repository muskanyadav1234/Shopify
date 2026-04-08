import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Avoid picking parent folder lockfile when multiple exist on the machine.
  outputFileTracingRoot: import.meta.dirname
    ? import.meta.dirname
    : undefined,

  // Allow embedding the widget route in iframes from other origins (embed script).
  async headers() {
    return [
      {
        source: "/widget",
        headers: [
          // Allow this page to be embedded in iframes on any site (embeddable widget).
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors *",
          },
        ],
      },
    ];
  },
};

export default nextConfig;

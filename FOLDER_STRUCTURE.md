# Project folder structure

```text
Shopify/                          # Project root (npm package name: shopify-chat-widget)
├── public/
│   └── embed.js                  # Script tag entry: creates iframe → /widget
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── chat/
│   │   │       └── route.ts      # POST /api/chat — OpenAI proxy
│   │   ├── widget/
│   │   │   ├── layout.tsx        # Minimal layout for iframe (transparent)
│   │   │   └── page.tsx          # Renders ChatWidget in embedded mode
│   │   ├── globals.css           # Tailwind v4 entry (@import "tailwindcss")
│   │   ├── layout.tsx            # Root layout (demo site)
│   │   └── page.tsx              # Demo page with ChatWidget
│   └── components/
│       └── ChatWidget.tsx        # Floating UI + client fetch to /api/chat
├── .env.example                  # Document required env vars
├── eslint.config.mjs             # ESLint 9 flat config (Next.js presets)
├── .gitignore
├── next.config.ts                # CSP frame-ancestors for /widget (embed)
├── next-env.d.ts
├── package.json
├── postcss.config.mjs            # Tailwind PostCSS plugin
├── tsconfig.json
└── FOLDER_STRUCTURE.md           # This file
```

## Flow

1. **Demo site** (`/`) — `ChatWidget` fixed bottom-right; calls `/api/chat`.
2. **Embed** — Host page loads `embed.js` → injects **iframe** pointing to `/widget` → same `ChatWidget`, isolated CSS.
3. **API** — `POST /api/chat` with `{ messages }` → OpenAI → `{ reply }`.

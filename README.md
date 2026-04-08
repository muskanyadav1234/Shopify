# AI Chat Widget (Next.js + Tailwind + OpenAI)

A clean, floating chat widget built with Next.js App Router and Tailwind CSS.
It supports:

- Floating launcher button (bottom-right)
- Open/close chat panel
- User + AI chat bubbles
- Loading indicator while AI is typing
- Error handling
- Embeddable script (`public/embed.js`) using an isolated `iframe`

---

## Folder Structure

See `FOLDER_STRUCTURE.md` for the full structure and flow.

---

## Tech Stack

- Next.js (App Router, TypeScript)
- React
- Tailwind CSS
- OpenAI Node SDK

---

## Local Setup

1. Clone the repo:

```bash
git clone <your-repo-url>
cd Shopify
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env.local` in project root:

```env
OPENAI_API_KEY=your_openai_api_key
# Optional:
# OPENAI_MODEL=gpt-4o-mini
```

4. Start development server:

```bash
npm run dev
```

5. Open:

- Demo page: `http://localhost:3000`
- Embed page (iframe target): `http://localhost:3000/widget`

---

## API Route

### `POST /api/chat`

Request body:

```json
{
  "messages": [
    { "role": "user", "content": "Hello" }
  ]
}
```

Success response:

```json
{
  "reply": "Hi! How can I help you?"
}
```

Error response:

```json
{
  "error": "Error message"
}
```

---

## Embeddable Widget (Script Tag)

Use this after deployment:

```html
<script src="https://YOUR_DOMAIN/embed.js" async></script>
```

Optional attributes:

- `data-base` (widget origin)
- `data-width` (iframe width)
- `data-height` (iframe height)

Example:

```html
<script
  src="https://YOUR_DOMAIN/embed.js"
  data-base="https://YOUR_DOMAIN"
  data-width="420px"
  data-height="640px"
  async
></script>
```

The widget is loaded inside an `iframe`, so it will not break host website styles.

---

## Build & Lint

```bash
npm run build
npm run lint
```

---

## Notes

- Keep `.env.local` private. Never commit secrets.
- If you get `insufficient_quota`, check OpenAI billing/usage.
- If needed, rotate API keys from OpenAI dashboard.


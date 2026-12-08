# Simuratli98: Eljan Simuratli's portfolio

Personal portfolio of Eljan Simuratli, Senior Frontend Engineer, styled as a
late-90s desktop. Content comes from Sanity; pages are rendered on the server so
search engines see everything.

## Stack

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4
- Sanity (project `0usd471r`, dataset `production`) for all portfolio content
- OpenAI for the "Ask Eljan" chat
- Vercel Analytics and Speed Insights

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in OPENAI_API_KEY
npm run dev
```

Open http://localhost:3000.

## Environment variables

| Name | Required | What it does |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | no | Public URL used for canonical links, sitemap and Open Graph. Defaults to `https://simuratli.com`. |
| `OPENAI_API_KEY` | for chat | Enables `/api/chat`. Without it the chat says it is switched off. |
| `OPENAI_MODEL` | no | OpenAI model for the chat. Defaults to `gpt-4o-mini`. |

## Where things live

| Path | Contents |
| --- | --- |
| `app/page.tsx` | The desktop: fetches Sanity data and defines the windows and icons. |
| `containers/*-window.tsx` | What each desktop window shows. |
| `components/win98/` | Desktop, windows, taskbar, Start menu, icons and the chat. |
| `app/globals.css` | Design tokens and the bevel/button/window styles. |
| `app/projects/[slug]` | One page per project, generated from Sanity slugs. |
| `app/api/chat/route.ts` | Chat endpoint; streams the OpenAI answer. |
| `lib/chat/context.ts` | Builds the knowledge the chat answers from. Swap this for RAG retrieval. |
| `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx` | SEO. |

## Content notes

- Every project needs a **slug** in Sanity to get its own page; without one the
  card links straight to the live demo.
- Pages refresh from Sanity at most once an hour (`revalidate = 3600`).
- Years of experience are computed from the experience dates in Sanity.

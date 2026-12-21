# Vercel Daily

A news site built with Next.js 16 for the Vercel Partner Certification. It reads articles from the Vercel Daily News API.

## Setup

```bash
pnpm install
cp .env.example .env.local   # then set VERCEL_PROTECTION_BYPASS
pnpm dev
```

`VERCEL_PROTECTION_BYPASS` is the API's protection bypass token. Set it in the deployment's environment variables too.

## Routes

| Route | What it renders |
|---|---|
| `/` | Breaking news banner, featured story hero, grid of 6 featured articles |
| `/articles/[slug]` | Full article and trending articles, for subscribers |
| `/articles/[slug]/paywall` | Headline, image, first paragraph and a subscribe prompt, for everyone else |
| `/search` | Search with a category filter; the query and category live in the URL |

## How it works

- **Caching:** Cache Components are on. API reads in `src/lib/api.ts` use `"use cache"` with `cacheLife`, so pages prerender as static shells. Request-specific parts (breaking news, trending, subscription state, search results) stream in behind `<Suspense>`.
- **Subscriptions:** the Server Actions in `src/app/actions.ts` create or deactivate a subscription through the API and keep its token in an HTTP-only session cookie.
- **Paywall:** `src/proxy.ts` rewrites `/articles/[slug]` to the paywall route when the cookie is missing. The URL stays the same, and non-subscribers never receive the full article body.
- **Search:** `src/components/search-form.tsx` debounces typing (from 3 characters) and also searches on Enter, the Search button or a category change. It writes the query to the URL, and `src/app/search/page.tsx` filters on the server from those params.

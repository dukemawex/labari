# Labari News

Labari is a Hausa and English news reader built with Next.js 14, React, TypeScript, and Tailwind CSS. It aggregates RSS headlines from Hausa and Nigerian English-language publishers, optionally translates snippets with OpenRouter, and lets readers filter articles by source and switch the display language.

Labari links to the original publisher. It is not a licensed full-text news archive, and translated snippets should not be treated as a substitute for the source article.

## News sources

`lib/rssFeeds.ts` currently configures:

- BBC Hausa
- VOA Hausa
- DW Hausa
- Daily Trust
- Premium Times

The same file defines source slugs and keyword-based Hausa category labels for politics, business, health, education, sport, world news, and northern Nigeria.

## How it works

1. `GET /api/news` fetches each configured RSS feed, taking up to eight items per feed. It normalizes titles, summaries, links, dates, and source metadata, sorts the combined items newest first, and returns at most 40 articles.
2. Hausa feed items retain their original headline and summary. For English feed items, the server asks OpenRouter for a Hausa headline, summary, category label, and reading-time label.
3. Translations are cached in process memory and, when configured, a Vercel KV-compatible REST cache. The news response is cached for 900 seconds with a 300-second stale-while-revalidate window.
4. The frontend uses SWR to load `/api/news`. The `source` query parameter filters articles by source, while the language provider stores the selected `ha` or `en` display mode in browser local storage.
5. In English mode, the page requests English translations for up to three candidate Hausa articles through `POST /api/translate`, then updates the SWR cache with the returned snippets.
6. A failure for one RSS feed is logged and skipped so other feeds can still be returned. The UI displays an error when the news request itself fails.

## Run locally

Requirements: Node.js and npm. The deployment workflow uses Node.js 20.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. RSS retrieval requires network access. Translation is optional but requires the environment variables below for actual model-generated output.

Useful validation commands are:

```bash
npm run build
npm run lint
```

No test script is defined in `package.json`.

## Configuration

| Variable | Purpose |
| --- | --- |
| `OPENROUTER_API_KEY` | Enables OpenRouter translation. Without it, the translator returns fallback text. |
| `KV_REST_API_URL` | Optional KV REST endpoint for shared translation caching |
| `KV_REST_API_TOKEN` | Token for the optional KV REST endpoint |
| `NEXT_PUBLIC_SITE_URL` | Optional site URL sent as OpenRouter attribution |
| `NEXT_PUBLIC_SITE_NAME` | Optional site name sent as OpenRouter attribution |

`GNEWS_API_KEY` and `NEWSDATA_API_KEY` are mentioned in the news route, but the optional API-function currently returns an empty array. Setting those keys does not add articles in the checked-in implementation.

Keep API keys server-side. Do not commit `.env` files or real credentials.

## API routes

### `GET /api/news`

Returns `{ "articles": [...], "fetchedAt": "..." }`. Each article includes its original source, source homepage, original and display snippets, language metadata, and translation flags.

### `POST /api/translate`

Accepts JSON with `headline` and `summary`, then returns an English `headline` and `summary` for Hausa input.

The checked-in route has no authentication or route-specific rate limit. Add appropriate abuse controls before exposing it as a public paid-API proxy, because each uncached request can call OpenRouter.

## Important limitations

- Without `OPENROUTER_API_KEY`, or after an OpenRouter failure, translation falls back to the input text. English-feed articles are nevertheless marked `aiTranslated: true` and `aiLocalized: true` by the current news route, so those flags do not prove that model translation succeeded.
- Translation can preserve names and facts incorrectly. Read the linked original article for authoritative content.
- The translation cache is process-local unless KV is configured, and cached values can be lost on restart or differ between instances.
- The optional GNews and NewsData integration is not implemented beyond its configuration check.
- This documentation review did not execute the RSS feeds, OpenRouter, KV, build, or lint commands.

## Deployment

`.github/workflows/deploy.yml` builds and deploys to **Vercel production on every push to `main`**. Merge changes only when that production deployment is intended. Documentation updates can be reviewed on a branch and pull request without pushing to `main`.

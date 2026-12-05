# Portfolio

A fast, static personal portfolio built with Astro, React, and Tailwind CSS.
Deployed to GitHub Pages at [moiendev.github.io/portfolio](https://moiendev.github.io/portfolio).

## Tech stack

- **Astro 7** (static output, content collections)
- **React 19** islands
- **Tailwind CSS**
- **Astro Assets** (`sharp`) for optimized images
- **@astrojs/rss** for the news feed
- **Firebase** for the like counter

## Requirements

- Node.js `>= 20`
- pnpm `>= 9` (enforced via `only-allow`)

## Getting started

```bash
pnpm install
pnpm dev        # http://localhost:4321  (hot reload / rebuild on save)
```

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` / `pnpm start` | Dev server with HMR. Use this while editing. |
| `pnpm build` | Type-check (`astro check`) + build to `dist/`, then mirror into `dist/portfolio/`. |
| `pnpm preview` | Serve the **last build** from `dist/`. Does **not** watch files. |
| `pnpm astro` | Run the Astro CLI directly. |

> `pnpm dev` rebuilds on save; `pnpm preview` does not. If saving a file no
> longer updates the page, you are likely on `preview` — run `pnpm dev`
> instead, or run `pnpm build` before previewing. If port `4321` is taken by
> another project, Astro will pick the next free port (check the terminal).

## Project structure

```
src/
  assets/projects/        # project screenshots (imported, optimized)
  components/             # nav, home, projects, news, contact, footer
  content.config.ts       # news collection schema
  content/news/           # article markdown (.md)
  layouts/Layout.astro    # <head>, meta, global styles
  lib/news.ts             # news queries, date gating, base-path helpers
  pages/
    index.astro           # single-page portfolio
    news/index.astro      # all articles + "coming soon" teasers
    news/[...slug].astro  # article detail pages
    rss.xml.js            # RSS feed
  React/                  # client islands (glitch, skills, like button)
public/                   # static files (favicon, og image, svg icons)
scripts/nest-dist.mjs     # mirrors build into dist/portfolio/ for root hosts
.github/workflows/        # GitHub Pages deploy
```

## News & articles

Articles live as markdown files in `src/content/news/` and are validated against
the schema in `src/content.config.ts`.

### Adding an article

Create `src/content/news/<slug>.md`:

```markdown
---
title: "Agentic workflows that actually ship"
description: "One or two sentences used in cards and SEO."
pubDate: 2026-11-18
updatedDate: 2026-11-20 # optional
tags: ["AI", "Agents"] # optional, defaults to []
sourceUrl: "https://example.com/original" # optional external link
draft: false # optional, defaults to false
author: "Moien Abedini" # optional, defaults to this
---

Your article body in Markdown.
```

### Publishing behavior

Dates are evaluated in **UTC at build time**:

| State | Condition | Appears in |
| --- | --- | --- |
| Published | `draft: false` and `pubDate <= now` | Homepage section, `/news`, detail page, RSS |
| Coming soon | `draft: false` and `pubDate > now` | `/news` teaser only (no link, no page) |
| Draft | `draft: true` | Nowhere |

Future-dated posts are committed ahead of time and go live automatically when
the scheduled build runs. A post scheduled for `2026-12-20` will not have a
detail page until that date passes.

## Project images

Project screenshots are imported as assets (not plain string URLs) so Astro can
optimize, hash, and base-path them correctly.

1. Add an image to `src/assets/projects/` (e.g. `my-project.webp`).
2. Import it at the top of `src/components/projects.astro`:
   ```astro
   import myProject from "@/assets/projects/my-project.webp";
   ```
3. Use it in the `projects` array: `image: myProject`.
4. It renders through `<Image />` from `astro:assets` (lazy, optimized to WebP).

The `image` field is typed as `ImageMetadata`, so external URLs won't type-check.
To mix local and remote images, type it as `ImageMetadata | string` and render
conditionally.

## RSS

The feed is generated at `/portfolio/rss.xml` from the same news collection and
includes published articles only.

## Environment variables

Copy `.env.example` to `.env` and fill in the Firebase values used by the like
counter (all are `PUBLIC_` and exposed to the client):

```bash
cp .env.example .env
```

| Variable | Purpose |
| --- | --- |
| `PUBLIC_FIREBASE_API_KEY` | Firebase web config |
| `PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase web config |
| `PUBLIC_FIREBASE_PROJECT_ID` | Firebase web config |
| `PUBLIC_FIREBASE_STORAGE_BUCKET` | Firebase web config |
| `PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Firebase web config |
| `PUBLIC_FIREBASE_APP_ID` | Firebase web config |

The contact form uses a Formspree endpoint configured in
`src/components/contact.astro`.

## Deployment

Deployment runs via `.github/workflows/deploy.yml`:

- **Push to `main`** — build and deploy.
- **Manual** — `workflow_dispatch` from the Actions tab.
- **Scheduled** — daily at `06:00 UTC` (`cron: "0 6 * * *"`) to publish
  future-dated articles without a code push.

The workflow runs `astro check && astro build`, uploads `dist/`, and deploys to
GitHub Pages. Repo secrets for the `PUBLIC_FIREBASE_*` values are required.

> GitHub may delay scheduled runs by a few minutes and disables schedules after
> 60 days of repository inactivity; a commit or manual dispatch re-enables them.

## Deploying to a custom root domain

Some hosts serve the build output at the domain **root** instead of under
`/portfolio` (for example `https://portfolio.go.altare.global/`). Two supported
approaches:

### Option A — Nested copy (default build, no host changes)

`pnpm build` keeps the normal `/portfolio` build and also mirrors it into
`dist/portfolio/` (see `scripts/nest-dist.mjs`). A host that serves `dist/` at
its root will then resolve every `/portfolio/...` link and asset, while `/`
still serves the homepage. No extra flags or host configuration are needed —
this is what the default `dist/` already contains.

### Option B — Root-based build

If you prefer clean root URLs (`/news` instead of `/portfolio/news`), build with
the environment variables and deploy that output instead:

```bash
BASE_PATH=/ SITE_URL=https://portfolio.go.altare.global pnpm build
```

`astro.config.mjs` reads these:

| Variable | Default | Purpose |
| --- | --- | --- |
| `BASE_PATH` | `/portfolio` | URL base path for links and assets |
| `SITE_URL` | `https://moiendev.github.io` | Origin used for canonical, OG tags, and RSS |

GitHub Pages uses the defaults (published under `/portfolio`) and works with
either approach.

## Notes

- The site is published under the `/portfolio` base path
  (`astro.config.mjs`). Internal links use `import.meta.env.BASE_URL` through
  `withBase()` in `src/lib/news.ts`, so links stay correct in both dev and
  production.
- Adding or changing `src/content.config.ts` for the first time may require a
  one-time restart of the dev server; subsequent content edits hot-reload.

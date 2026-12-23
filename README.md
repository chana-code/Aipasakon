# AI ภาษาคน — Website

Thai AI news site with sourced guides and a free five-level course behind it. Design rules are in `DESIGN.md`.

- **Stack:** Next.js 15, TypeScript, Tailwind CSS, MDX
- **Content:** lives in `/content/` as MDX (chapters) and JSON (videos, glossary)
- **Spec:** `../docs/superpowers/specs/2026-05-21-ai-pasa-kon-website-design.md`

## Add a news post

Create `content/blog/<slug>.mdx`:

    ---
    title: ชื่อข่าวเต็ม
    date: 2026-12-23
    summary: สรุปหนึ่งถึงสองประโยค
    tags:            # the first tag that belongs to a topic becomes the badge
      - ข่าว AI
      - Google
      - ความปลอดภัย
    cover_text: "บรรทัดแรก|บรรทัดสอง"   # optional, short words for the cover
    cover: /covers/photo.jpg             # optional, a real photo replaces the drawn cover
    updated: 2026-12-24                  # optional, only when old facts were corrected
    ---

Home, topic pages, page numbers, related stories, sitemap and the share image update on the next build.
A post also links itself to the guides it is about, through its title and tags (`match` in each guide).

## Add or update a Claude use case

`/claude` is the hub and `/claude/<slug>` is one line of work, written in `content/use-cases/<slug>.mdx`. Rules: `docs/USE-CASE-WRITING.md`. The same checker covers them.

- **Anthropic changed a plan or feature:** edit `lib/content/claude-features.ts` once and move `FEATURES_CHECKED`. Every page takes its plan badge from there.
- **Our own Thai skills** live in `content/thai-skills/<slug>/SKILL.md`, listed in `lib/content/thai-skills.ts`. `/skills/thai` serves each one as a ZIP built from that file, so an edit is live on the next deploy. Instructions only: no scripts, no links.

## Add or update a guide

A guide answers one search question at `/guide/<slug>`. Rules and frontmatter: `docs/GUIDE-WRITING.md`.

    npx tsx scripts/check-guides.ts          # checks every guide against the rules

- **A price changed:** edit `content/ai-prices.json` only. Every table on the site reads from it. Update `checked` for that vendor.
- **Facts were re-checked:** change `updated` in the guide. Do not change it without checking.
- **A lesson needs a better search title:** edit `lib/content/chapter-titles.ts`, not the lesson file, which is generated.

## Search engines

- `/sitemap.xml`, `/news-sitemap.xml` (last two days) and `/rss.xml` are built from the content.
- The `.txt` file with a long name in `public/` is the IndexNow key that lets us tell Bing about new pages. Keep it.
- `/videos` and members-only articles are set to noindex. Remove that from `app/videos` when real clips are up.

## Develop

    npm install
    npm run dev          # http://localhost:3000

## Test

    npm test             # unit tests (Vitest)
    npm run test:e2e     # smoke tests (Playwright)

## Build

    npm run build        # generates static pages + search index

## Deployment

Netlify builds and publishes `main` to aipasakon.com. Settings are in `netlify.toml`. Every pull request gets its own preview address.

## Plan B and C (next)

This is Plan A — the public reader, no auth, no DB. Auth and interactive learning ship in Plan B and C (see `../docs/superpowers/plans/`).

## Adaptations from the original plan

Notes for future maintainers (these decisions are baked into the code):

- **Node version pinned to 20.11+** via `.nvmrc` and `engines` field. Vitest 4 requires Node 20.19+; we use Vitest 2.1.9 + jsdom 25 for compatibility.
- **Tailwind 4** (CSS-first) instead of the Tailwind 3 JS config the plan was written for. Theme tokens live in `app/globals.css` inside `@theme inline` blocks.
- **PostCSS workaround** in `vitest.config.ts` (`css.postcss.plugins: []` at the top level, not inside `test:`) to stop Vitest from trying to load the Tailwind 4 PostCSS plugin during tests.
- **Frontmatter date coercion** in `lib/content/chapters.ts` — gray-matter auto-parses YAML dates into JS `Date` objects; we stringify them back to `YYYY-MM-DD` before Zod validation.

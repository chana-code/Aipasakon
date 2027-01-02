# Design System — AI ภาษาคน

## Product Context
- **What this is:** A Thai AI news site with sourced guides and a free course behind it. Guides bring people in from search, news brings them back; lessons, skills, labs and the glossary are what they stay for.
- **Who it's for:** Thai working professionals who want to understand AI without hype or jargon
- **Reference:** [beartai.com](https://www.beartai.com/) for structure and density (founder decision, 2026-12-23). We follow its layout ideas, never its logo, images or copy.
- **Memorable thing:** "คนนี้อธิบาย AI แบบที่อ่านรู้เรื่อง". Ong and the sprout appear on the covers, so every page still feels like a person made it.

## Aesthetic Direction
- **Direction:** Dark navy news portal lit by flat color posters. The page is quiet; the covers are loud.
- **Signature:** Poster covers. Two short lines of very heavy Thai type, one flat color, one cut-out object in ink and white.
- **Anti-patterns:** No gradients, no glow, no glassmorphism, no drop shadows, no AI brain or node-diagram art, no stock photos of robots, no invented numbers (views, readers), no uppercase tracked eyebrows (Thai has no capitals)

## Typography
- **Typeface:** Prompt for everything, Thai and Latin. JetBrains Mono for code only. Hierarchy comes from weight and size.
- **Loading:** one Google Fonts `<link>` in `app/layout.tsx` (Prompt 400–800, JetBrains Mono 400/500). Do not name a font that is not in that link.
- **Icons:** `lucide-react`. No icon font.

| Role | Size | Weight | Line height |
|---|---|---|---|
| Cover type | fitted to the cover | 800 | 1.32 |
| Article title | 38 (26 phone) | 700 | 1.38 |
| Page title | 40 (30 phone) | 700 | 1.35 |
| Section title | 26 (22 phone), accent color | 700 | 1.35 |
| Lead card title | 22 (19 phone) | 700 | 1.45 |
| Card title | 15–17 | 600 | 1.5 |
| Article body | 17 | 400 | 1.85 |
| Date, category | 13 | 400 / 600 | 1.5 |

Thai needs tall lines. Nothing below 1.3, and nothing smaller than 13px except the phone tab bar and rail dates.

## Color
Tokens live in `styles/colors_and_type.css` and are exposed as Tailwind utilities (`bg-page`, `bg-card`, `text-fg-2`, `text-accent`…). Use the utilities. Do not write hex in components.

| Token | Value | Use |
|---|---|---|
| `--bg-page` | #060E24 | page |
| `--bg-card` | #0F1B3B | cards, footer, inputs |
| `--bg-sunk` | #182852 | hover, active row, code |
| `--line`, `--line-2` | #24345F, #3A4D80 | hairline, input outline |
| `--fg-1`, `--fg-2`, `--fg-3` | #F3F6FC, #C6CFE3, #94A1C0 | headings, body, dates |
| `--accent` | #2FD6C9 | section titles, links, category labels, active state |
| `--ink` | #00143C | all text on accent, poster and paper surfaces |
| `--mark` | #FFCF4A | TL;DR and quotes. A reading aid, not a UI color |

- **Poster colors:** teal #2FD6C9, sun #FFCF4A, coral #FF8466, sky #86BCFF, leaf #95DE8C, blush #FFB6C8, paper #F4EEE0. Always flat, always with `--ink` type, never white type.
- **Levels:** 1 teal, 2 sky, 3 coral, 4 blush, 5 leaf.
- **`.on-paper`:** put this class on a surface to flip every token to ink on white. Used by the lead card, shelf cards and `/classic`.
- The site has one theme. There is no light mode switch.

## Covers
Every post has a cover, always 16:9.
1. `cover: /path/to/photo.jpg` in the frontmatter shows a real image.
2. Otherwise the poster is made from `cover_text: "บรรทัดแรก|บรรทัดสอง"` and one picture. Two lines, about 6–14 letters each. Say what happened, not the topic.
3. With neither, it falls back to company + category ("Google / ความปลอดภัย"), so nothing breaks if the field is forgotten.

**The picture** is one real object that stands for the story (a pizza for a shared quota, a padlock for Signal), cut out and recolored to ink and white so it sits with our drawings. `cover_art: pizza` names it. Left out, `assignArt` picks a fitting one that no recent story has used. No picture returns within 48 posts. Objects, animals and places only: no real people, and no robot or brain clichés.

Our own drawings of Ong and the sprout are for the five levels, the pictures inside a lesson, `/about` and the welcome post, not for news. Labs and lesson cards use the photo library.

Color and picture are settled in `lib/content/cover.ts` from the post's place in the timeline, so neighbours differ and a published cover never changes. The same poster is the Facebook / LINE share card (`/og`), where `lib/seo/thai-og-text.tsx` places Thai tone marks correctly.

## Layout
- **Page width:** 1200px (`shell` utility), 740px article column, 680px intro text
- **Header:** 72px (64 phone), sticky, solid. Logo, search, seven links (home, news, guides, lessons, videos, skills, lab), sign in. Glossary lives in the footer, the phone menu and the guide index.
- **Phone:** bottom tab bar with five destinations (home, news, guides, lessons, skills), plus the full menu behind the button
- **Section head:** accent title, "ดูทั้งหมด" pill, accent rule. Every section opens this way.
- **News blocks:** lead card + three rows; sideways shelf of white cards; two-column grid of dark tiles. Alternate them down the page and never show one story twice on the home page.
- **Article:** full-width cover band, title, author and date, body with a sticky "ข่าวเด่น" panel, related shelf
- **Guide:** title and date checked, answer panel on `--mark-bg` (18px), facts box, body, open questions and answers, numbered sources, then related guides and news. Sticky contents list beside it on desktop. The answer must be on the first screen of a phone. Prompts sit in a wrapping block with a copy button.
- **Use cases (`/claude`):** a grid of small flat posters, one per line of work, then every use case as a dark tile with a plan badge. On a job page each use case runs result, tool and plan, prompt with copy and "เปิดใน Claude", then what to check. The check line is labelled in `--mark`.
- **Lessons (`/curriculum`):** a staircase of the five levels, each saying in the reader's own voice where they are now ("ใช้ทุกวัน แต่ยังไม่ได้งานอย่างใจ"). Only the chosen level's lessons show, never all 42 at once. Wide screens open on level 1 with the page title in the corner above the low steps. Phones show five closed rows that fit one screen and open in place. The choice lives in the address (`#vibe-coding`).
- **Lesson card:** a flat poster in the level's color with its number and one real object, the title, one sentence, minutes to read. The sentence is a comparison the lesson itself makes, 70 characters at most, no jargon, never cut off. No object repeats between lessons. Both live in `lib/content/lesson-cards.ts`. Levels longer than about eight lessons are split into named stages there.
- **Lesson pictures:** in every lesson, drawn only where a picture explains how something works better than the text does: 3 to 5 in a long lesson, 1 to 3 in a short one, right after the paragraph they explain. The shape must be the explanation (order, containment, contrast, size, cause). If covering the words leaves nothing, it is not a picture. Never a grid of look-alike cards. A flat `paper` sheet with ink type: the takeaway as the title, then real words and examples from that lesson on poster colors, with our cut-out objects and drawings (Ong stands for a person, the sprout for the AI). Everything is live text, 13px or larger, and stacks on a phone. It says nothing the lesson does not say, and keeps the lesson's "อาจ" and "มัก". Made-up numbers say so on the picture. Never a heading inside, so the contents list stays clean.
- **Making one:** a lesson places a picture with `<!-- VISUAL: id -->` in its v3 source and `scripts/convert-v3.ts <slug>` carries it over. Pictures live in `components/lesson/visuals/`, one file per level or lesson, built from `components/lesson/parts.tsx` and the shared shapes beside it. A unit test fails if an id is missing or unused.
- **Lesson sections on phone and tablet:** below 1280px a bar under the header names the section being read ("3/6 …") and opens the full list to jump. It replaces the side contents list, which needs a wide screen.
- **Skills:** opens with "อยากให้ AI ช่วยทำอะไร": a search box and 12 flat posters, one per result people want. Then one sun-colored band for our own Thai skills, then the 12 groups. A group is one card to start with, the guides and prompts for that job under it, and the other tools as rows. Every tool says what it gives for that job. The kind of software (MCP, CLI) appears only on the tool's own page. Groups live in `lib/content/skill-goals.ts`.
- **Clip kinds (`/skills#video`):** the video group is chosen by kind of clip, never by tool name. One card per kind: the maker's own example set inside a flat poster, the kind, one line of what you get, a "ภาษาไทย" pill when the tool was made in Thai, the computers, and "ภาพจาก" with the maker's name. Without a picture we may use, the poster holds one object from our photo library. Posters sit left of the text on a phone and above it from 768px. Kinds live in `lib/content/clip-starters.ts`. The tool page repeats the kind above its name and opens with the example, larger, then a facts box: what you get, each cost by name, the computer, the maker. Whatever must be pasted (the project link, the install command, the example request) sits in a copy block at the step that needs it. Phones get one line near the top to send the page to a computer.
- **Video library (`/skills/video`):** one page per kind of clip, so a phone never loads the whole list. The tool to start from comes first and large, then the tools with an example picture, then the rest as plain text rows, never a grey box. A picture is shown whole on a 16:9 stage in `--bg-card`, upright clips standing in the middle, with its maker's name under it. It loads only near the screen. A loop is silent, moves only while on screen, has a pause button and stays still for readers who asked for less motion. YouTube loads after a tap. 12 tools show at a time, the rest are in the HTML behind a button. Two switches: "มีภาษาไทย" and "ไม่ต้องใช้คีย์". Above every list a `--mark-bg` panel says how the list was made and that nobody here has tried it.
- **Videos:** the clip's own YouTube cover, untouched. Length sits in the bottom right corner, the spot YouTube keeps free. Newest clip in the white lead card, the rest in a grid, Shorts upright on a shelf.
- **Radius:** 20 lead cards and panels, 14–18 cards and covers, pill for controls

## Topics
News topics are sets of existing tags in `lib/content/topics.ts`. A post joins topic pages through its tags. Its badge is its first tag that belongs to a category, so put the most important tag first.

## Motion
- Color changes at 120–180ms. The carousel cross-fades at 300ms, moves every 6 seconds, stops on hover, focus or the pause button, and does not start when reduced motion is on.
- No entrance or scroll animations on news and lesson pages. `/about` keeps its floating doodles and the lo-fi player.

## Decisions Log
| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-05-22 | Initial design system created | Created by /design-consultation based on competitive research (Stripe Docs, Brilliant.org, Tailwind, gwern.net) + cross-model design review. |
| 2026-05-22 | Yellow mark system | A distinct "teacher's annotation" layer. Still in use for TL;DR and quotes. |
| 2026-05-22 | Sidebar ToC for chapter pages | Sticky sidebar is proven for long-form content. Still in use. |
| 2026-06-07 | Prompt as the universal typeface | Founder request. One Thai-first sans, hierarchy by weight and size. |
| 2026-06-07 | Pivoted brand from calm textbook to landing page | Founder decision: the brand is the landing page. Superseded 2026-12-23. |
| 2026-12-23 | Rebuilt as a news portal modelled on beartai.com | Founder decision: "ในอนาคตเว็บเราจะเป็นแบบนี้ เริ่ม revamp ใหม่หมดได้เลย". Home is now news first. |
| 2026-12-23 | Dark navy theme, teal brightened to #2FD6C9 | Follows the reference while keeping our own navy and teal. The old teal was too dim on navy, and white on teal failed contrast, so text on teal is now ink. |
| 2026-12-23 | Drawn covers instead of stock or AI images | 89 posts had no image. Covers from our own drawings cost nothing per post and look like nobody else. |
| 2026-12-23 | Ong's landing page moved to /about | Keeps the personal introduction without putting it between readers and the news. |
| 2026-12-23 | Kept every existing URL | Search traffic and past Facebook links keep working. |
| 2026-12-24 | Content rebuilt around search questions (SEO, AEO, GEO) | Founder decision: complete the content of the whole site, the earlier content framework need not be kept. Added `/guide`, one page per question, answer first, sources shown. |
| 2026-12-24 | Lesson titles rewritten in the words people search | The old titles were evocative but matched no search. Lesson bodies are unchanged. |
| 2026-12-24 | Subscription prices kept in one file | Prices change often. One edit in `content/ai-prices.json` updates every page. |
| 2026-12-24 | `/claude` use cases by line of work, and our own Thai skills to download | Founder request: update the skills section fully, with complete use cases for Claude. `/skills` brings in most search visitors, so it now leads to work people can do the same day. Plans come from one file, `lib/content/claude-features.ts`. |
| 2026-12-25 | `/skills` grouped by 12 results instead of by tool type | Founder request: people look for ทำวิดีโอ, ทำเว็บ, ทำบัญชี, not for a plugin or an MCP server. Same page and address, same tools. Groups come from how Thai users really use ChatGPT and Claude, plus Thai search volume. |
| 2026-12-25 | Cut-out photos of real objects replace the drawings on news covers | Founder request: the assets repeated too much. 90 stories were sharing 7 drawings. Each now has its own picture, and new stories cannot repeat a recent one. |
| 2026-12-25 | `/videos` follows the YouTube channel | Founder request: every clip should be on the site. The page had one placeholder. It now updates itself within an hour of an upload. |
| 2026-12-27 | `/curriculum` became a staircase to choose from, and every lesson got a picture and a plain sentence | Founder request: easier to read and understand, more visual. The page was 42 look-alike rows with summaries cut mid-sentence, about 11 phone screens long, and "where do I start" was answered at the very bottom. |
| 2026-12-27 | Lesson pictures and a phone section bar, on trial in `/what-is-ai/how-it-trains` | Founder request: easier to read and understand, more visual. 39 of 42 lessons had no picture, and on a phone nothing showed where you were in a 22-minute lesson. The text itself is unchanged. |
| 2026-12-27 | Every lesson gets explaining pictures and the section bar | Founder said to finish them all after seeing the trial. The lessons' own text is unchanged, apart from two wrong token examples. |
| 2027-01-02 | Video tools chosen by kind of clip, and a library of free video skills on `/skills/video` | Founder request: give away as many free styles and skills as possible and let readers tune them. People know the clip they want, not the tool. The library has its own pages because hundreds of rows would bury the other 11 groups of `/skills`. |

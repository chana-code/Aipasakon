# วิธีเขียนคู่มือ (content/guides)

One guide answers one question that people really type into Google or ask an AI assistant.
Files are `content/guides/<slug>.mdx`. The page is `/guide/<slug>`. Run `npx tsx scripts/check-guides.ts` before you finish.

## Frontmatter

```yaml
---
kind: tool                # price | tool | compare | task | term
title: "Claude คืออะไร อ่านว่าอะไร ใช้ฟรีได้ไหม"   # H1 and browser title. Starts with the search words. Max 60 letters (tone marks and stacked vowels not counted)
name: Claude              # short name for menus and cards, max 28 letters
description: "..."        # search snippet, 90 to 155 characters, says what the reader gets
answer: "..."             # the direct answer, 2 to 4 sentences, 120 to 420 characters, plain text, makes sense with nothing around it
published: 2026-12-24
updated: 2026-12-24       # the day the facts were checked against the sources
facts:                    # 3 to 7 rows. Leave out for pages where a facts box makes no sense
  - { label: ผู้พัฒนา, value: Anthropic }
faq:                      # 4 to 6, taken from real questions. Answers 1 to 3 sentences, plain text
  - q: "Claude ใช้ภาษาไทยได้ไหม"
    a: "..."
sources:                  # at least 2, pages that were really opened. Official pages first
  - { title: "Plans & Pricing (Claude)", url: "https://claude.com/pricing" }
related: [claude-price, claude-vs-chatgpt]   # 3 to 5 other guide slugs
match: [Claude, Anthropic]   # tags or words in news titles that mean the story is about this. Be specific. [] if nothing fits
order: 10
---
```

## Body

- Starts straight at the first `##`. The page already shows the title, `answer` and the facts box, so never repeat them as an intro.
- 4 to 7 `##` sections. Word headings the way people ask ("Claude ใช้ฟรีได้ไหม"). The first sentence under a heading answers it. Detail comes after.
- Usually 4,000 to 9,000 characters. Stop when the question is answered. No padding.
- Use a table when things are compared, a numbered list when there are steps, sentences for everything else.
- Prices of subscriptions: never type them. Use `<PriceTable vendor="claude" />` (data in `content/ai-prices.json`) or link to the price guide.
- The `answer`, facts and FAQ of a price guide may spell a price out. When `content/ai-prices.json` changes, the unit tests list every sentence that still has the old number.
- 3 to 8 links inside the text to other guides (`/guide/...`), lessons, `/skills/...` or news (`/blog/...`). Link the words that say what the page is, never "คลิกที่นี่".
- No H1, no images, no HTML, no JSX except `<PriceTable>`. In MDX a bare `<` or `{` in text breaks the page: write "น้อยกว่า" or use backticks.

## Facts

- Anything that can change (price, limit, model name, feature, country, date) must come from a page you opened today and listed in `sources`. Official page first. A news article is fine for news.
- Memory is not a source. If you cannot confirm it, leave it out or say plainly that the company has not published it.
- Say when it was true if it will age: "ข้อมูลเดือนธันวาคม 2026".
- We have not tested the products. Never write "เราลองแล้ว", "จากประสบการณ์", scores or rankings of our own. Say what the maker states, what independent tests found (with the source), or what follows from how it works.
- Every guide says what the thing is bad at, or who should not use it.
- Never copy sentences from a source.

## ภาษา

- เขียนให้คนทำงานที่ไม่ได้เรียนคอมอ่านรู้เรื่องในรอบเดียว เรียกผู้อ่านว่า "คุณ" ไม่ใช้ ครับ/ค่ะ ไม่แทนตัวเองว่า ผม/เรา
- ศัพท์อังกฤษที่คนใช้จริงเก็บไว้ (prompt, token, agent) แล้วอธิบายครั้งแรกที่เจอ อย่าแปลจนเพี้ยน
- ประโยคสั้น บอกเรื่องจริงก่อน คำขยายทีหลัง
- ยกตัวอย่างจากชีวิตและงานในไทย
- ห้ามใช้: ขีดยาว (—), "ในยุคที่", "ในโลกที่", "ไม่ใช่แค่...แต่", "ปฏิเสธไม่ได้ว่า", "พลิกโฉม", "ตอบโจทย์", "ครบจบในที่เดียว", คำถามเปิดเรื่องแบบโฆษณา, บทสรุปท้ายที่พูดซ้ำ
- ใช้ปี ค.ศ. เว้นวรรคตามหลังไม้ยมก ("ต่าง ๆ")

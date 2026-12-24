# วิธีเขียนหน้า use case ของ Claude (content/use-cases)

One page covers one line of work. Files are `content/use-cases/<slug>.mdx`, the page is `/claude/<slug>`.
`excel.mdx` is the model to follow. Run `npx tsx scripts/check-guides.ts <slug>` before you finish. The language and fact rules in `GUIDE-WRITING.md` apply here too.

## What a page holds

- `title`: starts with "ใช้ Claude ..." in the words people search, max 60 letters. `name`: short, for chips.
- `answer`: what Claude can do for this work, on which plan it starts, and the one habit that makes it work. Stands alone.
- `cases`: 5 to 7. At least two that work on the free plan. Order from easiest to most ambitious, and end with one that runs by itself on a schedule or across apps when that fits the work.
- Body: 1 to 3 `##` sections, 700 to 4,500 characters: how to ask well in this line of work, and what not to hand over.
- `faq` 3 to 5, `sources` at least 2 (pages opened that day), `related` 3 to 5 guide slugs.

## What a use case holds

| Field | Rule |
|---|---|
| `title` | The job in the reader's words, a verb first. Not a feature name |
| `result` | The thing they end up holding, concrete enough to picture |
| `feature` | One key from `lib/content/claude-features.ts`. It sets the plan badge, so never write a plan in the text of a case |
| `needs` | What to attach or connect first. Mention removing personal data when the file is likely to hold some |
| `prompt` | Ready to paste, Thai, 120 to 720 characters. Things to change are in [square brackets]. Says what to do when something is unclear, and never lets Claude send, pay, publish or delete without asking |
| `check` | The specific thing that goes wrong in this job and how to catch it |
| `skill` | Optional. A slug from `content/skills.json` or a Thai skill, only when it really helps this job |

## What makes a use case worth printing

- It is work a Thai employee or shop owner did last week, with the messy details left in (พ.ศ., LINE, ใบกำกับภาษี, สาขา).
- The prompt carries what a skilled person would specify: format, limits, what counts as wrong, what to leave blank.
- Six cases on one page show six different things Claude can do, not one trick with six topics.
- No invented time savings, success stories, customers or numbers.
- Law, tax, health and money: Claude prepares and finds problems, a qualified person decides. Say who.

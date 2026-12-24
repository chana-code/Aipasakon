import type { Guide } from './guides';

/** Letters as they take up space on a line: Thai vowels and tone marks stacked on a consonant do not count. */
export function visibleLength(text: string): number {
  return [...text.replace(/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/g, '')].length;
}

export const BANNED = ['—', 'ในยุคที่', 'ในโลกที่', 'ปฏิเสธไม่ได้ว่า', 'พลิกโฉม', 'ตอบโจทย์', 'ครบจบในที่เดียว', 'เราลองแล้ว', 'จากประสบการณ์', 'คลิกที่นี่'];

/** The checkable half of docs/GUIDE-WRITING.md. Returns one line per broken rule. */
export function guideProblems(g: Guide, known: { slugs: Set<string>; paths: Set<string> }): string[] {
  const out: string[] = [];
  const range = (what: string, n: number, min: number, max: number) => {
    if (n < min || n > max) out.push(`${what} is ${n}, should be ${min} to ${max}`);
  };
  range('title length', visibleLength(g.title), 12, 60);
  range('name length', visibleLength(g.name), 2, 28);
  range('description length', g.description.length, 90, 160);
  range('answer length', g.answer.length, 120, 440);
  range('faq count', g.faq.length, 4, 6);
  range('source count', g.sources.length, 2, 16);
  range('related count', g.related.length, 3, 5);
  range('body length', g.body.length, 2800, 13000);
  range('## count', (g.body.match(/^## /gm) ?? []).length, 4, 8);

  if (!g.body.startsWith('## ')) out.push('body must start with a ## heading');
  if (/^# /m.test(g.body)) out.push('body has an H1');
  if (/!\[/.test(g.body)) out.push('body has an image');
  const text = [g.title, g.description, g.answer, g.body, ...g.faq.flatMap(f => [f.q, f.a]), ...g.facts.map(f => f.value)].join('\n');
  for (const w of BANNED) if (text.includes(w)) out.push(`uses "${w}"`);
  if (/[*_`[\]]/.test(g.answer)) out.push('answer must be plain text');

  const prose = g.body.replace(/```[\s\S]*?```/g, '').replace(/`[^`]*`/g, '').replace(/<PriceTable [^>]*\/>/g, '');
  if (/[<{]/.test(prose)) out.push('body has a bare < or {, which breaks MDX');
  if (/[฿$]\s?\d/.test(prose) && g.kind !== 'price') out.push('body types a price: use <PriceTable> or link to a price guide');

  const links = [...prose.matchAll(/\]\((\/[^)#\s]*)/g)].map(m => m[1]!);
  if (new Set(links).size < 3) out.push(`only ${new Set(links).size} internal links, should be 3 to 8`);
  for (const l of new Set(links)) if (!known.paths.has(l)) out.push(`broken internal link ${l}`);
  if (links.includes(`/guide/${g.slug}`)) out.push('links to itself');
  for (const r of g.related) {
    if (r === g.slug) out.push('related lists itself');
    else if (!known.slugs.has(r)) out.push(`related guide "${r}" does not exist`);
  }
  for (const s of g.sources) if (!s.url.startsWith('https://')) out.push(`source is not https: ${s.url}`);
  if (new Set(g.sources.map(s => s.url)).size !== g.sources.length) out.push('duplicate source');
  return out;
}

import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { loadAllGuides, guidesForPost, parseGuide, postsForGuide, type Guide } from '@/lib/content/guides';
import { guideProblems, visibleLength } from '@/lib/content/guide-rules';
import { bodyHeadings, headingId } from '@/lib/content/headings';
import { bahtLabel, loadPrices } from '@/lib/content/prices';
import { loadAllPosts } from '@/lib/content/blog';
import { loadAllChapters } from '@/lib/content/chapters';
import { CHAPTER_OVERLAYS } from '@/lib/content/chapter-titles';
import { GLOSSARY_GUIDES, loadGlossary } from '@/lib/content/glossary';

const names = (dir: string) => (existsSync(dir) ? readdirSync(dir).filter(f => f.endsWith('.mdx')).map(f => f.replace(/\.mdx$/, '')) : []);

describe('published guides', () => {
  it('all follow docs/GUIDE-WRITING.md and only link to pages that exist', async () => {
    const guides = await loadAllGuides();
    expect(guides.length).toBeGreaterThan(40);
    const slugs = new Set(guides.map(g => g.slug));
    const paths = new Set(['/', '/blog', '/skills', '/lab', '/glossary', '/curriculum', '/about', '/guide', '/what-is-ai', '/products', '/pro-usage', '/in-practice', '/vibe-coding']);
    guides.forEach(g => paths.add(`/guide/${g.slug}`));
    names('content/blog').forEach(s => paths.add(`/blog/${s}`));
    (await loadAllChapters()).forEach(c => paths.add(`/${c.level}/${c.slug}`));
    ['/claude', '/skills/thai'].forEach(p => paths.add(p));
    names('content/use-cases').forEach(s => paths.add(`/claude/${s}`));
    (JSON.parse(readFileSync('content/skills.json', 'utf-8')) as { slug: string }[]).forEach(s => paths.add(`/skills/${s.slug}`));

    const broken = guides.flatMap(g => guideProblems(g, { slugs, paths }).map(p => `${g.slug}: ${p}`));
    expect(broken).toEqual([]);
  });

  it('have titles and descriptions no other guide uses', async () => {
    const guides = await loadAllGuides();
    expect(new Set(guides.map(g => g.title)).size).toBe(guides.length);
    expect(new Set(guides.map(g => g.description)).size).toBe(guides.length);
  });

  it('only show prices for vendors that are in the price file', async () => {
    const vendors = new Set((await loadPrices()).vendors.map(v => v.id));
    for (const g of await loadAllGuides()) {
      for (const m of g.body.matchAll(/<PriceTable vendor="([^"]+)"/g)) expect(vendors, g.slug).toContain(m[1]);
    }
  });

  it('are what the glossary points to', async () => {
    const slugs = (await loadAllGuides()).map(g => g.slug);
    const terms = (await loadGlossary()).map(e => e.term_en);
    for (const [term, slug] of Object.entries(GLOSSARY_GUIDES)) {
      expect(terms).toContain(term);
      expect(slugs).toContain(slug);
    }
  });
});

describe('guide rules', () => {
  const raw = (body: string) => `---\nkind: term\ntitle: t\nname: n\ndescription: d\nanswer: a\npublished: 2026-12-24\nupdated: 2026-12-24\n---\n${body}`;
  const check = (body: string) => guideProblems(parseGuide('x', raw(body)), { slugs: new Set(['x']), paths: new Set(['/blog']) }).join('\n');

  it('catches a typed price, a dead link and text that would break MDX', () => {
    expect(check('## ก\nเดือนละ $20')).toContain('types a price');
    expect(check('## ก\n[ข](/nope)')).toContain('broken internal link /nope');
    expect(check('## ก\nน้อยกว่า <5')).toContain('breaks MDX');
    expect(check('## ก\n<PriceTable vendor="claude" />')).not.toContain('breaks MDX');
  });

  it('counts Thai letters by the space they take', () => {
    expect(visibleLength('ที่นี่')).toBe(2);
    expect(visibleLength('AI')).toBe(2);
  });
});

describe('links between news and guides', () => {
  const guide = (slug: string, match: string[]) => ({ slug, match }) as Guide;

  it('needs the whole word in Latin text', () => {
    const api = guide('api', ['API']);
    expect(guidesForPost({ title: 'OpenCode ถูกเจาะ API key หลุด', tags: [] }, [api], 3)).toHaveLength(1);
    expect(guidesForPost({ title: 'CAPITAL', tags: [] }, [api], 3)).toHaveLength(0);
  });

  it('puts the guide named in the headline before one that is only a tag', () => {
    const found = guidesForPost({ title: 'Claude Cowork เปลี่ยนอะไร', tags: ['Gemini'] }, [guide('gemini', ['Gemini']), guide('claude', ['Claude'])], 3);
    expect(found.map(g => g.slug)).toEqual(['claude', 'gemini']);
  });

  it('gives most real stories at least one guide', async () => {
    const [posts, guides] = await Promise.all([loadAllPosts(), loadAllGuides()]);
    const linked = posts.filter(p => guidesForPost(p, guides, 3).length > 0);
    expect(linked.length / posts.length).toBeGreaterThan(0.7);
    const claude = guides.find(g => g.slug === 'claude')!;
    expect(postsForGuide(claude, posts, 8).length).toBeGreaterThan(3);
  });
});

describe('headings', () => {
  it('make the same anchor for the page and the table of contents', () => {
    expect(headingId('Claude ใช้ฟรีได้ไหม?')).toBe('claude-ใช้ฟรีได้ไหม');
    expect(bodyHeadings('## ก **ข** [ค](/x)\n```\n## ไม่ใช่\n```\n### ย่อย\n## ง')).toEqual([{ id: 'ก-ข-ค', text: 'ก ข ค' }, { id: 'ง', text: 'ง' }]);
  });
});

describe('prices', () => {
  it('shows official baht as is and marks converted ones as estimates', () => {
    expect(bahtLabel({ usd: 20, thb: 699 }, 33)).toBe('฿699');
    expect(bahtLabel({ usd: 20, thb: null }, 32.6)).toBe('ราว ฿650');
    expect(bahtLabel({ usd: 0, thb: null }, 33)).toBe('ฟรี');
    expect(bahtLabel({ usd: null, thb: null }, 33)).toBe('ไม่ได้ประกาศ');
  });

  it('typed in the short parts of a guide match the price file', async () => {
    // Tables read ai-prices.json, but answers and FAQs spell prices out. This catches the ones left behind after a change.
    const { rate, vendors } = await loadPrices();
    const numbersOf = (list: typeof vendors) =>
      new Set(list.flatMap(v => v.plans).flatMap(p => [bahtLabel(p, rate.thb), p.note].join(' ').match(/[\d,]{3,}/g) ?? []));
    for (const g of (await loadAllGuides()).filter(g => g.kind === 'price' || g.kind === 'compare')) {
      // Only the vendors this guide shows, or 699 for one product would hide an old 699 for another.
      const shown = [...g.body.matchAll(/<PriceTable vendor="([^"]+)"/g)].map(m => m[1]);
      const known = numbersOf(shown.length > 0 ? vendors.filter(v => shown.includes(v.id)) : vendors);
      const text = [g.answer, g.description, ...g.facts.map(f => f.value), ...g.faq.map(f => f.a)].join('\n');
      for (const m of text.matchAll(/([\d,]{3,})(?: ถึง ([\d,]{3,}))? บาท/g)) {
        for (const n of [m[1], m[2]]) if (n) expect(known, `${g.slug}: "${m[0]}" is not in content/ai-prices.json`).toContain(n);
      }
    }
  });

  it('come with a plausible exchange rate', async () => {
    const { rate } = await loadPrices();
    expect(rate.thb).toBeGreaterThan(25);
    expect(rate.thb).toBeLessThan(45);
  });
});

describe('lesson titles', () => {
  it('cover every live lesson, and nothing else', async () => {
    const live = (await loadAllChapters()).map(c => `${c.level}/${c.slug}`).sort();
    expect(Object.keys(CHAPTER_OVERLAYS).sort()).toEqual(live);
  });

  it('fit in a search result', () => {
    for (const [slug, o] of Object.entries(CHAPTER_OVERLAYS)) expect(visibleLength(o.title), slug).toBeLessThanOrEqual(60);
  });
});

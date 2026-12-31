import { describe, expect, it } from 'vitest';
import { loadAllChapters } from '@/lib/content/chapters';
import { loadAllGuides } from '@/lib/content/guides';
import { llmsTxt } from '@/lib/seo/llms';

describe('llms.txt', () => {
  it('lists every guide and lesson once, with a full address', async () => {
    const [guides, lessons] = await Promise.all([loadAllGuides(), loadAllChapters()]);
    const text = llmsTxt(guides, lessons);

    expect(text.startsWith('# AI ภาษาคน')).toBe(true);
    for (const g of guides) expect(text.split(`(https://aipasakon.com/guide/${g.slug})`), g.slug).toHaveLength(2);
    for (const l of lessons) expect(text, l.slug).toContain(`(https://aipasakon.com/${l.level}/${l.slug})`);
    // Every link line is one line: a description with a line break would break the list.
    for (const row of text.split('\n').filter(r => r.startsWith('- '))) expect(row).toMatch(/^- \[[^\]]+\]\(https:\/\/aipasakon\.com[^)]*\)/);
  });
});

import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { ACCESS_META, GOALS, accessOf, goalHref, goalsFor, matchesQuery, similarSkills } from '@/lib/content/skill-goals';
import { BANNED } from '@/lib/content/guide-rules';
import { THAI_SKILLS } from '@/lib/content/thai-skills';

const catalog = (JSON.parse(readFileSync('content/skills.json', 'utf-8')) as { slug: string }[]).map(s => s.slug);
const thai = THAI_SKILLS.map(s => s.slug as string);
const known = new Set([...catalog, ...thai]);

describe('GOALS', () => {
  it('has the 12 groups the owner approved, technical one last', () => {
    expect(GOALS.map(g => g.label)).toEqual([
      'ทำรูปและโปสเตอร์', 'ทำวิดีโอ', 'ทำเว็บและแอป', 'ทำสไลด์', 'เขียนและทำเอกสาร', 'ทำ Excel และกราฟ',
      'ทำบัญชีและการเงิน', 'ทำการตลาดและขายของ', 'สรุป แปล ถอดเสียง', 'เรียน สอน ทำวิจัย', 'ให้ AI ทำงานแทน', 'ปรับแต่ง AI',
    ]);
    expect(new Set(GOALS.map(g => g.key)).size).toBe(12);
    expect(GOALS.at(-1)!.tag).toBe('สายเทคนิค');
  });

  it('places every tool in the catalog and every Thai skill, and nothing else', () => {
    const placed = new Set(GOALS.flatMap(g => g.picks.map(p => p.slug)));
    expect([...placed].sort()).toEqual([...known].sort());
  });

  it('never lists a tool twice in one group, and every group has a choice', () => {
    for (const g of GOALS) {
      expect(new Set(g.picks.map(p => p.slug)).size, g.key).toBe(g.picks.length);
      expect(g.picks.length, g.key).toBeGreaterThanOrEqual(2);
    }
  });

  it('says something different about a tool in each group it is in', () => {
    const lines = GOALS.flatMap(g => g.picks.map(p => p.gives));
    expect(new Set(lines).size).toBe(lines.length);
  });

  it('links only to guides and prompt pages that exist', () => {
    for (const g of GOALS) {
      for (const s of g.guides) expect(existsSync(`content/guides/${s}.mdx`), s).toBe(true);
      for (const s of g.jobs) expect(existsSync(`content/use-cases/${s}.mdx`), s).toBe(true);
      expect(g.guides.length + g.jobs.length, g.key).toBeGreaterThan(0);
    }
  });

  it('keeps to the writing rules and avoids tool jargon outside the technical group', () => {
    for (const g of GOALS) {
      const text = [g.label, g.result, g.note ?? '', ...g.picks.map(p => p.gives)].join('\n');
      for (const w of BANNED) expect(text.includes(w), `${g.key}: ${w}`).toBe(false);
      if (g.key !== 'power') expect(text, g.key).not.toMatch(/\bMCP\b|\bCLI\b|\brepo\b/);
    }
  });
});

describe('access', () => {
  it('knows how every placed tool is added', () => {
    for (const s of known) expect(Object.keys(ACCESS_META)).toContain(accessOf(s));
  });

  it('starts every group with something that needs no install', () => {
    expect(GOALS.filter(g => accessOf(g.picks[0]!.slug) === 'install').map(g => g.key)).toEqual([]);
  });

  it('follows the install steps written on the tool page', () => {
    expect(accessOf('anthropic-skills')).toBe('app');
    expect(accessOf('thai-quotation')).toBe('app');
    expect(accessOf('deepl')).toBe('app');
    expect(accessOf('remotion-skills')).toBe('install');
    expect(accessOf('banana-claude')).toBe('install');
    expect(accessOf('prompts-chat')).toBe('open');
    expect(accessOf('repomix')).toBe('open');
  });
});

describe('goalsFor and similarSkills', () => {
  it('finds every group a tool is in', () => {
    expect(goalsFor('anthropic-skills').map(g => g.key)).toEqual(['slides', 'docs', 'excel']);
    expect(goalHref(GOALS[1]!)).toBe('/skills#video');
  });

  it('suggests other tools from the same groups, never the tool itself', () => {
    for (const s of catalog) {
      const near = similarSkills(s, 6);
      expect(near.length, s).toBeGreaterThan(0);
      expect(near.length).toBeLessThanOrEqual(6);
      expect(near).not.toContain(s);
      expect(new Set(near).size).toBe(near.length);
    }
  });
});

describe('matchesQuery', () => {
  const found = (q: string) => GOALS.filter(g => matchesQuery(`${g.label} ${g.words}`, q)).map(g => g.key);

  it('finds the group from the way people type', () => {
    expect(found('ai ทำคลิป')).toEqual(['video']);
    expect(found('ทำบัญชี')).toContain('accounting');
    expect(found('AI สร้างรูป')).toContain('image');
    expect(found('PowerPoint')).toEqual(['slides']);
    expect(found('ใบเสนอราคา')).toEqual(['accounting']);
    expect(found('ช่วยทำข้อสอบ')).toEqual(['study']);
  });

  it('needs every word, and still works when only a filler word is typed', () => {
    expect(found('วิดีโอ ภาษี')).toEqual([]);
    expect(found('skill')).toEqual(['power']);
  });
});

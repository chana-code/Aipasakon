import { existsSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import { loadAllPosts, formatPostDate } from '@/lib/content/blog';
import { ART_REST, LIBRARY, assignArt, coverFor, isArt, isDrawing, lineWidthEm } from '@/lib/content/cover';
import { TOPICS, postLabel, postsInTopic, primaryCategory, relatedPosts } from '@/lib/content/topics';

const base = { title: 't', date: '2026-01-01', summary: '', slug: 's', body: '', seq: 0, art: 'ong-point', readMinutes: 1 };

describe('covers', () => {
  it('splits cover_text into lines', () => {
    expect(coverFor({ ...base, tags: [], cover_text: 'แชตกับ AI|กลายเป็นโฆษณา' }).lines).toEqual(['แชตกับ AI', 'กลายเป็นโฆษณา']);
  });

  it('falls back to company and category when a post has no cover_text', () => {
    expect(coverFor({ ...base, tags: ['ข่าว AI', 'Gemini', 'การศึกษา'] }).lines).toEqual(['Google', 'งานวิจัยและสังคม']);
    expect(coverFor({ ...base, tags: ['ประกาศ'] }).lines).toEqual(['ข่าว AI']);
  });

  it('gives neighbouring posts different colors', async () => {
    const posts = await loadAllPosts();
    for (let i = 1; i < posts.length; i++) {
      expect(coverFor(posts[i]!).color).not.toBe(coverFor(posts[i - 1]!).color);
    }
  });

  it('ignores stacked Thai marks when measuring', () => {
    expect(lineWidthEm('ที่นี่')).toBeCloseTo(lineWidthEm('ทน'));
  });
});

describe('cover pictures', () => {
  const post = (title = 't', cover_art?: string, tags: string[] = []) => ({ title, tags, cover_art });

  it('gives every published story its own picture', async () => {
    const posts = await loadAllPosts();
    for (const p of posts) if (p.cover_art) expect(isArt(p.cover_art), `${p.slug}: ${p.cover_art}`).toBe(true);
    const counts = new Map<string, number>();
    for (const p of posts.slice(-90)) counts.set(p.art, (counts.get(p.art) ?? 0) + 1);
    expect([...counts].filter(([, n]) => n > 1)).toEqual([]);
  });

  it('never repeats a picture within two pages of news', async () => {
    const art = (await loadAllPosts()).map(p => p.art);
    art.forEach((a, i) => expect(art.slice(i + 1, i + 1 + ART_REST), a).not.toContain(a));
  });

  it('keeps future posts apart too, and leaves older covers alone', async () => {
    const old = (await loadAllPosts()).reverse();
    const future = Array.from({ length: 200 }, (_, i) => post(`ข่าวใหม่ ${i}`));
    const art = assignArt([...old, ...future]);
    expect(art.slice(0, old.length)).toEqual(old.map(p => p.art));
    art.forEach((a, i) => expect(art.slice(i + 1, i + 1 + ART_REST), a).not.toContain(a));
  });

  it('uses the picture a post names, and ignores a name that does not exist', () => {
    const name = Object.keys(LIBRARY)[0]!;
    expect(assignArt([post('t', name)])).toEqual([name]);
    expect(isArt(assignArt([post('t', 'no-such-picture')])[0]!)).toBe(true);
  });

  it('prefers a picture whose words are in the headline', () => {
    const [name, art] = Object.entries(LIBRARY).find(([, a]) => a.words.length > 0)!;
    const others = Object.entries(LIBRARY).filter(([n, a]) => n !== name && a.words.some(w => art.words[0]!.includes(w)));
    if (others.length === 0) expect(assignArt([post(`ข่าวเรื่อง ${art.words[0]}`)])).toEqual([name]);
  });

  it('has both files and a credit for every picture, and no drawing in the library', () => {
    for (const [name, art] of Object.entries(LIBRARY)) {
      expect(isDrawing(name), name).toBe(false);
      expect(existsSync(`public/art/photo/${name}.webp`), `${name}.webp`).toBe(true);
      expect(existsSync(`public/art/og/${name}.png`), `og/${name}.png`).toBe(true);
      expect(art.source, name).toMatch(/^https:\/\/commons\.wikimedia\.org\//);
      expect(art.license, name).toMatch(/^(CC0|Public domain|CC BY [1-4]\.\d)/i);
    }
  });
});

describe('topics', () => {
  it('uses the first matching tag as the badge', () => {
    expect(primaryCategory({ tags: ['ข่าว AI', 'OpenAI', 'AI agent', 'ความปลอดภัย'] })?.slug).toBe('agent');
    expect(primaryCategory({ tags: ['ข่าว AI', 'ความปลอดภัย', 'AI agent'] })?.slug).toBe('safety');
    expect(primaryCategory({ tags: ['ประกาศ'] })).toBeUndefined();
  });

  it('has unique slugs and at least four posts behind every topic page', async () => {
    const posts = await loadAllPosts();
    expect(new Set(TOPICS.map(t => t.slug)).size).toBe(TOPICS.length);
    for (const t of TOPICS) expect(postsInTopic(posts, t).length, t.slug).toBeGreaterThanOrEqual(4);
  });

  it('labels a post by category, then company, then a plain default', () => {
    expect(postLabel({ tags: ['ข่าว AI', 'Meta', 'ความเป็นส่วนตัว'] })).toBe('ความปลอดภัย');
    expect(postLabel({ tags: ['ข่าว AI', 'Meta', 'Facebook'] })).toBe('Meta');
    expect(postLabel({ tags: ['ประกาศ'] })).toBe('ข่าว AI');
  });

  it('never lists a post as related to itself', async () => {
    const posts = await loadAllPosts();
    const related = relatedPosts(posts[0]!, posts, 6);
    expect(related).toHaveLength(6);
    expect(related.map(p => p.slug)).not.toContain(posts[0]!.slug);
  });
});

it('formats dates in Thai with the Western year', () => {
  expect(formatPostDate('2026-12-23')).toBe('23 ธ.ค. 2026');
});

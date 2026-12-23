import { describe, it, expect } from 'vitest';
import { loadAllPosts, formatPostDate } from '@/lib/content/blog';
import { coverFor, lineWidthEm } from '@/lib/content/cover';
import { TOPICS, postLabel, postsInTopic, primaryCategory, relatedPosts } from '@/lib/content/topics';

const base = { title: 't', date: '2026-01-01', summary: '', slug: 's', body: '', seq: 0, readMinutes: 1 };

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

import { describe, it, expect } from 'vitest';
import { loadAllChapters, readMinutes, type Chapter } from '@/lib/content/chapters';
import { LIBRARY } from '@/lib/content/cover';
import { aboutHours, LESSON_CARDS, LEVEL_GUIDE, stagesOf } from '@/lib/content/lesson-cards';
import { CORE_LEVELS } from '@/lib/content/levels';

describe('lesson cards', () => {
  it('gives every lesson its own picture and one short sentence', async () => {
    const keys = (await loadAllChapters()).map(c => `${c.level}/${c.slug}`);
    expect(Object.keys(LESSON_CARDS).sort()).toEqual(keys.sort());
    const arts = Object.values(LESSON_CARDS).map(c => c.art);
    expect(new Set(arts).size).toBe(arts.length);
    for (const [key, { art, hook }] of Object.entries(LESSON_CARDS)) {
      expect(LIBRARY[art], `${key}: ${art}`).toBeDefined();
      expect(LIBRARY[art]!.reserved, `${key}: ${art} belongs to a lab`).toBeUndefined();
      expect(hook.length, `${key}: too long to read at a glance`).toBeLessThanOrEqual(70);
    }
  });

  it('describes every level', () => {
    for (const level of CORE_LEVELS) expect(LEVEL_GUIDE[level]?.after.length, level).toBe(3);
  });

  it('splits a long level into stages without losing, moving or renumbering a lesson', async () => {
    const all = await loadAllChapters();
    for (const level of CORE_LEVELS) {
      const chapters = all.filter(c => c.level === level);
      const stages = stagesOf(level, chapters);
      expect(stages.flatMap(s => s.lessons.map(l => l.chapter.slug))).toEqual(chapters.map(c => c.slug));
      expect(stages.flatMap(s => s.lessons.map(l => l.number))).toEqual(chapters.map((_, i) => i + 1));
    }
    expect(stagesOf('vibe-coding', all.filter(c => c.level === 'vibe-coding')).map(s => s.lessons.length)).toEqual([3, 5, 6, 5]);
  });

  it('tells reading time in words', () => {
    expect(readMinutes({ body: 'ก'.repeat(901) } as Chapter)).toBe(2);
    expect([20, 60, 85, 144].map(aboutHours)).toEqual(['ราวครึ่งชั่วโมง', 'ราว 1 ชั่วโมง', 'ราว 1 ชั่วโมงครึ่ง', 'ราว 2 ชั่วโมงครึ่ง']);
  });
});

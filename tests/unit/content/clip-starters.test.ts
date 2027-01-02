import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { CLIP_STARTERS } from '@/lib/content/clip-starters';
import { LIBRARY } from '@/lib/content/cover';
import { BANNED } from '@/lib/content/guide-rules';
import { GOALS } from '@/lib/content/skill-goals';
import type { Skill } from '@/lib/content/skills';

const skills = JSON.parse(readFileSync('content/skills.json', 'utf-8')) as Skill[];
const video = GOALS.find(g => g.key === 'video')!;

const SECTIONS = ['มันคืออะไร', 'แก้ปัญหาอะไรให้คุณ', 'เอาไปทำอะไรได้บ้าง', 'เริ่มใช้ทีละขั้น', 'ตัวอย่าง prompt', 'ข้อควรระวัง', 'ลิงก์ GitHub'];

describe('CLIP_STARTERS', () => {
  it('shows a different kind and a different picture on each card, Thai ones first', () => {
    for (const key of ['slug', 'kind', 'art'] as const) expect(new Set(CLIP_STARTERS.map(s => s[key])).size, key).toBe(CLIP_STARTERS.length);
    for (const s of CLIP_STARTERS) expect(s.art in LIBRARY, s.art).toBe(true);
    expect(CLIP_STARTERS.slice(CLIP_STARTERS.findIndex(s => !s.thai)).some(s => s.thai)).toBe(false);
  });

  it('has a line in the video group for each, and leaves general tools for the undecided', () => {
    const slugs = new Set(CLIP_STARTERS.map(s => s.slug));
    for (const s of slugs) expect(video.picks.some(p => p.slug === s), s).toBe(true);
    expect(video.picks.filter(p => !slugs.has(p.slug)).map(p => p.slug)).toEqual(['hyperframes', 'remotion-skills', 'youtube-clipper']);
  });
});

describe('the page of each starter', () => {
  it.each(CLIP_STARTERS.map(s => s.slug))('%s has what to paste at the step that needs it', slug => {
    const page = skills.find(s => s.slug === slug)!;
    const steps = page.body.split('## เริ่มใช้ทีละขั้น')[1]!.split('\n## ')[0]!;
    const blocks = [...steps.matchAll(/```text\n([\s\S]*?)```/g)].map(m => m[1]!.trim());
    expect(blocks[0]).toBe(page.repo);
    expect(blocks.some(b => /git clone|npx skills add|\/plugin install/.test(b))).toBe(true);
    if (steps.includes('npx skills add')) expect(blocks.find(b => b.includes('npx skills add'))).toContain('DO_NOT_TRACK=1');
    expect(steps).not.toContain('ด้านล่าง');
  });

  it.each(CLIP_STARTERS.map(s => s.slug))('%s says what you get, each cost, the computer and the maker', slug => {
    const page = skills.find(s => s.slug === slug)!;
    const labels = page.facts!.map(f => f.label);
    for (const l of ['สิ่งที่ได้', 'ค่า Claude', 'ค่าเสียงพากย์', 'ค่าภาพ', 'คอมที่ใช้ได้', 'ผู้ทำ']) expect(labels, l).toContain(l);
    expect(page.facts!.find(f => f.label === 'ผู้ทำ')!.value).toMatch(/MIT|Apache/);
    expect([...page.body.matchAll(/^## (.+)$/gm)].map(m => m[1])).toEqual(SECTIONS);
    expect(page.commands.length).toBeGreaterThanOrEqual(4);

    const text = [page.tagline, page.body, ...page.facts!.map(f => f.value), ...page.commands.map(c => c.desc)].join('\n');
    for (const w of [...BANNED, 'ครับ', 'ค่ะ', 'รายได้']) expect(text.includes(w), w).toBe(false);
  });
});

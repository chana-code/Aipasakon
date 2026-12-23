import { describe, it, expect } from 'vitest';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import matter from 'gray-matter';
import { THAI_SKILLS, thaiSkillText } from '@/lib/content/thai-skills';
import { zip } from '@/lib/zip';

describe('content/thai-skills', () => {
  it('has one folder per listed skill', () => {
    expect(readdirSync('content/thai-skills').sort()).toEqual(THAI_SKILLS.map(s => s.slug).sort());
  });

  it.each(THAI_SKILLS.map(s => s.slug))('%s meets the limits Claude puts on an upload', async slug => {
    const raw = await thaiSkillText(slug);
    const { data, content } = matter(raw);
    // https://claude.com/docs/skills/how-to
    expect(data.name).toBe(slug);
    expect(data.name).toMatch(/^[a-z0-9-]{1,64}$/);
    expect(data.description.length).toBeLessThanOrEqual(1024);
    expect(Object.keys(data).sort()).toEqual(['description', 'name']);
    expect(raw.split('\n').length).toBeLessThan(500);
    // We promise readers there is nothing in here but instructions.
    expect(readdirSync(path.join('content/thai-skills', slug))).toEqual(['SKILL.md']);
    expect(content).not.toMatch(/https?:\/\/|curl |npx |pip install|<script/);
  });

  it('downloads open as a folder holding SKILL.md', async () => {
    const text = await thaiSkillText('thai-writing');
    const dir = mkdtempSync(path.join(tmpdir(), 'skill-'));
    writeFileSync(path.join(dir, 's.zip'), zip([{ path: 'thai-writing/SKILL.md', text }]));
    execFileSync('python3', ['-I', '-c', 'import sys,zipfile; z=zipfile.ZipFile(sys.argv[1]); assert z.testzip() is None; z.extractall(sys.argv[2])', path.join(dir, 's.zip'), dir]);
    expect(readFileSync(path.join(dir, 'thai-writing/SKILL.md'), 'utf-8')).toBe(text);
  });
});

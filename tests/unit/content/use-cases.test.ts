import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { FEATURES, FEATURE_KEYS, openInClaude } from '@/lib/content/claude-features';
import { loadAllGuides } from '@/lib/content/guides';
import { THAI_SKILLS } from '@/lib/content/thai-skills';
import { casesForSkill, jobProblems, loadJobs } from '@/lib/content/use-cases';

const names = (dir: string) => (existsSync(dir) ? readdirSync(dir).filter(f => f.endsWith('.mdx')).map(f => f.replace(/\.mdx$/, '')) : []);

describe('content/use-cases', () => {
  it('every page follows docs/USE-CASE-WRITING.md', async () => {
    const jobs = await loadJobs();
    const guides = new Set((await loadAllGuides()).map(g => g.slug));
    const catalog = (JSON.parse(readFileSync('content/skills.json', 'utf-8')) as { slug: string }[]).map(s => s.slug);
    const skills = new Set([...catalog, ...THAI_SKILLS.map(s => s.slug)]);
    const paths = new Set(['/', '/blog', '/skills', '/skills/thai', '/lab', '/glossary', '/curriculum', '/about', '/guide', '/claude']);
    jobs.forEach(j => paths.add(`/claude/${j.slug}`));
    guides.forEach(g => paths.add(`/guide/${g}`));
    catalog.forEach(s => paths.add(`/skills/${s}`));
    names('content/blog').forEach(s => paths.add(`/blog/${s}`));
    for (const level of ['what-is-ai', 'products', 'pro-usage', 'in-practice', 'vibe-coding']) {
      paths.add(`/${level}`);
      names(path.join('content/chapters', level)).forEach(s => paths.add(`/${level}/${s}`));
    }
    const problems = jobs.flatMap(j => jobProblems(j, { guides, skills, paths }).map(p => `${j.slug}: ${p}`));
    expect(problems).toEqual([]);
  });

  it('no job is told twice', async () => {
    const titles = (await loadJobs()).flatMap(j => j.cases.map(c => c.title));
    expect(titles.length).toBeGreaterThan(60);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it('names a plan only through the feature list', async () => {
    // The plan badge comes from claude-features.ts. A plan typed into a case would be missed when plans change.
    for (const job of await loadJobs()) {
      for (const c of job.cases) expect(`${c.title} ${c.result} ${c.needs ?? ''} ${c.check}`, `${job.slug}#${c.id}`).not.toMatch(/แบบฟรี|แพ็กเกจ|\bPro\b|\bMax\b/);
    }
  });

  it('lists the use cases behind a skill', async () => {
    const uses = casesForSkill(await loadJobs(), 'anthropic-skills');
    expect(uses.length).toBeGreaterThan(0);
    expect(uses.every(u => u.useCase.skill === 'anthropic-skills')).toBe(true);
  });
});

describe('openInClaude', () => {
  it('puts the prompt in the link and keeps Thai, line breaks and brackets intact', () => {
    const prompt = 'สรุปไฟล์ [ชื่อไฟล์]\n- ข้อ 1 & ข้อ 2 50%';
    const url = new URL(openInClaude('chat', prompt)!);
    expect(url.origin + url.pathname).toBe('https://claude.ai/new');
    expect(url.searchParams.get('q')).toBe(prompt);
  });

  it('gives no link where a chat cannot do the job, or the link would be cut off', () => {
    expect(openInClaude('code', 'x')).toBeNull();
    expect(openInClaude('chat', 'ก'.repeat(900))).toBeNull();
  });

  it('every feature says what it is', () => {
    for (const k of FEATURE_KEYS) expect(FEATURES[k].what.length).toBeGreaterThan(20);
  });
});

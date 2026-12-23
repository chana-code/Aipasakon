import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { z } from 'zod';
import { FEATURE_KEYS, FEATURES } from './claude-features';
import { visibleLength } from './guide-rules';

/**
 * What to use Claude for, one page per line of work. Each page holds five to seven use cases with a
 * prompt to paste. How to write them: docs/USE-CASE-WRITING.md.
 */
const day = z.preprocess(
  v => (v instanceof Date ? v.toISOString().slice(0, 10) : v),
  z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
);

export const UseCase = z.object({
  /** Anchor on the page. */
  id: z.string().regex(/^[a-z0-9-]+$/),
  /** The job, as the reader would say it. */
  title: z.string().min(1),
  /** What is in their hands when it is done. */
  result: z.string().min(1),
  feature: z.enum(FEATURE_KEYS),
  /** What to attach or connect first. */
  needs: z.string().optional(),
  prompt: z.string().min(1),
  /** What the reader must check before using the result. */
  check: z.string().min(1),
  /** Slug in content/skills.json that makes this job better. */
  skill: z.string().optional(),
});
export type UseCase = z.infer<typeof UseCase>;

export const UseCasePage = z.object({
  title: z.string().min(1),
  /** Short name of the line of work, for chips and cards. */
  name: z.string().min(1),
  /** Who this is for, one line. */
  who: z.string().min(1),
  description: z.string().min(1),
  answer: z.string().min(1),
  published: day,
  updated: day,
  order: z.number(),
  cases: z.array(UseCase),
  faq: z.array(z.object({ q: z.string(), a: z.string() })),
  sources: z.array(z.object({ title: z.string(), url: z.string().url() })),
  /** Guide slugs to read next. */
  related: z.array(z.string()),
});
export type Job = z.infer<typeof UseCasePage> & { slug: string; body: string };

const ROOT = path.resolve(process.cwd(), 'content/use-cases');

export function parseJob(slug: string, raw: string): Job {
  const { data, content } = matter(raw);
  return { ...UseCasePage.parse(data), slug, body: content.trim() };
}

export async function loadJobs(): Promise<Job[]> {
  let files: string[] = [];
  try { files = await readdir(ROOT); } catch { return []; }
  const jobs = await Promise.all(
    files.filter(f => f.endsWith('.mdx')).map(async f => parseJob(f.replace(/\.mdx$/, ''), await readFile(path.join(ROOT, f), 'utf-8'))),
  );
  return jobs.sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
}

export const jobHref = (job: Pick<Job, 'slug'>) => `/claude/${job.slug}`;
export const caseHref = (job: Pick<Job, 'slug'>, c: Pick<UseCase, 'id'>) => `/claude/${job.slug}#${c.id}`;

/** Jobs that use a given skill, for the skill's own page. */
export function casesForSkill(jobs: Job[], skill: string): { job: Job; useCase: UseCase }[] {
  return jobs.flatMap(job => job.cases.filter(c => c.skill === skill).map(useCase => ({ job, useCase })));
}

const BANNED = ['—', 'ในยุคที่', 'ในโลกที่', 'ปฏิเสธไม่ได้ว่า', 'พลิกโฉม', 'ตอบโจทย์', 'ครบจบในที่เดียว', 'เราลองแล้ว', 'จากประสบการณ์', 'คลิกที่นี่'];

/** The checkable half of docs/USE-CASE-WRITING.md. Returns one line per broken rule. */
export function jobProblems(j: Job, known: { guides: Set<string>; skills: Set<string>; paths: Set<string> }): string[] {
  const out: string[] = [];
  const range = (what: string, n: number, min: number, max: number) => {
    if (n < min || n > max) out.push(`${what} is ${n}, should be ${min} to ${max}`);
  };
  range('title length', visibleLength(j.title), 12, 60);
  range('name length', visibleLength(j.name), 2, 24);
  range('who length', j.who.length, 20, 120);
  range('description length', j.description.length, 90, 160);
  range('answer length', j.answer.length, 120, 440);
  range('case count', j.cases.length, 5, 7);
  range('faq count', j.faq.length, 3, 5);
  range('source count', j.sources.length, 2, 12);
  range('related count', j.related.length, 3, 5);
  range('body length', j.body.length, 700, 4500);

  if (new Set(j.cases.map(c => c.id)).size !== j.cases.length) out.push('two cases share an id');
  if (!j.cases.some(c => FEATURES[c.feature].plan === 'free')) out.push('no case works on the free plan');
  for (const c of j.cases) {
    range(`${c.id}: title length`, visibleLength(c.title), 8, 60);
    range(`${c.id}: result length`, c.result.length, 25, 180);
    range(`${c.id}: prompt length`, c.prompt.trim().length, 120, 720);
    range(`${c.id}: check length`, c.check.length, 25, 260);
    if (c.skill && !known.skills.has(c.skill)) out.push(`${c.id}: skill "${c.skill}" is not in content/skills.json`);
  }

  if (!j.body.startsWith('## ')) out.push('body must start with a ## heading');
  if (/^# /m.test(j.body)) out.push('body has an H1');
  const text = [j.title, j.description, j.answer, j.body, ...j.faq.flatMap(f => [f.q, f.a]), ...j.cases.flatMap(c => [c.title, c.result, c.needs ?? '', c.check, c.prompt])].join('\n');
  for (const w of BANNED) if (text.includes(w)) out.push(`uses "${w}"`);
  if (/[฿$]\s?\d/.test(text.replace(/`[^`]*`/g, ''))) out.push('types a price: link to a price guide');
  const prose = j.body.replace(/```[\s\S]*?```/g, '').replace(/`[^`]*`/g, '');
  if (/[<{]/.test(prose)) out.push('body has a bare < or {, which breaks MDX');
  const links = new Set([...prose.matchAll(/\]\((\/[^)#\s]*)/g)].map(m => m[1]!));
  if (links.size < 2) out.push(`only ${links.size} internal links, should be at least 2`);
  for (const l of links) if (!known.paths.has(l)) out.push(`broken internal link ${l}`);
  for (const r of j.related) if (!known.guides.has(r)) out.push(`related guide "${r}" does not exist`);
  for (const s of j.sources) if (!s.url.startsWith('https://')) out.push(`source is not https: ${s.url}`);
  return out;
}

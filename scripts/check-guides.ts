/**
 * Checks every guide against docs/GUIDE-WRITING.md and every use case page against docs/USE-CASE-WRITING.md.
 * Usage: npx tsx scripts/check-guides.ts [slug ...]
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { parseGuide } from '../lib/content/guides';
import { guideProblems } from '../lib/content/guide-rules';
import { jobProblems, parseJob } from '../lib/content/use-cases';

const root = path.resolve(process.cwd(), 'content/guides');
const only = process.argv.slice(2);
const files = readdirSync(root).filter(f => f.endsWith('.mdx'));
const slugs = new Set(files.map(f => f.replace(/\.mdx$/, '')));

const list = (dir: string) => (existsSync(dir) ? readdirSync(dir).filter(f => f.endsWith('.mdx')).map(f => f.replace(/\.mdx$/, '')) : []);
const folders = (dir: string) => (existsSync(dir) ? readdirSync(dir) : []);
const paths = new Set<string>(['/', '/blog', '/skills', '/lab', '/glossary', '/curriculum', '/about', '/guide', '/videos', '/claude', '/skills/thai']);
for (const s of slugs) paths.add(`/guide/${s}`);
for (const s of list('content/blog')) paths.add(`/blog/${s}`);
for (const level of ['what-is-ai', 'products', 'pro-usage', 'in-practice', 'vibe-coding']) {
  paths.add(`/${level}`);
  for (const s of list(`content/chapters/${level}`)) paths.add(`/${level}/${s}`);
}
const jobs = list('content/use-cases');
for (const s of jobs) paths.add(`/claude/${s}`);
const skills = new Set((JSON.parse(readFileSync('content/skills.json', 'utf-8')) as { slug: string }[]).map(s => s.slug));
for (const s of skills) paths.add(`/skills/${s}`);
for (const s of folders('content/thai-skills')) skills.add(s);

let bad = 0;
function report(slug: string, check: () => string[]) {
  if (only.length && !only.includes(slug)) return;
  let problems: string[];
  try {
    problems = check();
  } catch (e) {
    problems = [`cannot read frontmatter: ${(e as Error).message}`];
  }
  if (problems.length) {
    bad++;
    console.log(`\n${slug}\n${problems.map(p => `  - ${p}`).join('\n')}`);
  }
}

for (const slug of slugs) {
  report(slug, () => guideProblems(parseGuide(slug, readFileSync(path.join(root, `${slug}.mdx`), 'utf-8')), { slugs, paths }));
}
for (const slug of jobs) {
  report(slug, () => jobProblems(parseJob(slug, readFileSync(path.join('content/use-cases', `${slug}.mdx`), 'utf-8')), { guides: slugs, skills, paths }));
}
console.log(bad ? `\n${bad} page(s) need work` : 'All pages pass');
process.exit(bad ? 1 : 0);

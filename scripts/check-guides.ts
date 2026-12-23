/**
 * Checks every guide in content/guides against the rules in docs/GUIDE-WRITING.md.
 * Usage: npx tsx scripts/check-guides.ts [slug ...]
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { parseGuide } from '../lib/content/guides';
import { guideProblems } from '../lib/content/guide-rules';

const root = path.resolve(process.cwd(), 'content/guides');
const only = process.argv.slice(2);
const files = readdirSync(root).filter(f => f.endsWith('.mdx'));
const slugs = new Set(files.map(f => f.replace(/\.mdx$/, '')));

const list = (dir: string) => (existsSync(dir) ? readdirSync(dir).filter(f => f.endsWith('.mdx')).map(f => f.replace(/\.mdx$/, '')) : []);
const paths = new Set<string>(['/', '/blog', '/skills', '/lab', '/glossary', '/curriculum', '/about', '/guide', '/videos']);
for (const s of slugs) paths.add(`/guide/${s}`);
for (const s of list('content/blog')) paths.add(`/blog/${s}`);
for (const level of ['what-is-ai', 'products', 'pro-usage', 'in-practice', 'vibe-coding']) {
  paths.add(`/${level}`);
  for (const s of list(`content/chapters/${level}`)) paths.add(`/${level}/${s}`);
}
for (const s of JSON.parse(readFileSync('content/skills.json', 'utf-8')) as { slug: string }[]) paths.add(`/skills/${s.slug}`);

let bad = 0;
for (const f of files) {
  const slug = f.replace(/\.mdx$/, '');
  if (only.length && !only.includes(slug)) continue;
  let problems: string[];
  try {
    problems = guideProblems(parseGuide(slug, readFileSync(path.join(root, f), 'utf-8')), { slugs, paths });
  } catch (e) {
    problems = [`cannot read frontmatter: ${(e as Error).message}`];
  }
  if (problems.length) {
    bad++;
    console.log(`\n${slug}\n${problems.map(p => `  - ${p}`).join('\n')}`);
  }
}
console.log(bad ? `\n${bad} guide(s) need work` : 'All guides pass');
process.exit(bad ? 1 : 0);

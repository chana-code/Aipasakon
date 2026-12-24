import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { z } from 'zod';
import { assignArt } from './cover';

export const BlogFrontmatter = z.object({
  title: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  /** Set when the facts in an old story are corrected or updated. Say what changed at the top of the body. */
  updated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  summary: z.string().default(''),
  tags: z.array(z.string()).default([]),
  /** A real photo or image for the cover. When absent, the cover is drawn from `cover_text`. */
  cover: z.string().optional(),
  /** Short poster headline, lines separated by "|". Example: "แชตกับ AI|กลายเป็นโฆษณา" */
  cover_text: z.string().optional(),
  /** Which picture stands on the cover: a name from `content/cover-art.json`. When absent, one is picked. */
  cover_art: z.string().optional(),
});
export type BlogPost = z.infer<typeof BlogFrontmatter> & {
  slug: string;
  body: string;
  /** Position counted from the oldest post (0). Adding a newer post never shifts it. */
  seq: number;
  /** The picture on the cover, settled for all posts together so that none repeats too soon. */
  art: string;
  readMinutes: number;
};

const ROOT = path.resolve(process.cwd(), 'content/blog');

function parsePost(slug: string, raw: string): Omit<BlogPost, 'seq' | 'art'> {
  const { data, content } = matter(raw);
  for (const key of ['date', 'updated']) if (data[key] instanceof Date) data[key] = data[key].toISOString().slice(0, 10);
  const fm = BlogFrontmatter.parse(data);
  // Strip HTML comments MDX cannot parse (same rule as chapters).
  const body = content.replace(/<!--[\s\S]*?-->/g, '');
  // Thai has no spaces between words, so reading time is estimated from characters.
  return { ...fm, slug, body, readMinutes: Math.max(1, Math.round(body.length / 900)) };
}

export async function loadAllPosts(): Promise<BlogPost[]> {
  let files: string[] = [];
  try { files = await readdir(ROOT); } catch { return []; }
  const posts = await Promise.all(
    files.filter(f => f.endsWith('.mdx')).map(async f => {
      const slug = f.replace(/\.mdx$/, '');
      return parsePost(slug, await readFile(path.join(ROOT, f), 'utf-8'));
    })
  );
  posts.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.slug < b.slug ? 1 : -1));
  const art = assignArt(posts);
  return posts.map((p, seq) => ({ ...p, seq, art: art[seq]! })).reverse();
}

export async function loadPost(slug: string): Promise<BlogPost> {
  const post = (await loadAllPosts()).find(p => p.slug === slug);
  if (!post) throw new Error(`No blog post "${slug}"`);
  return post;
}

const DATE_FMT = new Intl.DateTimeFormat('th-TH-u-ca-gregory', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
});

/** "2026-12-23" → "23 ธ.ค. 2026" (the articles themselves use the Western year). */
export function formatPostDate(date: string): string {
  return DATE_FMT.format(new Date(`${date}T00:00:00Z`));
}

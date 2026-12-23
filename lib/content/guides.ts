import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { z } from 'zod';

/**
 * Guides answer one question people actually type into Google or ask an AI.
 * One question, one page. How to write them: docs/GUIDE-WRITING.md.
 */
export const GUIDE_KINDS = ['price', 'tool', 'compare', 'task', 'term'] as const;
export type GuideKind = (typeof GUIDE_KINDS)[number];

export const KIND_META: Record<GuideKind, { label: string; blurb: string }> = {
  price: { label: 'ราคาและสิทธิ์ใช้ฟรี', blurb: 'จ่ายเดือนละเท่าไร ได้อะไร และใช้ฟรีได้แค่ไหน' },
  tool: { label: 'รู้จักเครื่องมือ AI', blurb: 'แต่ละตัวคืออะไร ทำอะไรได้ เริ่มใช้ยังไง และไม่เหมาะกับใคร' },
  compare: { label: 'เทียบก่อนเลือก', blurb: 'ต่างกันตรงไหน และงานแบบคุณควรใช้ตัวไหน' },
  task: { label: 'ใช้ AI ทำงาน', blurb: 'เลือกเครื่องมือตามงานที่อยากให้เสร็จ' },
  term: { label: 'คำนี้แปลว่าอะไร', blurb: 'ศัพท์ AI ที่เจอบ่อย อธิบายเป็นภาษาคน' },
};

const day = z.preprocess(
  v => (v instanceof Date ? v.toISOString().slice(0, 10) : v),
  z.string().regex(/^\d{4}-\d{2}-\d{2}$/)
);

export const GuideFrontmatter = z.object({
  kind: z.enum(GUIDE_KINDS),
  /** Page heading and browser title. Starts with the words people search for. */
  title: z.string().min(1),
  /** Short name for cards, menus and breadcrumbs. */
  name: z.string().min(1),
  /** Search result snippet. */
  description: z.string().min(1),
  /** The direct answer, readable on its own. Plain text. */
  answer: z.string().min(1),
  published: day,
  /** Last day the facts were checked against the sources. */
  updated: day,
  /** Label/value pairs for the facts box. */
  facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
  faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  sources: z.array(z.object({ title: z.string(), url: z.string().url() })).default([]),
  /** Slugs of other guides to read next. */
  related: z.array(z.string()).default([]),
  /** Words that tie news posts to this guide (matched against post tags and titles). */
  match: z.array(z.string()).default([]),
  /** Position inside its group on /guide; lower comes first. */
  order: z.number().default(50),
});
export type Guide = z.infer<typeof GuideFrontmatter> & { slug: string; body: string; readMinutes: number };

const ROOT = path.resolve(process.cwd(), 'content/guides');

export function parseGuide(slug: string, raw: string): Guide {
  const { data, content } = matter(raw);
  const fm = GuideFrontmatter.parse(data);
  const body = content.replace(/<!--[\s\S]*?-->/g, '').trim();
  const chars = body.length + fm.answer.length + fm.faq.reduce((n, f) => n + f.q.length + f.a.length, 0);
  return { ...fm, slug, body, readMinutes: Math.max(1, Math.round(chars / 900)) };
}

export async function loadAllGuides(): Promise<Guide[]> {
  let files: string[] = [];
  try { files = await readdir(ROOT); } catch { return []; }
  const guides = await Promise.all(
    files.filter(f => f.endsWith('.mdx')).map(async f =>
      parseGuide(f.replace(/\.mdx$/, ''), await readFile(path.join(ROOT, f), 'utf-8')))
  );
  return guides.sort((a, b) =>
    GUIDE_KINDS.indexOf(a.kind) - GUIDE_KINDS.indexOf(b.kind) || a.order - b.order || a.slug.localeCompare(b.slug));
}

export async function loadGuide(slug: string): Promise<Guide | undefined> {
  return (await loadAllGuides()).find(g => g.slug === slug);
}

export function guideHref(guide: Pick<Guide, 'slug'>): string {
  return `/guide/${guide.slug}`;
}

type PostLike = { title: string; tags: string[] };

/** Latin words must stand alone ("API" must not match "APIs of..." inside another word); Thai has no word breaks. */
function mentions(text: string, word: string): boolean {
  if (!/^[\x20-\x7E]+$/.test(word)) return text.includes(word);
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(?<![A-Za-z0-9])${escaped}(?![A-Za-z0-9])`, 'i').test(text);
}

/** Guides that explain what a news post is about, best match first. */
export function guidesForPost(post: PostLike, guides: Guide[], limit: number): Guide[] {
  return guides
    .map((g, i) => ({
      g, i,
      score: g.match.reduce((n, w) => n + (mentions(post.title, w) ? 2 : 0) + (post.tags.some(t => t.toLowerCase() === w.toLowerCase()) ? 1 : 0), 0),
    }))
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, limit)
    .map(x => x.g);
}

/** News posts about a guide's subject, newest first (posts arrive already sorted). */
export function postsForGuide<P extends PostLike>(guide: Guide, posts: P[], limit: number): P[] {
  return posts.filter(p => guidesForPost(p, [guide], 1).length > 0).slice(0, limit);
}

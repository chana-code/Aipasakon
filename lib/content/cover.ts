import { z } from 'zod';
import library from '@/content/cover-art.json';
import type { BlogPost } from './blog';
import { ogImageUrl } from '@/lib/seo/site';
import { COMPANIES, postLabel, primaryCategory } from './topics';

/**
 * Cover art is composed, not uploaded: a flat color, two short lines of type
 * and one picture of what the story is about. Everything here is a pure function
 * of the posts, so a cover never changes once published.
 */
export const COVER_COLORS = ['teal', 'sun', 'coral', 'sky', 'leaf', 'blush', 'paper'] as const;
export type CoverColor = (typeof COVER_COLORS)[number];

/** Our own line drawings, in public/art. They belong to the lessons and /about; news uses the photo library. */
export const DRAWINGS = [
  'ong-point', 'ong-think', 'ong-couch', 'sprout-fix', 'sprout-mix', 'sprout-windows', 'sprout-book',
] as const;

/**
 * The photo library: real objects, cut out and recolored to ink and white. One entry per picture in
 * content/cover-art.json, files in public/art/photo/<name>.webp with a PNG twin in public/art/og.
 */
const Art = z.object({
  /** Width divided by height. Wide pictures run off the edge of the cover so they are not tiny. */
  ratio: z.number().positive(),
  /** Topic slugs this picture suits. Used only when a post does not name its own. */
  topics: z.array(z.string()).default([]),
  /** Words that, found in a title or tag, make this picture the obvious choice. */
  words: z.array(z.string()).default([]),
  /** Already in use somewhere else on the site (a lab poster), so never picked for news. */
  reserved: z.literal(true).optional(),
  title: z.string().min(1),
  by: z.string().min(1),
  license: z.string().min(1),
  license_url: z.string().default(''),
  source: z.string().url(),
});
export type Art = z.infer<typeof Art>;
export const LIBRARY: Record<string, Art> = z.record(z.string(), Art).parse(library);

export const isDrawing = (name: string) => (DRAWINGS as readonly string[]).includes(name);
export const isArt = (name: string) => name in LIBRARY || isDrawing(name);

export type Cover = { lines: string[]; color: CoverColor; art: string };

/** How many newer posts must pass before a picture may come back. Two full pages of the news index. */
export const ART_REST = 48;

type Pickable = Pick<BlogPost, 'title' | 'tags' | 'cover_art'>;

/**
 * One picture per post, oldest first. A post can name its own with `cover_art`. Otherwise it gets the
 * best match among pictures that have not been seen lately, and never-used ones go first. A newer post
 * never changes what an older one got.
 */
export function assignArt(oldestFirst: Pickable[]): string[] {
  const lastUsed = new Map<string, number>();
  const uses = new Map<string, number>();
  // Pictures named by any post are spoken for, so an automatic pick does not take one just before its own story.
  const named = new Set(oldestFirst.map(p => p.cover_art).filter(Boolean));
  const names = Object.keys(LIBRARY).filter(n => !LIBRARY[n]!.reserved).sort();
  return oldestFirst.map((post, i) => {
    let art = post.cover_art && isArt(post.cover_art) ? post.cover_art : undefined;
    if (!art) {
      const topic = primaryCategory(post)?.slug ?? '';
      const text = `${post.title} ${post.tags.join(' ')}`.toLowerCase();
      const rested = names.filter(n => i - (lastUsed.get(n) ?? -Infinity) > ART_REST);
      const score = (n: string) => {
        const a = LIBRARY[n]!;
        return a.words.filter(w => text.includes(w.toLowerCase())).length * 4
          + (a.topics.includes(topic) ? 2 : 0)
          - (uses.get(n) ?? 0) * 3
          - (named.has(n) && !uses.has(n) ? 6 : 0);
      };
      art = (rested.length ? rested : names).reduce((best, n) => {
        const d = score(n) - score(best);
        return d > 0 || (d === 0 && (lastUsed.get(n) ?? -1) < (lastUsed.get(best) ?? -1)) ? n : best;
      });
    }
    lastUsed.set(art, i);
    uses.set(art, (uses.get(art) ?? 0) + 1);
    return art;
  });
}

/** Address of a picture for the page. */
export const artSrc = (name: string) => (isDrawing(name) ? `/art/${name}.webp` : `/art/photo/${name}.webp`);

/** Lines come from `cover_text` ("บรรทัดแรก|บรรทัดสอง"); posts without it fall back to who + what. */
function coverLines(post: BlogPost): string[] {
  if (post.cover_text) return post.cover_text.split('|').map(s => s.trim()).filter(Boolean).slice(0, 3);
  const company = COMPANIES.find(c => post.tags.some(t => c.tags.includes(t)));
  const category = primaryCategory(post)?.label;
  return [company?.label, category].filter((s): s is string => !!s).concat(company || category ? [] : ['ข่าว AI']);
}

export function coverFor(post: BlogPost): Cover {
  return {
    lines: coverLines(post),
    // Stepping by 3 through 7 colors keeps neighbours in the feed well apart.
    color: COVER_COLORS[(post.seq * 3) % COVER_COLORS.length]!,
    art: post.art,
  };
}

/** Share card for a post: the same poster people see on the site. */
export function postOgImage(post: BlogPost): string {
  const cover = coverFor(post);
  return ogImageUrl({ title: cover.lines.join('\n'), tag: postLabel(post), color: cover.color, art: cover.art });
}

/** Advance widths of Prompt ExtraBold in em, measured from the font. Letters not listed are 0.65. */
const GLYPH_WIDTHS: [number, string][] = [
  [0.2, '.:'], [0.28, 'lIij!'], [0.33, ' ใเ,'], [0.37, 'ะไโft'], [0.42, 'Jาำ1+-r'], [0.53, 'sรz?L7/cF'],
  [0.57, 'วESธ352Tจ'], [0.7, 'ดตNDCผษฝศฬxGp0'], [0.75, 'UHKY'], [0.8, 'ฟXOAQV&พ'], [0.87, 'Mwm'],
  [0.95, 'W%'], [1.02, 'ณฌญฒ'],
];
const WIDTH_OF = new Map(GLYPH_WIDTHS.flatMap(([w, chars]) => [...chars].map(c => [c, w] as const)));

/** Width of a line in em. Thai vowels and tone marks that stack on a consonant take no width. */
export function lineWidthEm(line: string): number {
  let w = 0;
  for (const ch of line) {
    if (/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/.test(ch)) continue;
    w += WIDTH_OF.get(ch) ?? 0.65;
  }
  return Math.max(w, 1);
}

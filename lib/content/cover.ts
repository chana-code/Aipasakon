import type { BlogPost } from './blog';
import { ogImageUrl } from '@/lib/seo/site';
import { COMPANIES, postLabel, primaryCategory } from './topics';

/**
 * Cover art is composed, not uploaded: a flat color, two short lines of type
 * and one of the site's own line drawings. Everything here is a pure function
 * of the post, so a cover never changes once published.
 */
export const COVER_COLORS = ['teal', 'sun', 'coral', 'sky', 'leaf', 'blush', 'paper'] as const;
export type CoverColor = (typeof COVER_COLORS)[number];

/** Files live in public/art/<name>.webp, with a PNG twin in public/art/og for share cards. */
export const COVER_ART = [
  'ong-point', 'ong-think', 'ong-couch', 'sprout-fix', 'sprout-mix', 'sprout-windows', 'sprout-book',
] as const;
export type CoverArtName = (typeof COVER_ART)[number];

export type Cover = { lines: string[]; color: CoverColor; art: CoverArtName };

const ART_BY_TOPIC: Record<string, CoverArtName[]> = {
  agent:    ['sprout-fix', 'ong-couch', 'sprout-windows'],
  safety:   ['ong-think', 'sprout-mix', 'ong-point'],
  business: ['ong-point', 'sprout-windows', 'ong-think'],
  models:   ['sprout-mix', 'ong-point', 'sprout-book'],
  tools:    ['sprout-windows', 'sprout-fix', 'ong-couch'],
  society:  ['sprout-book', 'ong-think', 'ong-point'],
};
const ART_DEFAULT: CoverArtName[] = ['ong-point', 'sprout-book', 'sprout-windows'];

/** Lines come from `cover_text` ("บรรทัดแรก|บรรทัดสอง"); posts without it fall back to who + what. */
function coverLines(post: BlogPost): string[] {
  if (post.cover_text) return post.cover_text.split('|').map(s => s.trim()).filter(Boolean).slice(0, 3);
  const company = COMPANIES.find(c => post.tags.some(t => c.tags.includes(t)));
  const category = primaryCategory(post)?.label;
  return [company?.label, category].filter((s): s is string => !!s).concat(company || category ? [] : ['ข่าว AI']);
}

export function coverFor(post: BlogPost): Cover {
  const pool = ART_BY_TOPIC[primaryCategory(post)?.slug ?? ''] ?? ART_DEFAULT;
  return {
    lines: coverLines(post),
    // Stepping by 3 through 7 colors keeps neighbours in the feed well apart.
    color: COVER_COLORS[(post.seq * 3) % COVER_COLORS.length]!,
    art: pool[post.seq % pool.length]!,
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

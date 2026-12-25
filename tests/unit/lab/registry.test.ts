import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { readdirSync } from 'node:fs';
import path from 'node:path';
import { LABS, Labs, getLab, labsBySection, labsForChapter, REACT_LAB_IDS, LAB_SECTIONS } from '@/lib/lab/registry';

const CORE_SECTIONS = LAB_SECTIONS;

// Real chapter slugs on disk under content/chapters/<core section>/*.mdx
function chapterSlugs(): Set<string> {
  const base = path.resolve(process.cwd(), 'content/chapters');
  const slugs = new Set<string>();
  for (const section of CORE_SECTIONS) {
    const dir = path.join(base, section);
    if (!existsSync(dir)) continue;
    for (const f of readdirSync(dir)) {
      if (f.endsWith('.mdx')) slugs.add(f.replace(/\.mdx$/, ''));
    }
  }
  return slugs;
}

describe('lib/lab/registry', () => {
  it('matches the Lab schema', () => {
    expect(() => Labs.parse(LABS)).not.toThrow();
  });

  it('has unique ids', () => {
    const ids = LABS.map(l => l.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('uses only valid core section keys', () => {
    for (const l of LABS) expect(CORE_SECTIONS).toContain(l.section);
  });

  it('every react lab has a component-map entry', () => {
    for (const l of LABS.filter(l => l.kind === 'react')) {
      expect(REACT_LAB_IDS).toContain(l.source);
    }
  });

  it('every html lab source file exists under public/', () => {
    for (const l of LABS.filter(l => l.kind === 'html')) {
      const p = path.resolve(process.cwd(), 'public', l.source.replace(/^\//, ''));
      expect(existsSync(p), `missing ${l.source}`).toBe(true);
    }
  });

  // The host answers /lab/foo with public/lab/foo.html when that file exists, so visitors and
  // Google get the bare file instead of the page with its menu, title and description.
  it('no lab file sits at the address of its own page', () => {
    for (const l of LABS) {
      const p = path.resolve(process.cwd(), 'public/lab', `${l.id}.html`);
      expect(existsSync(p), `public/lab/${l.id}.html hides the page /lab/${l.id}`).toBe(false);
    }
  });

  it('every referenced chapter slug resolves to a real chapter', () => {
    const valid = chapterSlugs();
    for (const l of LABS) {
      for (const slug of l.chapters) {
        expect(valid.has(slug), `${l.id} → unknown chapter ${slug}`).toBe(true);
      }
    }
  });

  it('getLab returns by id and undefined for misses', () => {
    expect(getLab('dissection-lab')?.id).toBe('dissection-lab');
    expect(getLab('nope')).toBeUndefined();
  });

  it('labsForChapter finds labs by chapter slug', () => {
    expect(labsForChapter('the-harness').length).toBeGreaterThan(0);
  });

  // Lesson video 1 sends viewers to this lab, and tells them nothing they type leaves the page.
  it('the lesson 1 simulator comes first in its section and asks no other site for anything but fonts', () => {
    const lab = getLab('harness-simulator')!;
    expect(labsBySection().find(g => g.key === lab.section)!.labs[0]!.id).toBe(lab.id);
    const html = readFileSync(path.resolve(process.cwd(), 'public', lab.source.slice(1)), 'utf8');
    const hosts = [...html.matchAll(/https?:\/\/([^/"'\s>]+)/g)].map(m => m[1]);
    expect(new Set(hosts)).toEqual(new Set(['fonts.googleapis.com', 'fonts.gstatic.com', 'www.w3.org']));
    expect(html).not.toMatch(/fetch\(|XMLHttpRequest|sendBeacon|WebSocket/);
  });

  it('labsBySection returns ordered non-empty groups', () => {
    const groups = labsBySection();
    expect(groups.every(g => g.labs.length > 0)).toBe(true);
    const keys = groups.map(g => g.key);
    const expectedOrder = LAB_SECTIONS.filter(s => keys.includes(s));
    expect(keys).toEqual(expectedOrder);
  });
});

import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { CLIP_STARTERS } from '@/lib/content/clip-starters';
import {
  LIBRARY_GROUPS, LIBRARY_PAGES, inGroup, licenceLabel, libraryRows, loadLibrary, smallPrint, type LibraryEntry,
} from '@/lib/content/video-library';

const raw = JSON.parse(readFileSync('content/video-library.json', 'utf-8')) as LibraryEntry[];

describe('content/video-library.json', () => {
  it('matches the shape, with a group we have a page for', async () => {
    expect(await loadLibrary()).toHaveLength(raw.length);
    const groups = new Set<string>(LIBRARY_GROUPS.map(g => g.key));
    expect(raw.filter(e => !groups.has(e.group)).map(e => e.id)).toEqual([]);
  });

  it('lists every project once', () => {
    const ids = raw.map(e => e.id.toLowerCase());
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
  });

  it('says in Thai what each one makes, without banned words or dashes', () => {
    for (const e of raw) {
      expect(e.th, e.id).toMatch(/[ก-๙]/);
      for (const w of ['ครับ', 'ค่ะ', 'รายได้', 'รวย', 'ไวรัล', '—', '–']) expect(e.th.includes(w), `${e.id}: ${w}`).toBe(false);
    }
  });

  it('leaves no page empty', () => {
    for (const g of LIBRARY_PAGES) expect(raw.filter(e => inGroup(e, g.key)).length, g.key).toBeGreaterThan(1);
  });

  it('has every starter in it', () => {
    const skills = JSON.parse(readFileSync('content/skills.json', 'utf-8')) as { slug: string; repo: string }[];
    const ids = new Set(raw.map(e => `https://github.com/${e.id}`.toLowerCase()));
    for (const s of CLIP_STARTERS) expect(ids.has(skills.find(k => k.slug === s.slug)!.repo.toLowerCase()), s.slug).toBe(true);
  });
});

describe('example pictures', () => {
  const files = raw.flatMap(e => [e.shot?.src, e.loop]).filter(f => f != null);

  it('points only to files we have, and keeps no file nobody uses', () => {
    expect(files.filter(f => !existsSync(`public${f}`))).toEqual([]);
    expect(readdirSync('public/assets/clip-examples').map(f => `/assets/clip-examples/${f}`).sort()).toEqual([...new Set(files)].sort());
  });

  it('stays light: a still under 150 kB, a loop under 400 kB', () => {
    for (const f of files) expect(statSync(`public${f}`).size, f).toBeLessThan(f.endsWith('.mp4') ? 400_000 : 150_000);
  });

  it('shows a still before every loop, and links to where the example comes from', () => {
    expect(raw.filter(e => e.loop && !e.shot).map(e => e.id)).toEqual([]);
    expect(raw.filter(e => e.shot && !e.watch?.startsWith('https://')).map(e => e.id)).toEqual([]);
  });
});

describe('libraryRows', () => {
  it('marks the tools whose project page does not mention Claude, and only those', async () => {
    const rows = (await Promise.all(LIBRARY_GROUPS.map(g => libraryRows(g.key)))).flat();
    const silent = raw.filter(e => e.claude === false).map(e => e.id).sort();
    expect(silent.length).toBeGreaterThan(0);
    expect(rows.filter(r => r.other).map(r => r.id).sort()).toEqual(silent);
  });

  it('puts the starter first, then the ones with Thai, then the most starred', async () => {
    const rows = await libraryRows('map');
    expect(rows[0]).toMatchObject({ id: '21prnv/mapcast', page: '/skills/mapcast', starter: true });
    const rest = (await libraryRows('studio')).filter(r => !r.starter);
    const firstWithout = rest.findIndex(r => !r.thai);
    expect(rest.slice(firstWithout).some(r => r.thai)).toBe(false);
  });

  it('puts each project on the page of its kind, and the ones with Thai on theirs', async () => {
    const sizes = await Promise.all(LIBRARY_GROUPS.map(async g => (await libraryRows(g.key)).length));
    expect(sizes.reduce((a, b) => a + b, 0)).toBe(raw.length);
    expect(await libraryRows('thai')).toHaveLength(raw.filter(e => e.thai).length);
  });
});

describe('small print', () => {
  const entry: LibraryEntry = {
    id: 'someone/clip-kit', name: 'Clip Kit', th: 'ทำคลิป', group: 'sell', lic: 'MIT+', stars: 1234, pushed: '2026-12-08',
    thai: false, claude: true, key: 'no', win: false, mac: true, remotion: true, nsk: 3, shot: null, loop: null, watch: null, yt: null,
  };

  it('says only what is known', () => {
    expect(smallPrint(entry)).toBe('โดย someone · MIT มีเงื่อนไขเพิ่ม · 1.2k ดาว · 3 Skill · ใช้ Remotion · พูดถึง Mac · อัปเดต ธ.ค. 2026');
    expect(smallPrint({ ...entry, stars: 0, nsk: 1, remotion: false, mac: false })).toBe('โดย someone · MIT มีเงื่อนไขเพิ่ม · อัปเดต ธ.ค. 2026');
  });

  it('explains the one licence that limits its guides', () => {
    expect(licenceLabel('CC BY-NC')).toContain('ห้ามขายต่อ');
    expect(licenceLabel('Apache-2.0')).toBe('Apache-2.0');
  });
});

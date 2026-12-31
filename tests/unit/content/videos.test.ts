import { afterEach, describe, expect, it, vi } from 'vitest';
import { loadAllPosts } from '@/lib/content/blog';
import {
  cleanTitle, fetchFeed, formatLength, loadAllVideos, loadSavedVideos, mergeVideos, parseFeed, readDescription, videoForPost,
} from '@/lib/content/videos';
import type { Video } from '@/lib/content/schemas';

const entry = (id: string, published: string, path = 'watch?v=', title = 'คลิป') => `
 <entry>
  <yt:videoId>${id}</yt:videoId>
  <title>${title}</title>
  <link rel="alternate" href="https://www.youtube.com/${path}${id}"/>
  <published>${published}+00:00</published>
  <media:group><media:title>${title}</media:title><media:description>บรรทัดแรก &amp; ต่อ</media:description></media:group>
 </entry>`;
const feed = (...entries: string[]) => `<feed><title>ภาษาคน</title>${entries.join('')}</feed>`;
const video = (id: string, published: string, more: Partial<Video> = {}): Video =>
  ({ id, published, title: 't', kind: 'film', description: '', posts: [], ...more });

const A = 'AAAAAAAAAAA', B = 'BBBBBBBBBBB', C = 'CCCCCCCCCCC';

describe('channel feed', () => {
  it('reads clips and tells Shorts apart', () => {
    const [film, short] = parseFeed(feed(entry(A, '2026-12-24T14:17:56', 'watch?v=', 'Q&amp;A &#39;จริง&#39;'), entry(B, '2026-12-24T15:10:24', 'shorts/')));
    expect(film).toMatchObject({ id: A, kind: 'film', title: "Q&A 'จริง'", published: '2026-12-24T14:17:56Z', description: 'บรรทัดแรก & ต่อ' });
    expect(short).toMatchObject({ id: B, kind: 'short' });
  });

  it('returns nothing for a page that is not a feed', () => {
    expect(parseFeed('<html>error</html>')).toEqual([]);
  });
});

describe('merging the feed with the saved copy', () => {
  const saved = [video(A, '2026-12-20T00:00:00Z', { seconds: 60, summary: 's', posts: ['p'] }), video(B, '2026-12-01T00:00:00Z')];

  it('keeps the saved copy when YouTube cannot be reached', () => {
    expect(mergeVideos(saved, [])).toEqual(saved);
  });

  it('adds new clips, takes the live title and keeps our own notes', () => {
    const merged = mergeVideos(saved, [video(C, '2026-12-26T00:00:00Z'), video(A, '2026-12-20T00:00:00Z', { title: 'ชื่อใหม่' }), video(B, '2026-12-01T00:00:00Z')]);
    expect(merged.map(v => v.id)).toEqual([C, A, B]);
    expect(merged[1]).toMatchObject({ title: 'ชื่อใหม่', seconds: 60, summary: 's', posts: ['p'] });
  });

  it('drops a clip that was hidden on YouTube', () => {
    expect(mergeVideos(saved, [video(B, '2026-12-01T00:00:00Z')]).map(v => v.id)).toEqual([B]);
  });

  it('keeps older clips once the feed is full', () => {
    const live = Array.from({ length: 15 }, (_, i) => video(`${'x'.repeat(9)}${String(i).padStart(2, '0')}`, `2027-01-${String(i + 1).padStart(2, '0')}T00:00:00Z`));
    expect(mergeVideos(saved, live)).toHaveLength(17);
  });

  it('keeps a full clip that a run of Shorts pushed out of the channel feed', () => {
    const shorts = Array.from({ length: 15 }, (_, i) => video(`${'s'.repeat(9)}${String(i).padStart(2, '0')}`, `2027-01-${String(i + 1).padStart(2, '0')}T00:00:00Z`, { kind: 'short' }));
    const oldShort = video(C, '2026-11-01T00:00:00Z', { kind: 'short' });
    // The list of full clips still holds A, so it stays. B is not in it and the list has room: hidden on YouTube.
    const merged = mergeVideos([...saved, oldShort], [...shorts, video(A, '2026-12-20T00:00:00Z')]);
    expect(merged.map(v => v.id)).toContain(A);
    expect(merged.map(v => v.id)).not.toContain(B);
    expect(merged.map(v => v.id)).toContain(C);
  });

  it('leaves a kind alone when its own list could not be read', () => {
    const merged = mergeVideos(saved, [video(C, '2026-12-26T00:00:00Z', { kind: 'short' })], { film: false, short: true });
    expect(merged.map(v => v.id).sort()).toEqual([A, B, C]);
  });
});

describe('loading', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('reads the full clips and the Shorts from their own lists', async () => {
    const urls: string[] = [];
    vi.stubGlobal('fetch', vi.fn(async (url: string) => {
      urls.push(url);
      const body = url.includes('UULF') ? feed(entry(A, '2026-12-26T00:00:00')) : url.includes('UUSH') ? feed(entry(B, '2026-12-27T00:00:00')) : feed(entry(B, '2026-12-27T00:00:00', 'shorts/'));
      return new Response(body);
    }));
    const { videos, known } = await fetchFeed();
    expect(urls).toHaveLength(3);
    expect(known).toEqual({ film: true, short: true });
    expect(videos.find(v => v.id === A)?.kind).toBe('film');
    expect(videos.find(v => v.id === B)?.kind).toBe('short');
  });

  it('falls back to the saved copy, newest first', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => { throw new Error('offline'); }));
    const videos = await loadAllVideos();
    expect(videos.length).toBeGreaterThanOrEqual(5);
    expect([...videos].sort((a, b) => (a.published < b.published ? 1 : -1))).toEqual(videos);
  });

  it('links only to posts that exist', async () => {
    const [videos, posts] = await Promise.all([loadSavedVideos(), loadAllPosts()]);
    const slugs = posts.map(p => p.slug);
    for (const v of videos) for (const slug of v.posts) expect(slugs, v.id).toContain(slug);
    expect(videoForPost(videos, 'openai-eim1-goal-drift-2026')?.id).toBe('KsRVa4ce1Rw');
  });
});

describe('descriptions', () => {
  it('separates the opening, the chapters and the sources', () => {
    const text = readDescription({
      description: 'เรื่องย่อ\n\nช่วงเวลาในคลิป\n0:00 เริ่ม\n1:39 คืนแรก\n\nที่มาหลัก\n- รายงาน https://example.com\n\n#AI #OpenAI',
    });
    expect(text.intro).toBe('เรื่องย่อ');
    expect(text.chapters).toEqual([{ time: '0:00', seconds: 0, label: 'เริ่ม' }, { time: '1:39', seconds: 99, label: 'คืนแรก' }]);
    expect(text.notes).toBe('ที่มาหลัก\n- รายงาน https://example.com');
  });

  it('gives every saved clip an opening, so no page is blank', async () => {
    for (const v of await loadSavedVideos()) expect(readDescription(v).intro.length, v.id).toBeGreaterThan(20);
  });

  it('drops hashtags from the end of a title only', () => {
    expect(cleanTitle('50 องศาจริงไหม #อากาศร้อน #เอลนีโญ')).toBe('50 องศาจริงไหม');
    expect(cleanTitle('#AI คืออะไร')).toBe('#AI คืออะไร');
  });

  it('formats lengths', () => {
    expect(formatLength(679)).toBe('11:19');
    expect(formatLength(33)).toBe('0:33');
  });
});

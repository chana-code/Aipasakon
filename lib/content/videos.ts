import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { z } from 'zod';
import { Video } from './schemas';

export const CHANNEL_ID = 'UCA1ywkuD2YrbDdVWg2kr1uQ';
export const CHANNEL_URL = 'https://www.youtube.com/@easypasakon';
export const SUBSCRIBE_URL = `${CHANNEL_URL}?sub_confirmation=1`;

const FEED = 'https://www.youtube.com/feeds/videos.xml';
/**
 * YouTube lists only the newest 15 clips in a feed. The channel's own feed mixes full clips
 * and Shorts, so a week of Shorts pushes a full clip out of it. The two extra lists hold one
 * kind each ("UULF" = full clips, "UUSH" = Shorts, followed by the channel id without "UC").
 */
const FEEDS = {
  all: `${FEED}?channel_id=${CHANNEL_ID}`,
  film: `${FEED}?playlist_id=UULF${CHANNEL_ID.slice(2)}`,
  short: `${FEED}?playlist_id=UUSH${CHANNEL_ID.slice(2)}`,
};
const FEED_LIMIT = 15;
const REVALIDATE_SECONDS = 3600;
const SNAPSHOT = path.resolve(process.cwd(), 'content/videos.json');

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
const decode = (s: string) =>
  s.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (whole, code: string) => {
    if (code[0] !== '#') return ENTITIES[code] ?? whole;
    return String.fromCodePoint(code[1]?.toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : Number(code.slice(1)));
  });

/** The channel's public feed. Shorts are told apart by the address YouTube gives them. */
export function parseFeed(xml: string): Video[] {
  return xml.split('<entry>').slice(1).flatMap(entry => {
    const pick = (re: RegExp) => entry.match(re)?.[1] ?? '';
    const parsed = Video.safeParse({
      id: pick(/<yt:videoId>([^<]+)</),
      title: decode(pick(/<title>([^<]+)</)),
      kind: /<link[^>]+href="[^"]*\/shorts\//.test(entry) ? 'short' : 'film',
      published: pick(/<published>([^<]+)</).replace('+00:00', 'Z'),
      description: decode(pick(/<media:description>([^<]*)</)),
    });
    return parsed.success ? [parsed.data] : [];
  });
}

/** Which kinds the live list is complete for. A kind whose own list could not be read is left alone. */
export type Known = Record<Video['kind'], boolean>;

/**
 * The live list wins; the saved copy adds what the feed lacks (length, our own summary,
 * linked posts) and any clip too old for the feed. A saved clip that should still be in
 * the list of its kind but is not has been hidden or deleted on YouTube, so it is dropped here too.
 */
export function mergeVideos(saved: Video[], live: Video[], known: Known = { film: true, short: true }): Video[] {
  if (live.length === 0) return saved;
  const byId = new Map(saved.map(v => [v.id, v]));
  const liveIds = new Set(live.map(v => v.id));
  const older = saved.filter(v => {
    if (liveIds.has(v.id)) return false;
    if (!known[v.kind]) return true;
    const same = live.filter(l => l.kind === v.kind);
    if (same.length < FEED_LIMIT) return false;
    return v.published < same.reduce((min, l) => (l.published < min ? l.published : min), same[0]!.published);
  });
  const current = live.map(v => {
    const mine = byId.get(v.id);
    return mine ? { ...mine, title: v.title, description: v.description || mine.description } : v;
  });
  return [...current, ...older];
}

/** "50 องศาจริงไหม #ร้อน #เอลนีโญ" → "50 องศาจริงไหม". Hashtags help on YouTube and are noise here. */
export const cleanTitle = (title: string) => title.replace(/(\s+#\S+)+\s*$/, '').trim() || title;

export async function loadSavedVideos(): Promise<Video[]> {
  return z.array(Video).parse(JSON.parse(await readFile(SNAPSHOT, 'utf-8')));
}

async function readFeed(url: string): Promise<Video[] | null> {
  try {
    const res = await fetch(url, { next: { revalidate: REVALIDATE_SECONDS }, signal: AbortSignal.timeout(8000) });
    return res.ok ? parseFeed(await res.text()) : null;
  } catch {
    return null;
  }
}

/** The channel's newest clips: up to 15 full clips and 15 Shorts, so neither kind crowds the other out. */
export async function fetchFeed(): Promise<{ videos: Video[]; known: Known }> {
  const [all, films, shorts] = await Promise.all([readFeed(FEEDS.all), readFeed(FEEDS.film), readFeed(FEEDS.short)]);
  const byId = new Map<string, Video>();
  for (const v of all ?? []) byId.set(v.id, v);
  for (const v of films ?? []) byId.set(v.id, { ...v, kind: 'film' });
  for (const v of shorts ?? []) byId.set(v.id, { ...v, kind: 'short' });
  return { videos: [...byId.values()], known: { film: films !== null, short: shorts !== null } };
}

/** Every public clip on the channel, newest first. New uploads show up within an hour, without a deploy. */
export async function loadAllVideos(): Promise<Video[]> {
  const [saved, live] = await Promise.all([loadSavedVideos(), fetchFeed()]);
  return mergeVideos(saved, live.videos, live.known).map(v => ({ ...v, title: cleanTitle(v.title) })).sort((a, b) => (a.published < b.published ? 1 : -1));
}

export const videoHref = (v: Pick<Video, 'id'>) => `/videos/${v.id}`;

/** The clip that tells the same story as a news post, if there is one. */
export function videoForPost(videos: Video[], slug: string): Video | undefined {
  return videos.find(v => v.kind === 'film' && v.posts.includes(slug));
}

/** 679 → "11:19" */
export function formatLength(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

export type VideoText = { intro: string; chapters: { seconds: number; time: string; label: string }[]; notes: string };

const CHAPTER = /^((?:\d+:)?\d{1,2}:\d{2})\s+(.+)$/;

/** Splits a YouTube description into the opening, the chapter list and everything after (sources, credits). */
export function readDescription(v: Pick<Video, 'description' | 'summary'>): VideoText {
  const lines = v.description
    .split('\n')
    .map(l => l.trim())
    // Hashtag rows and the link back to this site mean nothing here.
    .filter(l => !/^(#\S+\s*)+$/.test(l) && !/^อ่านเรื่อง AI .*aipasakon\.com/.test(l));
  const chapters = lines.flatMap(l => {
    const [, time, label] = l.match(CHAPTER) ?? [];
    return time && label ? [{ time, label, seconds: time.split(':').reduce((t, n) => t * 60 + Number(n), 0) }] : [];
  });
  const rest = lines.filter(l => !CHAPTER.test(l) && !/^ช่วงเวลาในคลิป/.test(l));

  // The opening is whatever comes before the first source heading or link.
  const cut = rest.findIndex(l => /^(ที่มา|บทความของ|หมายเหตุ|ข่าวและ|ใครพูดอะไร|คลิปเต็ม)/.test(l) || /https?:\/\//.test(l));
  const tidy = (part: string[]) => part.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  return {
    intro: v.summary ?? tidy(cut < 0 ? rest : rest.slice(0, cut)),
    chapters,
    notes: cut < 0 ? '' : tidy(rest.slice(cut)),
  };
}

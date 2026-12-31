/**
 * snapshot-videos.ts: refresh content/videos.json from the channel's public lists.
 *
 * The site reads YouTube live, but YouTube only lists the newest 15 full clips and 15 Shorts.
 * Anything older is served from this saved copy, so run this after uploads, before the
 * 16th newer clip of the same kind goes up: `npm run snapshot:videos`.
 *
 * Keeps what we wrote ourselves (seconds, summary, posts). Never empties the file when
 * YouTube cannot be reached.
 */
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { fetchFeed, loadSavedVideos, mergeVideos } from '@/lib/content/videos';

const OUT = path.resolve(process.cwd(), 'content/videos.json');

async function main() {
  const saved = await loadSavedVideos();
  const live = await fetchFeed();
  if (live.videos.length === 0) {
    console.log('YouTube could not be reached. Saved copy left as it is.');
    return;
  }
  const merged = mergeVideos(saved, live.videos, live.known).sort((a, b) => (a.published < b.published ? 1 : -1));
  const before = new Set(saved.map(v => v.id));
  const after = new Set(merged.map(v => v.id));
  writeFileSync(OUT, `${JSON.stringify(merged.map(v => ({ ...v, posts: v.posts.length ? v.posts : undefined })), null, 2)}\n`);
  console.log(`${merged.length} clips saved. New: ${merged.filter(v => !before.has(v.id)).map(v => v.id).join(', ') || 'none'}. Gone: ${saved.filter(v => !after.has(v.id)).map(v => v.id).join(', ') || 'none'}.`);
}

main();

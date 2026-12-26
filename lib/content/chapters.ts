import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { ChapterFrontmatter } from './schemas';
import { CHAPTER_OVERLAYS } from './chapter-titles';
import { CORE_LEVELS, LEVEL_META, type Level } from './levels';

const CONTENT_ROOT = path.resolve(process.cwd(), 'content/chapters');

export type Chapter = ChapterFrontmatter & { body: string };

async function readChapterFile(level: Level, file: string): Promise<Chapter> {
  const raw = await readFile(path.join(CONTENT_ROOT, level, file), 'utf-8');
  const { data, content } = matter(raw);
  // gray-matter auto-parses YAML dates into JS Date objects; coerce back to string
  if (data.last_reviewed instanceof Date) {
    data.last_reviewed = data.last_reviewed.toISOString().slice(0, 10);
  }
  const fm = ChapterFrontmatter.parse(data);
  if (fm.level !== level) {
    throw new Error(`chapter ${fm.slug} has level "${fm.level}" but lives in /${level}/`);
  }
  // Authoring annotations like `<!-- IMAGE: ... -->` are HTML comments, which MDX
  // cannot parse (it expects JSX). Strip them before handing the body to MDXRemote.
  // They remain in the source files as image-generation placeholders.
  const body = content.replace(/<!--[\s\S]*?-->/g, '');
  return { ...fm, ...CHAPTER_OVERLAYS[`${level}/${fm.slug}`], body };
}

/** Minutes to read a lesson, at 900 characters of Thai a minute. */
export const readMinutes = (chapter: Pick<Chapter, 'body'>) => Math.max(1, Math.ceil(chapter.body.length / 900));

export async function loadAllChapters(): Promise<Chapter[]> {
  const all: Chapter[] = [];
  // Only live (core) levels are served. Archived legacy levels remain on disk
  // as source but are never read into any page, route, or search index.
  for (const level of CORE_LEVELS) {
    const dir = path.join(CONTENT_ROOT, level);
    let files: string[] = [];
    try { files = await readdir(dir); } catch { continue; }
    for (const file of files) {
      if (!file.endsWith('.mdx')) continue;
      all.push(await readChapterFile(level, file));
    }
  }
  // Reading order = level order, then the chapter's `order` field (NOT filesystem/alphabetical).
  all.sort((a, b) =>
    (LEVEL_META[a.level].order - LEVEL_META[b.level].order) ||
    (a.order - b.order) ||
    a.slug.localeCompare(b.slug)
  );
  return all;
}

export async function loadChapter(level: Level, slug: string): Promise<Chapter> {
  return readChapterFile(level, `${slug}.mdx`);
}

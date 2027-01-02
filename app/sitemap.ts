import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/seo/site';
import { loadAllChapters } from '@/lib/content/chapters';
import { loadAllPosts } from '@/lib/content/blog';
import { guideHref, loadAllGuides } from '@/lib/content/guides';
import { CORE_LEVELS } from '@/lib/content/levels';
import { LABS } from '@/lib/lab/registry';
import { TOPICS, topicHref } from '@/lib/content/topics';
import { loadSkills } from '@/lib/content/skills';
import { jobHref, loadJobs } from '@/lib/content/use-cases';
import { loadAllVideos, videoHref } from '@/lib/content/videos';
import { LIBRARY_PAGES, LIBRARY_PATH, libraryHref } from '@/lib/content/video-library';

export const dynamic = 'force-static';

/**
 * `lastModified` is only set where we know the real date (chapter review date,
 * post date). Stamping every URL with the build time on each deploy teaches
 * Google that our lastmod is noise, and then it ignores it for the pages
 * where it matters.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
    { path: '/', priority: 1.0, changeFrequency: 'daily' },
    { path: '/guide', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/curriculum', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/glossary', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/skills', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/skills/thai', priority: 0.8, changeFrequency: 'monthly' },
    { path: LIBRARY_PATH, priority: 0.8, changeFrequency: 'monthly' },
    ...LIBRARY_PAGES.map(g => ({ path: libraryHref(g.key), priority: 0.6, changeFrequency: 'monthly' as const })),
    { path: '/claude', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/blog', priority: 0.8, changeFrequency: 'daily' },
    { path: '/videos', priority: 0.7, changeFrequency: 'weekly' },
    { path: '/lab', priority: 0.7, changeFrequency: 'weekly' },
    { path: '/about', priority: 0.5, changeFrequency: 'monthly' },
    { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' },
    { path: '/terms', priority: 0.3, changeFrequency: 'yearly' },
  ];

  const [posts, guides, videos] = await Promise.all([
    loadAllPosts().catch(() => []),
    loadAllGuides(),
    loadAllVideos().then(all => all.filter(v => v.kind === 'film')),
  ]);

  // An index page changed on the day its newest item was added or checked: a real date, so it is safe to state.
  const newest = (dates: string[]) => dates.reduce((max, d) => (d > max ? d : max), '');
  const hubDates: Record<string, string> = {
    '/blog': newest(posts.map(p => p.updated ?? p.date)),
    '/guide': newest(guides.map(g => g.updated)),
    '/videos': newest(videos.map(v => v.published)),
  };
  hubDates['/'] = newest(Object.values(hubDates).map(d => d.slice(0, 10)));

  const entries: MetadataRoute.Sitemap = staticRoutes.map(r => ({
    url: absoluteUrl(r.path),
    ...(hubDates[r.path] ? { lastModified: new Date(hubDates[r.path]!) } : {}),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  // Level index pages
  for (const level of CORE_LEVELS) {
    entries.push({
      url: absoluteUrl(`/${level}`),
      changeFrequency: 'weekly',
      priority: 0.8,
    });
  }

  // Chapters
  try {
    const chapters = await loadAllChapters();
    for (const c of chapters) {
      entries.push({
        url: absoluteUrl(`/${c.level}/${c.slug}`),
        ...(c.last_reviewed ? { lastModified: new Date(c.last_reviewed) } : {}),
        changeFrequency: 'monthly',
        priority: 0.8,
      });
    }
  } catch { /* content may be absent in some build contexts */ }

  // News topics
  for (const topic of TOPICS) {
    entries.push({ url: absoluteUrl(topicHref(topic)), changeFrequency: 'weekly', priority: 0.6 });
  }

  // Blog posts
  for (const p of posts) {
    entries.push({
      url: absoluteUrl(`/blog/${p.slug}`),
      lastModified: new Date(p.updated ?? p.date),
      changeFrequency: 'monthly',
      priority: 0.6,
    });
  }

  // Guides
  for (const g of guides) {
    entries.push({
      url: absoluteUrl(guideHref(g)),
      lastModified: new Date(g.updated),
      changeFrequency: 'weekly',
      priority: 0.9,
    });
  }

  // What to use Claude for, by line of work
  for (const job of await loadJobs()) {
    entries.push({ url: absoluteUrl(jobHref(job)), lastModified: new Date(job.updated), changeFrequency: 'weekly', priority: 0.8 });
  }

  // Skill catalog detail pages — the site's main source of Google traffic
  try {
    const skills = await loadSkills();
    for (const s of skills) {
      entries.push({
        url: absoluteUrl(`/skills/${s.slug}`),
        changeFrequency: 'weekly',
        priority: 0.7,
      });
    }
  } catch { /* no skills */ }

  // Full clips. Shorts are not indexed.
  for (const v of videos) {
    entries.push({ url: absoluteUrl(videoHref(v)), lastModified: new Date(v.published), changeFrequency: 'monthly', priority: 0.6 });
  }

  // Lab detail pages
  for (const lab of LABS.filter(l => l.status === 'live' || l.status === 'beta')) {
    entries.push({
      url: absoluteUrl(`/lab/${lab.id}`),
      changeFrequency: 'monthly',
      priority: 0.6,
    });
  }

  return entries;
}

import { loadAllPosts } from '@/lib/content/blog';
import { guideHref, loadAllGuides } from '@/lib/content/guides';
import { SITE, absoluteUrl } from '@/lib/seo/site';

export const dynamic = 'force-static';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The 50 newest stories and guides. Google also accepts this feed as a sitemap for fresh pages. */
export async function GET() {
  const [posts, guides] = await Promise.all([loadAllPosts(), loadAllGuides()]);
  const items = [
    ...posts.map(p => ({ title: p.title, path: `/blog/${p.slug}`, text: p.summary, date: p.date })),
    ...guides.map(g => ({ title: g.title, path: guideHref(g), text: g.answer, date: g.updated })),
  ].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 50);

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${esc(SITE.name)}</title>
<link>${SITE.url}</link>
<description>${esc(SITE.description)}</description>
<language>${SITE.lang}</language>
<atom:link href="${absoluteUrl('/rss.xml')}" rel="self" type="application/rss+xml" />
${items.map(i => `<item>
<title>${esc(i.title)}</title>
<link>${absoluteUrl(i.path)}</link>
<guid isPermaLink="true">${absoluteUrl(i.path)}</guid>
<pubDate>${new Date(`${i.date}T00:00:00Z`).toUTCString()}</pubDate>
<description>${esc(i.text)}</description>
</item>`).join('\n')}
</channel>
</rss>`;
  return new Response(xml, { headers: { 'content-type': 'application/rss+xml; charset=utf-8' } });
}

import { loadAllPosts } from '@/lib/content/blog';
import { SITE, absoluteUrl } from '@/lib/seo/site';

// Rebuilt hourly, because Google News only wants stories from the last two days.
export const revalidate = 3600;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function GET() {
  // Dates are calendar days without a time, so a day of slack keeps a story in for its full 48 hours.
  const since = new Date(Date.now() - 3 * 86_400_000).toISOString().slice(0, 10);
  const posts = (await loadAllPosts()).filter(p => p.date > since);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${posts.map(p => `<url>
<loc>${absoluteUrl(`/blog/${p.slug}`)}</loc>
<news:news>
<news:publication><news:name>${esc(SITE.name)}</news:name><news:language>th</news:language></news:publication>
<news:publication_date>${p.date}</news:publication_date>
<news:title>${esc(p.title)}</news:title>
</news:news>
</url>`).join('\n')}
</urlset>`;
  return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
}

import { loadAllChapters } from '@/lib/content/chapters';
import { loadAllGuides } from '@/lib/content/guides';
import { llmsTxt } from '@/lib/seo/llms';

export const dynamic = 'force-static';

export async function GET() {
  const [guides, chapters] = await Promise.all([loadAllGuides(), loadAllChapters().catch(() => [])]);
  return new Response(llmsTxt(guides, chapters), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}

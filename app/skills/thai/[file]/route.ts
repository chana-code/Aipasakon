import { THAI_SKILLS, thaiSkillText } from '@/lib/content/thai-skills';
import { zip } from '@/lib/zip';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return THAI_SKILLS.map(s => ({ file: `${s.slug}.zip` }));
}

/** The skill folder as Claude expects it: thai-writing.zip holds thai-writing/SKILL.md. */
export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const slug = file.replace(/\.zip$/, '');
  const body = zip([{ path: `${slug}/SKILL.md`, text: await thaiSkillText(slug) }]);
  return new Response(new Uint8Array(body), {
    headers: { 'Content-Type': 'application/zip', 'Content-Disposition': `attachment; filename="${slug}.zip"` },
  });
}

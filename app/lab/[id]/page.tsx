import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Crumbs } from '@/components/chrome/Crumbs';
import Lab from '@/components/lab/Lab';
import { LABS, getLab } from '@/lib/lab/registry';
import { loadAllChapters } from '@/lib/content/chapters';
import { pageMetadata } from '@/lib/seo/page-metadata';

export const dynamicParams = false;

export function generateStaticParams() {
  return LABS.map(l => ({ id: l.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const lab = getLab(id);
  if (!lab) return {};
  return pageMetadata({
    title: `${lab.title_th} ลองเล่นใน AI Lab`,
    description: `${lab.blurb} เปิดเล่นบนเว็บได้ฟรี ไม่ต้องติดตั้งหรือสมัครสมาชิก อธิบายเป็นภาษาไทย`,
    path: `/lab/${lab.id}`,
    tag: 'AI Lab',
  });
}

export default async function LabDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const lab = getLab(id);
  if (!lab) notFound();

  const all = await loadAllChapters();
  const related = lab.chapters
    .map(slug => all.find(c => c.slug === slug))
    .filter(Boolean)
    .map(c => ({ slug: c!.slug, title: c!.title, level: c!.level }));

  return (
    <div className="shell pt-5 md:pt-6">
        <Crumbs items={[{ label: 'AI Lab', href: '/lab' }, { label: lab.title_th, href: `/lab/${lab.id}` }]} />
        <h1 className="mt-5 text-[28px] leading-[1.35] font-bold text-fg md:text-[38px]">{lab.title_th}</h1>
        <p className="mt-2 max-w-[680px] text-[16px] leading-[1.8] text-fg-2 md:text-[17px]">{lab.blurb}</p>

        <Lab id={lab.id} />

        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-4 text-[20px] font-bold text-accent">
              บทเรียนที่เกี่ยวข้อง
            </h2>
            <div className="flex flex-wrap gap-2">
              {related.map(c => (
                <Link
                  key={c.slug}
                  href={`/${c.level}/${c.slug}`}
                  className="rounded-full bg-card px-4 py-2 text-[15px] text-fg hover:bg-accent hover:text-on-accent transition-all no-underline"
                >
                  {c.title}
                </Link>
              ))}
            </div>
          </section>
        )}
    </div>
  );
}

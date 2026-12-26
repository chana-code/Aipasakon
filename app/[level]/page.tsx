import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { loadAllChapters, readMinutes } from '@/lib/content/chapters';
import { aboutHours } from '@/lib/content/lesson-cards';
import { isCoreLevel, LEVEL_META, LEVEL_SEO, CORE_LEVELS, levelsInGroup } from '@/lib/content/levels';
import { listGatedArticles } from '@/lib/content/gated-articles';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Crumbs } from '@/components/chrome/Crumbs';
import { LessonCards } from '@/components/portal/LessonCards';
import { LEVEL_ART } from '@/components/portal/LevelPosters';
import { GatedArticleCard } from '@/components/articles/GatedArticleCard';
import { SITE, ogImageUrl } from '@/lib/seo/site';
import { JsonLd } from '@/components/seo/JsonLd';
import { courseLd, breadcrumbLd } from '@/lib/seo/jsonld';

export const dynamicParams = false;

export function generateStaticParams() {
  return CORE_LEVELS.map(level => ({ level }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ level: string }>;
}): Promise<Metadata> {
  const { level } = await params;
  if (!isCoreLevel(level)) return {};
  const meta = LEVEL_META[level];
  const { title, description } = LEVEL_SEO[level] ?? { title: `บทเรียน AI: ${meta.label_th}`, description: meta.tagline_th };
  const image = ogImageUrl({ title: meta.label_th, tag: `Level ${meta.order}`, kicker: SITE.name });

  return {
    title,
    description,
    alternates: { canonical: `/${level}` },
    openGraph: {
      type: 'website',
      url: `/${level}`,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: meta.label_th }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}


export default async function LevelIndex({ params }: { params: Promise<{ level: string }> }) {
  const { level } = await params;
  if (!isCoreLevel(level)) notFound();

  const meta    = LEVEL_META[level];
  const chapters = (await loadAllChapters()).filter(c => c.level === level);
  const gated = listGatedArticles(level);

  // Prev/next stay within the same group (core sections, or archive levels).
  const siblings = levelsInGroup(level);
  const idx  = siblings.indexOf(level);
  const prev = idx > 0 ? siblings[idx - 1] : null;
  const next = idx < siblings.length - 1 ? siblings[idx + 1] : null;

  return (
    <div>
      <JsonLd
        data={[
          courseLd({
            name: `${meta.label_th} — ${SITE.name}`,
            description: meta.tagline_th,
            path: `/${level}`,
            numberOfLessons: chapters.length,
          }),
          breadcrumbLd([
            { name: 'หลักสูตร', path: '/curriculum' },
            { name: meta.label_th, path: `/${level}` },
          ]),
        ]}
      />

      <div className="shell py-4 md:py-5">
        <Crumbs items={[{ label: 'บทเรียน', href: '/curriculum' }, { label: meta.label_th, href: `/${level}` }]} />
      </div>

      <header className="text-ink" style={{ background: meta.color }}>
        <div className="shell grid items-end gap-4 md:grid-cols-[1.3fr_1fr]">
          <div className="self-center pt-8 md:py-14">
            <p className="text-[16px] font-semibold">ระดับ {meta.order} จาก {CORE_LEVELS.length}</p>
            <h1 className="mt-1 text-[36px] leading-[1.3] font-extrabold md:text-[52px]">{meta.label_th}</h1>
            <p className="mt-2 max-w-[520px] text-[17px] leading-[1.75]">{meta.tagline_th}</p>
            <p className="mt-4 text-[15px] font-semibold">{chapters.length} บท อ่านทั้งหมด{aboutHours(chapters.reduce((sum, c) => sum + readMinutes(c), 0))}</p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/art/${LEVEL_ART[level] ?? 'sprout-book'}.webp`} alt="" className="mx-auto h-[190px] w-full object-contain object-bottom pb-5 md:h-[320px] md:pt-6" />
        </div>
      </header>

      <div className="shell mt-10 md:mt-12">
        <p className="mb-6 text-[16px] leading-[1.8] text-fg-2">
          {prev ? (
            <>
              เนื้อหาต่อจากระดับก่อนหน้า แนะนำให้อ่าน{' '}
              <Link href={`/${prev}`}>{LEVEL_META[prev].label_th}</Link> มาก่อน
            </>
          ) : (
            'ไม่ต้องมีพื้นฐานมาก่อน ระดับนี้คือจุดเริ่มต้นสำหรับทุกคน'
          )}
        </p>

        <h2 className="sr-only">บทเรียนในระดับนี้</h2>
        <LessonCards level={level} chapters={chapters} />

        {gated.length > 0 && (
          <div className="mt-10 max-w-[820px] space-y-2.5">
            {gated.map(a => <GatedArticleCard key={a.slug} article={a} />)}
          </div>
        )}

        <nav aria-label="ระดับอื่น" className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          {prev ? (
            <Link href={`/${prev}`} className="inline-flex items-center gap-2.5 text-[16px] font-semibold text-fg-2 no-underline transition-colors hover:text-fg">
              <ArrowLeft size={19} aria-hidden />
              {LEVEL_META[prev].label_th}
            </Link>
          ) : <span />}
          {next && (
            <Link
              href={`/${next}`}
              className="inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-[16px] font-semibold text-ink no-underline transition-opacity hover:opacity-85"
              style={{ background: LEVEL_META[next].color }}
            >
              ระดับ {LEVEL_META[next].order}: {LEVEL_META[next].label_th}
              <ArrowRight size={19} aria-hidden />
            </Link>
          )}
        </nav>
      </div>
    </div>
  );
}

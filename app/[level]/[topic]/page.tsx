import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ChevronDown, Clock, FlaskConical, Star } from 'lucide-react';
import { loadAllChapters, loadChapter, readMinutes } from '@/lib/content/chapters';
import { guidesForPost, loadAllGuides } from '@/lib/content/guides';
import { GuideLinks } from '@/components/guide/GuideCards';
import { formatPostDate } from '@/lib/content/blog';
import { isCoreLevel, LEVEL_META } from '@/lib/content/levels';
import { labsForChapter } from '@/lib/lab/registry';
import { SITE, metaDescription, ogImageUrl } from '@/lib/seo/site';
import { JsonLd } from '@/components/seo/JsonLd';
import { chapterLd, breadcrumbLd, faqLd } from '@/lib/seo/jsonld';
import { Crumbs } from '@/components/chrome/Crumbs';
import { CurriculumSpine } from '@/components/reader/CurriculumSpine';
import { MobileCurriculumDrawer } from '@/components/reader/MobileCurriculumDrawer';
import { TableOfContents } from '@/components/reader/TableOfContents';
import { SectionNav } from '@/components/reader/SectionNav';
import { BookmarkButton } from '@/components/learn/BookmarkButton';
import { CompleteButton } from '@/components/learn/CompleteButton';
import DissectionLab from '@/components/lab/DissectionLabClient';
import Embed from '@/components/reader/Embed';
import Lab from '@/components/lab/Lab';
import { LessonVisual } from '@/components/lesson/LessonVisual';

const ARTICLE_ID = 'chapter-article';

/** Lessons that show the section bar on phones and tablets. A trial on one lesson; drop the check to give it to all. */
const SECTION_NAV_LESSONS = ['what-is-ai/how-it-trains'];

export const dynamicParams = false;

export async function generateStaticParams() {
  const all = await loadAllChapters();
  return all.map(c => ({ level: c.level, topic: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ level: string; topic: string }>;
}): Promise<Metadata> {
  const { level, topic } = await params;
  if (!isCoreLevel(level)) return {};
  let chapter;
  try { chapter = await loadChapter(level, topic); } catch { return {}; }

  const m = LEVEL_META[chapter.level];
  const description = metaDescription(chapter.description ?? chapter.answer ?? chapter.tldr);
  const path = `/${chapter.level}/${chapter.slug}`;
  const image = ogImageUrl({ title: chapter.title, tag: m.label_th, kicker: SITE.name });

  return {
    title: chapter.title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      url: path,
      title: chapter.title,
      description,
      section: m.label_th,
      ...(chapter.last_reviewed ? { modifiedTime: chapter.last_reviewed } : {}),
      images: [{ url: image, width: 1200, height: 630, alt: chapter.title }],
    },
    twitter: { card: 'summary_large_image', title: chapter.title, description, images: [image] },
  };
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ level: string; topic: string }>;
}) {
  const { level, topic } = await params;
  if (!isCoreLevel(level)) notFound();

  let chapter;
  try { chapter = await loadChapter(level, topic); } catch { notFound(); }

  const m = LEVEL_META[chapter.level];
  const readMin = readMinutes(chapter);

  /* Full chapter list — used for prev/next + prerequisite resolution */
  const all = await loadAllChapters();

  /* Prev / next within the same level (reading order = file order) */
  const sameLevel = all.filter(c => c.level === chapter.level);
  const idx = sameLevel.findIndex(c => c.slug === chapter.slug);
  const prev = idx > 0 ? sameLevel[idx - 1] : undefined;
  const next = idx >= 0 && idx < sameLevel.length - 1 ? sameLevel[idx + 1] : undefined;

  /* Labs related to this chapter */
  const relatedLabs = labsForChapter(chapter.slug);

  /* Resolve prerequisite titles (shown as related links) */
  const prereqItems = chapter.prerequisites
    .map(s => all.find(c => c.slug === s))
    .filter(Boolean)
    .map(c => ({ slug: c!.slug, title: c!.title, level: c!.level }));

  const path = `/${chapter.level}/${chapter.slug}`;
  const description = metaDescription(chapter.description ?? chapter.answer ?? chapter.tldr);

  // The page header already shows the title, so drop a "# title" at the top of the body.
  // One further down (after an opening picture) is a section heading. Code blocks are left alone.
  const [opening = '', ...rest] = chapter.body.replace(/^\s*#\s+[^\n]*\n/, '').split('```');
  const body = [opening.replace(/^# /m, '## '), ...rest].join('```');

  const guides = guidesForPost({ title: chapter.title, tags: [] }, await loadAllGuides(), 3);

  return (
    <div className="mx-auto flex max-w-[1440px] gap-8 px-4 pt-6 md:px-6 md:pt-8">
      <JsonLd
        data={[
          chapterLd({
            title: chapter.title,
            description,
            path,
            datePublished: chapter.published ?? chapter.last_reviewed,
            dateModified: chapter.last_reviewed ?? chapter.published,
            section: m.label_th,
            image: ogImageUrl({ title: chapter.title, tag: m.label_th, kicker: SITE.name }),
            readMinutes: readMin,
          }),
          breadcrumbLd([
            { name: 'หลักสูตร', path: '/curriculum' },
            { name: m.label_th, path: `/${chapter.level}` },
            { name: chapter.title, path },
          ]),
          ...(chapter.faq?.length
            ? [faqLd(chapter.faq.map(f => ({ question: f.q, answer: f.a })))]
            : []),
        ]}
      />
      {/* LEFT: Curriculum spine (desktop only) */}
      <div className="hidden lg:block shrink-0">
        <CurriculumSpine chapters={all} currentSlug={chapter.slug} />
      </div>

      {/* CENTER: Article column (max 720px) */}
      <article id={ARTICLE_ID} className="flex-1 max-w-[720px] mx-auto min-w-0 pb-24">
        <div className="mb-6 md:mb-8">
          <Crumbs items={[{ label: 'บทเรียน', href: '/curriculum' }, { label: m.label_th, href: `/${chapter.level}` }]} />
        </div>

        {/* Mobile curriculum drawer */}
        <MobileCurriculumDrawer>
          <CurriculumSpine chapters={all} currentSlug={chapter.slug} variant="mobile" />
        </MobileCurriculumDrawer>

        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-4 flex-wrap">
            <span
              className="rounded-full px-3 py-1 text-[13px] font-semibold text-ink"
              style={{ background: m.color }}
            >
              ระดับ {m.order} · บทที่ {idx + 1}
            </span>
            <span className="text-fg-3 text-xs flex items-center gap-1">
              <Clock size={14} aria-hidden />
              อ่าน {readMin} นาที
            </span>
            {chapter.last_reviewed && (
              <span className="text-fg-3 text-xs hidden sm:inline">
                ทบทวนล่าสุด {formatPostDate(chapter.last_reviewed)}
              </span>
            )}
            {/* Bookmark + Complete actions (auth-gated; render only when signed in) */}
            <span className="flex items-center gap-2 ml-auto">
              <BookmarkButton chapterSlug={chapter.slug} />
              <CompleteButton chapterSlug={chapter.slug} />
            </span>
          </div>
          <h1 className={`text-[32px] md:text-[40px] leading-[1.35] font-bold mb-3 text-fg`}>
            {chapter.title}
          </h1>
        </div>

        {/* TL;DR box — Teacher's Mark (yellow) */}
        {chapter.tldr && (
          <section
            id="tldr"
            className="p-6 rounded-r-lg mb-10"
            style={{
              background: 'var(--mark-bg)',
              borderLeft: '3px solid var(--mark)',
            }}
          >
            <div
              className="flex items-center gap-2 mb-3 font-bold uppercase tracking-wider text-sm"
              style={{ color: 'var(--mark)' }}
            >
              <Star size={17} fill="currentColor" aria-hidden />
              <span>TL;DR</span>
            </div>
            {chapter.answer && (
              <p className="mb-4 text-[17px] leading-[1.8] font-medium text-fg">{chapter.answer}</p>
            )}
            <div
              className="text-fg"
              style={{ fontSize: 16.5, lineHeight: 1.8 }}
            >
              <MDXRemote source={chapter.tldr} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
            </div>
          </section>
        )}

        {SECTION_NAV_LESSONS.includes(`${chapter.level}/${chapter.slug}`) && <SectionNav articleId={ARTICLE_ID} />}

        {/* Article body (MDX) */}
        <div
          className="prose-chapter text-fg-2"
          style={{ fontSize: 17, lineHeight: 1.85 }}
        >
          <MDXRemote source={body} components={{ DissectionLab, Embed, Lab, LessonVisual }} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
        </div>

        {/* AI Lab cross-link — shown only for chapters that have a related lab */}
        {relatedLabs.length > 0 && (
          <section className="mt-12 p-6 rounded-r-lg" style={{ background: 'var(--accent-wash)', borderLeft: '3px solid var(--accent)' }}>
            <div className="flex items-center gap-2 mb-3 font-bold text-sm uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              <FlaskConical size={18} aria-hidden />
              <span>ลองเล่นใน AI Lab</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {relatedLabs.map(lab => (
                <Link
                  key={lab.id}
                  href={`/lab/${lab.id}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-card border border-line rounded-full text-sm font-semibold text-accent hover:bg-accent hover:text-on-accent transition-all no-underline"
                >
                  {lab.title_th}
                  <ArrowRight size={16} aria-hidden />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* FAQ — visible Q&A, also emitted as FAQPage structured data above */}
        {chapter.faq && chapter.faq.length > 0 && (
          <section className="mt-16 pt-10 border-t border-line">
            <h2 className="text-2xl font-bold text-fg mb-6">คำถามที่พบบ่อย</h2>
            <div className="flex flex-col gap-3">
              {chapter.faq.map((f, i) => (
                <details
                  key={i}
                  className="group bg-card border border-line rounded-lg px-5 py-4 [&_summary]:cursor-pointer"
                >
                  <summary className="flex items-center justify-between gap-4 font-semibold text-fg list-none">
                    <span>{f.q}</span>
                    <ChevronDown size={20} aria-hidden className="shrink-0 text-accent transition-transform group-open:rotate-180" />
                  </summary>
                  <p
                    className="mt-3 text-fg-2"
                    style={{ fontSize: 16, lineHeight: 1.8 }}
                  >
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        <GuideLinks guides={guides} title="คู่มือที่เกี่ยวข้อง" />

        {/* Related links (from prerequisites) */}
        {prereqItems.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-4 text-[15px] font-bold text-fg-3">
              ลิงก์ที่เกี่ยวข้อง
            </h2>
            <div className="flex flex-wrap gap-2">
              {prereqItems.map(p => (
                <Link
                  key={p.slug}
                  href={`/${p.level}/${p.slug}`}
                  className="px-4 py-2 bg-sunk rounded-full text-sm text-fg hover:bg-accent hover:text-on-accent transition-all"
                >
                  {p.title}
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Prev / next navigation */}
        {(prev || next) && (
          <nav className="flex justify-between items-center mt-16 pt-8 border-t border-line gap-4">
            {prev ? (
              <Link
                href={`/${prev.level}/${prev.slug}`}
                className="flex items-center gap-2 text-fg-2 hover:text-accent transition-colors group min-w-0"
              >
                <ArrowLeft size={20} aria-hidden className="shrink-0" />
                <span className="min-w-0">
                  <span className="block text-xs uppercase opacity-60">ก่อนหน้า</span>
                  <span className="block font-bold truncate">{prev.title}</span>
                </span>
              </Link>
            ) : <span />}
            {next ? (
              <Link
                href={`/${next.level}/${next.slug}`}
                className="flex items-center gap-2 text-right text-fg-2 hover:text-accent transition-colors group min-w-0"
              >
                <span className="min-w-0">
                  <span className="block text-xs uppercase opacity-60">ถัดไป</span>
                  <span className="block font-bold truncate">{next.title}</span>
                </span>
                <ArrowRight size={20} aria-hidden className="shrink-0" />
              </Link>
            ) : <span />}
          </nav>
        )}
      </article>

      {/* RIGHT: Table of contents (xl only) */}
      <aside className="sticky top-[96px] w-[220px] h-fit hidden xl:block shrink-0">
        <p className="mb-4 border-b border-line pb-2 text-[13px] font-bold text-fg-3">
          สารบัญ
        </p>
        <TableOfContents articleId={ARTICLE_ID} />
      </aside>
    </div>
  );
}

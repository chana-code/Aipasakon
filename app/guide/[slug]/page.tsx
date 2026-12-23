import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import { formatPostDate, loadAllPosts } from '@/lib/content/blog';
import { KIND_META, guideHref, loadAllGuides, loadGuide, postsForGuide } from '@/lib/content/guides';
import { bodyHeadings, headingId } from '@/lib/content/headings';
import { Crumbs } from '@/components/chrome/Crumbs';
import { CopyBlock } from '@/components/guide/CopyBlock';
import { GuideGrid } from '@/components/guide/GuideCards';
import { PriceTable } from '@/components/guide/PriceTable';
import { ShelfCard } from '@/components/news/PostCards';
import { SectionHead } from '@/components/news/SectionHead';
import { Shelf } from '@/components/news/Shelf';
import { JsonLd } from '@/components/seo/JsonLd';
import { breadcrumbLd, faqLd, guideLd } from '@/lib/seo/jsonld';
import { SITE, ogImageUrl } from '@/lib/seo/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await loadAllGuides()).map(g => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = await loadGuide((await params).slug);
  if (!guide) return {};
  const { title, description } = guide;
  const path = guideHref(guide);
  const image = ogImageUrl({ title, tag: KIND_META[guide.kind].label, kicker: SITE.name });
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'article', url: path, title, description,
      publishedTime: guide.published, modifiedTime: guide.updated,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

function textOf(node: React.ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (node && typeof node === 'object' && 'props' in node) return textOf((node.props as { children?: React.ReactNode }).children);
  return '';
}

const components = {
  PriceTable,
  h2: ({ children }: { children?: React.ReactNode }) => <h2 id={headingId(textOf(children))}>{children}</h2>,
  table: ({ children }: { children?: React.ReactNode }) => (
    <div className="my-6 overflow-x-auto"><table className="!my-0 min-w-[520px]">{children}</table></div>
  ),
  pre: CopyBlock,
  a: ({ href = '', children }: { href?: string; children?: React.ReactNode }) =>
    href.startsWith('/')
      ? <Link href={href}>{children}</Link>
      : <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>,
};

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const [guides, posts] = await Promise.all([loadAllGuides(), loadAllPosts()]);
  const guide = guides.find(g => g.slug === slug);
  if (!guide) notFound();

  const kind = KIND_META[guide.kind];
  const related = guide.related.map(s => guides.find(g => g.slug === s)).filter(g => g !== undefined);
  const news = postsForGuide(guide, posts, 8);
  const toc = [
    ...bodyHeadings(guide.body),
    ...(guide.faq.length > 0 ? [{ id: 'faq', text: 'คำถามที่พบบ่อย' }] : []),
  ];

  return (
    <div>
      <JsonLd
        data={[
          guideLd({
            title: guide.title, description: guide.description, answer: guide.answer, name: guide.name,
            path: guideHref(guide), datePublished: guide.published, dateModified: guide.updated,
            section: kind.label, image: ogImageUrl({ title: guide.title, tag: kind.label, kicker: SITE.name }),
            sources: guide.sources,
          }),
          breadcrumbLd([
            { name: 'คู่มือ AI', path: '/guide' },
            { name: guide.name, path: guideHref(guide) },
          ]),
          ...(guide.faq.length > 0 ? [faqLd(guide.faq.map(f => ({ question: f.q, answer: f.a })))] : []),
        ]}
      />

      <article className="shell">
        <div className="py-4 md:py-5">
          <Crumbs items={[{ label: 'คู่มือ AI', href: '/guide' }, { label: kind.label, href: `/guide#${guide.kind}` }]} />
        </div>

        <header className="max-w-[820px]">
          <h1 className="text-[28px] leading-[1.4] font-bold text-fg md:text-[40px] md:leading-[1.35]">{guide.title}</h1>
          <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-fg-3">
            <Link href="/about#how-we-work" className="font-semibold text-accent no-underline underline-offset-4 hover:underline">{SITE.name}</Link>
            <span>ตรวจข้อมูลล่าสุด <time dateTime={guide.updated} className="tabular-nums">{formatPostDate(guide.updated)}</time></span>
            <span>อ่าน {guide.readMinutes} นาที</span>
          </p>
        </header>

        <div className="mt-7 grid gap-12 md:mt-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-14">
          <div className="max-w-[740px] min-w-0">
            <section aria-label="คำตอบสั้น ๆ" className="rounded-[18px] bg-mark-bg p-5 md:p-6">
              <p className="text-[15px] font-bold text-mark">คำตอบสั้น ๆ</p>
              <p className="mt-1.5 text-[17px] leading-[1.8] text-fg md:text-[18px]">{guide.answer}</p>
            </section>

            {guide.facts.length > 0 && (
              <dl className="mt-4 grid gap-x-8 rounded-[18px] bg-card px-5 py-2 md:px-6">
                {guide.facts.map(f => (
                  <div key={f.label} className="grid grid-cols-[116px_1fr] gap-4 border-b border-line py-3 last:border-0 sm:grid-cols-[170px_1fr]">
                    <dt className="text-[15px] leading-[1.65] text-fg-3">{f.label}</dt>
                    <dd className="text-[15px] leading-[1.65] font-medium text-fg">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="prose-chapter mt-10 text-[17px] leading-[1.85] text-fg-2">
              <MDXRemote source={guide.body} components={components} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
            </div>

            {guide.faq.length > 0 && (
              <section className="mt-14">
                <h2 id="faq" className="scroll-mt-[96px] text-[24px] font-bold text-fg md:text-[28px]">คำถามที่พบบ่อย</h2>
                <div className="mt-3 divide-y divide-line">
                  {guide.faq.map(f => (
                    <div key={f.q} className="py-5">
                      <h3 className="text-[18px] leading-[1.5] font-semibold text-fg">{f.q}</h3>
                      <p className="mt-1.5 text-[16px] leading-[1.8] text-fg-2">{f.a}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {guide.sources.length > 0 && (
              <section className="mt-12 border-t border-line pt-7">
                <h2 className="text-[18px] font-bold text-fg">แหล่งอ้างอิง</h2>
                <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-[15px] leading-[1.7] text-fg-3">
                  {guide.sources.map(s => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-fg-2 underline underline-offset-4 hover:text-accent">{s.title}</a>
                      {' '}<span className="text-[13px]">{new URL(s.url).hostname.replace(/^www\./, '')}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}
          </div>

          <aside data-pagefind-ignore className="hidden h-fit lg:sticky lg:top-[96px] lg:block">
            <nav aria-label="สารบัญ">
              <p className="border-b border-line pb-2 text-[15px] font-bold text-fg">ในหน้านี้</p>
              <ul className="mt-2">
                {toc.map(h => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="block py-1.5 text-[14px] leading-[1.55] text-fg-3 no-underline transition-colors hover:text-accent">{h.text}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section data-pagefind-ignore className="shell mt-16 md:mt-20">
          <SectionHead title="อ่านต่อ" href="/guide" linkLabel="คู่มือทั้งหมด" />
          <GuideGrid guides={related} />
        </section>
      )}
      {news.length > 1 && (
        <section data-pagefind-ignore className="shell mt-16 md:mt-20">
          <SectionHead title={`ข่าวเรื่อง ${guide.name}`} href="/blog" />
          <Shelf label={`ข่าวเรื่อง ${guide.name}`}>
            {news.map(p => <ShelfCard key={p.slug} post={p} />)}
          </Shelf>
        </section>
      )}
    </div>
  );
}

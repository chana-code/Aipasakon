import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import { JobChips } from '@/components/claude/JobPosters';
import { PlanBadge } from '@/components/claude/PlanBadge';
import { Crumbs } from '@/components/chrome/Crumbs';
import { CopyBlock } from '@/components/guide/CopyBlock';
import { Faq, Sources } from '@/components/guide/Faq';
import { GuideGrid } from '@/components/guide/GuideCards';
import { SectionHead } from '@/components/news/SectionHead';
import { JsonLd } from '@/components/seo/JsonLd';
import { formatPostDate } from '@/lib/content/blog';
import { FEATURES, openInClaude } from '@/lib/content/claude-features';
import { loadAllGuides } from '@/lib/content/guides';
import { loadSkills } from '@/lib/content/skills';
import { THAI_SKILLS, thaiSkillHref } from '@/lib/content/thai-skills';
import { jobHref, loadJobs } from '@/lib/content/use-cases';
import { breadcrumbLd, faqLd, guideLd } from '@/lib/seo/jsonld';
import { SITE, ogImageUrl } from '@/lib/seo/site';

type Props = { params: Promise<{ slug: string }> };

const HUB = { label: 'ใช้ Claude ทำงาน', href: '/claude' };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await loadJobs()).map(j => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const job = (await loadJobs()).find(j => j.slug === slug);
  if (!job) return {};
  const { title, description } = job;
  const path = jobHref(job);
  const image = ogImageUrl({ title, tag: HUB.label, kicker: SITE.name });
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'article', url: path, title, description,
      publishedTime: job.published, modifiedTime: job.updated,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

const components = {
  table: ({ children }: { children?: React.ReactNode }) => (
    <div className="my-6 overflow-x-auto"><table className="!my-0 min-w-[520px]">{children}</table></div>
  ),
  pre: CopyBlock,
  a: ({ href = '', children }: { href?: string; children?: React.ReactNode }) =>
    href.startsWith('/')
      ? <Link href={href}>{children}</Link>
      : <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>,
};

export default async function JobPage({ params }: Props) {
  const { slug } = await params;
  const [jobs, guides, skills] = await Promise.all([loadJobs(), loadAllGuides(), loadSkills()]);
  const job = jobs.find(j => j.slug === slug);
  if (!job) notFound();

  const related = job.related.map(s => guides.find(g => g.slug === s)).filter(g => g !== undefined);
  const skillLink = (s: string) => {
    const thai = THAI_SKILLS.find(t => t.slug === s);
    if (thai) return { name: `${thai.name} (แจกฟรี)`, href: thaiSkillHref(s) };
    const skill = skills.find(k => k.slug === s);
    return skill ? { name: skill.name, href: `/skills/${s}` } : null;
  };

  return (
    <div>
      <JsonLd
        data={[
          guideLd({
            title: job.title, description: job.description, answer: job.answer, name: job.name, path: jobHref(job),
            datePublished: job.published, dateModified: job.updated, section: HUB.label,
            image: ogImageUrl({ title: job.title, tag: HUB.label, kicker: SITE.name }), sources: job.sources,
          }),
          breadcrumbLd([{ name: HUB.label, path: HUB.href }, { name: job.name, path: jobHref(job) }]),
          faqLd(job.faq.map(f => ({ question: f.q, answer: f.a }))),
        ]}
      />

      <article className="shell">
        <div className="py-4 md:py-5">
          <Crumbs items={[HUB, { label: job.name, href: jobHref(job) }]} />
        </div>
        <header className="max-w-[820px]">
          <h1 className="text-[28px] leading-[1.4] font-bold text-fg md:text-[40px] md:leading-[1.35]">{job.title}</h1>
          <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-fg-3">
            <Link href="/about#how-we-work" className="font-semibold text-accent no-underline underline-offset-4 hover:underline">{SITE.name}</Link>
            <span>ตรวจข้อมูลล่าสุด <time dateTime={job.updated} className="tabular-nums">{formatPostDate(job.updated)}</time></span>
          </p>
        </header>

        <div className="mt-7 grid gap-12 md:mt-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-14">
          <div className="max-w-[740px] min-w-0">
            <section aria-label="คำตอบสั้น ๆ" className="rounded-[18px] bg-mark-bg p-5 md:p-6">
              <p className="text-[15px] font-bold text-mark">คำตอบสั้น ๆ</p>
              <p className="mt-1.5 text-[17px] leading-[1.8] text-fg md:text-[18px]">{job.answer}</p>
            </section>

            {job.cases.map(c => {
              const skill = c.skill ? skillLink(c.skill) : null;
              return (
                <section key={c.id} id={c.id} className="mt-12 scroll-mt-[88px] border-t border-line pt-8">
                  <h2 className="text-[22px] leading-[1.4] font-bold text-fg md:text-[26px]">{c.title}</h2>
                  <p className="mt-2 text-[17px] leading-[1.8] text-fg-2"><span className="font-semibold text-fg">ได้อะไร:</span> {c.result}</p>
                  <p className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <PlanBadge feature={c.feature} />
                    <span className="text-[14px] leading-[1.6] text-fg-3">{FEATURES[c.feature].what}</span>
                  </p>
                  {c.needs && <p className="mt-3 text-[16px] leading-[1.75] text-fg-2"><span className="font-semibold text-fg">เตรียมก่อน:</span> {c.needs}</p>}
                  <CopyBlock openHref={openInClaude(c.feature, c.prompt)}>{c.prompt.trim()}</CopyBlock>
                  <p className="text-[16px] leading-[1.75] text-fg-2"><span className="font-semibold text-mark">ตรวจก่อนใช้:</span> {c.check}</p>
                  {skill && (
                    <p className="mt-2 text-[15px] leading-[1.7] text-fg-3">
                      ถ้าทำงานนี้บ่อย ลง <Link href={skill.href}>{skill.name}</Link> ไว้ จะได้ไม่ต้องอธิบายซ้ำทุกครั้ง
                    </p>
                  )}
                </section>
              );
            })}

            <div className="prose-chapter mt-14 border-t border-line pt-2 text-[17px] leading-[1.85] text-fg-2">
              <MDXRemote source={job.body} components={components} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
            </div>
            <Faq items={job.faq} />
            <Sources items={job.sources} />
          </div>

          <aside data-pagefind-ignore className="hidden h-fit lg:sticky lg:top-[96px] lg:block">
            <nav aria-label="งานในหน้านี้">
              <p className="border-b border-line pb-2 text-[15px] font-bold text-fg">{job.cases.length} งานในหน้านี้</p>
              <ul className="mt-2">
                {job.cases.map(c => (
                  <li key={c.id}>
                    <a href={`#${c.id}`} className="block py-1.5 text-[14px] leading-[1.55] text-fg-3 no-underline transition-colors hover:text-accent">{c.title}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </article>

      <section data-pagefind-ignore className="shell mt-16 md:mt-20">
        <SectionHead title="สายงานอื่น" href="/claude" linkLabel="ดูทุกงาน" />
        <JobChips jobs={jobs} current={job.slug} />
      </section>
      {related.length > 0 && (
        <section data-pagefind-ignore className="shell mt-16 md:mt-20">
          <SectionHead title="อ่านต่อ" href="/guide" linkLabel="คู่มือทั้งหมด" />
          <GuideGrid guides={related} />
        </section>
      )}
    </div>
  );
}

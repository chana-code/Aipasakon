import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import { ExternalLink, Star, Terminal } from 'lucide-react';
import { Crumbs } from '@/components/chrome/Crumbs';
import { ClipNote } from '@/components/skills/ClipNote';
import { ExampleShot } from '@/components/skills/ExampleShot';
import { CopyBlock } from '@/components/guide/CopyBlock';
import { PhoneNote } from '@/components/skills/PhoneNote';
import { PictureRights } from '@/components/skills/PictureRights';
import { clipStarter } from '@/lib/content/clip-starters';
import { loadSkills, loadSkill, TYPE_META } from '@/lib/content/skills';
import { fetchStars, formatStars } from '@/lib/content/github-stars';
import { guidesForPost, loadAllGuides } from '@/lib/content/guides';
import { ACCESS_META, accessOf, goalHref, goalsFor, similarSkills } from '@/lib/content/skill-goals';
import { caseHref, casesForSkill, loadJobs } from '@/lib/content/use-cases';
import { LIBRARY_GROUPS, LIBRARY_PATH, entryFor, libraryHref, loadLibrary, maker } from '@/lib/content/video-library';
import { GuideLinks } from '@/components/guide/GuideCards';
import { JsonLd } from '@/components/seo/JsonLd';
import { breadcrumbLd, skillLd } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/page-metadata';

export const dynamicParams = false;
export const revalidate = 3600;

export async function generateStaticParams() {
  const skills = await loadSkills();
  return skills.map(s => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const skill = await loadSkill(slug);
  if (!skill) return {};
  const commands = skill.commands.length > 0 ? `และ ${skill.commands.length} คำสั่งที่ใช้ได้` : 'และลิงก์ GitHub';
  return pageMetadata({
    title: `${skill.name} คืออะไร วิธีติดตั้งและใช้งาน`,
    description: `${skill.name}: ${skill.tagline} พร้อมวิธีติดตั้งทีละขั้น ตัวอย่าง prompt ข้อควรระวัง ${commands} เป็นภาษาไทย`,
    path: `/skills/${skill.slug}`,
    tag: 'รวม Skill',
  });
}

function textOf(node: React.ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (node && typeof node === 'object' && 'props' in node) return textOf((node.props as { children?: React.ReactNode }).children);
  return '';
}

/** On the video pages everything to paste has a copy button, right at the step that needs it. */
const copyable = {
  pre: CopyBlock,
  blockquote: ({ children }: { children?: React.ReactNode }) => <CopyBlock>{textOf(children).trim()}</CopyBlock>,
};

export default async function SkillDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const skill = await loadSkill(slug);
  if (!skill) notFound();

  const goals = goalsFor(skill.slug);
  const clip = clipStarter(skill.slug);
  const library = clip ? await loadLibrary() : [];
  const entry = entryFor(library, skill.repo);
  const group = LIBRARY_GROUPS.find(g => g.key === entry?.group);
  const stars = await fetchStars(skill.repo);
  const path = `/skills/${skill.slug}`;
  const uses = casesForSkill(await loadJobs(), skill.slug).slice(0, 6);

  const all = await loadSkills();
  const similar = similarSkills(skill.slug, 6).map(near => all.find(s => s.slug === near)!);
  const guides = guidesForPost({ title: skill.name, tags: [...skill.tags, 'Skill', ...(skill.type === 'mcp' ? ['MCP'] : [])] }, await loadAllGuides(), 3);

  return (
    <div>
      <JsonLd
        data={[
          skillLd({ name: skill.name, description: skill.tagline, path, repo: skill.repo }),
          breadcrumbLd([{ name: 'รวม Skill', path: '/skills' }, { name: skill.name, path }]),
        ]}
      />
      <article className="mx-auto max-w-[792px] px-4 pt-6 md:px-6 md:pt-8">
        <div className="mb-6">
          <Crumbs items={[{ label: 'รวม Skill', href: '/skills' }, ...goals.slice(0, 1).map(g => ({ label: g.label, href: goalHref(g) }))]} />
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-3">
          {stars != null && (
            <span
              className="inline-flex items-center gap-1 rounded-full bg-sunk px-2.5 py-0.5 text-[13px] font-semibold text-fg tabular-nums"
              title={`${stars.toLocaleString()} stars บน GitHub`}
            >
              <Star size={13} fill="currentColor" className="text-mark" aria-hidden />
              {formatStars(stars)}
            </span>
          )}
          <span className="text-[13px] leading-[1.5] text-fg-3">{TYPE_META[skill.type].label}</span>
          <span className="text-[13px] leading-[1.5] text-fg-3">{ACCESS_META[accessOf(skill.slug)].label}</span>
        </div>

        {clip && <p className="text-[16px] leading-[1.5] font-semibold text-accent">{clip.kind}</p>}
        <h1 className="text-[32px] md:text-[40px] leading-[1.35] font-bold text-fg mb-3">
          {skill.name}
        </h1>
        <p className="text-[18px] leading-[1.8] text-fg-2 mb-6">{skill.tagline}</p>

        <div className="mb-10 flex flex-wrap gap-3">
          <a
            href={skill.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[15px] font-semibold text-on-accent no-underline hover:bg-accent-hover transition-colors"
          >
            <ExternalLink size={18} aria-hidden />
            ดูบน GitHub
          </a>
          {entry?.watch && (
            <a
              href={entry.watch}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-accent px-5 py-2.5 text-[15px] font-semibold text-accent no-underline transition-colors hover:bg-accent hover:text-on-accent"
            >
              ดูตัวอย่าง
            </a>
          )}
        </div>

        {clip && <PhoneNote className="-mt-5 mb-8" />}

        {entry?.shot && (
          <figure className="mb-10">
            <ExampleShot shot={entry.shot} loop={entry.loop} alt={`ตัวอย่างคลิปจาก ${skill.name}`} />
            <figcaption className="mt-2 text-[13px] leading-[1.5] text-fg-3">ภาพจาก {maker(entry)}</figcaption>
          </figure>
        )}

        {skill.facts && (
          <dl className="mb-10 rounded-[18px] bg-card px-5 py-2 md:px-6">
            {skill.facts.map(f => (
              <div key={f.label} className="grid grid-cols-[92px_1fr] gap-3 border-b border-line py-3 last:border-0 sm:grid-cols-[170px_1fr] sm:gap-4">
                <dt className="text-[15px] leading-[1.65] text-fg-3">{f.label}</dt>
                <dd className="text-[15px] leading-[1.65] font-medium text-fg">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {skill.commands.length > 0 && (
          <section className="mb-10 rounded-[18px] bg-card p-5 md:p-6">
            <h2 className="flex items-center gap-2 text-[18px] font-bold text-fg mb-4">
              <Terminal size={19} className="text-accent" aria-hidden />
              คำสั่งที่ใช้ได้
            </h2>
            <ul className="flex flex-col gap-3">
              {skill.commands.map(c => (
                <li key={c.cmd} className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <code
                    className="max-w-full rounded bg-sunk px-2 py-0.5 text-[13.5px] font-[var(--font-mono)] text-fg whitespace-pre-wrap break-words"
                    // A Thai sentence to type in the chat. The code font has no Thai letters.
                    style={/[ก-๙]/.test(c.cmd) ? { fontFamily: 'var(--font-thai)' } : undefined}
                  >
                    {c.cmd}
                  </code>
                  <span className="flex-1 basis-[300px] text-[15px] leading-[1.6] text-fg-2">{c.desc}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="prose-chapter text-fg-2" style={{ fontSize: 17, lineHeight: 1.85 }}>
          <MDXRemote source={skill.body} components={clip ? copyable : undefined} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
        </div>

        {clip && (
          <>
            {entry?.shot && <PictureRights className="mt-8" />}
            <ClipNote className="mt-6" />
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {group && (
                <li>
                  <Link href={libraryHref(group.key)} className="inline-block rounded-full border border-accent px-4 py-2 text-[15px] leading-[1.5] font-medium text-accent no-underline transition-colors hover:bg-accent hover:text-on-accent">
                    แนว{group.label}ทั้งหมด {library.filter(e => e.group === group.key).length} ตัว
                  </Link>
                </li>
              )}
              <li>
                <Link href={`${LIBRARY_PATH}#tune`} className="inline-block rounded-full border border-accent px-4 py-2 text-[15px] leading-[1.5] font-medium text-accent no-underline transition-colors hover:bg-accent hover:text-on-accent">
                  วิธีปรับให้เป็นแบบของคุณ
                </Link>
              </li>
            </ul>
          </>
        )}

        {uses.length > 0 && (
          <section className="mt-12">
            <h2 className="text-[20px] font-bold text-fg">ใช้กับงานไหนได้บ้าง</h2>
            <ul className="mt-3 divide-y divide-line border-t border-line">
              {uses.map(({ job, useCase }) => (
                <li key={`${job.slug}-${useCase.id}`}>
                  <Link href={caseHref(job, useCase)} className="group block py-4 no-underline">
                    <span className="text-[17px] font-semibold text-fg transition-colors group-hover:text-accent">{useCase.title}</span>
                    <span className="mt-0.5 block text-[15px] leading-[1.65] text-fg-2">{useCase.result}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <GuideLinks guides={guides} />

        {similar.length > 0 && (
          <section data-pagefind-ignore className="mt-12">
            <h2 className="text-[20px] font-bold text-fg">ตัวอื่นที่ช่วยงานแบบเดียวกัน</h2>
            <ul className="mt-3 divide-y divide-line border-t border-line">
              {similar.map(s => (
                <li key={s.slug}>
                  <Link href={`/skills/${s.slug}`} className="group block py-4 no-underline">
                    {clipStarter(s.slug) && <span className="block text-[13px] leading-[1.5] font-semibold text-fg-3">{clipStarter(s.slug)!.kind}</span>}
                    <span className="text-[17px] font-semibold text-fg transition-colors group-hover:text-accent">{s.name}</span>
                    <span className="mt-0.5 block text-[15px] leading-[1.65] text-fg-2">{s.tagline}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </div>
  );
}

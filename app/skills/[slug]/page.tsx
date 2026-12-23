import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import { ExternalLink, Star, Terminal } from 'lucide-react';
import { Crumbs } from '@/components/chrome/Crumbs';
import { loadSkills, loadSkill, TYPE_META } from '@/lib/content/skills';
import { fetchStars, formatStars } from '@/lib/content/github-stars';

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
  return {
    title: `${skill.name} — รวม Skill ที่น่าสนใจ`,
    description: skill.tagline,
    alternates: { canonical: `/skills/${skill.slug}` },
  };
}

export default async function SkillDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const skill = await loadSkill(slug);
  if (!skill) notFound();

  const typeMeta = TYPE_META[skill.type];
  const stars = await fetchStars(skill.repo);

  return (
    <div>
      <article className="mx-auto max-w-[792px] px-4 pt-6 md:px-6 md:pt-8">
        <div className="mb-6">
          <Crumbs items={[{ label: 'รวม Skill', href: '/skills' }, { label: typeMeta.label, href: '/skills' }]} />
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
        </div>

        <h1 className="text-[32px] md:text-[40px] leading-[1.35] font-bold text-fg mb-3">
          {skill.name}
        </h1>
        <p className="text-[18px] leading-[1.8] text-fg-2 mb-6">{skill.tagline}</p>

        <a
          href={skill.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[15px] font-semibold text-on-accent no-underline hover:bg-accent-hover transition-colors mb-10"
        >
          <ExternalLink size={18} aria-hidden />
          ดูบน GitHub
        </a>

        {skill.commands.length > 0 && (
          <section className="mb-10 rounded-[18px] bg-card p-5 md:p-6">
            <h2 className="flex items-center gap-2 text-[18px] font-bold text-fg mb-4">
              <Terminal size={19} className="text-accent" aria-hidden />
              คำสั่งที่ใช้ได้
            </h2>
            <ul className="flex flex-col gap-3">
              {skill.commands.map(c => (
                <li key={c.cmd} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                  <code className="shrink-0 rounded bg-sunk px-2 py-0.5 text-[13.5px] font-[var(--font-mono)] text-fg whitespace-pre-wrap break-words">
                    {c.cmd}
                  </code>
                  <span className="text-[15px] leading-[1.6] text-fg-2">{c.desc}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="prose-chapter text-fg-2" style={{ fontSize: 17, lineHeight: 1.85 }}>
          <MDXRemote source={skill.body} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
        </div>
      </article>
    </div>
  );
}

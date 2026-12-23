import type { Metadata } from 'next';
import { loadSkills, groupByType, TYPE_META, TYPE_ORDER } from '@/lib/content/skills';
import { fetchStarsForRepos, repoPath } from '@/lib/content/github-stars';
import { PageHead } from '@/components/chrome/PageHead';
import SkillsBrowser, { type SkillCard, type TypeInfo } from '@/components/skills/SkillsBrowser';

export const metadata: Metadata = {
  title: 'รวม Skill AI ที่น่าสนใจ',
  description:
    'คลัง Skill AI, MCP และเครื่องมือ CLI ที่คัดมาแล้ว สำหรับ Claude Code, Cowork และ Codex ' +
    'แบ่งตามประเภท พร้อมวิธีใช้และคำสั่งภาษาไทย',
  alternates: { canonical: '/skills' },
};

// Live star counts refresh hourly via the fetch ISR cache in github-stars.ts.
export const revalidate = 3600;

export default async function SkillsPage() {
  const skills = await loadSkills();
  const starsByRepo = await fetchStarsForRepos(skills.map(s => s.repo));

  const items: SkillCard[] = skills.map(s => ({
    name: s.name,
    slug: s.slug,
    repo: s.repo,
    type: s.type,
    tagline: s.tagline,
    tags: s.tags,
    commandCount: s.commands.length,
    stars: starsByRepo[repoPath(s.repo) ?? s.repo] ?? null,
  }));

  // Only show type chips/sections that actually have tools, in canonical order.
  const present = new Set(groupByType(skills).map(g => g.key));
  const types: TypeInfo[] = TYPE_ORDER.filter(k => present.has(k)).map(k => ({
    key: k,
    label: TYPE_META[k].label,
    blurb: TYPE_META[k].blurb,
  }));

  return (
    <div className="shell">
      <PageHead title="รวม Skill ที่น่าสนใจ">
        เครื่องมือ AI ที่คัดมาแล้ว แบ่งตามประเภท เลือกได้ตามงานที่อยากทำ ตัวเลขคือจำนวนดาวบน GitHub
        ยิ่งมากยิ่งคนใช้เยอะ กดเข้าไปอ่านวิธีใช้และคำสั่งแบบละเอียดได้
      </PageHead>
      {items.length === 0 ? (
        <p className="text-fg-3">ยังไม่มี skill</p>
      ) : (
        <SkillsBrowser items={items} types={types} />
      )}
    </div>
  );
}

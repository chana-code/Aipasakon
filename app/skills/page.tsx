import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { JobPosters } from '@/components/claude/JobPosters';
import { Faq } from '@/components/guide/Faq';
import { SectionHead } from '@/components/news/SectionHead';
import { STARTERS, loadSkills, groupByType, TYPE_META, TYPE_ORDER } from '@/lib/content/skills';
import { THAI_SKILLS } from '@/lib/content/thai-skills';
import { loadJobs } from '@/lib/content/use-cases';
import { fetchStarsForRepos, repoPath } from '@/lib/content/github-stars';
import { PageHead } from '@/components/chrome/PageHead';
import { JsonLd } from '@/components/seo/JsonLd';
import { collectionLd, faqLd } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/page-metadata';
import SkillsBrowser, { type SkillCard, type TypeInfo } from '@/components/skills/SkillsBrowser';

const TITLE = 'รวม Skill AI และ Skill Claude ที่น่าใช้ พร้อมวิธีติดตั้ง';
const DESC =
  'รวม Skill AI, Plugin Claude และ MCP ที่คัดมาแล้ว บอกว่าตัวไหนเหมาะกับงานอะไร วิธีติดตั้ง ข้อควรระวัง ' +
  'พร้อมแจก Skill ภาษาไทยฟรี และ prompt ใช้ Claude ตามสายงาน';

export const metadata = pageMetadata({ title: TITLE, description: DESC, path: '/skills', tag: 'รวม Skill' });

const FAQ = [
  {
    q: 'Skill AI คืออะไร',
    a: 'Skill คือโฟลเดอร์ที่เก็บคำแนะนำไว้สอน AI ให้ทำงานเฉพาะทางได้ดีขึ้น เช่น ทำใบเสนอราคาตามแบบของร้าน AI จะหยิบมาอ่านเองเมื่อเจองานที่ตรงกัน คุณจึงไม่ต้องอธิบายขั้นตอนเดิมซ้ำทุกครั้ง',
  },
  {
    q: 'ติดตั้ง Skill ใน Claude ยังไง',
    a: 'เปิดหน้า Plugins ในแถบข้างของ Claude เลือกตัวที่ต้องการแล้วกด Add หรือกด Add แล้วเลือก Upload plugin เพื่ออัปโหลดไฟล์ ZIP ถ้าใช้ Claude Code หรือ Codex วางลิงก์ GitHub แล้วบอกว่า "ช่วยติดตั้งตัวนี้ให้หน่อย" ก็ได้',
  },
  {
    q: 'Skill กับ Plugin ต่างกันยังไง',
    a: 'Skill คือวิธีทำงานหนึ่งเรื่อง ส่วน Plugin คือกล่องที่รวมหลาย Skill กับตัวต่อแอปอื่นไว้ด้วยกัน กดเพิ่มครั้งเดียวได้ทั้งชุด',
  },
  {
    q: 'Skill พวกนี้ฟรีไหม',
    a: 'โค้ดทุกตัวในหน้านี้เปิดให้ดูบน GitHub แต่บางตัวต้องใช้คู่กับบัญชี AI แบบเสียเงินหรือ API key ของบริการอื่น อ่านเงื่อนไขในหน้าของแต่ละตัวก่อนติดตั้ง',
  },
  {
    q: 'ติดตั้ง Skill จากอินเทอร์เน็ตปลอดภัยไหม',
    a: 'ไม่เสมอไป Skill คือคำสั่งที่ AI ทำตามและอาจรันโปรแกรมบนเครื่องคุณ เลือกจากเจ้าของที่รู้จัก และให้ AI อ่านไฟล์ข้างในแล้วสรุปให้ฟังก่อนว่ามันทำอะไรบ้าง',
  },
];

// Live star counts refresh hourly via the fetch ISR cache in github-stars.ts.
export const revalidate = 3600;

export default async function SkillsPage() {
  const [skills, jobs] = await Promise.all([loadSkills(), loadJobs()]);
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

  const starters = STARTERS.map(s => ({ ...s, skill: skills.find(k => k.slug === s.slug)! }));

  return (
    <div className="shell">
      <JsonLd
        data={[
          collectionLd({ name: TITLE, description: DESC, path: '/skills', items: skills.map(s => ({ name: s.name, path: `/skills/${s.slug}` })) }),
          faqLd(FAQ.map(f => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <PageHead title="รวม Skill AI ที่น่าใช้">
        Skill, Plugin และเครื่องมือเสริมที่คัดมาแล้ว {items.length} ตัว บอกว่าเหมาะกับงานอะไร ติดตั้งยังไง และต้องระวังอะไร
        ตัวเลขดาวคือความนิยมบน GitHub
      </PageHead>

      <section>
        <SectionHead title="ไม่รู้จะเริ่มตัวไหน" note="เลือกตามสิ่งที่คุณกำลังทำ ลองทีละตัวจะรู้ว่าตัวไหนช่วยจริง" />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {starters.map(({ why, skill }) => (
            <li key={skill.slug}>
              <Link href={`/skills/${skill.slug}`} className="group flex h-full flex-col rounded-[18px] bg-card p-5 no-underline transition-colors hover:bg-sunk">
                <span className="text-[14px] font-semibold text-accent">{why}</span>
                <span className="mt-1 text-[18px] leading-[1.45] font-semibold text-fg transition-colors group-hover:text-accent">{skill.name}</span>
                <span className="mt-1 line-clamp-2 text-[14px] leading-[1.65] text-fg-2">{skill.tagline}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Link href="/skills/thai" className="group mt-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-[20px] bg-[var(--poster-sun)] p-6 text-ink no-underline md:p-8 lg:mt-5">
        <span className="min-w-0">
          <span className="block text-[24px] leading-[1.35] font-bold md:text-[30px]">แจก Skill ภาษาไทย {THAI_SKILLS.length} ตัว ฟรี</span>
          <span className="mt-1 block max-w-[640px] text-[16px] leading-[1.7]">เขียนไทยไม่ให้เหมือน AI ใบเสนอราคา รายงานการประชุม ตอบลูกค้า หนังสือราชการ และสรุปหน้าเดียว</span>
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[15px] font-semibold text-white">
          ดูและโหลด
          <ArrowRight size={17} aria-hidden />
        </span>
      </Link>

      <div className="mt-14 md:mt-16">
        <SkillsBrowser items={items} types={types} />
      </div>

      {jobs.length > 0 && (
        <section className="mt-16 md:mt-20">
          <SectionHead title="ใช้ Claude ทำงานอะไรได้บ้าง" href="/claude" note="prompt ภาษาไทยแยกตามสายงาน พร้อมบอกว่าใช้ฟรีได้ไหมและต้องตรวจตรงไหน" />
          <JobPosters jobs={jobs} />
        </section>
      )}

      <div className="max-w-[740px]">
        <Faq items={FAQ} title="คำถามที่พบบ่อยเรื่อง Skill AI" />
        <p className="mt-4 text-[16px] leading-[1.8] text-fg-2">
          อ่านละเอียดกว่านี้ใน <Link href="/guide/claude-skill">Skill ของ Claude คืออะไร</Link> และ{' '}
          <Link href="/guide/mcp">MCP คืออะไร</Link> หรือเริ่มจาก <Link href="/guide/claude-code">Claude Code คืออะไร</Link>
        </p>
      </div>
    </div>
  );
}

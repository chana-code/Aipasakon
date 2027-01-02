import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { JobChips } from '@/components/claude/JobPosters';
import { Faq } from '@/components/guide/Faq';
import { SectionHead } from '@/components/news/SectionHead';
import { CLIP_STARTERS, clipStarter } from '@/lib/content/clip-starters';
import { COVER_COLORS, artSrc } from '@/lib/content/cover';
import { fetchStarsForRepos, formatStars } from '@/lib/content/github-stars';
import { guideHref, loadAllGuides } from '@/lib/content/guides';
import { GOALS, accessOf } from '@/lib/content/skill-goals';
import { loadSkills } from '@/lib/content/skills';
import { THAI_SKILLS, thaiSkillHref } from '@/lib/content/thai-skills';
import { jobHref, loadJobs } from '@/lib/content/use-cases';
import { LIBRARY_PATH, entryFor, loadLibrary, maker } from '@/lib/content/video-library';
import { PageHead } from '@/components/chrome/PageHead';
import { JsonLd } from '@/components/seo/JsonLd';
import { collectionLd, faqLd } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/page-metadata';
import { PictureRights } from '@/components/skills/PictureRights';
import SkillsBrowser, { type GoalGroup, type ToolRow } from '@/components/skills/SkillsBrowser';

const TITLE = 'รวม Skill AI และ Skill Claude ที่น่าใช้ พร้อมวิธีติดตั้ง';
const DESC =
  'รวม Skill AI และ Plugin Claude แยกตามงานที่อยากทำ เช่น ทำวิดีโอ ทำเว็บ ทำสไลด์ ทำบัญชี บอกว่าเริ่มที่ตัวไหน ' +
  'วิธีติดตั้ง ข้อควรระวัง พร้อมแจก Skill ภาษาไทยฟรี';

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
    a: 'ทุกตัวในหน้านี้เปิดดูข้างในได้ก่อนติดตั้ง แต่บางตัวต้องใช้คู่กับบัญชี AI แบบเสียเงินหรือ API key ของบริการอื่น อ่านเงื่อนไขในหน้าของแต่ละตัวก่อนติดตั้ง',
  },
  {
    q: 'ติดตั้ง Skill จากอินเทอร์เน็ตปลอดภัยไหม',
    a: 'ไม่เสมอไป Skill คือคำสั่งที่ AI ทำตามและอาจรันโปรแกรมบนเครื่องคุณ เลือกจากเจ้าของที่รู้จัก และให้ AI อ่านไฟล์ข้างในแล้วสรุปให้ฟังก่อนว่ามันทำอะไรบ้าง',
  },
];

// Live star counts refresh hourly via the fetch ISR cache in github-stars.ts.
export const revalidate = 3600;

export default async function SkillsPage() {
  const [skills, jobs, guides, library] = await Promise.all([loadSkills(), loadJobs(), loadAllGuides(), loadLibrary()]);
  const starsByRepo = await fetchStarsForRepos(skills.map(s => s.repo));

  const tool = (slug: string, gives: string): ToolRow => {
    const access = accessOf(slug);
    const thai = THAI_SKILLS.find(s => s.slug === slug);
    if (thai) return { slug, name: thai.name, href: thaiSkillHref(slug), gives, access, stars: null, find: `${thai.what} ${thai.who} ภาษาไทย` };
    const s = skills.find(k => k.slug === slug)!;
    const n = starsByRepo[s.repo];
    const kind = clipStarter(slug)?.kind;
    return {
      slug, name: s.name, href: `/skills/${slug}`, gives, access, kind,
      stars: n == null ? null : { short: formatStars(n), full: n.toLocaleString() },
      find: `${s.tagline} ${s.tags.join(' ')} ${kind ?? ''}`,
    };
  };

  const video = GOALS.find(g => g.key === 'video')!;
  /** The maker's own example picture and name, when we may show one. */
  const example = (slug: string) => {
    const entry = entryFor(library, skills.find(s => s.slug === slug)!.repo);
    return entry?.shot ? { shot: entry.shot, by: maker(entry) } : {};
  };
  const clips: GoalGroup['clips'] = {
    cards: CLIP_STARTERS.map((c, i) => ({
      slug: c.slug, href: `/skills/${c.slug}`, kind: c.kind, on: c.on, thai: c.thai ?? false,
      gives: video.picks.find(p => p.slug === c.slug)!.gives,
      img: artSrc(c.art), ...example(c.slug), color: COVER_COLORS[(i + Math.floor(i / 6)) % 6]!,
    })),
    library: { href: LIBRARY_PATH, count: library.length },
    rights: <PictureRights className="mt-6 max-w-[740px]" />,
  };

  const groups: GoalGroup[] = GOALS.map((g, i) => ({
    key: g.key, label: g.label, tag: g.tag, result: g.result, words: g.words, note: g.note,
    // One step further each row of six, so no tile sits above its own color at any width.
    color: g.key === 'power' ? 'paper' : COVER_COLORS[(i + Math.floor(i / 6)) % 6]!,
    links: [
      ...g.guides.map(slug => guides.find(x => x.slug === slug)!).map(x => ({ href: guideHref(x), label: `คู่มือ ${x.name}` })),
      ...g.jobs.map(slug => jobs.find(x => x.slug === slug)!).map(x => ({ href: jobHref(x), label: `prompt ${x.name}` })),
    ],
    tools: g.picks.map(p => tool(p.slug, p.gives)),
    ...(g.key === 'video' ? { clips } : {}),
  }));

  return (
    <div className="shell">
      <JsonLd
        data={[
          collectionLd({ name: TITLE, description: DESC, path: '/skills', items: skills.map(s => ({ name: s.name, path: `/skills/${s.slug}` })) }),
          faqLd(FAQ.map(f => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <PageHead title="รวม Skill AI ที่น่าใช้">
        เลือกจากงานที่อยากทำ แล้วดูว่าควรเริ่มที่ตัวไหน คัดมาแล้ว {skills.length + THAI_SKILLS.length} ตัว
        ป้าย &ldquo;ต้องติดตั้งเพิ่ม&rdquo; คือต้องให้ AI ที่ทำงานในเครื่องอย่าง Claude Code หรือ Codex ลงให้ก่อน ส่วนตัวเลขดาวคือความนิยมบน GitHub
      </PageHead>

      <SkillsBrowser groups={groups}>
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
      </SkillsBrowser>

      <section className="mt-16 md:mt-20">
        <SectionHead title="ใช้ Claude ทำงานอะไรได้บ้าง" href="/claude" note="prompt ภาษาไทยแยกตามสายงาน พร้อมบอกว่าใช้ฟรีได้ไหมและต้องตรวจตรงไหน" />
        <JobChips jobs={jobs} />
      </section>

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

import Link from 'next/link';
import { loadSkills, groupByType, TYPE_META, TYPE_ORDER } from '@/lib/content/skills';
import { fetchStarsForRepos, repoPath } from '@/lib/content/github-stars';
import { PageHead } from '@/components/chrome/PageHead';
import { JsonLd } from '@/components/seo/JsonLd';
import { collectionLd, faqLd } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/page-metadata';
import SkillsBrowser, { type SkillCard, type TypeInfo } from '@/components/skills/SkillsBrowser';

const TITLE = 'รวม Skill AI และ Skill Claude ที่น่าใช้ พร้อมวิธีติดตั้ง';
const DESC =
  'คลัง Skill AI, MCP และเครื่องมือ CLI ที่คัดมาแล้ว สำหรับ Claude Code, Cowork และ Codex ' +
  'แบ่งตามประเภท พร้อมวิธีใช้และคำสั่งภาษาไทย';

export const metadata = pageMetadata({ title: TITLE, description: DESC, path: '/skills', tag: 'รวม Skill' });

const FAQ = [
  {
    question: 'Skill AI คืออะไร',
    answer: 'Skill คือโฟลเดอร์ที่เก็บคำแนะนำและสคริปต์ไว้สอน AI ให้ทำงานเฉพาะทางได้ดีขึ้น เช่น ทำไฟล์ Word หรือ Excel ให้เปิดใช้ได้จริง AI จะหยิบมาอ่านเองเมื่อเจองานที่ตรงกัน คุณจึงไม่ต้องอธิบายขั้นตอนเดิมซ้ำทุกครั้ง',
  },
  {
    question: 'ติดตั้ง Skill ยังไง',
    answer: 'คัดลอกลิงก์ GitHub ของตัวที่อยากได้ วางใน Claude Code, Cowork หรือ Codex แล้วบอกว่า "ช่วยติดตั้งและตั้งค่าเครื่องมือนี้ให้หน่อย" แต่ละหน้าในรายการนี้มีขั้นตอนและคำสั่งของตัวนั้นให้ด้วย',
  },
  {
    question: 'ควรเริ่มจาก Skill ตัวไหน',
    answer: 'ถ้าทำงานเอกสาร เริ่มที่ Anthropic Skills ถ้าต้องแปลงไฟล์ให้ AI อ่าน ใช้ MarkItDown ถ้าให้ AI เขียนโค้ด ใช้ Superpowers ลองทีละตัวจะรู้ว่าตัวไหนช่วยจริง',
  },
  {
    question: 'Skill พวกนี้ฟรีไหม',
    answer: 'โค้ดทุกตัวในหน้านี้เปิดให้ดูบน GitHub แต่บางตัวต้องใช้คู่กับบัญชี AI แบบเสียเงินหรือ API key ของบริการอื่น อ่านเงื่อนไขในหน้าของแต่ละตัวก่อนติดตั้ง',
  },
  {
    question: 'ติดตั้ง Skill จากอินเทอร์เน็ตปลอดภัยไหม',
    answer: 'ไม่เสมอไป Skill คือคำสั่งที่ AI ทำตามและอาจรันโปรแกรมบนเครื่องคุณ เลือกจากเจ้าของที่รู้จัก และให้ AI อ่านไฟล์ข้างในแล้วสรุปให้ฟังก่อนว่ามันทำอะไรบ้าง',
  },
];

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
      <JsonLd
        data={[
          collectionLd({ name: TITLE, description: DESC, path: '/skills', items: skills.map(s => ({ name: s.name, path: `/skills/${s.slug}` })) }),
          faqLd(FAQ),
        ]}
      />
      <PageHead title="รวม Skill AI ที่น่าใช้">
        เครื่องมือ AI ที่คัดมาแล้ว แบ่งตามประเภท เลือกได้ตามงานที่อยากทำ ตัวเลขคือจำนวนดาวบน GitHub
        ยิ่งมากยิ่งคนใช้เยอะ กดเข้าไปอ่านวิธีใช้และคำสั่งแบบละเอียดได้
      </PageHead>
      {items.length === 0 ? (
        <p className="text-fg-3">ยังไม่มี skill</p>
      ) : (
        <SkillsBrowser items={items} types={types} />
      )}

      <section className="mt-16 max-w-[740px] md:mt-20">
        <h2 className="text-[24px] font-bold text-fg md:text-[28px]">คำถามที่พบบ่อยเรื่อง Skill AI</h2>
        <div className="mt-3 divide-y divide-line">
          {FAQ.map(f => (
            <div key={f.question} className="py-5">
              <h3 className="text-[18px] leading-[1.5] font-semibold text-fg">{f.question}</h3>
              <p className="mt-1.5 text-[16px] leading-[1.8] text-fg-2">{f.answer}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[16px] leading-[1.8] text-fg-2">
          อ่านละเอียดกว่านี้ใน <Link href="/guide/claude-skill">Skill ของ Claude คืออะไร</Link> และ{' '}
          <Link href="/guide/mcp">MCP คืออะไร</Link> หรือเริ่มจาก <Link href="/guide/claude-code">Claude Code คืออะไร</Link>
        </p>
      </section>
    </div>
  );
}

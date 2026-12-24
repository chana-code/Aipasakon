import Link from 'next/link';
import { Download } from 'lucide-react';
import { JobChips } from '@/components/claude/JobPosters';
import { Crumbs } from '@/components/chrome/Crumbs';
import { CopyBlock } from '@/components/guide/CopyBlock';
import { Faq, Sources } from '@/components/guide/Faq';
import { SectionHead } from '@/components/news/SectionHead';
import { JsonLd } from '@/components/seo/JsonLd';
import { openInClaude } from '@/lib/content/claude-features';
import { THAI_SKILLS, thaiSkillFile, thaiSkillHref, thaiSkillText } from '@/lib/content/thai-skills';
import { loadJobs } from '@/lib/content/use-cases';
import { breadcrumbLd, collectionLd, faqLd } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/page-metadata';

const N = THAI_SKILLS.length;
const PATH = '/skills/thai';
const TITLE = `แจก Skill Claude ภาษาไทย ${N} ตัว ฟรี พร้อมวิธีติดตั้ง`;
const DESC =
  `โหลด Skill Claude ภาษาไทยฟรี ${N} ตัว เขียนไทยไม่ให้เหมือน AI ใบเสนอราคา รายงานการประชุม ตอบลูกค้า หนังสือราชการ และสรุปหน้าเดียว ใช้ได้กับแบบฟรี`;

export const metadata = pageMetadata({ title: TITLE, description: DESC, path: PATH, tag: 'แจก Skill' });

const FAQ = [
  {
    q: 'Skill ภาษาไทยพวกนี้ใช้กับ Claude แบบฟรีได้ไหม',
    a: 'ได้ Claude ให้ใช้ Skill ได้ทุกแพ็กเกจรวมแบบฟรี แต่ต้องเปิดการสร้างไฟล์และรันโค้ดในตั้งค่าก่อน และแบบฟรีมีโควตาจำกัด',
  },
  {
    q: 'ปลอดภัยไหม มีโค้ดซ่อนอยู่หรือเปล่า',
    a: 'ทุกตัวเป็นข้อความคำสั่งไฟล์เดียว ไม่มีสคริปต์และไม่ต่ออินเทอร์เน็ตเอง กด "อ่านคำสั่งทั้งหมด" ในแต่ละตัวเพื่อตรวจได้ทุกบรรทัดก่อนโหลด',
  },
  {
    q: 'แก้ให้ตรงกับร้านหรือบริษัทของเราได้ไหม',
    a: 'ได้ เปิดไฟล์ SKILL.md ด้วยโปรแกรมแก้ข้อความ เพิ่มชื่อร้าน คำลงท้าย หรือเงื่อนไขของคุณ แล้วอัปโหลดใหม่ หรือสั่ง Claude ว่าอยากให้ปรับ Skill ตัวไหนยังไงก็ได้',
  },
  {
    q: 'ลงแล้วต้องเรียกใช้ยังไง',
    a: 'พิมพ์งานตามปกติ Claude จะหยิบ Skill มาใช้เองเมื่องานตรงกับคำอธิบาย ถ้าอยากเรียกตรง ๆ พิมพ์ / แล้วเลือกชื่อ Skill',
  },
  {
    q: 'ใช้กับ ChatGPT หรือ Gemini ได้ไหม',
    a: 'ไฟล์ใช้มาตรฐาน Agent Skills จึงใช้กับโปรแกรมที่รองรับมาตรฐานนี้ได้ ตัวที่ไม่รองรับ ให้คัดลอกข้อความใน SKILL.md ไปวางเป็นคำสั่งแทน',
  },
];

const SOURCES = [
  { title: 'Use skills in Claude (Claude Help Center)', url: 'https://support.claude.com/en/articles/12512180-use-skills-in-claude' },
  { title: 'Create custom skills (Claude Docs)', url: 'https://claude.com/docs/skills/how-to' },
  { title: 'ระเบียบสำนักนายกรัฐมนตรีว่าด้วยงานสารบรรณ พ.ศ. 2526 (กระทรวงศึกษาธิการ)', url: 'https://om.moe.go.th/wp-content/uploads/2023/03/%E0%B8%AA%E0%B8%B2%E0%B8%A3%E0%B8%9A%E0%B8%A3%E0%B8%A3%E0%B8%932526.pdf' },
];

const STEPS = [
  <>ใน Claude เปิด <strong>Settings</strong> แล้ว <strong>Capabilities</strong> เปิด <strong>Code execution and file creation</strong> (บางบัญชีเห็นชื่อ Create and edit files)</>,
  <>กดปุ่มโหลดของ Skill ที่อยากได้ในหน้านี้ จะได้ไฟล์ ZIP ไม่ต้องแตกไฟล์</>,
  <>กลับไปที่ Claude กด <strong>Plugins</strong> ในแถบข้าง กด <strong>Add</strong> แล้วเลือก <strong>Upload plugin</strong> หรือ <strong>Upload skill</strong> แล้วเลือกไฟล์ ZIP</>,
  <>ถ้าแถบข้างเป็นคำว่า <strong>Customize</strong> ให้กดเข้าไปที่ <strong>Skills</strong> แล้วกดเครื่องหมายบวก เลือก <strong>Upload a skill</strong></>,
  <>เปิดแชตใหม่ แล้วลองสั่งด้วยตัวอย่างของ Skill นั้น</>,
];

export default async function ThaiSkillsPage() {
  const [jobs, texts] = await Promise.all([loadJobs(), Promise.all(THAI_SKILLS.map(s => thaiSkillText(s.slug)))]);

  return (
    <div>
      <JsonLd
        data={[
          collectionLd({ name: TITLE, description: DESC, path: PATH, items: THAI_SKILLS.map(s => ({ name: s.name, path: thaiSkillHref(s.slug) })) }),
          breadcrumbLd([{ name: 'รวม Skill', path: '/skills' }, { name: 'แจก Skill ไทย', path: PATH }]),
          faqLd(FAQ.map(f => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <article className="shell">
        <div className="py-4 md:py-5">
          <Crumbs items={[{ label: 'รวม Skill', href: '/skills' }, { label: 'แจก Skill ไทย', href: PATH }]} />
        </div>
        <header className="max-w-[820px]">
          <h1 className="text-[28px] leading-[1.4] font-bold text-fg md:text-[40px] md:leading-[1.35]">{TITLE}</h1>
        </header>

        <div className="mt-7 max-w-[820px]">
          <section aria-label="คำตอบสั้น ๆ" className="rounded-[18px] bg-mark-bg p-5 md:p-6">
            <p className="text-[15px] font-bold text-mark">คำตอบสั้น ๆ</p>
            <p className="mt-1.5 text-[17px] leading-[1.8] text-fg md:text-[18px]">
              Skill ที่คนใช้กันมากเขียนเป็นอังกฤษและไม่รู้จักแบบเอกสารไทย ชุดนี้เขียนมาสำหรับงานไทย {N} แบบ โหลดไฟล์ ZIP
              แล้วอัปโหลดในหน้า Plugins ของ Claude ใช้ได้ตั้งแต่แบบฟรี ทุกตัวเป็นข้อความคำสั่งล้วน เปิดอ่านและแก้เป็นของตัวเองได้
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-[24px] font-bold text-fg md:text-[28px]">วิธีติดตั้ง</h2>
            <ol className="mt-4 list-decimal space-y-2.5 pl-6 text-[17px] leading-[1.8] text-fg-2 marker:font-semibold marker:text-accent">
              {STEPS.map((step, i) => <li key={i}>{step}</li>)}
            </ol>
            <p className="mt-4 text-[15px] leading-[1.75] text-fg-3">
              ใช้ Claude Code ให้แตกไฟล์แล้ววางโฟลเดอร์ไว้ใน <code className="rounded bg-sunk px-1.5 py-0.5 font-mono text-[14px] text-fg">~/.claude/skills/</code>
              {' '}ยังไม่รู้จัก Skill เริ่มที่ <Link href="/guide/claude-skill">Claude Skill คืออะไร</Link>
            </p>
          </section>

          {THAI_SKILLS.map((s, i) => (
            <section key={s.slug} id={s.slug} className="mt-12 scroll-mt-[88px] border-t border-line pt-8">
              <h2 className="text-[22px] leading-[1.4] font-bold text-fg md:text-[26px]">{s.name}</h2>
              <p className="mt-2 text-[17px] leading-[1.8] text-fg-2">{s.what}</p>
              <p className="mt-1 text-[16px] leading-[1.75] text-fg-3">เหมาะกับ{s.who}</p>
              <a
                href={thaiSkillFile(s.slug)}
                download
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[15px] font-semibold text-on-accent no-underline transition-colors hover:bg-accent-hover"
              >
                <Download size={17} aria-hidden />
                โหลด {s.slug}.zip
              </a>
              <p className="mt-6 text-[16px] font-semibold text-fg">ลองสั่งแบบนี้</p>
              <CopyBlock openHref={openInClaude('chat', s.tryIt)}>{s.tryIt}</CopyBlock>
              <details data-pagefind-ignore className="group">
                <summary className="cursor-pointer text-[15px] font-medium text-accent underline-offset-4 hover:underline">อ่านคำสั่งทั้งหมดใน SKILL.md</summary>
                <CopyBlock>{texts[i]}</CopyBlock>
              </details>
            </section>
          ))}

          <Faq items={FAQ} />
          <Sources items={SOURCES} />
        </div>
      </article>

      <section data-pagefind-ignore className="shell mt-16 md:mt-20">
        <SectionHead title="เอาไปใช้กับงานไหนได้อีก" href="/claude" linkLabel="ดูทุกงาน" note="prompt ภาษาไทยแยกตามสายงาน ใช้คู่กับ Skill พวกนี้ได้" />
        <JobChips jobs={jobs} />
      </section>
    </div>
  );
}

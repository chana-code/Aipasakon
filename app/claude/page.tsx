import type { Metadata } from 'next';
import Link from 'next/link';
import { JobPosters } from '@/components/claude/JobPosters';
import { UseCaseBrowser } from '@/components/claude/UseCaseBrowser';
import { PageHead } from '@/components/chrome/PageHead';
import { Faq, Sources } from '@/components/guide/Faq';
import { GuideGrid } from '@/components/guide/GuideCards';
import { SectionHead } from '@/components/news/SectionHead';
import { JsonLd } from '@/components/seo/JsonLd';
import { FEATURES, FEATURE_KEYS } from '@/lib/content/claude-features';
import { loadAllGuides } from '@/lib/content/guides';
import { THAI_SKILLS } from '@/lib/content/thai-skills';
import { caseHref, loadJobs } from '@/lib/content/use-cases';
import { collectionLd, faqLd } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/page-metadata';

const PATH = '/claude';
const NEXT_GUIDES = ['how-to-use-claude', 'claude', 'claude-price', 'claude-design', 'claude-in-chrome', 'claude-skill'];

async function load() {
  const jobs = await loadJobs();
  const total = jobs.reduce((n, j) => n + j.cases.length, 0);
  return {
    jobs, total,
    title: `Claude ทำอะไรได้บ้าง รวม ${total} use case พร้อม prompt`,
    description: `รวม ${total} งานที่ให้ Claude ทำแทนได้ แยก ${jobs.length} สายงาน ตั้งแต่ Excel สไลด์ บัญชี HR ร้านค้า ถึงทำเว็บ มี prompt ภาษาไทยให้ก๊อป และบอกว่างานไหนใช้ฟรีได้`,
  };
}

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = await load();
  return pageMetadata({ title, description, path: PATH, tag: 'ใช้ Claude ทำงาน' });
}

const FAQ = [
  {
    q: 'Claude ทำอะไรได้บ้าง',
    a: 'ตอบคำถาม เขียนและแก้เอกสาร ทำไฟล์ Excel, Word, สไลด์ และงานออกแบบ อ่านไฟล์ยาว เขียนโปรแกรม ค้นข้อมูล และรับงานหลายขั้นไปทำเองหรือทำซ้ำตามเวลา สร้างภาพถ่ายกับวิดีโอเหมือนจริงไม่ได้',
  },
  {
    q: 'ใช้ Claude ฟรีทำงานอะไรได้บ้าง',
    a: 'แชต ค้นเว็บ สร้างไฟล์ และทำเอกสาร สไลด์ ตาราง กับงานออกแบบได้ภายในโควตา ส่วนการตั้งเวลาให้ทำเอง Claude Code, Claude in Chrome และส่วนเสริมใน Microsoft 365 ต้องมี Pro ขึ้นไป',
  },
  {
    q: 'Claude เหมาะกับงานแบบไหนที่สุด',
    a: 'งานที่มีเอกสารให้อ่านและมีชิ้นงานให้ส่ง เช่น รายงาน สัญญา ตาราง หรือโค้ด เพราะคุณตรวจผลเทียบกับต้นฉบับได้ งานที่ต้องใช้รูปถ่ายหรือวิดีโอควรใช้ตัวอื่น',
  },
  {
    q: 'ใช้ prompt ในหน้านี้กับ ChatGPT หรือ Gemini ได้ไหม',
    a: 'ได้เกือบทุกข้อที่เป็นการพิมพ์คุยหรือแนบไฟล์ ข้อที่ระบุชื่อเครื่องมือของ Claude เช่น Claude Sheets หรือการตั้งเวลา ต้องปรับตามสิ่งที่ตัวนั้นมี',
  },
  {
    q: 'ใส่ข้อมูลบริษัทใน Claude ปลอดภัยไหม',
    a: 'บัญชีส่วนตัวควรปิดการนำแชตไปฝึกโมเดลก่อน และลบข้อมูลส่วนบุคคลออกจากไฟล์ ข้อมูลของบริษัทควรใช้ในแพ็กเกจ Team หรือ Enterprise ที่ไม่นำข้อมูลไปฝึกเป็นค่าเริ่มต้น และถามฝ่ายไอทีก่อน',
  },
];

const SOURCES = [
  { title: 'Plans & Pricing (Claude)', url: 'https://claude.com/pricing' },
  { title: 'Create and edit files with Claude (Claude Help Center)', url: 'https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude' },
  { title: 'Claude Cowork and chat are one Claude (Claude Help Center)', url: 'https://support.claude.com/en/articles/16761823-claude-cowork-and-chat-are-one-claude' },
];

export default async function ClaudeUseCases() {
  const [{ jobs, total, title, description }, guides] = await Promise.all([load(), loadAllGuides()]);
  const next = NEXT_GUIDES.map(s => guides.find(g => g.slug === s)).filter(g => g !== undefined);

  return (
    <div className="shell">
      <JsonLd
        data={[
          collectionLd({ name: title, description, path: PATH, items: jobs.flatMap(j => j.cases.map(c => ({ name: c.title, path: caseHref(j, c) }))) }),
          faqLd(FAQ.map(f => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <PageHead title="Claude ทำอะไรได้บ้าง">
        {total} งานจริงใน {jobs.length} สายงาน ทุกข้อมี prompt ภาษาไทยให้ก๊อป บอกว่าจะได้อะไรออกมา ใช้ฟรีได้ไหม และต้องตรวจตรงไหนก่อนเอาไปใช้
      </PageHead>

      <JobPosters jobs={jobs} extra={{ href: '/skills/thai', title: 'แจก Skill ไทย', note: `${THAI_SKILLS.length} ตัว ฟรี` }} />

      <div className="mt-14 md:mt-16">
        <UseCaseBrowser
          jobs={jobs.map(j => ({
            slug: j.slug, name: j.name, who: j.who,
            cases: j.cases.map(({ id, title: t, result, feature }) => ({ id, title: t, result, feature })),
          }))}
        />
      </div>

      <div className="max-w-[820px]">
        <section className="mt-16">
          <h2 className="text-[24px] font-bold text-fg md:text-[28px]">ส่วนไหนของ Claude ทำอะไร</h2>
          <dl className="mt-4 rounded-[18px] bg-card px-5 py-2 md:px-6">
            {FEATURE_KEYS.map(k => (
              <div key={k} className="grid gap-x-6 gap-y-1 border-b border-line py-3 last:border-0 sm:grid-cols-[200px_1fr]">
                <dt className="text-[15px] leading-[1.65] font-semibold text-fg">
                  {FEATURES[k].label}
                  <span className={`ml-2 text-[13px] font-medium ${FEATURES[k].plan === 'free' ? 'text-accent' : 'text-fg-3'}`}>{FEATURES[k].plan === 'free' ? 'ฟรี' : 'Pro'}</span>
                </dt>
                <dd className="text-[15px] leading-[1.65] text-fg-2">{FEATURES[k].what}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[14px] leading-[1.7] text-fg-3">
            แบบฟรีมีโควตาจำกัด ดูว่าแต่ละแพ็กเกจได้เท่าไรใน <Link href="/guide/claude-price">ราคา Claude</Link>
          </p>
        </section>
        <Faq items={FAQ} />
        <Sources items={SOURCES} />
      </div>

      {next.length > 0 && (
        <section className="mt-16 md:mt-20">
          <SectionHead title="อ่านต่อเรื่อง Claude" href="/guide" linkLabel="คู่มือทั้งหมด" />
          <GuideGrid guides={next} />
        </section>
      )}
    </div>
  );
}

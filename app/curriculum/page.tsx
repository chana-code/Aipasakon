import Link from 'next/link';
import { loadAllChapters } from '@/lib/content/chapters';
import { CORE_LEVELS, LEVEL_META } from '@/lib/content/levels';
import { PageHead } from '@/components/chrome/PageHead';
import { ChapterRows } from '@/components/portal/ChapterRows';
import { LevelPosters } from '@/components/portal/LevelPosters';
import { pageMetadata } from '@/lib/seo/page-metadata';
import { JsonLd } from '@/components/seo/JsonLd';
import { courseLd, faqLd } from '@/lib/seo/jsonld';

const CURRICULUM_DESC =
  'เรียน AI ฟรีเป็นภาษาไทย ห้าระดับ ตั้งแต่ AI คืออะไร ใช้ ChatGPT และ Claude ให้ได้งาน ไปจนถึงสร้างแอปของตัวเอง ไม่ต้องมีพื้นฐานเขียนโปรแกรม';

const FAQ = [
  {
    question: 'เรียน AI ที่นี่ฟรีไหม',
    answer: 'ฟรี บทเรียนทั้งห้าระดับเปิดอ่านได้ทันทีโดยไม่ต้องสมัครสมาชิก สมัครไว้ช่วยเก็บบทที่อ่านแล้วกับบทที่คั่นไว้เท่านั้น',
  },
  {
    question: 'ไม่มีพื้นฐานคอมหรือเขียนโปรแกรมไม่เป็น เรียนได้ไหม',
    answer: 'ได้ บทเรียนเขียนให้คนทำงานทั่วไป ระดับ 1 ถึง 3 ไม่มีการเขียนโค้ด ส่วนระดับ 5 สอนสร้างแอปด้วยการสั่ง AI แล้วอธิบายศัพท์ช่างทุกคำที่ต้องเจอ',
  },
  {
    question: 'ควรเริ่มเรียน AI จากตรงไหน',
    answer: 'ถ้ายังไม่เข้าใจว่า AI ทำงานยังไง เริ่มที่ระดับ 1 แล้วอ่านเรียงไป ถ้าใช้อยู่แล้วแต่ได้งานไม่ตรงใจ ข้ามไประดับ 3 ได้เลย ถ้าอยากสร้างเว็บหรือแอปของตัวเอง ไประดับ 5',
  },
  {
    question: 'เรียนจบแล้วได้ใบประกาศไหม',
    answer: 'ไม่มี ที่นี่เป็นบทเรียนให้อ่านด้วยตัวเอง ถ้าต้องการใบประกาศ คอร์สฟรีของหน่วยงานรัฐและมหาวิทยาลัยหลายแห่งมีให้',
  },
];

export const metadata = pageMetadata({ title: 'เรียน AI ฟรี ภาษาไทย ตั้งแต่ศูนย์จนสร้างแอปได้', description: CURRICULUM_DESC, path: '/curriculum' });

export default async function CurriculumPage() {
  const chapters = await loadAllChapters();
  const byLevel = CORE_LEVELS.map(level => ({ level, items: chapters.filter(c => c.level === level) }));

  return (
    <div className="shell">
      <JsonLd data={[courseLd({ name: 'หลักสูตร AI ภาษาคน', description: CURRICULUM_DESC, path: '/curriculum' }), faqLd(FAQ)]} />
      <PageHead title="บทเรียน AI">
        เริ่มจากยังไม่รู้อะไรเลย จนใช้งานได้จริงในงานและธุรกิจ อ่านเรียงตามลำดับ หรือกระโดดไปบทที่อยากรู้ก่อนก็ได้
      </PageHead>

      <h2 className="sr-only">ห้าระดับ</h2>
      <LevelPosters counts={Object.fromEntries(byLevel.map(g => [g.level, g.items.length]))} />

      <div className="mt-16 flex flex-col gap-14 md:mt-20 md:gap-16">
        {byLevel.map(({ level, items }) => {
          const meta = LEVEL_META[level];
          return (
            <section key={level} id={level} className="grid gap-5 lg:grid-cols-[280px_1fr] lg:gap-10">
              <div className="h-fit lg:sticky lg:top-[96px]">
                <p className="text-[15px] font-semibold" style={{ color: meta.color }}>ระดับ {meta.order}</p>
                <h2 className="text-[24px] leading-[1.35] font-bold text-fg md:text-[28px]">{meta.label_th}</h2>
                <p className="mt-1.5 text-[15px] leading-[1.7] text-fg-2">{meta.tagline_th}</p>
              </div>
              <ChapterRows chapters={items} color={meta.color} />
            </section>
          );
        })}
      </div>
      <section className="mt-16 max-w-[740px] md:mt-20">
        <h2 className="text-[24px] font-bold text-fg md:text-[28px]">คำถามที่พบบ่อย</h2>
        <div className="mt-3 divide-y divide-line">
          {FAQ.map(f => (
            <div key={f.question} className="py-5">
              <h3 className="text-[18px] leading-[1.5] font-semibold text-fg">{f.question}</h3>
              <p className="mt-1.5 text-[16px] leading-[1.8] text-fg-2">{f.answer}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[16px] leading-[1.8] text-fg-2">
          อยากเทียบกับที่อื่นก่อน ดู <Link href="/guide/learn-ai-free">คอร์สเรียน AI ฟรีภาษาไทย</Link>
        </p>
      </section>
    </div>
  );
}

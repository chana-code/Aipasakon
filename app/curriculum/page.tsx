import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { loadAllChapters, readMinutes, type Chapter } from '@/lib/content/chapters';
import { aboutHours, LEVEL_GUIDE } from '@/lib/content/lesson-cards';
import { CORE_LEVELS, LEVEL_META, type Level } from '@/lib/content/levels';
import { LessonCards } from '@/components/portal/LessonCards';
import { LEVEL_ART } from '@/components/portal/LevelPosters';
import { LevelStairs } from '@/components/portal/LevelStairs';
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

/** What one level gives you, where to begin, and its lessons. */
function LevelPanel({ level, chapters }: { level: Level; chapters: Chapter[] }) {
  const meta = LEVEL_META[level];
  const first = chapters[0];
  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr] lg:gap-12">
      <div className="h-fit lg:sticky lg:top-[96px]">
        <p className="text-[24px] leading-[1.35] font-bold text-fg max-lg:sr-only md:text-[28px]">{meta.label_th}</p>
        <p className="text-[16px] leading-[1.75] text-fg-2 lg:mt-1.5">{meta.tagline_th}</p>
        <p className="mt-2 text-[14px] text-fg-3">{chapters.length} บท อ่านทั้งหมด{aboutHours(chapters.reduce((sum, c) => sum + readMinutes(c), 0))}</p>
        <p className="mt-5 text-[15px] font-semibold text-fg">อ่านจบระดับนี้แล้ว คุณจะ</p>
        <ul className="mt-2 space-y-2">
          {LEVEL_GUIDE[level]!.after.map(line => (
            <li key={line} className="grid grid-cols-[20px_1fr] gap-2 text-[15px] leading-[1.65] text-fg-2">
              <Check size={18} strokeWidth={3} aria-hidden className="mt-[3px]" style={{ color: meta.color }} />
              {line}
            </li>
          ))}
        </ul>
        {first && (
          <Link
            href={`/${level}/${first.slug}`}
            className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[15px] font-semibold text-ink no-underline transition-opacity hover:opacity-85"
            style={{ background: meta.color }}
          >
            เริ่มบทที่ 1
            <ArrowRight size={18} aria-hidden />
          </Link>
        )}
      </div>
      <LessonCards level={level} chapters={chapters} />
    </div>
  );
}

export default async function CurriculumPage() {
  const all = await loadAllChapters();
  const steps = CORE_LEVELS.map(level => {
    const meta = LEVEL_META[level];
    const chapters = all.filter(c => c.level === level);
    return {
      id: level,
      order: meta.order,
      label: meta.label_th,
      voice: LEVEL_GUIDE[level]!.voice,
      meta: `${chapters.length} บท`,
      color: meta.color,
      art: `/art/${LEVEL_ART[level] ?? 'sprout-book'}.webp`,
      panel: <LevelPanel level={level} chapters={chapters} />,
    };
  });

  return (
    <div className="shell pt-6 md:pt-10">
      <JsonLd data={[courseLd({ name: 'หลักสูตร AI ภาษาคน', description: CURRICULUM_DESC, path: '/curriculum' }), faqLd(FAQ)]} />
      <LevelStairs steps={steps}>
        <h1 className="text-[30px] leading-[1.35] font-bold text-fg md:text-[40px]">บทเรียน AI</h1>
        <p className="mt-1.5 max-w-[440px] text-[16px] leading-[1.75] text-fg-2 md:text-[17px]">
          ตอนนี้คุณอยู่ขั้นไหน เลือกขั้นที่ตรงกับตัวเอง แล้วเริ่มจากตรงนั้นได้เลย อ่านฟรีทุกบท
        </p>
      </LevelStairs>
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

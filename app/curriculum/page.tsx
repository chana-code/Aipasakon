import { loadAllChapters } from '@/lib/content/chapters';
import { CORE_LEVELS, LEVEL_META } from '@/lib/content/levels';
import { PageHead } from '@/components/chrome/PageHead';
import { ChapterRows } from '@/components/portal/ChapterRows';
import { LevelPosters } from '@/components/portal/LevelPosters';
import { pageMetadata } from '@/lib/seo/page-metadata';
import { JsonLd } from '@/components/seo/JsonLd';
import { courseLd } from '@/lib/seo/jsonld';

const CURRICULUM_DESC =
  'เส้นทางเรียน AI เป็นภาษาคน ตั้งแต่ยังไม่รู้อะไรเลย จนใช้งานได้จริงในงานและธุรกิจ ออกแบบมาให้เข้าใจง่ายแต่ลึกซึ้ง พร้อมการประยุกต์ใช้ทันที';

export const metadata = pageMetadata({ title: 'บทเรียน AI', description: CURRICULUM_DESC, path: '/curriculum' });

export default async function CurriculumPage() {
  const chapters = await loadAllChapters();
  const byLevel = CORE_LEVELS.map(level => ({ level, items: chapters.filter(c => c.level === level) }));

  return (
    <div className="shell">
      <JsonLd data={courseLd({ name: 'หลักสูตร AI ภาษาคน', description: CURRICULUM_DESC, path: '/curriculum' })} />
      <PageHead title="บทเรียน AI">
        เริ่มจากยังไม่รู้อะไรเลย จนใช้งานได้จริงในงานและธุรกิจ อ่านเรียงตามลำดับ หรือกระโดดไปบทที่อยากรู้ก่อนก็ได้
      </PageHead>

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
    </div>
  );
}

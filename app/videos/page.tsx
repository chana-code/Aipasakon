import Link from 'next/link';
import { Play } from 'lucide-react';
import { loadAllVideos } from '@/lib/content/videos';
import { CORE_LEVELS, LEVEL_META } from '@/lib/content/levels';
import { PageHead } from '@/components/chrome/PageHead';
import { SectionHead } from '@/components/news/SectionHead';
import { pageMetadata } from '@/lib/seo/page-metadata';

const VIDEOS_DESC = 'คลิปสั้นที่อธิบายแนวคิด AI ให้เห็นภาพ จัดเรียงตามระดับของบทเรียน';

export const metadata = {
  ...pageMetadata({ title: 'วิดีโอสอน AI', description: VIDEOS_DESC, path: '/videos', tag: 'วิดีโอ' }),
  // The only clip is still a stand-in. Remove this and the same line in videos/[slug] once real clips are up.
  robots: { index: false },
};

export default async function VideosIndex() {
  const videos = await loadAllVideos();

  return (
    <div className="shell">
      <PageHead title="วิดีโอ">{VIDEOS_DESC}</PageHead>
      <div className="flex flex-col gap-14">
        {CORE_LEVELS.map(level => {
          const items = videos.filter(v => v.level === level);
          if (items.length === 0) return null;
          const meta = LEVEL_META[level];
          return (
            <section key={level}>
              <SectionHead title={meta.label_th} href={`/${level}`} linkLabel="ไปที่บทเรียน" />
              <div className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
                {items.map(v => (
                  <Link key={v.slug} href={`/videos/${v.slug}`} className="group block no-underline">
                    <div className="flex aspect-video items-center justify-center rounded-[18px]" style={{ background: meta.color }}>
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-ink text-white transition-colors group-hover:bg-white group-hover:text-ink">
                        <Play size={26} fill="currentColor" aria-hidden />
                      </span>
                    </div>
                    <h3 className="mt-3.5 text-[17px] leading-[1.5] font-semibold text-fg transition-colors group-hover:text-accent">{v.title}</h3>
                    {v.description && <p className="mt-1 text-[14px] leading-[1.65] text-fg-2">{v.description}</p>}
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
        {videos.length === 0 && <p className="text-fg-3">ยังไม่มีวิดีโอ</p>}
      </div>
    </div>
  );
}

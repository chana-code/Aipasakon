import { loadAllVideos } from '@/lib/content/videos';
import { PageHead } from '@/components/chrome/PageHead';
import { SectionHead } from '@/components/news/SectionHead';
import { Shelf } from '@/components/news/Shelf';
import { LeadVideo, ShortCard, SubscribeButton, VideoCard } from '@/components/video/VideoCards';
import { pageMetadata } from '@/lib/seo/page-metadata';

const VIDEOS_DESC = 'ทุกคลิปจากช่อง YouTube ภาษาคน เรื่อง AI และเรื่องใหญ่ของโลก เล่าให้เข้าใจง่าย';

export const metadata = pageMetadata({ title: 'วิดีโอ เรื่อง AI เล่าเป็นภาษาคน', description: VIDEOS_DESC, path: '/videos', tag: 'วิดีโอ' });

// New uploads appear on their own: the list is read again from the channel every hour.
export const revalidate = 3600;

export default async function VideosIndex() {
  const videos = await loadAllVideos();
  const [lead, ...films] = videos.filter(v => v.kind === 'film');
  const shorts = videos.filter(v => v.kind === 'short');

  return (
    <div className="shell">
      <PageHead title="วิดีโอ">{VIDEOS_DESC}</PageHead>
      <div className="-mt-3 mb-10 md:-mt-4"><SubscribeButton /></div>
      <div className="flex flex-col gap-16">
        {lead && (
          <section>
            <SectionHead title="คลิปเต็ม" />
            <LeadVideo video={lead} />
            {films.length > 0 && (
              <div className="mt-9 grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
                {films.map(v => <VideoCard key={v.id} video={v} />)}
              </div>
            )}
          </section>
        )}
        {shorts.length > 0 && (
          <section>
            <SectionHead title="คลิปสั้น" note="ดูจบในไม่กี่นาที" />
            <Shelf label="คลิปสั้น">
              {shorts.map(v => <ShortCard key={v.id} video={v} />)}
            </Shelf>
          </section>
        )}
      </div>
    </div>
  );
}

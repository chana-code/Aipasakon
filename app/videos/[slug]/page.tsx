import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { formatPostDate, loadAllPosts } from '@/lib/content/blog';
import { loadAllVideos, readDescription, videoHref } from '@/lib/content/videos';
import { Crumbs } from '@/components/chrome/Crumbs';
import { RowCard } from '@/components/news/PostCards';
import { SectionHead } from '@/components/news/SectionHead';
import { SubscribeButton, VideoCard } from '@/components/video/VideoCards';
import { VideoPlayer } from '@/components/video/VideoPlayer';
import { metaDescription } from '@/lib/seo/site';
import { JsonLd } from '@/components/seo/JsonLd';
import { videoLd, breadcrumbLd } from '@/lib/seo/jsonld';

// A clip uploaded after the last deploy gets its page on the first visit.
export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await loadAllVideos()).map(v => ({ slug: v.id }));
}

const find = async (slug: string) => {
  const videos = await loadAllVideos();
  return { videos, video: videos.find(v => v.id === slug) };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { video } = await find((await params).slug);
  if (!video) return {};
  const description = metaDescription(readDescription(video).intro || video.title);
  const path = videoHref(video);
  const image = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
  return {
    title: { absolute: video.title },
    description,
    alternates: { canonical: path },
    // A Short is one line of text and a player. The full clip is the page worth finding.
    ...(video.kind === 'short' ? { robots: { index: false } } : {}),
    openGraph: { type: 'video.other', url: path, title: video.title, description, images: [{ url: image, alt: video.title }] },
    twitter: { card: 'summary_large_image', title: video.title, description, images: [image] },
  };
}

/** Plain text with its web addresses made clickable. */
function Linked({ text }: { text: string }) {
  return text.split(/(https?:\/\/[^\s)]+)/).map((part, i) =>
    i % 2 ? (
      <a key={i} href={part} target="_blank" rel="noopener nofollow" className="break-all text-accent underline-offset-4 hover:underline">
        {part.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]}
      </a>
    ) : part,
  );
}

export default async function VideoPage({ params }: Props) {
  const { videos, video } = await find((await params).slug);
  if (!video) notFound();

  const { intro, chapters, notes } = readDescription(video);
  const posts = (await loadAllPosts()).filter(p => video.posts.includes(p.slug));
  const more = videos.filter(v => v.id !== video.id && v.kind === 'film').slice(0, 3);

  return (
    <div className="shell pt-6 md:pt-8">
      <JsonLd
        data={[
          videoLd({
            title: video.title,
            description: intro,
            path: videoHref(video),
            youtubeId: video.id,
            uploadDate: video.published,
            seconds: video.seconds,
          }),
          breadcrumbLd([{ name: 'วิดีโอ', path: '/videos' }, { name: video.title, path: videoHref(video) }]),
        ]}
      />
      <article className="mx-auto max-w-[900px]">
        <div className="mb-5"><Crumbs items={[{ label: 'วิดีโอ', href: '/videos' }]} /></div>
        <h1 className="text-[26px] leading-[1.45] font-bold text-fg md:text-[38px] md:leading-[1.38]">{video.title}</h1>
        <p className="mt-3 mb-6 text-[15px] text-fg-3">
          <time dateTime={video.published} className="tabular-nums">{formatPostDate(video.published.slice(0, 10))}</time>
        </p>
        <VideoPlayer id={video.id} title={video.title} kind={video.kind} chapters={chapters} />
        {intro && <p className="mt-8 max-w-[740px] text-[17px] leading-[1.85] whitespace-pre-line text-fg-2">{intro}</p>}
        <div className="mt-8"><SubscribeButton /></div>
        {posts.length > 0 && (
          <section className="mt-12">
            <SectionHead title="อ่านเรื่องนี้ต่อ" />
            <div className="flex flex-col gap-5">{posts.map(p => <RowCard key={p.slug} post={p} />)}</div>
          </section>
        )}
        {notes && (
          <details className="mt-10 rounded-[18px] bg-card p-5 md:p-6">
            <summary className="cursor-pointer text-[17px] font-semibold text-fg">ที่มาและหมายเหตุ</summary>
            <p className="mt-4 text-[15px] leading-[1.85] whitespace-pre-line text-fg-2"><Linked text={notes} /></p>
          </details>
        )}
      </article>

      {more.length > 0 && (
        <section data-pagefind-ignore className="mt-16 md:mt-20">
          <SectionHead title="คลิปอื่น" href="/videos" />
          <div className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">{more.map(v => <VideoCard key={v.id} video={v} />)}</div>
        </section>
      )}
    </div>
  );
}

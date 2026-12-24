import Link from 'next/link';
import { Play } from 'lucide-react';
import { formatPostDate } from '@/lib/content/blog';
import type { Video } from '@/lib/content/schemas';
import { SUBSCRIBE_URL, formatLength, readDescription, videoHref } from '@/lib/content/videos';
import { VideoThumb } from './VideoThumb';

function Cover({ video, className = '' }: { video: Video; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-sunk ${className}`}>
      <VideoThumb id={video.id} kind={video.kind} />
      {/* One small badge in the corner YouTube keeps free, so it never covers the words on a cover. */}
      <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-[13px] leading-[1.6] font-semibold text-white tabular-nums transition-colors group-hover:bg-accent group-hover:text-on-accent">
        <Play size={12} fill="currentColor" aria-hidden />
        {video.seconds ? <><span className="sr-only">ความยาว </span>{formatLength(video.seconds)}</> : 'ดูคลิป'}
      </span>
    </div>
  );
}

const day = (v: Video) => <time dateTime={v.published} className="text-[13px] text-fg-3 tabular-nums">{formatPostDate(v.published.slice(0, 10))}</time>;

/** The newest clip, with the start of its story beside it. */
export function LeadVideo({ video }: { video: Video }) {
  return (
    <Link href={videoHref(video)} className="on-paper group grid gap-2 rounded-[20px] p-2.5 no-underline lg:grid-cols-[1.35fr_1fr] lg:gap-5">
      <Cover video={video} className="rounded-[13px]" />
      <div className="flex flex-col justify-center px-2.5 pt-3 pb-3 lg:py-4 lg:pr-5">
        <h3 className="text-[19px] leading-[1.45] font-bold text-fg underline-offset-4 group-hover:underline md:text-[24px]">{video.title}</h3>
        <p className="mt-2 line-clamp-4 text-[15px] leading-[1.7] text-fg-2">{readDescription(video).intro}</p>
        <p className="mt-3">{day(video)}</p>
      </div>
    </Link>
  );
}

export function VideoCard({ video }: { video: Video }) {
  return (
    <Link href={videoHref(video)} className="group block no-underline">
      <Cover video={video} className="rounded-[18px]" />
      <h3 className="mt-3.5 text-[17px] leading-[1.5] font-semibold text-fg transition-colors group-hover:text-accent">{video.title}</h3>
      <p className="mt-1">{day(video)}</p>
    </Link>
  );
}

/** Upright card for the Shorts shelf. */
export function ShortCard({ video }: { video: Video }) {
  return (
    <Link href={videoHref(video)} className="group block w-[176px] no-underline sm:w-[212px]">
      <Cover video={video} className="rounded-[18px]" />
      <h3 className="mt-3 line-clamp-3 text-[15px] leading-[1.5] font-semibold text-fg transition-colors group-hover:text-accent">{video.title}</h3>
    </Link>
  );
}

export function SubscribeButton({ className = '' }: { className?: string }) {
  return (
    <a
      href={SUBSCRIBE_URL}
      target="_blank"
      rel="noopener"
      className={`inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[15px] font-semibold text-on-accent no-underline transition-colors hover:bg-accent-hover ${className}`}
    >
      <Play size={16} fill="currentColor" aria-hidden />
      กดติดตามช่อง ภาษาคน
    </a>
  );
}

/** Inside a news story: the clip that tells it. */
export function PostVideo({ video }: { video: Video }) {
  return (
    <section data-pagefind-ignore className="mt-10 max-w-[740px]">
      <h2 className="mb-3 text-[18px] font-bold text-fg">ดูเรื่องนี้เป็นคลิป</h2>
      <Link href={videoHref(video)} className="group grid items-center gap-4 rounded-[18px] bg-card p-2.5 no-underline transition-colors hover:bg-sunk sm:grid-cols-[260px_1fr]">
        <Cover video={video} className="rounded-[11px]" />
        <span className="px-1.5 pb-2 text-[16px] leading-[1.5] font-semibold text-fg sm:pb-0">{video.title}</span>
      </Link>
    </section>
  );
}

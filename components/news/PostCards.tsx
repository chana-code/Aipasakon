import Link from 'next/link';
import type { BlogPost } from '@/lib/content/blog';
import { formatPostDate } from '@/lib/content/blog';
import { postLabel } from '@/lib/content/topics';
import { PostCover } from './Cover';

/** Category and date. Shared by every card so the two always read the same way. */
export function PostMeta({ post, className = '' }: { post: BlogPost; className?: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-2.5 text-[13px] leading-[1.5] ${className}`}>
      <span className="font-semibold text-accent">{postLabel(post)}</span>
      <time dateTime={post.date} className="text-fg-3 tabular-nums">{formatPostDate(post.date)}</time>
    </p>
  );
}

/** The big white card that opens a section. */
export function LeadCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="on-paper group flex h-full flex-col rounded-[20px] p-2.5 no-underline"
    >
      <PostCover post={post} className="rounded-[13px]" />
      <div className="flex flex-1 flex-col px-2.5 pt-4 pb-3">
        <PostMeta post={post} />
        <h3 className="mt-1.5 text-[19px] leading-[1.45] font-bold text-fg underline-offset-4 group-hover:underline md:text-[22px]">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-[15px] leading-[1.7] text-fg-2">{post.summary}</p>
      </div>
    </Link>
  );
}

/** Cover on the left, words on the right, straight on the page background. */
export function RowCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group grid grid-cols-[132px_1fr] items-start gap-3.5 no-underline sm:grid-cols-[236px_1fr] sm:gap-5">
      <PostCover post={post} className="rounded-[10px] sm:rounded-[14px]" />
      <div className="min-w-0">
        <PostMeta post={post} />
        <h3 className="mt-1 line-clamp-3 text-[15px] leading-[1.5] font-semibold text-fg transition-colors group-hover:text-accent sm:line-clamp-2 sm:text-[17px]">
          {post.title}
        </h3>
        <p className="mt-1.5 hidden text-[14px] leading-[1.65] text-fg-2 sm:line-clamp-2">{post.summary}</p>
      </div>
    </Link>
  );
}

/** Same reading order as RowCard, on a raised tile. For the two-column index grid. */
export function TileCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group grid grid-cols-[132px_1fr] items-start gap-3.5 rounded-[18px] bg-card p-2.5 no-underline transition-colors hover:bg-sunk sm:grid-cols-[190px_1fr] sm:gap-4"
    >
      <PostCover post={post} className="rounded-[10px]" />
      <div className="min-w-0 pt-0.5 pr-1.5">
        <PostMeta post={post} />
        <h3 className="mt-1 line-clamp-3 text-[15px] leading-[1.5] font-semibold text-fg sm:text-[16px]">{post.title}</h3>
      </div>
    </Link>
  );
}

/** Upright white card for sideways shelves. */
export function ShelfCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="on-paper group flex w-[262px] flex-col rounded-[18px] p-2.5 no-underline sm:w-[284px]"
    >
      <PostCover post={post} className="rounded-[11px]" />
      <div className="flex flex-1 flex-col px-2 pt-3.5 pb-2">
        <PostMeta post={post} />
        <h3 className="mt-1.5 line-clamp-3 text-[16px] leading-[1.5] font-semibold text-fg underline-offset-4 group-hover:underline">
          {post.title}
        </h3>
      </div>
    </Link>
  );
}

/** The site's signature news block: one lead story, three beside it. */
export function LeadAndRows({ posts }: { posts: BlogPost[] }) {
  const [lead, ...rest] = posts;
  if (!lead) return null;
  return (
    <div className="grid gap-7 lg:grid-cols-2 lg:gap-8">
      <LeadCard post={lead} />
      <div className="flex flex-col justify-between gap-5 lg:gap-6 lg:py-1.5">
        {rest.slice(0, 3).map(p => <RowCard key={p.slug} post={p} />)}
      </div>
    </div>
  );
}

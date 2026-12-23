import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { BlogPost } from '@/lib/content/blog';
import { LeadAndRows, TileCard } from './PostCards';

export const PAGE_SIZE = 24;
const FEATURED = 4;

export function pageCount(total: number): number {
  return Math.max(1, Math.ceil(total / PAGE_SIZE));
}

/** Page numbers to show: first, last, and the current one with its neighbours. 0 marks a gap. */
export function pageWindow(page: number, pages: number): number[] {
  const keep = [1, page - 1, page, page + 1, pages].filter(n => n >= 1 && n <= pages);
  const sorted = [...new Set(keep)].sort((a, b) => a - b);
  return sorted.flatMap((n, i) => (i > 0 && n - sorted[i - 1]! > 1 ? [0, n] : [n]));
}

function Pagination({ page, pages, basePath }: { page: number; pages: number; basePath: string }) {
  if (pages < 2) return null;
  const href = (n: number) => (n === 1 ? basePath : `${basePath}/page/${n}`);
  const cell = 'flex h-11 min-w-11 items-center justify-center rounded-full px-3 text-[16px] font-semibold tabular-nums no-underline transition-colors';
  return (
    <nav aria-label="เลือกหน้า" className="mt-12 flex items-center justify-center gap-1.5">
      {page > 1 && (
        <Link href={href(page - 1)} aria-label="หน้าก่อน" className={`${cell} text-fg-2 hover:bg-card hover:text-fg`}>
          <ChevronLeft size={20} aria-hidden />
        </Link>
      )}
      {pageWindow(page, pages).map((n, i) =>
        n === 0 ? (
          <span key={`gap-${i}`} aria-hidden className="px-1 text-fg-3">…</span>
        ) : n === page ? (
          <span key={n} aria-current="page" className={`${cell} bg-card text-accent`}>{n}</span>
        ) : (
          <Link key={n} href={href(n)} aria-label={`หน้า ${n}`} className={`${cell} text-fg-2 hover:bg-card hover:text-fg`}>{n}</Link>
        ),
      )}
      {page < pages && (
        <Link href={href(page + 1)} aria-label="หน้าถัดไป" className={`${cell} bg-accent text-on-accent hover:bg-accent-hover`}>
          <ChevronRight size={20} aria-hidden />
        </Link>
      )}
    </nav>
  );
}

/** Every news index: a featured block on page one, then a two-column grid. */
export function PostListing({ posts, page, basePath }: { posts: BlogPost[]; page: number; basePath: string }) {
  const slice = posts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const featured = page === 1 ? slice.slice(0, FEATURED) : [];
  const rest = slice.slice(featured.length);
  return (
    <>
      <h2 className="sr-only">รายการข่าว</h2>
      {featured.length > 0 && <LeadAndRows posts={featured} />}
      {rest.length > 0 && (
        <div className={`grid gap-4 lg:grid-cols-2 lg:gap-5 ${featured.length ? 'mt-10 lg:mt-12' : ''}`}>
          {rest.map(p => <TileCard key={p.slug} post={p} />)}
        </div>
      )}
      <Pagination page={page} pages={pageCount(posts.length)} basePath={basePath} />
    </>
  );
}

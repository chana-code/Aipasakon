import Link from 'next/link';
import { ArrowRight, Lock } from 'lucide-react';
import type { Chapter } from '@/lib/content/chapters';
import { stripMarkdown } from '@/lib/seo/site';

/** Chapters of one level, numbered in reading order. Unfinished ones are listed but not linked. */
export function ChapterRows({ chapters, color }: { chapters: Chapter[]; color: string }) {
  if (chapters.length === 0) return <p className="text-fg-3">เร็ว ๆ นี้</p>;
  return (
    <ol className="space-y-2.5">
      {chapters.map((c, i) => {
        const ready = c.status === 'reviewed' || c.status === 'stable';
        const row = 'grid grid-cols-[40px_1fr_20px] items-start gap-3 rounded-[14px] bg-card px-4 py-4 md:grid-cols-[48px_1fr_20px] md:px-5';
        const body = (
          <>
            <span className="text-[24px] leading-[1.2] font-extrabold tabular-nums md:text-[28px]" style={{ color }}>{i + 1}</span>
            <span className="min-w-0">
              <span className="block text-[17px] leading-[1.5] font-semibold text-fg">{c.title}</span>
              {c.tldr && <span className="mt-0.5 line-clamp-2 text-[14px] leading-[1.65] text-fg-2">{stripMarkdown(c.tldr)}</span>}
              {!ready && <span className="mt-1 block text-[13px] text-fg-3">เร็ว ๆ นี้</span>}
            </span>
            {ready ? <ArrowRight size={19} aria-hidden className="mt-1 text-fg-3 transition-colors group-hover:text-accent" /> : <Lock size={17} aria-hidden className="mt-1 text-fg-3" />}
          </>
        );
        return (
          <li key={c.slug}>
            {ready ? (
              <Link href={`/${c.level}/${c.slug}`} className={`group no-underline transition-colors hover:bg-sunk ${row}`}>{body}</Link>
            ) : (
              <div className={`${row} opacity-70`}>{body}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

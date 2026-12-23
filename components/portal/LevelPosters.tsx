import Link from 'next/link';
import { CORE_LEVELS, LEVEL_META, type Level } from '@/lib/content/levels';

export const LEVEL_ART: Partial<Record<Level, string>> = {
  'what-is-ai': 'sprout-book',
  'products': 'sprout-windows',
  'pro-usage': 'sprout-mix',
  'in-practice': 'sprout-fix',
  'vibe-coding': 'ong-point',
};

/** The five levels as upright posters, in learning order. */
export function LevelPosters({ counts }: { counts: Partial<Record<Level, number>> }) {
  return (
    <ol className="shelf -mx-4 gap-4 px-4 scroll-px-4 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-5 lg:px-0">
      {CORE_LEVELS.map(level => {
        const meta = LEVEL_META[level];
        return (
          <li key={level} className="w-[218px] lg:w-auto">
            <Link
              href={`/${level}`}
              className="group flex h-full flex-col overflow-hidden rounded-[20px] text-ink no-underline"
              style={{ background: meta.color }}
            >
              <div className="px-5 pt-4">
                <span className="text-[44px] leading-[1.1] font-extrabold tabular-nums">{meta.order}</span>
                <h3 className="mt-1 text-[21px] leading-[1.4] font-bold underline-offset-4 group-hover:underline">{meta.label_th}</h3>
                <p className="mt-1.5 text-[14px] leading-[1.6]">{meta.tagline_th}</p>
              </div>
              <p className="mt-4 px-5 text-[14px] font-semibold">{counts[level] ?? 0} บท</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/art/${LEVEL_ART[level] ?? 'sprout-book'}.webp`}
                alt=""
                loading="lazy"
                className="mt-auto h-[168px] w-full object-contain object-bottom px-4 pt-2 pb-4"
              />
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

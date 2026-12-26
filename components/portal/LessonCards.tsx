import Link from 'next/link';
import { Clock, Play } from 'lucide-react';
import { readMinutes, type Chapter } from '@/lib/content/chapters';
import { artSrc } from '@/lib/content/cover';
import { LESSON_CARDS, stagesOf } from '@/lib/content/lesson-cards';
import { LEVEL_META, type Level } from '@/lib/content/levels';
import { labsForChapter } from '@/lib/lab/registry';
import { LEVEL_ART } from './LevelPosters';

/** Browsers break Thai lines from a dictionary, which puts ๆ at the start of a line and splits แชตบอต. */
const keepWords = (text: string) => text.replaceAll(' ๆ', '\u00A0ๆ').replaceAll('แชตบอต', 'แชตบอ\u2060ต');

/** One lesson: a small poster in the level's color, the title, and one sentence in plain words. */
function LessonCard({ chapter, number, heading: Heading }: { chapter: Chapter; number: number; heading: 'h3' | 'h4' }) {
  const card = LESSON_CARDS[`${chapter.level}/${chapter.slug}`];
  const ready = chapter.status === 'reviewed' || chapter.status === 'stable';
  const layout = 'grid grid-cols-[104px_1fr] items-start gap-x-4 md:block';
  const body = (
    <>
      <div
        className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[16px] md:aspect-[3/2] md:rounded-[18px]"
        style={{ background: LEVEL_META[chapter.level].color }}
      >
        <span className="absolute top-1.5 left-2.5 text-[20px] leading-[1.3] font-extrabold tabular-nums text-ink md:top-2.5 md:left-4 md:text-[28px]">{number}</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={artSrc(card?.art ?? LEVEL_ART[chapter.level] ?? 'sprout-book')}
          alt=""
          loading="lazy"
          className="h-[66%] w-[66%] translate-x-[8%] translate-y-[8%] object-contain md:h-[78%] md:w-[62%] md:translate-x-[6%] md:translate-y-0"
        />
      </div>
      <div className="min-w-0 md:mt-3.5">
        <Heading className="text-[16px] leading-[1.5] font-semibold text-fg transition-colors group-hover:text-accent md:text-[17px]">{keepWords(chapter.title)}</Heading>
        {card && <p className="mt-1 text-[14px] leading-[1.65] text-fg-2 md:text-[15px]">{card.hook}</p>}
        <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-fg-3">
          {ready
            ? <span className="inline-flex items-center gap-1.5"><Clock size={14} aria-hidden />{readMinutes(chapter)} นาที</span>
            : <span>เร็ว ๆ นี้</span>}
          {labsForChapter(chapter.slug).length > 0 && (
            <span className="inline-flex items-center gap-1.5 font-semibold text-accent"><Play size={13} fill="currentColor" aria-hidden />มีของให้ลองเล่น</span>
          )}
        </p>
      </div>
    </>
  );
  return ready
    ? <Link href={`/${chapter.level}/${chapter.slug}`} className={`group no-underline ${layout}`}>{body}</Link>
    : <div className={`${layout} opacity-70`}>{body}</div>;
}

/** Every lesson of one level in reading order. Long levels are split into named stages. */
export function LessonCards({ level, chapters }: { level: Level; chapters: Chapter[] }) {
  if (chapters.length === 0) return <p className="text-fg-3">เร็ว ๆ นี้</p>;
  return (
    <div className="flex flex-col gap-10 md:gap-12">
      {stagesOf(level, chapters).map(stage => (
        <section key={stage.lessons[0]!.chapter.slug}>
          {stage.title && (
            <h3 className="mb-4 text-[19px] leading-[1.4] font-bold md:mb-5 md:text-[21px]" style={{ color: LEVEL_META[level].color }}>{stage.title}</h3>
          )}
          <ol start={stage.lessons[0]!.number} className="grid gap-x-5 gap-y-6 md:grid-cols-3 md:gap-y-9">
            {stage.lessons.map(l => <li key={l.chapter.slug}><LessonCard {...l} heading={stage.title ? 'h4' : 'h3'} /></li>)}
          </ol>
        </section>
      ))}
    </div>
  );
}

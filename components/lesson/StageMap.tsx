import { ArrowDown, ArrowRight } from 'lucide-react';
import { artSrc } from '@/lib/content/cover';
import { LessonFigure, Phrases } from './LessonFigure';
import { tint, type Tint } from './visual-data';

export type StagePart = { name?: string; art: string; feeds: string; amount?: string; gives: string };
export type Stage = { name: string; adds: string; tint: Tint; parts: StagePart[] };

function Part({ part, wide }: { part: StagePart; wide: boolean }) {
  return (
    <div className={`grid grid-cols-[84px_1fr] items-center gap-x-3.5 text-ink ${wide ? 'md:flex md:flex-1 md:flex-col md:items-start md:gap-4' : ''}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={artSrc(part.art)} alt="" loading="lazy" className={`h-[92px] w-[84px] object-contain ${wide ? 'md:h-[190px] md:w-full' : ''}`} />
      <div className="min-w-0 text-[15px] leading-[1.65]">
        {part.name && <div className="text-[17px] leading-[1.5] font-bold">{part.name}</div>}
        <div><Phrases text={part.feeds} /></div>
        {part.amount && <div className="text-[14px]"><Phrases text={part.amount} /></div>}
        <div className="mt-1 font-semibold"><Phrases text={part.gives} /></div>
      </div>
    </div>
  );
}

/** Stages in order, each a flat field of color. The first is drawn largest because it takes the most. */
export function StageMap({ title, lead, note, stages, result }: { title: string; lead?: string; note?: string; stages: [Stage, Stage]; result: string }) {
  return (
    <LessonFigure title={title} lead={lead} note={note}>
      <div className="relative grid gap-9 md:grid-cols-2 md:gap-10">
        {stages.map((stage, i) => (
          <div key={stage.name} className="relative flex flex-col rounded-[16px] p-4 md:p-5" style={{ background: tint(stage.tint) }}>
            <div className="text-[14px] leading-[1.5] text-ink">{stage.name}</div>
            <div className="mb-4 text-[22px] leading-[1.4] font-extrabold text-ink md:text-[24px]">{stage.adds}</div>
            <div className="flex flex-1 flex-col gap-5">
              {stage.parts.map(p => <Part key={p.art} part={p} wide={stage.parts.length === 1} />)}
            </div>
            {i === 0 && (
              <>
                <ArrowDown aria-hidden size={28} strokeWidth={2.5} className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-ink md:hidden" />
                <ArrowRight aria-hidden size={28} strokeWidth={2.5} className="absolute top-1/2 -right-[34px] hidden -translate-y-1/2 text-ink md:block" />
              </>
            )}
          </div>
        ))}
      </div>
      <ArrowDown aria-hidden size={28} strokeWidth={2.5} className="mx-auto my-1 text-ink md:mr-0 md:ml-[calc(75%-4px)]" />
      <div className="rounded-[16px] px-4 py-3.5 text-center text-[18px] leading-[1.5] font-bold" style={{ background: 'var(--ink)', color: 'var(--poster-paper)' }}>{result}</div>
    </LessonFigure>
  );
}

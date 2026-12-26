import { artSrc } from '@/lib/content/cover';
import { LessonFigure, Phrases } from './LessonFigure';
import { tint, type Tint } from './visual-data';

export type Judge = { method: string; who: string; art: string; tint: Tint; standard: { label: string; text: string }; picks: string; cost: string };

/** The same pair of answers put in front of two different judges. */
export function TwoJudges({ title, lead, note, question, answers, judges, after }: {
  title: string; lead?: string; note?: string; question: string; answers: { key: string; text: string }[]; judges: Judge[]; after: string;
}) {
  return (
    <LessonFigure title={title} lead={lead} note={note}>
      <div className="rounded-[14px] bg-card p-4 text-ink">
        <div className="text-[16px] leading-[1.6] font-semibold"><Phrases text={question} /></div>
        <div className="mt-2.5 grid gap-2.5 md:grid-cols-2 md:gap-5">
          {answers.map(a => (
            <div key={a.key} className="grid grid-cols-[30px_1fr] gap-x-2 text-[15px] leading-[1.7]">
              <span className="text-[24px] leading-[1.15] font-extrabold">{a.key}</span>
              <span>{a.text}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {judges.map(j => (
          <div key={j.method} className="flex flex-col rounded-[16px] p-4 text-ink md:p-5" style={{ background: tint(j.tint) }}>
            <div className="text-[14px] leading-[1.5]">{j.method}</div>
            <div className="text-[20px] leading-[1.45] font-extrabold"><Phrases text={j.who} /></div>
            <div className="my-3 flex min-h-[132px] flex-1 items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={artSrc(j.art)} alt="" loading="lazy" className="h-[132px] w-[45%] object-contain" />
              <div className="flex-1 rounded-[10px] bg-card px-3 py-2.5">
                <div className="text-[13px] leading-[1.5] text-fg-3">{j.standard.label}</div>
                <div className="text-[15px] leading-[1.6] font-semibold">{j.standard.text}</div>
              </div>
            </div>
            <div className="text-[16px] leading-[1.6] font-semibold">{j.picks}</div>
            <div className="mt-1 text-[15px] leading-[1.65]"><Phrases text={j.cost} /></div>
          </div>
        ))}
      </div>
      <div className="mt-4 border-t-2 border-ink pt-3.5 text-[16px] leading-[1.65] font-semibold text-ink">{after}</div>
    </LessonFigure>
  );
}

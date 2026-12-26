import type { ReactNode } from 'react';
import { LessonFigure, Phrases } from './LessonFigure';
import { tint } from './visual-data';

type Side = { who: string; does: string; says: string; why: string };

function Panel({ side, children }: { side: Side; children: ReactNode }) {
  return (
    <div className="flex flex-col">
      <div className="text-[14px] leading-[1.5] text-fg-2">{side.who}</div>
      <div className="mb-2.5 text-[18px] leading-[1.5] font-bold text-ink">{side.does}</div>
      <div className="flex flex-1 flex-col rounded-[14px] bg-card p-4 text-[16px] leading-[1.9] text-ink">{children}</div>
      <div className="mt-2.5 text-[15px] leading-[1.65] text-fg-2"><Phrases text={side.why} /></div>
    </div>
  );
}

/**
 * The same typed words given to two models. One writes on from them, so both run together as one text.
 * The other replies, so they sit apart as two turns. The shape of the answer is the explanation.
 */
export function SamePrompt({ title, lead, note, prompt, continues, replies }: { title: string; lead?: ReactNode; note?: string; prompt: string; continues: Side; replies: Side }) {
  const typed = { background: tint('sun') };
  return (
    <LessonFigure title={title} lead={lead} note={note}>
      <div className="grid gap-7 md:grid-cols-2 md:gap-6">
        <Panel side={continues}>
          <div>
            <span className="box-decoration-clone rounded-[4px] px-1 py-0.5 font-semibold" style={typed}>{prompt}</span>{' '}
            {continues.says}
          </div>
        </Panel>
        <Panel side={replies}>
          <div className="flex flex-col gap-3">
            <div className="ml-8 self-end rounded-[14px] rounded-br-[4px] px-3.5 py-1.5 font-semibold" style={typed}>{prompt}</div>
            <div className="mr-8 self-start rounded-[14px] rounded-bl-[4px] border-2 border-ink px-3.5 py-1.5">{replies.says}</div>
          </div>
        </Panel>
      </div>
    </LessonFigure>
  );
}

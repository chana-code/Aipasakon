import type { ReactNode } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, RotateCcw } from 'lucide-react';
import { LessonFigure, Phrases } from './LessonFigure';
import { tint, type Tint } from './visual-data';

export type Guess = { word: string; share: number; right?: boolean };
export type GuessState = { label: string; says: string; guesses: Guess[]; numbers?: boolean };

type Props = {
  title: string;
  lead?: string;
  note?: string;
  /** The training sentence without its last word. */
  sentence: string;
  answer: string;
  wrongGuess: string;
  steps: { hide: Step; guess: Step; reveal: Step; adjust: Step };
  /** What closes the circle, e.g. back to step 1 with a new sentence. */
  again: string;
  states: [GuessState, GuessState];
};
type Step = { name: string; says?: string };

function Sentence({ text, end, color }: { text: string; end: string; color?: Tint }) {
  return (
    <div className="rounded-[10px] bg-card px-3 py-2 text-[15px] leading-[1.9] text-ink">
      {text}
      <span
        className="ml-1 inline-block min-w-[46px] rounded-[6px] px-2 text-center leading-[1.7] font-semibold whitespace-nowrap"
        style={color ? { background: tint(color) } : { background: 'var(--ink)', color: 'var(--poster-paper)' }}
      >
        {end}
      </span>
    </div>
  );
}

/** The four beats run clockwise on a wide screen, and straight down on a phone. */
function Beat({ n, step, place = '', arrow, children }: { n: number; step: Step; place?: string; arrow: ReactNode; children: ReactNode }) {
  return (
    <li className={`relative ${place}`}>
      <div className="mb-2 flex items-center gap-2.5 text-ink">
        <span aria-hidden className="text-[30px] leading-[1.1] font-extrabold tabular-nums md:text-[34px]">{n}</span>
        <span className="text-[17px] leading-[1.5] font-bold">{step.name}</span>
      </div>
      {children}
      {arrow}
    </li>
  );
}

const Says = ({ text }: { text?: string }) => text && <div className="mt-2 text-[15px] leading-[1.65] text-fg-2"><Phrases text={text} /></div>;

function Bars({ state }: { state: GuessState }) {
  return (
    <div>
      <div className="text-[16px] leading-[1.5] font-bold text-ink">{state.label}</div>
      <div className="mb-2.5 text-[15px] leading-[1.6] text-fg-2">{state.says}</div>
      <ul className="flex flex-col gap-1.5">
        {state.guesses.map(g => (
          <li key={g.word} className="grid grid-cols-[58px_1fr] items-center gap-2 text-[15px] leading-[1.5] text-ink">
            <span className={g.right ? 'font-bold' : ''}>{g.word}</span>
            <span className="flex items-center gap-2">
              <span className="h-5 rounded-[4px]" style={{ width: `${g.share * 0.8}%`, minWidth: 4, background: g.right ? tint('teal') : tint('coral') }} />
              {state.numbers && <span className="text-[14px] font-semibold tabular-nums">{g.share}%</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** One round of next-word training, and what a great many rounds do to the guesses. */
export function GuessLoop({ title, lead, note, sentence, answer, wrongGuess, steps, again, states }: Props) {
  const arrow = { 'aria-hidden': true, size: 28, strokeWidth: 2.5 };
  const place = 'absolute hidden text-ink md:block';
  return (
    <LessonFigure title={title} lead={lead} note={note}>
      <ol className="grid gap-y-5 md:grid-cols-2 md:gap-x-12 md:gap-y-12">
        <Beat n={1} step={steps.hide} arrow={<ArrowRight {...arrow} className={`${place} top-[52px] -right-[38px]`} />}>
          <Sentence text={sentence} end="?" />
          <Says text={steps.hide.says} />
        </Beat>
        <Beat n={2} step={steps.guess} arrow={<ArrowDown {...arrow} className={`${place} -bottom-[38px] left-1/2 -translate-x-1/2`} />}>
          <Sentence text={sentence} end={wrongGuess} color="coral" />
          <Says text={steps.guess.says} />
        </Beat>
        <Beat n={3} step={steps.reveal} place="md:col-start-2 md:row-start-2" arrow={<ArrowLeft {...arrow} className={`${place} top-[52px] -left-[38px]`} />}>
          <Sentence text={sentence} end={answer} color="teal" />
          <Says text={steps.reveal.says} />
        </Beat>
        <Beat n={4} step={steps.adjust} place="md:col-start-1 md:row-start-2" arrow={<ArrowUp {...arrow} className={`${place} -top-[38px] left-1/2 -translate-x-1/2`} />}>
          <div className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/art/sprout-mix.webp" alt="" loading="lazy" className="h-[104px] w-[128px] shrink-0 object-contain" />
            <Says text={steps.adjust.says} />
          </div>
        </Beat>
      </ol>
      <div className="mt-5 flex items-center gap-2.5 rounded-[10px] px-3.5 py-2.5 text-[16px] leading-[1.6] font-semibold text-ink md:mt-8" style={{ background: tint('sun') }}>
        <RotateCcw aria-hidden size={20} strokeWidth={2.5} className="shrink-0" />
        {again}
      </div>
      <div className="mt-7 grid gap-6 border-t-2 border-ink pt-6 md:grid-cols-2 md:gap-12">
        {states.map(s => <Bars key={s.label} state={s} />)}
      </div>
    </LessonFigure>
  );
}

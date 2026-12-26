import type { ReactElement, ReactNode } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { Again, Art, Bars, Chip, Ink, Slip } from '../parts';
import { tint, type Tint } from '../visual-data';
import { Down, inkLine, Soft } from './what-is-ai-kit';

const icon = { 'aria-hidden': true, size: 28, strokeWidth: 2.5 } as const;

/* ── The text grows by one word each round ──────────────────────────────────────── */

const SENTENCE = ['เมืองหลวง', 'ของ', 'ประเทศ', 'ฝรั่งเศส', 'คือ', 'ปารีส'];

function OneMoreWord() {
  return (
    <>
      <ol className="flex flex-col gap-2 text-ink">
        {SENTENCE.slice(1).map((word, i) => (
          <li key={word} className="grid grid-cols-[18px_1fr] items-center gap-1.5 md:grid-cols-[36px_1fr]">
            <span className="text-[20px] leading-[1.2] font-extrabold tabular-nums md:text-[24px]">{i + 1}</span>
            <span className="flex items-stretch text-[14px] leading-[1.6] whitespace-nowrap min-[380px]:text-[15px] md:text-[19px]">
              <span className="rounded-l-[8px] bg-card py-1.5 pr-1 pl-2.5 md:pl-4">{SENTENCE.slice(0, i + 1).join('')}</span>
              <span className="rounded-r-[8px] px-2.5 py-1.5 font-bold md:px-4" style={{ background: tint('teal') }}>{word}</span>
            </span>
          </li>
        ))}
      </ol>
      <div className="mt-4"><Again>{'วนไปเรื่อย\u00A0ๆ จนถึงจุดที่ควรหยุด'}</Again></div>
    </>
  );
}

/* ── Text, numbers, multiply and add, odds ──────────────────────────────────────── */

/** Decimals that stand for parameters. The first two are the lesson's own examples, the rest are made up. */
const PARAMS = (() => {
  let seed = 7;
  const next = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  return ['0.0231', '-1.78', ...Array.from({ length: 118 }, () => {
    const v = (next() - 0.5) * 4;
    return v.toFixed(next() > 0.5 ? 2 : 4);
  })];
})();
const Numbers = ({ count, className = '' }: { count: number; className?: string }) => (
  <div aria-hidden className={`flex flex-wrap content-start justify-between gap-x-2.5 overflow-hidden font-mono text-[13px] leading-[22px] ${className}`}>
    {PARAMS.slice(0, count).map((n, i) => <span key={i}>{n}</span>)}
  </div>
);

/** What js-tiktoken (o200k_base, run 2026-12-27) gives for เมืองหลวงของประเทศฝรั่งเศสคือ. */
const PROMPT_IDS = [99763, 28652, 54822, 34760, 45203, 32966, 198904, 4406, 154295];

function ThroughNumbers() {
  const step = 'mb-2 text-[16px] leading-[1.5] font-bold';
  return (
    <div className="grid gap-2 text-ink md:grid-cols-[1fr_28px_1.1fr_28px_1fr] md:items-stretch md:gap-3">
      <div className="flex flex-col">
        <div className={step}>ข้อความของคุณ</div>
        <Slip>เมืองหลวงของประเทศ<wbr />ฝรั่งเศสคือ</Slip>
        <div className="my-2"><Down /></div>
        <div className={step}>แปลงเป็นตัวเลข</div>
        <div className="flex flex-1 flex-wrap content-start gap-1.5">
          {PROMPT_IDS.map(n => <span key={n} className="rounded-[6px] px-2 py-0.5 text-[14px] leading-[1.6] font-semibold tabular-nums" style={{ background: tint('sun') }}>{n}</span>)}
        </div>
      </div>
      <Turn />
      <div className="flex flex-col">
        <div className={step}><Phrases text="คูณ บวก ผ่าน parameter" /></div>
        <div className="flex flex-1 flex-col">
          <div className="flex flex-1 flex-col rounded-[14px] px-3 py-2.5" style={{ background: tint('sky') }}>
            <Numbers count={60} className="h-[132px] md:h-[242px]" />
          </div>
          <div aria-hidden className="mx-2.5 mt-[3px] h-2.5 rounded-b-[12px]" style={{ background: tint('sky') }} />
          <div aria-hidden className="mx-5 mt-[3px] h-2.5 rounded-b-[12px]" style={{ background: tint('sky') }} />
        </div>
        <div className="mt-2 text-[15px] leading-[1.6] text-fg-2"><Phrases text={'model ใหญ่ซ้อนกันหลายชั้น รวมหลักแสนล้าน ถึงหลักล้านล้านตัว'} /></div>
      </div>
      <Turn />
      <div className="flex flex-col md:justify-center">
        <div className={step}>คำถัดไปน่าจะเป็น</div>
        <Bars labelWidth={76} rows={[
          { label: 'ปารีส', value: 94, shown: '94%', tint: 'teal' },
          { label: 'กรุงปารีส', value: 3, shown: '3%', tint: 'coral' },
          { label: 'เมือง', value: 1, shown: '1%', tint: 'coral' },
        ]} />
        <div className="mt-3 text-[15px] leading-[1.6] text-fg-2"><Soft text="แล้วเลือกคำ|ที่น่าจะใช่ที่สุด" /></div>
      </div>
    </div>
  );
}
const Turn = () => (
  <div className="flex items-center justify-center">
    <ArrowDown {...icon} className="text-ink md:hidden" /><ArrowRight {...icon} className="hidden text-ink md:block" />
  </div>
);

/* ── Open both boxes: one you can read, one you cannot ──────────────────────────── */

const Lines = ({ widths }: { widths: number[] }) => (
  <div aria-hidden className="flex flex-col gap-2">{widths.map((w, i) => <div key={i} className="h-2 rounded-[4px] bg-line" style={{ width: `${w}%` }} />)}</div>
);

function TwoInsides() {
  const box = 'flex h-[248px] flex-col justify-between rounded-[14px] border-[3px] border-ink bg-card p-2.5 md:h-[230px] md:p-4';
  const sides: { what: string; writes: string; between: ReactNode; inside: ReactNode; so: string }[] = [
    {
      what: 'แอปธนาคาร', writes: 'คนเขียนกฎ|ทุกข้อ',
      between: <div className="flex h-full flex-col items-center"><div aria-hidden className="w-[2.5px] flex-1 bg-ink" /><div className="-mt-4"><Down /></div></div>,
      inside: (
        <div className={box}>
          <Lines widths={[78, 54, 88]} />
          <div className="rounded-[8px] px-2.5 py-2 text-[15px] leading-[1.55] font-semibold" style={{ background: tint('sun') }}><Soft text="ถ้ายอดเงิน|น้อยกว่า|จำนวนที่จะถอน ให้ขึ้นว่า|เงินไม่พอ" /></div>
          <Lines widths={[62, 84]} />
        </div>
      ),
      so: 'แอปทำอะไรแปลก\u00A0ๆ ไล่หาบรรทัด|ต้นเหตุได้',
    },
    {
      what: 'model ภาษา', writes: 'คนเขียนแค่|สูตรการเรียนรู้',
      between: (
        <div className="flex h-full flex-col items-center gap-1.5">
          <Down />
          <div className="w-full rounded-[10px] px-2 py-2 text-center text-[15px] leading-[1.5] font-semibold" style={{ background: tint('coral') }}><Soft text="ตัวเลขถูกปรับ|เป็นล้านล้านรอบ" /></div>
          <Down />
        </div>
      ),
      inside: <div className={`${box} !justify-center`}><Numbers count={60} className="h-[220px] md:h-[176px]" /></div>,
      so: 'ชี้ไปที่เลขตัวหนึ่ง ไม่มีใครบอกได้|ว่ามันทำ|หน้าที่อะไร',
    },
  ];
  return (
    <div className="grid grid-cols-2 gap-3.5 text-ink md:gap-8">
      {sides.map(s => (
        <div key={s.what} className="flex min-w-0 flex-col">
          <div className="text-[14px] leading-[1.5] text-fg-2">{s.what}</div>
          <div className="min-h-[52px] text-[18px] leading-[1.45] font-extrabold md:min-h-0"><Soft text={s.writes} /></div>
          <div className="my-2 h-[126px] md:h-[106px]">{s.between}</div>
          {s.inside}
          <div className="mt-2.5 text-[15px] leading-[1.6]"><Soft text={s.so} /></div>
        </div>
      ))}
    </div>
  );
}

/* ── 36 + 59, done one way and told another ─────────────────────────────────────── */

/** Two digit cells. An open cell is the digit this lane does not know. */
const Digits = ({ known, color }: { known: [string | null, string | null]; color: Tint }) => (
  <div className="flex justify-center gap-1.5">
    {known.map((d, i) => (
      <span key={i} className={`flex h-[52px] w-[42px] items-center justify-center rounded-[8px] text-[32px] leading-none font-extrabold ${d ? '' : 'border-2 border-dashed border-ink'}`} style={d ? { background: tint(color) } : undefined}>{d}</span>
    ))}
  </div>
);

function TwoAdditions() {
  const lane = 'text-center text-[15px] leading-[1.5] font-semibold';
  return (
    <div className="grid gap-7 text-ink md:grid-cols-2 md:gap-10">
      <div>
        <div className="mb-3 text-[18px] leading-[1.45] font-extrabold">ที่มันทำจริงข้างใน</div>
        <div className="text-center text-[30px] leading-[1.2] font-extrabold tabular-nums">36 + 59</div>
        <svg aria-hidden viewBox="0 0 400 40" preserveAspectRatio="none" className="mt-1.5 block h-8 w-full"><path d="M200 0 V18 M100 40 V18 H300 V40" {...inkLine} /></svg>
        <div className="grid grid-cols-2 items-end gap-x-3 gap-y-2 pt-2 pb-2.5">
          <div className={lane}><Soft text={'กะคำตอบ|คร่าว\u00A0ๆ'} /></div>
          <div className={lane}><Soft text="หาเลขหลักสุดท้าย|ให้แม่น" /></div>
          <Digits known={['9', null]} color="sun" />
          <Digits known={[null, '5']} color="sky" />
        </div>
        <svg aria-hidden viewBox="0 0 400 40" preserveAspectRatio="none" className="mb-1.5 block h-8 w-full"><path d="M100 0 V22 H300 V0 M200 22 V40" {...inkLine} /></svg>
        <div className="flex justify-center gap-1.5 text-[32px] leading-none font-extrabold">
          <span className="flex h-[52px] w-[42px] items-center justify-center rounded-[8px]" style={{ background: tint('sun') }}>9</span>
          <span className="flex h-[52px] w-[42px] items-center justify-center rounded-[8px]" style={{ background: tint('sky') }}>5</span>
        </div>
      </div>
      <div className="border-t-2 border-ink pt-6 md:border-t-0 md:border-l-2 md:pt-0 md:pl-10">
        <div className="mb-3 text-[18px] leading-[1.45] font-extrabold">ที่มันบอกคุณว่าทำ</div>
        <div className="flex items-center justify-between gap-3 md:flex-col md:items-stretch md:gap-4">
          <div className="flex justify-center"><Art name="sprout-book" className="h-[124px] w-[136px] md:h-[130px] md:w-[150px]" /></div>
          <div className="relative flex-1 rounded-[14px] bg-card px-4 py-3">
            <div className="text-[14px] leading-[1.5] text-fg-2">วิธีบวกแบบในตำรา</div>
            <div className="mx-auto mt-1 grid w-[92px] grid-cols-[32px_30px_30px] text-center text-[26px] leading-[1.3] font-bold tabular-nums">
              <span /><span className="text-[15px] leading-[1.3]">1</span><span />
              <span /><span>3</span><span>6</span>
              <span>+</span><span>5</span><span>9</span>
              <span className="col-span-3 my-1 border-t-2 border-ink" />
              <span /><span>9</span><span>5</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Seen often or hardly ever, the sentence comes out just as smooth ───────────── */

const Odds = ({ bars }: { bars: { name: string; h: number; color: Tint }[] }) => (
  <div className="grid h-[150px] grid-cols-[1fr_1.45fr_1fr] items-end gap-1 border-b-2 border-ink">
    {bars.map(b => <div key={b.name} className="rounded-t-[5px]" style={{ height: `${b.h}%`, background: tint(b.color) }} />)}
  </div>
);

function SameTone() {
  const sides = [
    {
      asks: 'เมืองหลวงฝรั่งเศส', seen: 'เคยเห็นมาเยอะ',
      bars: [{ name: 'ปารีส', h: 96, color: 'teal' }, { name: 'กรุงปารีส', h: 5, color: 'teal' }, { name: 'เมือง', h: 3, color: 'teal' }] as const,
      says: 'คือปารีส', truth: 'ถูก',
    },
    {
      asks: 'ผู้บริหารบริษัท ขนาดกลางในไทย', seen: 'แทบไม่เคยเจอ',
      bars: [{ name: 'ชื่อ ก', h: 17, color: 'coral' }, { name: 'ชื่อ ข', h: 15, color: 'coral' }, { name: 'ชื่อ ค', h: 14, color: 'coral' }] as const,
      says: 'คือคุณ ก', truth: 'แต่งขึ้น',
    },
  ];
  return (
    <div className="grid grid-cols-2 gap-x-3.5 text-ink md:gap-x-8">
      {sides.map(s => (
        <div key={s.asks} className="flex min-w-0 flex-col">
          <div className="text-[14px] leading-[1.5] text-fg-2">ถามเรื่องที่มัน</div>
          <div className="text-[18px] leading-[1.45] font-extrabold">{s.seen}</div>
          <div className="mt-1 mb-3 min-h-[48px] text-[15px] leading-[1.6] md:min-h-0"><Phrases text={s.asks} /></div>
          <Odds bars={[...s.bars]} />
          <div className="mt-1.5 grid grid-cols-[1fr_1.45fr_1fr] gap-1 text-center text-[13px] leading-[1.4]">{s.bars.map(b => <span key={b.name}>{b.name}</span>)}</div>
          <div className="my-2"><Down /></div>
          <div className="rounded-[14px] rounded-bl-[4px] border-2 border-ink bg-card px-3 py-2 text-[17px] leading-[1.5] font-semibold">{s.says}</div>
        </div>
      ))}
      <Ink className="col-span-2 mt-3 text-center">น้ำเสียงมั่นใจเท่ากัน</Ink>
      {sides.map(s => <div key={s.truth} className="mt-3 text-center text-[17px] leading-[1.7]"><Chip tint={s.bars[0].color}>{s.truth}</Chip></div>)}
    </div>
  );
}

export const REALLY: Record<string, ReactElement> = {
  'really-one-word-more': (
    <LessonFigure title="แต่ละรอบ มันอ่านใหม่ทั้งก้อน แล้วเติมแค่คำเดียว" lead={<Phrases text="สมมติมันกำลังเขียนประโยคนี้ สีขาวคือที่มันอ่าน สีเขียวคือคำที่เพิ่งเดาได้" />}>
      <OneMoreWord />
    </LessonFigure>
  ),
  'really-through-numbers': (
    <LessonFigure title="ข้างในไม่มีใครคิด มีแต่ตัวเลขคูณกัน" note="เลขในช่องเหลืองได้จากตัวหั่นคำจริงของ GPT-4o (o200k_base) ส่วนตัวเลขในตารางและเปอร์เซ็นต์สมมติขึ้นให้เห็นภาพ">
      <ThroughNumbers />
    </LessonFigure>
  ),
  'really-two-insides': (
    <LessonFigure title="เปิดดูข้างใน อันหนึ่งอ่านออก อีกอันไม่มีใครอ่านออก" note="ตัวเลขในกล่องขวาสมมติขึ้นให้เห็นภาพ">
      <TwoInsides />
    </LessonFigure>
  ),
  'really-two-additions': (
    <LessonFigure title="มันคิดอย่างหนึ่ง แต่บอกคุณอีกอย่าง" lead={<Phrases text="ตอน Claude บวก 36 กับ 59" />} note="ช่องเส้นประคือหลักที่เส้นทางนั้นยังไม่รู้ ตัวเลขระหว่างทางวาดให้เห็นภาพ">
      <TwoAdditions />
    </LessonFigure>
  ),
  'really-same-tone': (
    <LessonFigure title="รู้หรือไม่รู้ มันก็ต่อคำให้ลื่นเหมือนกัน" lead={<Phrases text="แท่งยิ่งสูง คำนั้นยิ่งน่าจะมาต่อ" />} note="ความสูงของแท่งสมมติขึ้นให้เห็นภาพ">
      <SameTone />
    </LessonFigure>
  ),
};

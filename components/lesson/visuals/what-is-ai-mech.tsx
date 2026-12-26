import type { ReactElement } from 'react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { Art, Rule } from '../parts';
import { TokenStrips } from '../TokenStrips';
import { tint, type TokenRow, type Tint } from '../visual-data';
import { Soft } from './what-is-ai-kit';

/* ── A small box filled up beats a big one left hungry ──────────────────────────── */

/** Areas are to scale: 280 to 70 is 4 to 1, so the sides are 2 to 1. */
const Box = ({ side, fill }: { side: string; fill: number }) => (
  <div className={`relative overflow-hidden rounded-[10px] border-[3px] border-ink bg-card ${side}`}>
    <div className="absolute inset-x-0 bottom-0" style={{ height: `${fill}%`, background: tint('sun') }} />
  </div>
);

function FedEnough() {
  const label = 'mt-2.5 text-[15px] leading-[1.55]';
  return (
    <div className="text-ink">
      <div className="grid grid-cols-[168px_1fr] gap-x-4 min-[380px]:gap-x-6 md:grid-cols-[230px_260px] md:justify-center md:gap-x-16">
        <div className="flex flex-col justify-end"><Box side="h-[168px] w-[168px] md:h-[230px] md:w-[230px]" fill={34} /></div>
        <div className="flex flex-col justify-end gap-2">
          <Art name="trophy" className="h-[72px] w-[84px] md:h-[100px] md:w-[115px]" />
          <Box side="h-[84px] w-[84px] md:h-[115px] md:w-[115px]" fill={100} />
        </div>
        <div className={label}><div className="text-[17px] font-bold"><Phrases text={'280,000\u00A0ล้าน parameter'} /></div>ป้อนข้อมูลน้อยไป</div>
        <div className={label}><div className="text-[17px] font-bold"><Phrases text={'70,000\u00A0ล้าน parameter'} /></div>ป้อนพอดี จึงชนะ</div>
      </div>
      <Rule />
      <div className="text-[16px] leading-[1.5] font-bold">พอดีคือเท่าไร</div>
      <div className="mt-2.5 grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-1.5 text-[15px] leading-[1.5]">
        <div className="h-[22px] w-[22px] rounded-[4px] border-[3px] border-ink bg-card" />
        <div className="flex flex-wrap gap-[3px]">
          {Array.from({ length: 20 }, (_, i) => <span key={i} className="h-[22px] w-[6px] rounded-[2px] min-[380px]:w-[7px] md:w-[14px]" style={{ background: tint('sun') }} />)}
        </div>
        <div>1 parameter</div>
        <div>ข้อความราว 20 ชิ้น</div>
      </div>
    </div>
  );
}

/* ── Every doctor is there, only some are called ────────────────────────────────── */

const CELLS = 47;
/** 12 whole cells and a half: the middle of 12,000 to 13,000 million, at 1,000 million a cell. */
const CALLED = new Set([2, 5, 11, 14, 15, 20, 24, 29, 31, 37, 40, 44]);
const HALF = 33;

const Doctors = ({ all }: { all?: boolean }) => (
  <svg aria-hidden viewBox="0 0 160 120" className="block w-full">
    {Array.from({ length: CELLS }, (_, i) => {
      const x = (i % 8) * 20 + 1.5, y = Math.floor(i / 8) * 20 + 1.5, on = all || CALLED.has(i);
      return (
        <g key={i}>
          <rect x={x} y={y} width="17" height="17" rx="4" fill={on ? tint('coral') : 'var(--bg-card)'} />
          {!all && i === HALF && <path d={`M${x} ${y + 8.5} H${x + 17} V${y + 13} A4 4 0 0 1 ${x + 13} ${y + 17} H${x + 4} A4 4 0 0 1 ${x} ${y + 13} Z`} fill={tint('coral')} />}
        </g>
      );
    })}
  </svg>
);

function CalledDoctors() {
  return (
    <div className="grid grid-cols-2 gap-x-4 text-ink md:gap-x-12">
      {[
        { kind: 'แบบเดิม', does: 'เรียกหมอทุกคน ทุกครั้ง', all: true, says: 'ทุกคำใช้ทั้งก้อน' },
        { kind: 'MoE', does: 'เรียกเฉพาะ|คนที่เกี่ยว', all: false, says: 'แต่ละคำใช้จริง แค่ราว 12,000\u00A0ถึง 13,000\u00A0ล้าน' },
      ].map(s => (
        <div key={s.kind} className="flex min-w-0 flex-col">
          <div className="text-[14px] leading-[1.5] text-fg-2">{s.kind}</div>
          <div className="mb-3 min-h-[52px] text-[18px] leading-[1.45] font-extrabold md:min-h-0"><Soft text={s.does} /></div>
          <Doctors all={s.all} />
          <div className="mt-3 text-[15px] leading-[1.6]"><Soft text={s.says} /></div>
        </div>
      ))}
    </div>
  );
}

/* ── An exam everyone aces tells you nothing ────────────────────────────────────── */

function FullMarks() {
  const exams: { name: string; bars: number[]; color: Tint; says: string }[] = [
    { name: 'ข้อสอบง่ายไป', bars: [95, 96, 95, 96], color: 'coral', says: 'ใครเก่งกว่า แยกไม่ออก' },
    { name: 'ข้อสอบยากขึ้น', bars: [34, 58, 22, 45], color: 'teal', says: 'เห็นความต่าง' },
  ];
  return (
    <div className="grid grid-cols-2 gap-x-4 text-ink md:gap-x-12">
      {exams.map(e => (
        <div key={e.name} className="flex min-w-0 flex-col">
          <div className="mb-3 text-[17px] leading-[1.45] font-extrabold md:text-[18px]">{e.name}</div>
          <div className="text-[13px] leading-[1.6]">คะแนนเต็ม</div>
          <div aria-hidden className="grid h-[168px] grid-cols-4 items-end gap-1.5 border-t-2 border-b-2 border-dashed border-ink [border-bottom-style:solid] md:gap-2.5">
            {e.bars.map((h, i) => <div key={i} className="rounded-t-[5px]" style={{ height: `${h}%`, background: tint(e.color) }} />)}
          </div>
          <div aria-hidden className="mt-1 grid grid-cols-4 gap-1.5 text-center text-[14px] leading-[1.5] md:gap-2.5">{['ก', 'ข', 'ค', 'ง'].map(m => <span key={m}>{m}</span>)}</div>
          <div className="mt-2 text-[16px] leading-[1.55] font-bold"><Phrases text={e.says} /></div>
        </div>
      ))}
    </div>
  );
}

/* ── One sentence in two languages, cut by the real tokenizer ───────────────────── */

const word = (color: Tint, ...pieces: [string, number][]) => ({ tint: color, pieces: pieces.map(([text, id]) => ({ text, id })) });
/** Real output: js-tiktoken, o200k_base (GPT-4o), run 2026-12-27. cl100k_base gives 7 and 36 for the same pair. */
const LEARN_TOKENS: TokenRow[] = [
  {
    language: 'ภาษาอังกฤษ', sentence: 'I want to learn about artificial intelligence',
    words: [
      word('sky', ['I', 40]), word('sun', ['want', 1682], ['to', 316]), word('leaf', ['learn', 4484]), word('blush', ['about', 1078]),
      word('coral', ['artificial', 27034], ['intelligence', 22990]),
    ],
  },
  {
    language: 'ภาษาไทย', sentence: 'ฉันอยากเรียนรู้เรื่องปัญญาประดิษฐ์',
    words: [
      word('sky', ['ฉ', 97797], ['ัน', 6560]), word('sun', ['อย', 29105], ['าก', 11545]), word('leaf', ['เรียน', 99055], ['รู้', 122198]), word('blush', ['เรื่อง', 89199]),
      word('coral', ['ป', 6329], ['ัญ', 61134], ['ญ', 23734], ['าประ', 136151], ['ดิ', 194732], ['ษ', 19585], ['ฐ', 91127], ['์', 4494]),
    ],
  },
];

/* ── How little Thai the cutter ever saw ────────────────────────────────────────── */

const CELL = 0.5; // percent of the training text per cell, so 200 cells are the whole of it
const ENGLISH = [40 / CELL, 50 / CELL] as const, THAI_AT = 100 / CELL - 10;

const Piece = ({ children, color }: { children: string; color: Tint }) => (
  <span className="flex min-w-[40px] justify-center rounded-[6px] px-2 py-0.5 text-[18px] leading-[1.6] font-semibold" style={{ background: tint(color) }}>{children}</span>
);

function SeenShare() {
  return (
    <div className="text-ink">
      <svg aria-hidden viewBox="0 0 200 100" className="block w-full">
        {Array.from({ length: 100 / CELL }, (_, i) => {
          const x = Math.floor(i / 10) * 10 + 0.8, y = (i % 10) * 10 + 0.8, maybe = i >= ENGLISH[0] && i < ENGLISH[1];
          return (
            <rect key={i} x={maybe ? x + 0.6 : x} y={maybe ? y + 0.6 : y} width={maybe ? 7.2 : 8.4} height={maybe ? 7.2 : 8.4} rx="1.6"
              fill={i < ENGLISH[0] ? tint('teal') : i === THAI_AT + 5 ? tint('coral') : maybe ? 'none' : 'var(--bg-card)'}
              stroke={maybe ? tint('teal') : i === THAI_AT + 5 ? 'var(--ink)' : 'none'} strokeWidth={1.2} />
          );
        })}
      </svg>
      <div className="mt-3 flex justify-between gap-4 text-[15px] leading-[1.5]">
        <div><div className="text-[17px] font-extrabold">ภาษาอังกฤษ</div>ราว 40 ถึง 50%</div>
        <div className="text-right"><div className="text-[17px] font-extrabold">ภาษาไทย 1 ช่อง</div>ราว 0.5% หรือน้อยกว่า</div>
      </div>
      <Rule />
      <div className="grid grid-cols-[1fr_172px] gap-x-4 md:grid-cols-2">
        <div>
          <div className="mb-2 text-[15px] leading-[1.5]">เห็นบ่อย หั่นเก่ง</div>
          <div className="flex gap-[3px]"><Piece color="teal">learning</Piece></div>
          <div className="mt-1.5 text-[16px] leading-[1.6]"><span className="font-bold">1 ชิ้น</span></div>
        </div>
        <div>
          <div className="mb-2 text-[15px] leading-[1.5]">เห็นน้อย หั่นแตก</div>
          <div className="flex gap-[3px]">{['ส', 'วั', 'สด'].map(p => <Piece key={p} color="coral">{p}</Piece>)}<span className="flex min-w-[40px] justify-center rounded-[6px] px-2 py-0.5 text-[18px] leading-[1.6] font-semibold" style={{ background: tint('coral') }}><span className="-ml-[0.55em]">{'\u00A0ี'}</span></span></div>
          <div className="mt-1.5 text-[16px] leading-[1.6]">สวัสดี <span className="font-bold">4 ชิ้น</span></div>
        </div>
      </div>
    </div>
  );
}

export const MECH: Record<string, ReactElement> = {
  'mech-fed-enough': (
    <LessonFigure title="ตัวเล็กที่กินอิ่ม ชนะตัวใหญ่ที่กินไม่พอ" lead={<Phrases text="กล่องคือขนาด model สีเหลืองคือกินอิ่มแค่ไหน เทียบกับขนาดตัว" />} note="ขนาดกล่องวาดตามสัดส่วนจริง ส่วนระดับสีเหลืองในกล่องใหญ่วาดให้เห็นภาพ">
      <FedEnough />
    </LessonFigure>
  ),
  'mech-called-doctors': (
    <LessonFigure title="มีหมอครบทุกสาขา แต่เรียกออกมาแค่บางคน" lead={<Phrases text={'วาดตามขนาด Mixtral\u00A08x7B ที่มีราว 46,700\u00A0ล้าน\u00A0parameter 1\u00A0ช่องคือราว\u00A01,000\u00A0ล้าน'} />} note="ช่องไหนถูกเรียกบ้าง สมมติขึ้นให้เห็นภาพ">
      <CalledDoctors />
    </LessonFigure>
  ),
  'mech-full-marks': (
    <LessonFigure title="พอทุกตัวได้เกือบเต็ม ข้อสอบก็วัดอะไรไม่ได้" lead={<Phrases text="ก ข ค ง คือ model สี่ตัว" />} note="คะแนนสมมติขึ้นให้เห็นภาพ">
      <FullMarks />
    </LessonFigure>
  ),
  'mech-token-cost': (
    <TokenStrips
      title={'ความหมายเท่ากัน แต่ประโยคไทยนี้ กิน\u00A0token\u00A0ราวสองเท่า'}
      lead={'1 ช่องคือ 1 token ที่คุณจ่าย สี\u2060เดียว\u2060กัน\u2060คือ\u2060คำ\u2060ที่\u2060แปล\u2060เหมือน\u2060กัน'}
      rows={LEARN_TOKENS}
      note="ผลจากตัวหั่นคำจริงที่ GPT-4o ใช้ (o200k_base) ตัวหั่นคำรุ่นเก่าหั่นประโยคไทยเดียวกันนี้ได้ราว 36 ชิ้น"
    />
  ),
  'mech-seen-share': (
    <LessonFigure title="ตัวหั่นคำเห็นภาษาไทยมาน้อย นี่คือเหตุหนึ่งที่หั่นไม่เก่ง" lead={<Phrases text={'แหล่งข้อมูลใหญ่ที่ใช้ฝึก model แบ่งเป็น 200\u00A0ช่อง'} />} note="ช่องขอบสีเขียวคือช่วงระหว่าง 40 ถึง 50% คำว่า สวัสดี หั่นด้วยตัวหั่นคำจริงของ GPT-4o (o200k_base)">
      <SeenShare />
    </LessonFigure>
  ),
};

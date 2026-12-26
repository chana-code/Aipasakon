import type { ReactElement, ReactNode } from 'react';
import { ArrowLeft, Check, CloudRain, Sun, X } from 'lucide-react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { Art, Ink, Rule } from '../parts';
import { tint, type Tint } from '../visual-data';
import { Down, inkLine, Soft } from './what-is-ai-kit';

/* ── Two kinds of limit: one moves with each version, one is a wall ─────────────── */

const Versions = ({ lengths, color, wall }: { lengths: number[]; color: Tint; wall?: number }) => (
  <div className="relative">
    <ul className="flex flex-col gap-1.5 py-1.5">
      {lengths.map((w, i) => (
        <li key={i} className="grid grid-cols-[46px_1fr] items-center text-[14px] leading-[1.4]">
          <span>รุ่น {i + 1}</span><span className="h-[22px] rounded-l-[4px]" style={{ width: `${w}%`, background: tint(color) }} />
        </li>
      ))}
    </ul>
    {wall && (
      <div className="absolute inset-y-0 right-0 flex items-center gap-3" style={{ left: `calc(46px + (100% - 46px) * ${wall / 100})` }}>
        <div aria-hidden className="h-full w-[10px] shrink-0 rounded-[2px] bg-ink" />
        <div className="text-[15px] leading-[1.45] font-semibold"><Soft text="ถูกเป๊ะ|ทุกครั้ง" /></div>
      </div>
    )}
  </div>
);

function TwoKinds() {
  return (
    <div className="grid gap-6 text-ink md:grid-cols-2 md:gap-12">
      <div>
        <div className="text-[18px] leading-[1.45] font-extrabold">ยังไม่เก่งพอ</div>
        <div className="mb-2.5 text-[15px] leading-[1.6] text-fg-2"><Soft text="เช่น เขียนโค้ดให้ถูก เข้าใจคำสั่งซับซ้อน" /></div>
        <Versions lengths={[28, 48, 70, 94]} color="teal" />
        <div className="mt-2.5 text-[16px] leading-[1.55] font-bold">รุ่นใหม่ไปได้ไกลขึ้น</div>
      </div>
      <div className="border-t-2 border-ink pt-5 md:border-t-0 md:pt-0">
        <div className="text-[18px] leading-[1.45] font-extrabold">ติดมากับวิธีสร้าง</div>
        <div className="mb-2.5 text-[15px] leading-[1.6] text-fg-2"><Soft text="เช่น นับตัวอักษร คำนวณเลขหลายหลัก" /></div>
        <Versions lengths={[38, 46, 52, 55]} color="coral" wall={57} />
        <div className="mt-2.5 text-[16px] leading-[1.55] font-bold">กี่รุ่นก็ไม่พ้นกำแพงเดิม</div>
      </div>
    </div>
  );
}

/* ── strawberry, as you read it and as it arrives ───────────────────────────────── */

/** Real pieces and numbers: js-tiktoken, o200k_base (GPT-4o), run 2026-12-27. Same split as in the lesson. */
const LUMPS = [{ text: 'st', id: 302 }, { text: 'raw', id: 1618 }, { text: 'berry', id: 19772 }];

function Lumps() {
  return (
    <div className="text-ink">
      <div className="mb-2 flex items-end justify-between gap-3">
        <div className="text-[18px] leading-[1.45] font-extrabold">ที่คุณเห็น</div>
        <div className="text-[15px] leading-[1.5]">ตัว r มี <span className="text-[22px] leading-[1.2] font-extrabold">3</span> ตัว</div>
      </div>
      <div aria-hidden className="grid grid-cols-10 gap-[3px] text-center text-[22px] leading-[44px] font-bold md:gap-1.5 md:text-[28px] md:leading-[58px]">
        {[...'strawberry'].map((c, i) => <span key={i} className="rounded-[6px]" style={{ background: c === 'r' ? tint('coral') : 'var(--bg-card)' }}>{c}</span>)}
      </div>
      <div className="my-3"><Down /></div>
      <div className="mb-2 flex items-end justify-between gap-3">
        <div className="text-[18px] leading-[1.45] font-extrabold">ที่ AI ได้รับ</div>
        <div className="text-[15px] leading-[1.5]"><Soft text="ก้อนทึบ 3 ก้อน" /></div>
      </div>
      <div className="grid grid-cols-10 gap-[3px] text-center md:gap-1.5">
        {LUMPS.map(l => (
          <div key={l.id} style={{ gridColumn: `span ${l.text.length}` }}>
            <div className="rounded-[8px] bg-ink py-2.5 text-[20px] leading-[1.4] font-bold tabular-nums md:text-[24px]" style={{ color: 'var(--poster-paper)' }}>{l.id}</div>
            <div className="mt-1.5 border-t-2 border-ink pt-1 text-[15px] leading-[1.5]">{l.text}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 text-[16px] leading-[1.6] font-bold"><Soft text="ในเลขสามตัวนี้ ไม่มีตัว r ให้นับ" /></div>
    </div>
  );
}

/* ── Does the claim match what happened? ────────────────────────────────────────── */

const Mark = ({ on, yes, no }: { on: boolean; yes: ReactNode; no: ReactNode }) => (
  <span className="flex aspect-square items-center justify-center rounded-[5px] md:aspect-auto md:h-11" style={{ background: on ? tint('sky') : 'var(--bg-card)' }}>{on ? yes : no}</span>
);

function Claims() {
  const icon = { 'aria-hidden': true, strokeWidth: 2.5, className: 'h-[62%] w-[62%] text-ink' } as const;
  const rows = [
    { who: 'นักพยากรณ์อากาศที่ดี', claim: 90, says: 'บอกว่าฝนตก 90%', happened: 'ฝนตกจริง 9 ใน 10 วัน', hits: 9, yes: <CloudRain {...icon} />, no: <Sun {...icon} />, so: 'สองแถบยาวเท่ากัน เชื่อคำพูดได้' },
    { who: 'LLM', claim: 100, says: 'แสดงความมั่นใจเต็มที่ได้ทุกข้อ', happened: 'ถูกจริงแค่บางข้อ', hits: 6, yes: <Check {...icon} />, no: <X {...icon} />, so: 'สองแถบไม่เท่ากัน น้ำเสียงจึงไม่ใช่หลักฐาน' },
  ];
  return (
    <div className="flex flex-col text-ink">
      {rows.map((r, i) => (
        <div key={r.who}>
          {i > 0 && <Rule />}
          <div className="mb-3 text-[18px] leading-[1.45] font-extrabold">{r.who}</div>
          <div className="mb-1 text-[15px] leading-[1.5]">{r.says}</div>
          <div aria-hidden className="h-7 rounded-[5px]" style={{ width: `${r.claim}%`, background: tint('sun') }} />
          <div aria-hidden className="mt-1.5 grid grid-cols-10 gap-[3px]">{Array.from({ length: 10 }, (_, k) => <Mark key={k} on={k < r.hits} yes={r.yes} no={r.no} />)}</div>
          <div className="mt-1 text-[15px] leading-[1.5]">{r.happened}</div>
          <div className="mt-2 text-[16px] leading-[1.55] font-bold"><Phrases text={r.so} /></div>
        </div>
      ))}
    </div>
  );
}

/* ── The file stops at a line, a tool goes round it ─────────────────────────────── */

function Cutoff() {
  return (
    <div className="text-ink">
      <div className="relative h-[30px] text-[15px] leading-[1.5] font-bold">
        <span className="absolute left-[52%] -translate-x-1/2 whitespace-nowrap">เส้นตัดความรู้</span>
        <span className="absolute right-0">วันนี้</span>
      </div>
      <div className="relative grid h-[104px] grid-cols-[52%_1fr]">
        <div className="flex flex-col justify-center rounded-l-[12px] px-3 md:px-5" style={{ background: tint('teal') }}>
          <div className="text-[14px] leading-[1.5]">ในไฟล์ model</div>
          <div className="text-[17px] leading-[1.45] font-extrabold"><Soft text="สิ่งที่อ่านมา|ตอนฝึก" /></div>
        </div>
        <div className="flex items-center justify-center rounded-r-[12px] border-2 border-l-0 border-dashed border-ink px-2 text-center text-[16px] leading-[1.5] font-semibold"><span><Soft text="ไม่รู้|อะไรเลย" /></span></div>
        <div aria-hidden className="absolute -inset-y-1 left-[52%] w-[5px] -translate-x-1/2 bg-ink" />
        <div aria-hidden className="absolute -bottom-3 left-[78%] h-6 w-[3px] bg-ink" />
      </div>
      <div className="relative h-[184px]">
        <span className="absolute top-3 left-[78%] -translate-x-1/2 text-[15px] leading-[1.5] whitespace-nowrap">วันเปิดตัว</span>
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full"><path d="M97 0 V74 H94" {...inkLine} /></svg>
        <div className="absolute top-[48%] right-[5%] flex h-[52%] w-[46%] items-center justify-center gap-2 rounded-[12px] px-2" style={{ background: tint('sun') }}>
          <Art name="binoculars" className="h-[50px] w-[50px] min-[380px]:h-[58px] min-[380px]:w-[58px]" />
          <div className="text-[16px] leading-[1.45] font-bold"><Soft text="เครื่องมือ|ค้นเว็บ" /></div>
        </div>
        <ArrowLeft aria-hidden size={28} strokeWidth={2.5} className="absolute top-[74%] left-[44%] -translate-x-1/2 -translate-y-1/2" />
        {/* What the search brings back is read as text. It does not go into the file above. */}
        <div className="absolute top-[48%] left-0 flex h-[52%] w-[39%] items-center justify-center rounded-[12px] border-2 border-ink bg-card px-2 text-center text-[15px] leading-[1.45] font-semibold"><span><Soft text="ข้อความ|ที่ model อ่าน|ตอนตอบ" /></span></div>
      </div>
      <div className="mt-3 text-[16px] leading-[1.6] font-bold"><Soft text="ของวันนี้มาอยู่ในข้อความที่อ่าน ตัวไฟล์ยังหยุดที่เดิม" /></div>
    </div>
  );
}

/* ── Three gaps have a bridge, the last has none ────────────────────────────────── */

const GAPS: { want: string; by?: string }[] = [
  { want: 'คำนวณ|ให้เป๊ะ', by: 'ยืม|เครื่องคิดเลข' },
  { want: 'รู้ของใหม่', by: 'ค้นเว็บ' },
  { want: 'มั่วน้อยลง', by: 'ค้นแหล่งจริง|มายืนยัน' },
  { want: 'เจตนา ความเข้าใจ ความรับผิดชอบ' },
];

function Bridges() {
  return (
    <div className="text-ink">
      <div className="grid grid-cols-[64px_1fr] md:grid-cols-[150px_1fr]">
        <div className="flex items-center justify-center rounded-l-[12px] bg-ink px-1.5 text-center text-[16px] leading-[1.5] font-bold md:text-[18px]" style={{ color: 'var(--poster-paper)' }}><span><Soft text={'model เปล่า\u00A0ๆ'} /></span></div>
        <ul className="flex flex-col gap-3 py-3">
          {GAPS.map(g => (
            <li key={g.want} className="grid grid-cols-[1fr_1.15fr] items-stretch min-[380px]:grid-cols-[1fr_1.05fr]">
              {g.by
                ? <div className="my-2 flex min-h-[52px] items-center justify-center px-1.5 text-center text-[15px] leading-[1.45] font-semibold" style={{ background: tint('sun') }}><span><Soft text={g.by} /></span></div>
                : <div className="flex items-center justify-center text-center text-[15px] leading-[1.45]"><span><Soft text="ไม่มีเครื่องมือ|ไหนเติมให้ได้" /></span></div>}
              <div className="flex min-h-[68px] items-center rounded-[10px] px-2.5 py-2 text-[15px] min-[380px]:px-3 min-[380px]:text-[16px] leading-[1.45] font-bold md:px-5" style={{ background: tint(g.by ? 'teal' : 'coral') }}><span><Soft text={g.want} /></span></div>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-4 flex items-center gap-3 min-[380px]:gap-4">
        <Art name="ong-point" className="h-[90px] w-[98px] min-[380px]:h-[104px] min-[380px]:w-[118px]" />
        <Ink className="flex-1"><Soft text="คนที่ต้องรับผิดชอบ|การตัดสินใจ คือคุณเสมอ" /></Ink>
      </div>
    </div>
  );
}

export const LIMITS: Record<string, ReactElement> = {
  'limits-two-kinds': (
    <LessonFigure title="บางเรื่องรุ่นหน้าดีขึ้น บางเรื่องกี่รุ่นก็ติดที่เดิม" note="ความยาวของแถบวาดให้เห็นภาพ">
      <TwoKinds />
    </LessonFigure>
  ),
  'limits-strawberry-lumps': (
    <LessonFigure title="มันนับตัวอักษรพลาด เพราะไม่ได้เห็นทีละตัว" note={<Phrases text="เลขจากตัวหั่นคำจริงที่ GPT-4o ใช้ (o200k_base) เมื่อใส่คำนี้คำเดียว จะหั่นตรงไหน ขึ้นกับ model แต่ละตัว" />}>
      <Lumps />
    </LessonFigure>
  ),
  'limits-claim-and-truth': (
    <LessonFigure title="คำว่ามั่นใจ ควรตรงกับความถูกต้องจริง" note="จำนวนข้อที่ LLM ตอบถูกสมมติขึ้นให้เห็นภาพ">
      <Claims />
    </LessonFigure>
  ),
  'limits-cutoff-detour': (
    <LessonFigure title="ความรู้หยุดที่เส้นหนึ่ง เรื่องหลังจากนั้นต้องไปค้น" lead={<Phrases text="แม้แต่ model ที่เพิ่งเปิดตัว ก็มีช่วงที่มันไม่รู้อะไรเลย" />} note="ระยะบนเส้นเวลาวาดให้เห็นภาพ">
      <Cutoff />
    </LessonFigure>
  ),
  'limits-bridges': (
    <LessonFigure title="สามข้อมีสะพานอ้อมไปได้ ข้อสุดท้ายไม่มี">
      <Bridges />
    </LessonFigure>
  ),
};

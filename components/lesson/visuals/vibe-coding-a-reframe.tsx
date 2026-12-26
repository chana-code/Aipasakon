import type { ReactElement, ReactNode } from 'react';
import { ArrowLeft, Lock, Undo2, X } from 'lucide-react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { Split } from '../parts';
import { tint, type Tint } from '../visual-data';

/** Every pair of parts as one square: row meets column once. The side grows by parts, the area by pairs. */
function Pairs({ parts, pairs, tint: t }: { parts: number; pairs: number; tint: Tint }) {
  return (
    <div className="text-ink">
      <div className="mb-2 text-[15px] leading-[1.5]"><span className="text-[17px] font-bold">{parts} ชิ้น</span> จับได้ <span className="text-[24px] leading-[1.2] font-extrabold tabular-nums">{pairs}</span> คู่</div>
      <div aria-hidden className="flex flex-col gap-[2px]">
        {Array.from({ length: parts - 1 }, (_, r) => (
          <div key={r} className="flex gap-[2px]">{Array.from({ length: r + 1 }, (_, c) => <span key={c} className="h-[12px] w-[12px] rounded-[2px]" style={{ background: tint(t) }} />)}</div>
        ))}
      </div>
    </div>
  );
}
const PairsGrow = () => (
  <LessonFigure title="ชิ้นส่วนเพิ่มสี่เท่า คู่ที่ต้องระวังเพิ่มเกือบยี่สิบเท่า" lead={<Phrases text="หนึ่งช่องคือหนึ่งคู่ แก้ฝั่งหนึ่ง อีกฝั่งอาจพัง" />} note="ในแอปจริงไม่ใช่ทุกคู่จะคุยกัน แต่ทิศทางเป็นแบบนี้เสมอ">
    <div className="flex flex-wrap items-end gap-x-7 gap-y-6 md:flex-nowrap md:justify-between">
      <Pairs parts={5} pairs={10} tint="coral" />
      <Pairs parts={10} pairs={45} tint="coral" />
      <Pairs parts={20} pairs={190} tint="coral" />
    </div>
  </LessonFigure>
);

function Input({ label, wrong, children }: { label: string; wrong?: string; children?: ReactNode }) {
  return (
    <div>
      <div className="mb-1 flex justify-between gap-3 text-[14px] leading-[1.5]"><span className="font-semibold">{label}</span>{wrong && <span>{wrong}</span>}</div>
      <div className="min-h-[38px] rounded-[8px] border-2 border-ink px-3 py-1 text-[15px] leading-[1.6]" style={{ background: wrong ? tint('coral') : 'var(--bg-card)' }}>{children}</div>
    </div>
  );
}
function Form({ who, does, children }: { who: string; does: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col text-ink">
      <div className="text-[18px] leading-[1.5] font-bold">{who}</div>
      <div className="mb-3 text-[15px] leading-[1.6] text-fg-2"><Phrases text={does} /></div>
      <div className="flex flex-1 flex-col gap-2.5 rounded-[16px] bg-card p-3.5 md:p-4">{children}</div>
    </div>
  );
}
const Buttons = ({ back }: { back: boolean }) => (
  <div className="mt-auto flex gap-2.5 pt-1 text-[15px] leading-[1.5] font-semibold">
    <span className="flex flex-1 items-center justify-center gap-1.5 rounded-[8px] border-2 border-ink py-1.5" style={back ? { background: tint('coral') } : undefined}>{back && <ArrowLeft aria-hidden size={18} strokeWidth={3} />}ย้อนกลับ</span>
    <span className="flex-1 rounded-[8px] border-2 border-ink py-1.5 text-center" style={back ? undefined : { background: tint('leaf') }}>ถัดไป</span>
  </div>
);
/** One form, filled in twice. */
const TwoWaysToFill = () => (
  <LessonFigure title="ฟอร์มเดียวกัน คุณทดสอบแบบหนึ่ง คนจริงอาจกรอกอีกแบบ" note="ช่องและข้อความในฟอร์มเป็นตัวอย่างสมมติ">
    <Split className="gap-y-6">
      <Form who="คุณตอนทดสอบ" does="ทุกช่องเป็นไปตามคาด">
        <Input label="ชื่อ">สมชาย</Input>
        <Input label="เบอร์">08x xxx xxxx</Input>
        <Input label="อีเมล">somchai@example.com</Input>
        <Buttons back={false} />
      </Form>
      <Form who="คนจริง" does="ทุกช่องมีเรื่องที่คุณไม่ได้นึกถึง">
        <Input label="ชื่อ" wrong="ยาวห้าพันตัวอักษร">ข้อความที่วางมาทั้งก้อน ข้อความที่วางมาทั้งก้อน ข้อความที่วาง...</Input>
        <Input label="เบอร์" wrong="เว้นว่างไว้" />
        <Input label="อีเมล" wrong="วางเบอร์โทรมา">08x xxx xxxx</Input>
        <Buttons back />
      </Form>
    </Split>
  </LessonFigure>
);

const Change = ({ bad = false, unsure = false }: { bad?: boolean; unsure?: boolean }) => (
  <span className="flex h-11 min-w-0 flex-1 items-center justify-center text-[20px] font-extrabold text-ink" style={{ background: tint(bad || unsure ? 'coral' : 'sky') }}>{unsure ? '?' : bad ? <X aria-hidden size={22} strokeWidth={3.5} /> : null}</span>
);
const Save = () => <span className="h-11 w-3 shrink-0 rounded-[4px] bg-[var(--ink)]" />;
function Rank({ n, name, works, drawing, says }: { n: number; name: string; works: string; drawing: ReactNode; says: string }) {
  return (
    <div className="text-ink md:grid md:grid-cols-[190px_1fr] md:items-center md:gap-x-6">
      <div className="mb-2.5 flex items-center gap-2.5 md:mb-0">
        <span className="text-[34px] leading-[1.1] font-extrabold tabular-nums">{n}</span>
        <div><div className="text-[18px] leading-[1.4] font-extrabold">{name}</div><div className="text-[14px] leading-[1.5]"><Phrases text={works} /></div></div>
      </div>
      <div>{drawing}<div className="mt-2 text-[15px] leading-[1.6]"><Phrases text={says} /></div></div>
    </div>
  );
}
/** The same five changes, worked on in three ways. */
const ThreeRanks = () => (
  <LessonFigure
    title="แก้ห้าอย่างเท่ากัน ต่างกันที่วิธีทำ"
    note="อันที่พังและอันที่อันตรายเป็นตัวอย่างสมมติ"
    lead={<><span className="rounded-[4px] px-1 font-semibold whitespace-nowrap text-ink" style={{ background: tint('sky') }}>ช่องฟ้า</span> คือการแก้หนึ่งอย่าง <span className="rounded-[4px] px-1 font-semibold whitespace-nowrap" style={{ background: 'var(--ink)', color: 'var(--poster-paper)' }}>แท่งดำ</span> คือจุดเซฟ</>}
  >
    <div className="flex flex-col gap-6 md:gap-7">
      <Rank n={1} name="Prompter" works="สั่งรวดเดียว แล้วลุ้น" says="พังแล้วบอกไม่ได้ว่าตัวไหน และไม่รู้จะถอยไปตรงไหน"
        drawing={<div className="flex overflow-hidden rounded-[8px]">{[0, 1, 2, 3, 4].map(i => <Change key={i} unsure />)}</div>} />
      <Rank n={2} name="Operator" works="เซฟก่อน แก้ทีละอย่าง" says="รู้ทันทีว่าอันที่สามพัง ถอยกลับไปจุดเซฟก่อนหน้า"
        drawing={
          <div>
            <div className="flex items-center gap-[5px]"><Save /><Change /><Save /><Change /><Save /><Change bad /><span className="h-11 flex-[2.35] rounded-[4px] border-2 border-dashed border-ink" /></div>
            <div className="grid grid-cols-5 text-ink"><span className="col-start-3 ml-[20px] flex items-center"><Undo2 aria-hidden size={26} strokeWidth={3} /></span></div>
          </div>
        } />
      <Rank n={3} name="Architect" works="ดูแผนที่ ก่อนแตะ" says="รู้ก่อนว่าอันไหนอยู่ในเขตอันตราย และเชื่อมกับส่วนไหน"
        drawing={
          <div className="flex items-center gap-[5px]"><Save /><Change /><Save /><Change /><Save /><Change /><Save /><Change /><span className="flex h-14 flex-[1.2] items-center justify-center rounded-[8px] border-[3px] border-dashed border-ink" style={{ background: tint('coral') }}><Lock aria-hidden size={22} strokeWidth={3} /></span></div>
        } />
    </div>
  </LessonFigure>
);

export const REFRAME: Record<string, ReactElement> = {
  'reframe-same-form-two-people': <TwoWaysToFill />,
  'reframe-pairs-grow-faster': <PairsGrow />,
  'reframe-three-ways-to-change': <ThreeRanks />,
};

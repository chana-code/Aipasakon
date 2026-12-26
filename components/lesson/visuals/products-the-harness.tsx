import type { ReactElement, ReactNode } from 'react';
import { CornerDownLeft, CornerDownRight, FileText, Globe, NotebookPen, RotateCw } from 'lucide-react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { Art, Ink, Slip } from '../parts';
import { Cut } from '../ProductsText';
import { tint } from '../visual-data';

const PARTS = [
  { saw: '“ทองวันนี้|ราคาเท่าไหร่”', does: 'ค้นเว็บ', Icon: Globe },
  { saw: 'แนบไฟล์ PDF', does: 'อ่านไฟล์', Icon: FileText },
  { saw: 'จำได้ว่าคุณทำงาน|สายการตลาด', does: 'ความจำ', Icon: NotebookPen },
  { saw: 'ทำต่อเองจนได้คำตอบ', does: 'วงจรวนซ้ำ', Icon: RotateCw },
];

/** A small block that only guesses, sitting inside the big one that does everything you noticed. */
const Ring = () => (
  <LessonFigure title={'สิ่งที่คุณใช้จริง คือก้อนที่ห่อ\u00A0model'}>
    <div className="rounded-[20px] p-4 text-ink md:p-6" style={{ background: tint('sun') }}>
      <div className="flex flex-wrap items-baseline gap-x-2.5">
        <span className="text-[22px] leading-[1.4] font-extrabold md:text-[24px]">harness</span>
        <span className="text-[15px] leading-[1.6]">ชั้นที่ห่ออยู่ข้างนอก</span>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-5 md:grid-cols-[1fr_210px_1fr] md:gap-x-6">
        {PARTS.map(({ saw, does, Icon }, i) => (
          <div key={does} className={`flex flex-col ${i < 2 ? '' : 'order-3'} ${i % 2 ? 'md:col-start-3' : 'md:col-start-1'} ${i < 2 ? 'md:row-start-1' : 'md:row-start-2'}`}>
            <div className="flex items-center gap-2 text-[17px] leading-[1.5] font-bold"><Icon aria-hidden size={20} strokeWidth={2.5} className="shrink-0" />{does}</div>
            <div className="mt-0.5 text-[15px] leading-[1.6]"><Cut text={saw} /></div>
          </div>
        ))}
        <div className="order-2 col-span-2 md:col-span-1 md:col-start-2 md:row-span-2 md:row-start-1">
          <div className="mx-auto flex h-full w-[200px] flex-col justify-center rounded-[14px] px-4 py-4 text-center" style={{ background: 'var(--ink)', color: 'var(--poster-paper)' }}>
            <div className="text-[22px] leading-[1.4] font-extrabold">model</div>
            <div className="text-[16px] leading-[1.6] font-semibold">เดาคำถัดไป</div>
            <div className="mt-1.5 text-[14px] leading-[1.6]"><Phrases text="ไม่มีมือ ไม่มีสายเน็ต ไม่มีความจำ" /></div>
          </div>
        </div>
      </div>
    </div>
  </LessonFigure>
);

function Turn({ side, last, children }: { side: 'model' | 'harness'; last?: boolean; children: ReactNode }) {
  const right = side === 'harness';
  const Arrow = right ? CornerDownLeft : CornerDownRight;
  return (
    <li className="flex flex-col md:grid md:grid-cols-[1fr_44px_1fr]">
      <div className={`w-[86%] rounded-[14px] p-3 text-[15px] leading-[1.6] text-ink md:w-auto md:p-4 ${right ? 'self-end md:col-start-3' : 'self-start md:col-start-1'}`} style={{ background: tint(right ? 'sun' : 'sky') }}>
        <div className="text-[14px] leading-[1.5] font-bold md:hidden">{side}</div>
        {children}
      </div>
      {!last && <Arrow aria-hidden size={30} strokeWidth={2.5} className={`mt-1 shrink-0 text-ink md:col-start-2 md:row-start-1 md:mx-auto md:mt-0 md:self-end ${right ? 'ml-[14%]' : 'mr-[14%] self-end'}`} />}
    </li>
  );
}

/** Two lanes. The left one only ever writes; every trip outside happens in the right one. */
const OrderSlip = () => (
  <LessonFigure title={'model แค่เขียนใบสั่ง harness\u00A0เป็นคนไปทำจริง'} lead="ถามราคาทองวันนี้หนึ่งครั้ง งานวิ่งไปกลับแบบนี้">
    <div className="mb-3 grid grid-cols-2 text-ink md:mb-4 md:gap-x-[44px]">
      <div className="flex items-center gap-2.5 md:items-end">
        <Art name="typewriter" className="h-[60px] w-[56px] md:h-[104px] md:w-[104px]" />
        <div className="text-[15px] leading-[1.5]"><div className="text-[18px] font-extrabold">model</div>ได้แต่เขียน</div>
      </div>
      <div className="flex items-center justify-end gap-2.5 md:items-end md:justify-start">
        <Art name="bicycle" className="h-[60px] w-[72px] md:h-[104px] md:w-[124px]" />
        <div className="text-[15px] leading-[1.5]"><div className="text-[18px] font-extrabold">harness</div>มีมือไปทำ</div>
      </div>
    </div>
    <ol className="flex flex-col gap-1">
      <Turn side="harness">
        ยื่นคำถามของคุณให้อ่าน
        <Slip label="แนบรายการเครื่องมือ" className="mt-2"><Phrases text="ค้นเว็บ อ่านไฟล์ รันคำสั่ง" /></Slip>
      </Turn>
      <Turn side="model">
        <Phrases text="ไม่รู้ราคาวันนี้ จึงเขียนแล้วหยุด" />
        <Slip label="ใบสั่ง" className="mt-2">ขอค้นเว็บ<br />คำค้น ราคาทองคำวันนี้</Slip>
      </Turn>
      <Turn side="harness">
        <Phrases text="ไปค้นมาให้จริง แล้วแปะผลต่อท้าย ส่งให้อ่านใหม่" />
      </Turn>
      <Turn side="model" last>
        <Phrases text="เห็นราคาทองอยู่ตรงหน้าแล้ว จึงเดาคำตอบให้คุณได้" />
      </Turn>
    </ol>
  </LessonFigure>
);

const Core = () => (
  <div className="flex h-[76px] w-[104px] shrink-0 flex-col items-center justify-center rounded-[12px]" style={{ background: 'var(--ink)', color: 'var(--poster-paper)' }}>
    <span className="text-[17px] leading-[1.4] font-extrabold">model</span>
    <span className="text-[13px] leading-[1.4]">ตัวเดียวกัน</span>
  </div>
);

const Loops = ({ n }: { n: number }) => (
  <span aria-hidden className="flex max-w-[156px] flex-wrap gap-1.5">
    {Array.from({ length: n }, (_, i) => <RotateCw key={i} size={20} strokeWidth={2.5} />)}
  </span>
);

/** The same block twice. Only the wrapper grows, and the work it can finish grows with it. */
const SameCore = () => (
  <LessonFigure
    title="model ตัวเดียวกัน แต่ทำงานได้คนละขนาด"
    lead="ลองนึกภาพสองตัวนี้ วิ่งอยู่บน model ตัวเดียวกัน"
    note={<Phrases text="ลูกศรวนหนึ่งอันคือวงจรหมุนหนึ่งรอบ จำนวนสมมติขึ้นให้เห็นภาพ" />}
  >
    <div className="grid items-end gap-6 md:grid-cols-[250px_1fr] md:gap-6">
      <div className="w-[232px] text-ink md:w-auto">
        <div className="mb-2 text-[17px] leading-[1.5] font-bold">ผู้ช่วยแชทธรรมดา</div>
        <div className="flex items-center gap-3 rounded-[16px] p-3" style={{ background: tint('sun') }}>
          <Core />
          <div className="min-w-0 text-[15px] leading-[1.5]"><Cut text="เครื่องมือ|จำกัด" /><div className="mt-2"><Loops n={1} /></div></div>
        </div>
        <Ink className="mt-2.5 !text-[15px]"><Cut text={'ตอบเป็นข้อความ|สวย\u00A0ๆ'} /></Ink>
      </div>
      <div className="text-ink">
        <div className="mb-2 text-[17px] leading-[1.5] font-bold">Claude Code</div>
        <div className="rounded-[16px] p-4 md:p-5" style={{ background: tint('sun') }}>
          <div className="flex flex-wrap gap-2">
            {['Read', 'Write', 'Edit', 'Bash'].map(t => <span key={t} className="rounded-[8px] bg-card px-3 py-1 font-mono text-[15px] leading-[1.6] font-semibold">{t}</span>)}
          </div>
          <div className="my-4 flex items-center gap-4"><Core /><Loops n={12} /></div>
          <div className="text-[15px] leading-[1.6]"><Phrases text={'เครื่องมือครบ และปล่อยให้วงจรหมุนยาว\u00A0ๆ'} /></div>
        </div>
        <Ink className="mt-2.5 !text-[15px]">แก้งานทั้งโปรเจกต์ได้</Ink>
      </div>
    </div>
  </LessonFigure>
);

export const PRODUCTS_THE_HARNESS: Record<string, ReactElement> = {
  'harness-wraps-model': <Ring />,
  'harness-order-slip': <OrderSlip />,
  'harness-same-core': <SameCore />,
};

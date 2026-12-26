import type { ReactElement } from 'react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { Art, Chip, Note, Slip, Split } from '../parts';
import { tint, type Tint } from '../visual-data';
import { Arrow, CodeSheet, Verdict } from './vibe-coding-b-parts';

/* 5.11 the-small-change */

/** The same five files on both sides, so only the number of marked lines differs. */
const FILES = [
  [70, 92, 55, 80, 64, 88, 46, 76, 60],
  [88, 60, 76, 50, 90, 70, 82, 56, 72],
  [58, 84, 68, 92, 74, 52, 86, 64, 80],
  [90, 72, 48, 82, 60, 94, 70, 54, 78],
  [66, 80, 90, 58, 74, 84, 50, 88, 62],
];
const MANY = [[0, 1, 3, 4, 7], [1, 2, 5, 6, 7, 8], [0, 3, 4, 5, 8], [2, 3, 4, 6, 7], [1, 2, 4, 5, 6, 8]];
const FEW = [[], [], [4, 5], [], []];

function Project({ marked }: { marked: number[][] }) {
  return (
    <div className="grid grid-cols-5 gap-1.5 rounded-[12px] p-2.5" style={{ background: 'var(--line)' }}>
      {FILES.map((lines, i) => <CodeSheet key={i} lines={lines} marked={marked[i]} />)}
    </div>
  );
}

function Order({ label, says, marked, look }: { label: string; says: string; marked: number[][]; look: string }) {
  return (
    <div className="flex flex-col gap-3">
      <Slip label={label} className="md:min-h-[118px]"><Phrases text={says} /></Slip>
      <Project marked={marked} />
      <div className="text-[17px] leading-[1.5] font-bold text-ink"><Phrases text={look} /></div>
    </div>
  );
}

function Room({ name, color }: { name: string; color?: Tint }) {
  return (
    <div className="flex h-[64px] items-center justify-center rounded-t-[10px] px-1 text-center text-[15px] leading-[1.4] font-bold text-ink md:h-[76px] md:text-[18px]" style={{ background: color ? tint(color) : 'var(--bg-card)' }}>
      {name}
    </div>
  );
}

type StepRow = [n: number, name: string, says?: string];
function Phase({ name, color, steps, children }: { name: string; color: Tint; steps: StepRow[]; children?: ReactElement }) {
  return (
    <div className="flex flex-col rounded-[14px] px-3.5 py-3 text-ink" style={{ background: tint(color) }}>
      <div className="mb-1.5 text-[14px] leading-[1.5]"><Phrases text={name} /></div>
      <div className="flex flex-col gap-2">
        {steps.map(([n, title, says]) => (
          <div key={n} className="grid grid-cols-[24px_1fr] gap-x-2">
            <span className="text-[24px] leading-[1.15] font-extrabold tabular-nums">{n}</span>
            <span className="min-w-0 pt-[2px] leading-[1.55]">
              <span className="block text-[16px] font-bold"><Phrases text={title} /></span>
              {says && <span className="block text-[14px]"><Phrases text={says} /></span>}
            </span>
          </div>
        ))}
      </div>
      {children}
    </div>
  );
}

export const SMALL_CHANGE: Record<string, ReactElement> = {
  'small-change-suspects': (
    <LessonFigure
      title={'เปลี่ยนเยอะ\u00A0ตัวการซ่อนได้ทุกที่ เปลี่ยนอย่างเดียว\u00A0เหลือที่เดียวให้ดู'}
      lead={<>ไฟล์ชุดเดียวกัน <Chip tint="coral">แถบสีส้ม</Chip> คือบรรทัดที่เพิ่งเปลี่ยน พอมีอะไรพัง ต้องไล่ดูแถบสีส้มทุกแถบ</>}
      note="จำนวนไฟล์และแถบ วาดขึ้นให้เห็นภาพ"
    >
      <Split className="gap-7">
        <Order
          label="สั่งห้าอย่างรวดเดียว"
          says="ช่วยเพิ่มปุ่มล็อกอิน เพิ่มหน้าโปรไฟล์ เปลี่ยนสีปุ่มเป็นน้ำเงิน ทำให้รูปขึ้นเร็วขึ้น แล้วก็เพิ่มช่องค้นหาด้วย"
          marked={MANY}
          look="หลายสิบบรรทัด หลายไฟล์ ตัวการอยู่แถบไหนก็ได้"
        />
        <Order
          label="สั่งอย่างเดียว"
          says="เปลี่ยนสีปุ่มล็อกอินเป็นน้ำเงิน"
          marked={FEW}
          look="ไม่กี่บรรทัด อยู่ที่เดียว รู้ทันทีว่าต้องดูตรงไหน"
        />
      </Split>
    </LessonFigure>
  ),
  'small-change-hidden-link': (
    <LessonFigure title="แตะล็อกอิน แต่จ่ายเงินพัง เพราะสองส่วนนี้ผูกกันอยู่ใต้ผิว">
      <div className="grid grid-cols-4 gap-1.5 text-center text-[15px] leading-[1.5] font-semibold text-ink md:gap-3 md:text-[16px]">
        <div className="flex flex-col items-center gap-0.5">คุณแตะที่นี่<Arrow to="down" size={24} /></div>
        <div className="col-start-4 flex flex-col items-center justify-end gap-0.5">พังที่นี่<Arrow to="down" size={24} /></div>
      </div>
      <div className="mt-1 grid grid-cols-4 gap-1.5 md:gap-3">
        <Room name="ล็อกอิน" color="sun" />
        <Room name="โปรไฟล์" />
        <Room name="ค้นหา" />
        <Room name="จ่ายเงิน" color="coral" />
      </div>
      <div className="relative rounded-b-[14px] px-4 pt-[76px] pb-4 text-center" style={{ background: 'var(--ink)', color: 'var(--poster-paper)' }}>
        <div aria-hidden className="absolute top-0 right-[calc(11.8%-1.5px)] left-[calc(11.8%-1.5px)] h-[56px] rounded-b-[14px] border-3 border-t-0 border-dashed" style={{ borderColor: 'var(--poster-paper)' }} />
        <svg aria-hidden viewBox="0 0 20 14" className="absolute top-[2px] right-[calc(11.8%-10px)] h-[14px] w-[20px]"><path d="M10 0 20 14H0Z" fill="var(--poster-paper)" /></svg>
        <div className="text-[16px] leading-[1.6] font-bold"><Phrases text={'ข้อมูลที่ล็อกอินส่งต่อให้จ่ายเงินใช้เงียบ\u00A0ๆ'} /></div>
        <div className="mt-1 text-[15px] leading-[1.65]"><Phrases text="แก้ล็อกอิน ข้อมูลที่ส่งต่อก็เปลี่ยนรูป จ่ายเงินที่รอรับของเดิมเลยพัง" /></div>
      </div>
      <Note className="mt-4">สิ่งที่คุณเห็นมีแค่สี่กล่องด้านบน เส้นที่ผูกกันอยู่ใต้ผิวแบบนี้เรียกว่า coupling</Note>
    </LessonFigure>
  ),
  'small-change-loop': (
    <LessonFigure title="หนึ่งวงรอบคือหนึ่งการเปลี่ยน และสี่ขั้นแรก ยังไม่แก้อะไรเลย">
      <div className="relative pr-8 md:pr-0 md:pb-11">
        <div className="flex flex-col gap-2 md:grid md:grid-cols-[212fr_184fr_228fr] md:gap-3">
          <Phase name="ยังไม่แตะโค้ด" color="sky" steps={[[1, 'ทำจุดเซฟ'], [2, 'บอกเป็นประโยคเดียว', 'ว่ารอบนี้จะเปลี่ยนอะไร'], [3, 'ชี้ว่าของอยู่ตรงไหน'], [4, 'ให้ AI วางแผนก่อน', 'จะแก้ไฟล์ไหน กระทบส่วนไหนบ้าง']]} />
          <Phase name="ลงมือ" color="sun" steps={[[5, 'แก้แค่อย่างเดียว', 'ตามประโยคในข้อ\u00A02']]}>
            <div className="hidden flex-1 items-center justify-center md:flex"><Art name="sprout-fix" className="h-[132px] w-[144px]" /></div>
          </Phase>
          <Phase name="ดูผล" color="teal" steps={[[6, 'ตรวจของที่แก้ และของข้าง\u00A0ๆ'], [7, 'เซฟอีกจุด หรือถอยกลับ']]}>
            <div className="mt-2.5 grid gap-1.5">
              <div className="rounded-[10px] bg-card px-3 py-2"><Verdict ok>ผ่าน ทำจุดเซฟใหม่</Verdict></div>
              <div className="rounded-[10px] bg-card px-3 py-2"><Verdict ok={false}>ไม่ผ่าน ถอยไปจุดเซฟในข้อ 1</Verdict></div>
            </div>
          </Phase>
        </div>
        {/* The way back to step 1: up the right side on a phone, along the bottom on a wide screen. */}
        <div aria-hidden className="absolute top-[50px] right-[13px] bottom-[110px] w-4 rounded-r-[12px] border-3 border-l-0 border-ink md:hidden" />
        <svg aria-hidden viewBox="0 0 14 20" className="absolute top-[42px] right-[25px] h-[20px] w-[14px] md:hidden"><path d="M0 10 14 0V20Z" fill="var(--ink)" /></svg>
        <div aria-hidden className="absolute right-[18%] bottom-[14px] left-[16%] hidden h-[26px] rounded-b-[12px] border-3 border-t-0 border-ink md:block" />
        <svg aria-hidden viewBox="0 0 20 14" className="absolute bottom-[34px] left-[16%] hidden h-[14px] w-[20px] -translate-x-[8.5px] md:block"><path d="M10 0 20 14H0Z" fill="var(--ink)" /></svg>
      </div>
      <Note className="mt-3 font-semibold md:mt-0 md:text-center">วนกลับไปข้อ 1 สำหรับการเปลี่ยนถัดไป</Note>
    </LessonFigure>
  ),
};

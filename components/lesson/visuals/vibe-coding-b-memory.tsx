import type { ReactElement, ReactNode } from 'react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { Ink } from '../parts';
import { tint, type Tint } from '../visual-data';
import { Arrow, Tight, Verdict } from './vibe-coding-b-parts';

/* 5.13 external-memory */

const KEEP = 'ไฟล์นี้ห้ามแตะ เพราะ\u00A0Safari\u00A0พัง';

type Strip = { text: string; color?: Tint };
/** The reading window. Always the same size; only what is inside changes. */
function Window({ when, strips, full = false, children }: { when: string; strips: Strip[]; full?: boolean; children?: ReactNode }) {
  return (
    <div className="grid grid-cols-[76px_1fr] gap-x-3 md:block">
      <div className="pt-1 text-[16px] leading-[1.5] font-bold text-ink md:mb-2 md:pt-0 md:text-[17px]"><Phrases text={when} /></div>
      <div className="min-w-0">
        <div className="flex h-[156px] flex-col gap-[3px] rounded-[12px] border-3 border-ink p-1.5 md:h-[212px]" style={{ background: 'var(--line)' }}>
          {strips.map((s, i) => (
            <div key={i} className={`flex items-center rounded-[5px] px-2 py-[2px] text-[13px] leading-[1.5] text-ink ${full ? 'min-h-0 flex-1' : ''} ${s.color ? 'font-semibold' : ''}`} style={{ background: s.color ? tint(s.color) : 'var(--bg-card)' }}>
              <span><Phrases text={s.text} /></span>
            </div>
          ))}
          {!strips.length && <div className="m-auto text-[15px] text-fg-3">ว่างเปล่า</div>}
        </div>
        {children && <div className="mt-2">{children}</div>}
      </div>
    </div>
  );
}

/** One work session: it reads the file when it starts, writes to it when it ends, then it is gone. */
function Session({ day }: { day: string }) {
  return (
    <>
      <div className="col-start-1 flex min-w-0 flex-col justify-between gap-3 rounded-[14px] p-3.5 text-[15px] leading-[1.55] text-ink md:grid md:grid-cols-[1fr_auto] md:gap-y-7 md:px-5" style={{ background: tint('sky') }}>
        <div className="md:col-start-2"><b className="font-bold">เริ่มงาน</b> อ่านไฟล์ก่อน</div>
        <div className="text-[18px] leading-[1.4] font-extrabold md:col-start-1 md:row-span-2 md:row-start-1 md:self-center md:text-[21px]">{day}</div>
        <div className="md:col-start-2"><b className="font-bold">จบงาน</b> อัปเดตไฟล์</div>
      </div>
      <div className="col-start-2 flex flex-col justify-between py-3"><Arrow to="left" /><Arrow to="right" /></div>
    </>
  );
}
const Gone = () => <div className="col-start-1 py-2.5 text-center text-[14px] leading-[1.5] text-fg-2"><Phrases text={'ปิดรอบแล้ว ช่องของ\u00A0AI\u00A0ว่างเปล่า'} /></div>;

const FILES: [string, string][] = [
  ['docs/system-map.md', 'มีอะไรบ้าง และเชื่อมกันยังไง'],
  ['docs/decisions.md', 'ทำไมถึงเลือกแบบนี้'],
  ['docs/status.md', 'ตอนนี้ไปถึงไหนแล้ว'],
];
const File = ({ children }: { children: ReactNode }) => <span className="inline-block rounded-[8px] bg-card px-2.5 py-1 font-mono text-[14px] leading-[1.6] font-medium text-ink">{children}</span>;

export const MEMORY: Record<string, ReactElement> = {
  'memory-window-fills': (
    <LessonFigure title={'ช่องอ่านของ AI ใหญ่เท่าเดิมทั้งวัน พอเต็ม\u00A0รายละเอียดเก่าก็หลุด'}>
      <div className="grid gap-5 md:grid-cols-3 md:gap-4">
        <Window when="ตอนเช้า" strips={[{ text: 'ไฟล์ที่ AI เปิดอ่าน' }, { text: KEEP, color: 'sun' }, { text: 'ข้อความที่คุยกัน' }]} />
        <Window
          when="ช่องเต็ม" full
          strips={[{ text: 'สรุปย่อของเก่า', color: 'sky' }, { text: 'ไฟล์ที่ AI เปิดอ่าน' }, { text: 'ผลลัพธ์จากคำสั่ง' }, { text: 'ข้อความที่คุยกัน' }, { text: 'ข้อความที่คุยกัน' }]}
        >
          <div className="rounded-[5px] border-2 border-dashed border-ink px-2 py-[3px] text-[13px] leading-[1.5] font-semibold text-ink" style={{ background: tint('sun') }}><Phrases text={KEEP} /></div>
          <Verdict ok={false} className="mt-1.5">{'หลุดออกจากช่อง AI\u00A0ไม่เห็นแล้ว'}</Verdict>
        </Window>
        <Window when="รอบใหม่ พรุ่งนี้" strips={[]}>
          <div className="text-[14px] leading-[1.55] text-ink"><Phrases text="บทสนทนาเมื่อวาน ไม่ได้ตามมาด้วย" /></div>
        </Window>
      </div>
    </LessonFigure>
  ),
  'memory-file-outlives': (
    <LessonFigure title="รอบคุยจบแล้วหายไป แต่ไฟล์อยู่ต่อ งานจึงไม่ขาดตอน">
      <div className="grid grid-cols-[1fr_28px_112px] gap-x-2.5 md:grid-cols-[1fr_28px_220px] md:gap-x-4">
        <div className="col-start-3 row-span-5 row-start-1 flex flex-col items-center justify-between rounded-[14px] px-2.5 py-4 text-center text-ink" style={{ background: tint('sun') }}>
          <div className="text-[17px] leading-[1.45] font-extrabold"><Tight text="ไฟล์|ความจำ" /></div>
          <div className="grid gap-3 text-[14px] leading-[1.5] md:text-[15px]"><span>แผนที่ระบบ</span><span><Tight text="บันทึก|การตัดสินใจ" /></span><span>สถานะ</span></div>
          <div className="text-[14px] leading-[1.5] font-semibold md:text-[15px]"><Tight text="อยู่ในโปรเจกต์|ตลอด" /></div>
        </div>
        <Session day="เมื่อวาน" />
        <Gone />
        <Session day="วันนี้" />
        <Gone />
        <Session day="พรุ่งนี้" />
      </div>
    </LessonFigure>
  ),
  'memory-where-it-lives': (
    <LessonFigure title="CLAUDE.md ไฟล์เดียว พาความจำสามไฟล์ เข้ามาทุกรอบ">
      <div className="rounded-[18px] p-3 md:p-4" style={{ background: 'var(--line)' }}>
        <div className="mb-2 px-1 text-[15px] leading-[1.5] font-semibold text-ink">เครื่องของคุณ</div>
        <div className="grid gap-3 md:grid-cols-[1.75fr_1fr]">
          <div className="rounded-[14px] p-3.5 text-ink md:p-4" style={{ background: tint('leaf') }}>
            <div className="mb-2 text-[15px] leading-[1.5]">โฟลเดอร์โปรเจกต์</div>
            <File>CLAUDE.md</File>
            {/* The branches of the file tree. */}
            <div className="relative ml-4 pt-3">
              <span aria-hidden className="absolute top-0 left-0 h-3 w-[3px]" style={{ background: 'var(--ink)' }} />
              {FILES.map(([name, asks], i) => (
                <div key={name} className={`relative border-ink pl-6 ${i < FILES.length - 1 ? 'border-l-3 pb-3' : 'ml-[3px]'}`}>
                  <span aria-hidden className={`absolute top-0 left-[-3px] h-[17px] w-[22px] border-b-3 border-ink ${i === FILES.length - 1 ? 'border-l-3' : ''}`} />
                  <File>@{name}</File>
                  <div className="mt-0.5 text-[15px] leading-[1.6]"><Phrases text={asks} /></div>
                </div>
              ))}
            </div>
            <div className="mt-3 border-t-2 border-ink pt-2.5 text-[14px] leading-[1.6] font-semibold"><Phrases text="มีประวัติใน git คนที่ทำโปรเจกต์ด้วยกันเห็น" /></div>
          </div>
          <div className="flex flex-col rounded-[14px] p-3.5 text-ink md:p-4" style={{ background: tint('sky') }}>
            <div className="mb-2 text-[15px] leading-[1.5]">นอกโฟลเดอร์โปรเจกต์</div>
            <div className="text-[17px] leading-[1.45] font-bold">auto memory</div>
            <div className="text-[15px] leading-[1.6]"><Phrases text="โน้ตที่ Claude Code จดเองระหว่างทำงาน" /></div>
            <div className="mt-3 border-t-2 border-ink pt-2.5 text-[14px] leading-[1.6] font-semibold md:mt-auto"><Phrases text="ไม่มีประวัติใน git คนอื่นไม่เห็น" /></div>
          </div>
        </div>
      </div>
      <Arrow to="down" className="mx-auto my-1.5" />
      <Ink className="text-center">ถูกโหลดเข้าช่องของ AI ทุกครั้งที่เริ่มรอบใหม่</Ink>
    </LessonFigure>
  ),
};

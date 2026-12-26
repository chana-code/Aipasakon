import type { ReactElement } from 'react';
import { X } from 'lucide-react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { Chip, Slip } from '../parts';
import { tint, type Tint } from '../visual-data';
import { Arrow, Tight, Verdict } from './vibe-coding-b-parts';

/* 5.14 pointing-precisely */

const AREAS = ['หน้าบ้าน', 'หลังบ้าน', 'ระบบล็อกอิน', 'ที่เก็บข้อมูล', 'ที่ฝากเว็บ'];
const FAULT = 2;
const Dot = () => <span aria-hidden className="inline-block h-[11px] w-[11px] rounded-full" style={{ background: 'var(--ink)' }} />;

/** The same five areas of one project. Blue = what the AI picked up to change; the dot never moves. */
function Project({ picked, hurt = [] }: { picked: number[]; hurt?: number[] }) {
  return (
    <div className="flex flex-col gap-1 rounded-[12px] p-2" style={{ background: 'var(--line)' }}>
      {AREAS.map((name, i) => (
        <div key={name} className={`flex items-center justify-between rounded-[6px] px-2.5 py-1 text-[14px] leading-[1.5] text-ink ${picked.includes(i) ? 'font-bold' : ''}`} style={{ background: picked.includes(i) ? tint('sky') : 'var(--bg-card)' }}>
          {name}
          {i === FAULT && <Dot />}
          {hurt.includes(i) && <X aria-hidden size={17} strokeWidth={3} />}
        </div>
      ))}
    </div>
  );
}

const Screen = ({ children }: { children: string }) => <div className="px-1 text-center text-[14px] leading-[1.5] text-ink md:text-[15px]"><Phrases text={children} /></div>;
function Source({ name, says }: { name: string; says: string }) {
  return (
    <div className="rounded-[12px] px-1.5 py-3 text-center text-ink md:px-3" style={{ background: tint('coral') }}>
      <div className="text-[15px] leading-[1.45] font-bold md:text-[17px]"><Tight text={name} /></div>
      <div className="mt-1 text-[14px] leading-[1.5] md:text-[15px]"><Phrases text={says} /></div>
    </div>
  );
}

type Part = 1 | 2 | 3;
const PART_TINT: Record<Part, Tint> = { 1: 'sun', 2: 'coral', 3: 'leaf' };
const PARTS: { n: Part; name: string; how: string }[] = [
  { n: 1, name: 'ที่ไหน', how: 'หน้าไหน หรือย่านไหน' },
  { n: 2, name: 'เห็นอะไร', how: 'ภาพหรือ error' },
  { n: 3, name: 'อยากให้เป็นอะไร', how: 'รอบนี้ขอแค่หาต้นตอ' },
];
const Mark = ({ n, children }: { n: Part; children: string }) => (
  <span className="grid grid-cols-[14px_1fr] gap-x-1 rounded-[8px] px-2 py-1 font-semibold" style={{ background: tint(PART_TINT[n]) }}>
    <span className="font-extrabold tabular-nums">{n}</span><span><Phrases text={children} /></span>
  </span>
);

export const POINTING: Record<string, ReactElement> = {
  'pointing-what-gets-picked': (
    <LessonFigure
      title={'ไม่บอกชื่อย่าน AI ต้องเดาเอง บอกชื่อย่าน\u00A0มันหยิบแค่ส่วนเดียว'}
      lead={<><Chip tint="sky">สีฟ้า</Chip> คือส่วนที่ AI หยิบมาแก้ <span className="inline-block"><Dot /> คือส่วนที่เสียจริง</span></>}
    >
      <div className="grid grid-cols-2 gap-x-3.5 gap-y-3 md:grid-cols-3 md:gap-x-5">
        <Slip label="คุณสั่งว่า" className="col-span-2">แก้ตรงนั้นในหน้านั้นให้หน่อย</Slip>
        <div>
          <Project picked={[0]} />
          <Verdict ok={false} className="mt-2">เดาผิดส่วน แก้คนละที่</Verdict>
        </div>
        <div>
          <Project picked={[0, 1, 2, 3]} hurt={[0, 1, 3]} />
          <Verdict ok={false} className="mt-2">{'หยิบเผื่อไว้กว้าง\u00A0ๆ ของข้าง\u00A0ๆ พังตาม'}</Verdict>
        </div>
        <Slip label="คุณสั่งว่า" className="col-span-2 mt-3 md:col-span-1 md:col-start-3 md:row-start-1 md:mt-0">อันนี้อยู่ในส่วนล็อกอิน</Slip>
        <div className="md:col-start-3 md:row-start-2"><Project picked={[2]} />
          <Verdict ok className="mt-2 max-md:hidden">ถูกส่วน ที่อื่นไม่ถูกแตะ</Verdict>
        </div>
        <Verdict ok className="self-center md:hidden">ถูกส่วน ที่อื่นไม่ถูกแตะ</Verdict>
      </div>
    </LessonFigure>
  ),
  'pointing-screen-and-source': (
    <LessonFigure title="สามอาการโผล่บนหน้าจอเหมือนกัน แต่ต้นตออยู่คนละย่าน">
      <div className="rounded-[14px] border-3 border-ink bg-card px-0.5 pt-2.5 pb-3.5">
        <div className="mb-2 text-center text-[15px] leading-[1.5] font-bold text-ink">สิ่งที่ตาคุณเห็น</div>
        <div className="grid grid-cols-3 gap-2 md:gap-4">
          <Screen>กดล็อกอิน แล้วไม่เข้า</Screen>
          <Screen>เซฟบทเดียว ขึ้นสองบรรทัด</Screen>
          <Screen>เนื้อหาบทเรียน ขึ้นเพี้ยน</Screen>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 py-1.5 md:gap-4">
        {[0, 1, 2].map(i => <Arrow key={i} to="down" className="mx-auto" />)}
      </div>
      <div className="grid grid-cols-3 gap-2 md:gap-4">
        <Source name="ระบบ|ล็อกอิน" says="การต่อกับ Google" />
        <Source name="ที่เก็บ|ข้อมูล" says="บทเดียว มีสองแถว" />
        <Source name="สคริปต์|แปลงเนื้อหา" says="เพี้ยนมา ตั้งแต่ต้นทาง" />
      </div>
      <div className="mt-4 text-[15px] leading-[1.65] text-fg-2">ถ้าชี้แค่สิ่งที่ตาเห็น AI มักไปแก้ที่หน้าจอแทน</div>
    </LessonFigure>
  ),
  'pointing-prompt-parts': (
    <LessonFigure title="คำสั่งที่ชี้ดี บอกครบทั้งสามส่วน">
      <div className="flex flex-wrap gap-1.5 rounded-[14px] bg-card p-3.5 text-[16px] leading-[1.6] text-ink md:p-4">
        <Mark n={1}>ที่หน้า /learn ส่วนรายการบทที่เซฟ</Mark>
        <Mark n={2}>(ภาพแนบ) เซฟบทเดียวแต่ขึ้นสองแถว</Mark>
        <Mark n={1}>{'น่าจะเป็นเรื่องข้อมูลใน\u00A0Supabase ไม่ใช่หน้าจอ'}</Mark>
        <Mark n={3}>หาต้นตอก่อน ยังไม่ต้องแก้</Mark>
      </div>
      <div className="mt-4 grid gap-2.5 md:grid-cols-3 md:gap-4">
        {PARTS.map(p => (
          <div key={p.n} className="grid grid-cols-[34px_1fr] items-center gap-x-2.5 text-ink">
            <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[8px] text-[19px] leading-none font-extrabold" style={{ background: tint(PART_TINT[p.n]) }}>{p.n}</span>
            <span className="text-[15px] leading-[1.55]"><b className="block text-[16px] font-bold">{p.name}</b>{p.how}</span>
          </div>
        ))}
      </div>
    </LessonFigure>
  ),
};

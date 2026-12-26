import type { ReactElement } from 'react';
import { Undo2, X } from 'lucide-react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { Chip } from '../parts';
import { tint } from '../visual-data';
import { Verdict } from './vibe-coding-b-parts';

/* 5.18 when-it-breaks */

const PUZZLES = ['ต้นตอเดิม', 'แก้ทับรอบแรก', 'แก้ทับรอบสอง'];
/** A stack of things nobody understands yet, one higher each time a fix is laid on top. */
function Pile({ high, when }: { high: number; when: string }) {
  return (
    <div className="flex min-w-0 flex-col justify-end text-center text-ink">
      <div className="flex flex-col-reverse gap-1">
        {PUZZLES.slice(0, high).map((name, i) => (
          <div key={name} className="flex h-[70px] flex-col items-center justify-center rounded-[10px]" style={{ background: tint(i ? 'sun' : 'coral') }}>
            <span aria-hidden className="text-[24px] leading-[1.1] font-extrabold">?</span>
            <span className="text-[14px] leading-[1.5]">{name}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 border-t-3 border-ink pt-2 text-[15px] leading-[1.5] font-bold md:text-[16px]">{when}</div>
    </div>
  );
}

type Version = 'good' | 'bad' | 'undo';
/** Versions in the order they were made. The one in use now is the solid one with the heavy frame. */
function Versions({ list, live }: { list: Version[]; live: number }) {
  return (
    <div aria-hidden className="flex gap-1.5">
      {list.map((v, i) => (
        <span key={i} className={`flex h-[30px] w-[30px] items-center justify-center rounded-[7px] text-ink ${i === live ? 'border-3 border-ink' : 'opacity-45'}`} style={{ background: tint(v === 'bad' ? 'coral' : 'leaf') }}>
          {v === 'bad' && <X size={17} strokeWidth={3} />}
          {v === 'undo' && <Undo2 size={17} strokeWidth={3} />}
        </span>
      ))}
    </div>
  );
}
type Place = { list: Version[]; live: number; ok: boolean; says: string };
function Moment({ name, does, host, main }: { name: string; does: string; host: Place; main: Place }) {
  return (
    <div className="grid gap-2 md:grid-cols-[196px_1fr] md:items-center md:gap-5">
      <div className="text-ink">
        <div className="text-[17px] leading-[1.5] font-bold">{name}</div>
        <div className="text-[15px] leading-[1.6]"><Phrases text={does} /></div>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {[host, main].map((p, i) => (
          <div key={i} className="rounded-[12px] bg-card px-3 py-2.5">
            <Versions list={p.list} live={p.live} />
            <Verdict ok={p.ok} className="mt-1.5">{p.says}</Verdict>
          </div>
        ))}
      </div>
    </div>
  );
}

/** What is still suspect after each cut. The dark dot is the culprit, always in the same spot. */
function Cut({ left, from, wide }: { left: string; from: number; wide: number }) {
  return (
    <div className="grid grid-cols-[86px_1fr] items-center gap-3 md:grid-cols-[110px_1fr]">
      <span className="text-[16px] leading-[1.4] font-bold text-ink">{left}</span>
      <div aria-hidden className="relative h-[36px] rounded-[8px]" style={{ background: 'var(--line)' }}>
        <span className="absolute inset-y-0 rounded-[8px]" style={{ left: `${from}%`, width: `${wide}%`, background: tint('coral') }} />
        <span className="absolute top-1/2 h-[13px] w-[13px] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ left: '69%', background: 'var(--ink)' }} />
      </div>
    </div>
  );
}

const SCRIPT: [n: number, name: string, says: string][] = [
  [1, 'หยุดเพิ่มโค้ด', 'อย่าเพิ่งสั่งแก้อะไรใหม่'],
  [2, 'ถอยกลับไปจุดที่ยังดี', 'ให้คนใช้งานได้ก่อน'],
  [3, 'หาว่าอะไรเปลี่ยนไป', 'แล้วลองใหม่ทีละก้าวเล็ก'],
];
const Badge = ({ n, className = '' }: { n: number; className?: string }) => (
  <span className={`flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full text-[16px] leading-none font-extrabold ${className}`} style={{ background: 'var(--ink)', color: 'var(--poster-paper)' }}>{n}</span>
);

export const BREAKS: Record<string, ReactElement> = {
  'breaks-puzzle-pile': (
    <LessonFigure
      title="รีบสั่งแก้ทับ กองปริศนายิ่งสูง ไม่ใช่ลดลง"
      lead={<>ทุกก้อนคือของที่คุณยังไม่เข้าใจ <Chip tint="sun">สีเหลือง</Chip> <span className="inline-block">คือที่ AI เดาแล้วแก้ทับลงไป</span></>}
    >
      <div className="grid grid-cols-3 gap-2.5 md:gap-6">
        <Pile high={1} when="ตอนพัง" />
        <Pile high={2} when="สั่งแก้เพิ่ม" />
        <Pile high={3} when="สั่งแก้อีก" />
      </div>
      <div className="mt-4 text-[15px] leading-[1.65] text-ink"><Phrases text="พอยังพังอยู่ คุณบอกไม่ได้แล้ว ว่าพังเพราะก้อนไหน" /></div>
    </LessonFigure>
  ),
  'breaks-roll-back-twice': (
    <LessonFigure title="ถอยที่ host ก่อน เว็บกลับมาทันที แล้วถอย main ให้ตรงกัน" lead={<Phrases text="แต่ละช่องคือหนึ่งเวอร์ชัน กรอบหนาคือตัวที่ใช้อยู่ตอนนี้" />}>
      <div className="mb-2.5 grid grid-cols-2 gap-2.5 text-[15px] leading-[1.5] font-semibold text-ink md:ml-[216px]">
        <span><Phrases text={'เว็บจริงที่\u00A0host'} /></span><span><Phrases text="main บน GitHub" /></span>
      </div>
      <div className="grid gap-5">
        <Moment name="ตอนพัง" does="ของพังขึ้นไปแล้วทั้งสองที่" host={{ list: ['good', 'good', 'bad'], live: 2, ok: false, says: 'คนใช้เจอ' }} main={{ list: ['good', 'good', 'bad'], live: 2, ok: false, says: 'พัง' }} />
        <Moment name="จังหวะแรก" does="กด Publish deploy ที่เวอร์ชันล่าสุดที่ยังดี" host={{ list: ['good', 'good', 'bad'], live: 1, ok: true, says: 'ใช้ได้แล้ว' }} main={{ list: ['good', 'good', 'bad'], live: 2, ok: false, says: 'ยังพังอยู่' }} />
        <Moment name="จังหวะที่สอง" does={'สั่ง AI revert แล้ว\u00A0push\u00A0ขึ้น\u00A0main'} host={{ list: ['good', 'good', 'bad', 'undo'], live: 3, ok: true, says: 'ใช้ได้' }} main={{ list: ['good', 'good', 'bad', 'undo'], live: 3, ok: true, says: 'ดีแล้ว' }} />
      </div>
      <div className="mt-5 border-t-2 border-ink pt-3.5 text-[15px] leading-[1.65] text-ink"><Phrases text="ถ้าหยุดแค่จังหวะแรก ใคร push เข้า main อีกครั้ง ของพังจะกลับขึ้นมาใหม่" />
        <Verdict ok={false} className="mt-2">ถอยได้แค่โค้ด ข้อมูลที่ถูกลบไปแล้ว ไม่กลับมาด้วย</Verdict>
      </div>
    </LessonFigure>
  ),
  'breaks-cut-in-half': (
    <LessonFigure
      title="ตัดครึ่งไม่กี่รอบ จากร้อยอย่าง ก็เหลือไม่กี่อย่าง"
      lead={<><Chip tint="coral">สีส้ม</Chip> คือของที่ยังต้องสงสัย จุดดำคือตัวการ</>}
    >
      <div className="grid gap-2">
        <Cut left="100 อย่าง" from={0} wide={100} />
        <Cut left="50 อย่าง" from={50} wide={50} />
        <Cut left="25 อย่าง" from={50} wide={25} />
        <Cut left="ไม่กี่อย่าง" from={62.5} wide={12.5} />
      </div>
      <div className="mt-5 rounded-[14px] bg-card px-4 py-3.5 text-[15px] leading-[1.65] text-ink">
        <div className="text-[16px] font-bold"><Phrases text="เอาครึ่งหนึ่งออก แล้วดูว่ายังพังไหม" /></div>
        <div className="mt-1.5 grid gap-1 md:grid-cols-2 md:gap-5">
          <span><b className="font-bold">หายพัง</b> ตัวการอยู่ในครึ่งที่เอาออก</span>
          <span><b className="font-bold">ยังพัง</b> ตัวการอยู่ในอีกครึ่ง</span>
        </div>
      </div>
    </LessonFigure>
  ),
  'breaks-script-line': (
    <LessonFigure title="แก้ทับไปข้างหน้า ยิ่งจม หยุดแล้วถอยก่อน เว็บกลับมาดี">
      <div className="relative h-[230px] overflow-hidden rounded-[16px] text-ink md:h-[270px]">
        <div className="absolute inset-x-0 top-0 h-[42%]" style={{ background: tint('leaf') }} />
        <div className="absolute inset-x-0 bottom-0 h-[58%]" style={{ background: tint('coral') }} />
        <div className="absolute top-2 left-3 text-[14px] leading-[1.5] font-semibold">เว็บใช้ได้</div>
        <div className="absolute bottom-2 left-3 text-[14px] leading-[1.5] font-semibold">เว็บพัง</div>
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <g fill="none" stroke="var(--ink)" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
            <path vectorEffect="non-scaling-stroke" strokeDasharray="1 8" d="M34 56H48L52 70H66L70 84H94" />
            <path vectorEffect="non-scaling-stroke" d="M0 30H14L20 56H34L42 30H66L70 25H76L80 20H86L90 15H98" />
          </g>
        </svg>
        <Badge n={1} className="absolute top-[56%] left-[27%] -translate-x-1/2 -translate-y-1/2" />
        <Badge n={2} className="absolute top-[42%] left-[38.3%] -translate-x-1/2 -translate-y-1/2" />
        <Badge n={3} className="absolute top-[30%] left-[57%] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute right-3 bottom-2 text-right text-[14px] leading-[1.5] font-semibold">รีบแก้ทับ</div>
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-3 md:gap-x-5">
        {SCRIPT.map(([n, name, says]) => (
          <div key={n} className="grid grid-cols-[28px_1fr] gap-x-3 text-ink">
            <Badge n={n} />
            <div>
              <div className="text-[17px] leading-[1.6] font-bold">{name}</div>
              <div className="text-[15px] leading-[1.6]"><Phrases text={says} /></div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 border-t-2 border-ink pt-3.5 text-[16px] leading-[1.65] font-semibold text-ink"><Phrases text={'ถ้าพังแบบเดิมสองครั้ง อย่าฝืน ช้าลง\u00A0หรือหาคนช่วย'} /></div>
    </LessonFigure>
  ),
};

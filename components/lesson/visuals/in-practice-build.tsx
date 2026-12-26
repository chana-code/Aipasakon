import { Fragment, type ReactElement, type ReactNode } from 'react';
import { Check, ChevronLeft, ChevronRight, Mail, RotateCcw, X } from 'lucide-react';
import { LessonFigure } from '../LessonFigure';
import { Art, Chip } from '../parts';
import { tint } from '../visual-data';
import { Arrow, Soft } from './in-practice-kit';

/** Pictures for in-practice/build-once. One color code runs through all of them: leaf is AI at work, white is a plain program, blush is you. */

/* ---- Told every morning, or built once ---- */

const cell = 'grid place-items-center rounded-[8px] px-1 text-center text-[14px] leading-[1.45]';

const twoHires = (
  <LessonFigure
    title="แบบแรกต้องสั่งทุกเช้า แบบที่สองสร้างวันเดียว"
    note="ห้าวันนี้สมมติขึ้นให้เห็นภาพ"
  >
    <div className="grid grid-cols-[44px_1fr_1fr] gap-x-2.5 gap-y-1.5 text-ink md:grid-cols-[64px_1fr_1fr] md:gap-x-6">
      <span />
      {[
        { art: 'ong-point', name: 'ผู้ช่วยนั่งข้าง\u00A0ๆ' },
        { art: 'sprout-fix', name: 'ช่างติดตั้งเครื่องรดน้ำ' },
      ].map(h => (
        <div key={h.art} className="flex flex-col items-center justify-end pb-1.5 text-center">
          <Art name={h.art} className="h-[92px] w-[116px]" />
          <div className="mt-1.5 min-h-[44px] text-[16px] leading-[1.4] font-bold md:min-h-0"><Soft text={h.name === 'ช่างติดตั้งเครื่องรดน้ำ' ? 'ช่างติดตั้ง|เครื่องรดน้ำ' : h.name} /></div>
        </div>
      ))}
      {[1, 2, 3, 4, 5].map(day => (
        <Fragment key={day}>
          <span className="self-center text-[14px] leading-[1.4]">วันที่ {day}</span>
          {day === 4
            ? <span className={`${cell} border-2 border-dashed border-ink/40`}><span><Soft text="คุณไม่สั่ง งานไม่เดิน" /></span></span>
            : (
              <span className="grid min-h-[46px] grid-cols-2 gap-1">
                <span className={cell} style={{ background: tint('blush') }}>คุณสั่ง</span>
                <span className={cell} style={{ background: tint('leaf') }}>AI ทำ</span>
              </span>
            )}
          {day === 1
            ? <span className={`${cell} min-h-[46px] font-bold`} style={{ background: tint('leaf') }}><span><Soft text="AI~สร้าง แล้วกลับ" /></span></span>
            : <span className={`${cell} min-h-[46px] bg-card`}><span><Soft text="6~โมง รดน้ำเอง" /></span></span>}
        </Fragment>
      ))}
    </div>
  </LessonFigure>
);

/* ---- How much AI is awake while the job runs ---- */

const JOBS = [
  { name: 'แชทบอท|ตอบลูกค้า', ai: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], says: 'AI คิดสด|ทุกข้อความ' },
  { name: 'สรุปรีวิว|รายวัน', ai: [8], says: 'AI สรุป|วันละแวบเดียว' },
  { name: 'ดึงราคาทอง|ทุกวัน', ai: [], says: 'AI เขียนไว้|ครั้งเดียว' },
];

const aiShare = (
  <LessonFigure
    title="งานแต่ละแบบ ใช้ AI ตอนรันจริงไม่เท่ากัน"
    lead={<><Chip tint="leaf">เขียว</Chip> AI ทำงาน <span className="ml-1.5 rounded-[6px] bg-card px-1.5 py-0.5 font-semibold text-ink">ขาว</span> <Soft text="ชุดคำสั่งธรรมดา" /></>}
    note="สัดส่วนในแท่งวาดให้เห็นภาพ ไม่ได้วัดจากระบบจริง"
  >
    <div className="text-ink">
      <div className="grid grid-cols-3 gap-x-2.5 md:gap-x-8">
        {JOBS.map(j => (
          <div key={j.name} className="flex flex-col text-center">
            <div className="mb-2 flex min-h-[46px] items-end justify-center text-[16px] leading-[1.4] font-bold md:min-h-0"><div><Soft text={j.name} /></div></div>
            <div aria-hidden className="mx-auto flex w-[72px] flex-col gap-[3px] md:w-[112px]">
              {Array.from({ length: 10 }, (_, i) => (
                <span key={i} className="h-[15px] rounded-[3px] bg-card" style={j.ai.includes(i) ? { background: tint('leaf') } : undefined} />
              ))}
            </div>
            <div className="mt-2 text-[14px] leading-[1.5]"><Soft text={j.says} /></div>
          </div>
        ))}
      </div>
      <div aria-hidden className="relative mt-3 flex h-7 items-center justify-between">
        <span className="absolute inset-x-[3px] top-1/2 h-[3px] -translate-y-1/2 bg-ink" />
        <ChevronLeft size={28} strokeWidth={2.5} className="-ml-[9px] text-ink" /><ChevronRight size={28} strokeWidth={2.5} className="-mr-[9px] text-ink" />
      </div>
      <div className="mt-1 flex justify-between gap-4 text-[15px] leading-[1.55]">
        <div><div className="font-bold">มี AI ตลอด</div><Soft text="แพงกว่า คาดเดายากกว่า" /></div>
        <div className="text-right"><div className="font-bold">ไม่มี AI เลย</div><Soft text="ถูกกว่า เสถียรกว่า" /></div>
      </div>
    </div>
  </LessonFigure>
);

/* ---- One job, taken apart ---- */

function Part({ name, ai = false, children }: { name: string; ai?: boolean; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[1fr_128px] items-center gap-3 rounded-[14px] bg-card px-3.5 py-3 text-ink md:flex md:flex-col-reverse md:justify-end md:px-3 md:py-4 md:text-center" style={ai ? { background: tint('leaf') } : undefined}>
      <div>
        <div className="text-[17px] leading-[1.45] font-bold"><Soft text={name} /></div>
        <div className="text-[14px] leading-[1.5]">{ai ? 'ต้องใช้ AI' : 'งานกลไก'}</div>
      </div>
      <div className="grid h-[76px] place-items-center md:h-[96px] md:w-full">{children}</div>
    </div>
  );
}
const Ln = ({ w = '100%' }: { w?: string }) => <span className="block h-1.5 rounded-full bg-ink/25" style={{ width: w }} />;

const oneAiStep = (
  <LessonFigure title="ทั้งงานมีแค่ขั้นเดียว ที่ต้องใช้ AI" lead={<Soft text="งานตัวอย่าง สรุปข่าวเข้าอีเมล|ทุกเช้า 8~โมง" />}>
    <div className="flex flex-col gap-1.5 md:grid md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] md:items-stretch md:gap-1">
      <Part name="ตั้งเวลา"><span className="rounded-[10px] px-4 py-2 font-mono text-[30px] leading-[1.3] font-bold" style={{ background: 'var(--ink)', color: 'var(--poster-paper)' }}>8:00</span></Part>
      <Arrow to="down" size={24} className="mx-auto md:hidden" /><Arrow to="right" size={20} className="hidden self-center md:block" />
      <Part name="ดึงหัวข้อข่าว 3~เว็บ">
        <div aria-hidden className="grid w-full max-w-[124px] grid-cols-3 gap-1.5">
          {[0, 1, 2].map(i => <span key={i} className="flex flex-col gap-1.5 rounded-[5px] border-2 border-ink px-1 py-1.5"><Ln /><Ln w="70%" /><Ln /><Ln w="80%" /><Ln w="60%" /></span>)}
        </div>
      </Part>
      <Arrow to="down" size={24} className="mx-auto md:hidden" /><Arrow to="right" size={20} className="hidden self-center md:block" />
      <Part name="สรุปเป็น 5~บรรทัด" ai>
        <div aria-hidden className="flex w-[92px] flex-col gap-[7px] rounded-[6px] bg-card px-2.5 py-2.5">
          {['100%', '88%', '96%', '80%', '92%'].map(w => <span key={w} className="block h-1.5 rounded-full bg-ink" style={{ width: w }} />)}
        </div>
      </Part>
      <Arrow to="down" size={24} className="mx-auto md:hidden" /><Arrow to="right" size={20} className="hidden self-center md:block" />
      <Part name="ส่งเข้าอีเมล"><Mail aria-hidden strokeWidth={1.5} className="h-[72px] w-[72px] text-ink md:h-[88px] md:w-[88px]" /></Part>
    </div>
  </LessonFigure>
);

/* ---- What keeps running with the computer off ---- */

type Mark = 'run' | 'missed' | 'catchup' | 'ticks' | null;
const DAYS = [{ d: 'จ.', on: true }, { d: 'อ.', on: false }, { d: 'พ.', on: false }, { d: 'พฤ.', on: true }, { d: 'ศ.', on: true }];
const ENGINES: { name: string; where: string; marks: Mark[]; says: string; redo?: string }[] = [
  { name: 'งานตั้งเวลาบนคลาวด์', where: 'รันบนเครื่องของ Anthropic', marks: ['run', 'run', 'run', 'run', 'run'], says: 'ปิดคอมก็ยังรัน แต่แตะไฟล์ในคอมคุณไม่ได้' },
  { name: 'Desktop scheduled tasks', where: 'รันบนเครื่องคุณ', marks: ['run', 'missed', 'missed', 'catchup', 'run'], says: 'แตะไฟล์ในคอมคุณได้ แต่แอปต้องเปิด|และเครื่องต้องตื่น', redo: 'รันชดเชย|แค่รอบล่าสุดที่พลาด' },
  { name: '/loop', where: 'วนในแชทที่เปิดค้างอยู่', marks: ['ticks', null, null, null, null], says: 'เฝ้าดูสั้น~ๆ ปิดแชทก็หยุด เปิดแชทเดิมกลับมา งานที่ยังไม่หมดอายุทำต่อได้' },
];
const disc = 'inline-grid h-6 w-6 shrink-0 place-items-center rounded-full text-ink md:h-7 md:w-7';
const Ran = () => <span className={disc} style={{ background: tint('teal') }}><Check aria-hidden size={16} strokeWidth={3} /></span>;
const Redo = () => <span className={disc} style={{ background: tint('sun') }}><RotateCcw aria-hidden size={15} strokeWidth={3} /></span>;

function Slot({ mark, on }: { mark: Mark; on: boolean }) {
  return (
    <div className={`flex h-[44px] items-center justify-center gap-1 rounded-[7px] ${on ? 'bg-card' : 'bg-ink'}`}>
      {mark === 'run' && <Ran />}
      {mark === 'missed' && <X aria-hidden size={22} strokeWidth={3} style={{ color: 'var(--poster-paper)' }} />}
      {mark === 'catchup' && <><Redo /><Ran /></>}
      {mark === 'ticks' && [0, 1, 2, 3, 4].map(i => <span key={i} className="h-5 w-[5px] rounded-full" style={{ background: tint('teal') }} />)}
    </div>
  );
}

const whenOff = (
  <LessonFigure
    title="ปิดคอมไปสองวัน งานบนคลาวด์ยังเดินต่อ"
    note={<Soft text="วันในภาพสมมติขึ้นให้เห็นจังหวะ งานคลาวด์กับ Desktop ตั้งให้รันวันละรอบ ส่วน /loop วนซ้ำ|ตลอดที่แชทเปิดอยู่" />}
  >
    <div className="flex flex-col gap-4 text-ink">
      <div className="grid grid-cols-5 gap-1.5 text-center">
        {DAYS.map(x => (
          <div key={x.d}>
            <div className="text-[15px] leading-[1.5] font-bold">{x.d}</div>
            <div className={`rounded-[7px] py-0.5 text-[13px] leading-[1.7] ${x.on ? 'bg-card' : 'bg-ink'}`} style={x.on ? undefined : { color: 'var(--poster-paper)' }}>{x.on ? 'คอมเปิด' : 'คอมปิด'}</div>
          </div>
        ))}
      </div>
      {ENGINES.map(e => (
        <div key={e.name}>
          <div className="mb-1.5 flex flex-wrap items-baseline gap-x-2">
            <span className="text-[17px] leading-[1.45] font-bold">{e.name}</span>
            <span className="text-[14px] leading-[1.5]">{e.where}</span>
          </div>
          <div className="grid grid-cols-5 gap-1.5">{e.marks.map((m, i) => <Slot key={i} mark={m} on={DAYS[i]?.on ?? true} />)}</div>
          <div className="mt-1.5 text-[15px] leading-[1.6] text-fg-2"><Soft text={e.says} /></div>
          {e.redo && <div className="mt-1 flex items-center gap-2 text-[15px] leading-[1.6] text-fg-2"><Redo /><span><Soft text={e.redo} /></span></div>}
        </div>
      ))}
    </div>
  </LessonFigure>
);

/* ---- A rule with nobody at the brake ---- */

const PRICE = [100, 82, 64, 45, 24];

const bot = (
  <LessonFigure title="ราคาลงแค่ไหน บอทก็ซื้อต่อ เพราะกฎสั่งไว้" note="ความสูงของแท่งวาดให้เห็นภาพ ไม่ใช่ราคาจริง">
    <div className="text-ink">
      <div className="flex items-stretch gap-3">
        <div className="flex-1 rounded-[10px] bg-card px-3.5 py-2.5">
          <div className="text-[14px] leading-[1.5]">กฎที่บอทถือไว้</div>
          <div className="text-[18px] leading-[1.5] font-bold">ถ้าราคาลง ให้ซื้อ</div>
        </div>
        <div className="flex items-center gap-2.5">
          <Art name="moon" className="h-[56px] w-[56px]" />
          <div className="text-[15px] leading-[1.45]"><div className="font-bold">ตีสาม</div>คุณหลับอยู่</div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-5 gap-1.5 md:gap-4">
        {PRICE.map((p, i) => (
          <div key={p} className="flex h-[206px] flex-col justify-end text-center">
            <div className="mb-1 rounded-[7px] py-1 text-[15px] leading-[1.5] font-bold" style={{ background: tint('coral') }}>{i ? 'ซื้ออีก' : 'ซื้อ'}</div>
            <div className="rounded-t-[7px]" style={{ height: `${p * 1.7}px`, background: tint('sky') }} />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-5 gap-1.5 border-t-2 border-ink pt-1.5 text-center text-[14px] leading-[1.5] md:gap-4">
        {PRICE.map((p, i) => <span key={p}>{i ? 'ลงอีก' : 'ราคาลง'}</span>)}
      </div>
      <div className="mt-4 text-[16px] leading-[1.65] font-semibold"><Soft text="ไม่มีใครเบรก ข้อดีที่มันทำตามกฎเป๊ะ|จึงเป็นข้อเสียด้วย" /></div>
    </div>
  </LessonFigure>
);

export const BUILD_ONCE: Record<string, ReactElement> = {
  'build-once-two-hires': twoHires,
  'build-once-ai-share': aiShare,
  'build-once-one-ai-step': oneAiStep,
  'build-once-computer-off': whenOff,
  'build-once-bot-at-night': bot,
};

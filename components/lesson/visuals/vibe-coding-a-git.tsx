import type { ReactElement, ReactNode } from 'react';
import { ArrowDown, ArrowLeft, ArrowUp, Camera, Check, X } from 'lucide-react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { Split } from '../parts';
import { tint } from '../visual-data';
import { Place, SaveButton } from './vibe-coding-a-kit';

const Shot = ({ gone = false, tint: t = 'teal' }: { gone?: boolean; tint?: 'teal' | 'sun' | 'coral' }) => (
  <span className={`flex h-9 w-9 items-center justify-center rounded-[8px] border-2 border-ink text-ink ${gone ? 'border-dashed' : ''}`} style={gone ? undefined : { background: tint(t) }}>
    {!gone && <Camera aria-hidden size={18} strokeWidth={2.25} />}
  </span>
);
const Beat = ({ gone = false }: { gone?: boolean }) => (
  <span className={`h-6 w-6 rounded-full border-2 border-ink ${gone ? 'border-dashed' : ''}`} style={gone ? undefined : { background: tint('sun') }} />
);
const row = 'grid grid-cols-[repeat(4,1fr)_24px_1.15fr] items-center justify-items-center';
const close = 'left-[calc((100%-24px)/5.15*4+12px)]';

/** One time line, two memories. The upper one ends where the program is closed; the lower one runs on. */
const UndoOrCommit = () => (
  <LessonFigure title={'undo\u00A0หายไปกับโปรแกรม commit\u00A0อยู่ยาว'}>
    <div className="relative text-ink">
      <div aria-hidden className={`absolute top-0 bottom-0 border-l-[3px] border-dashed border-ink ${close}`} />
      <div className="text-[17px] leading-[1.5] font-bold">undo</div>
      <div className="mb-3 text-[15px] leading-[1.6] text-fg-2">ถอยได้ทีละขั้น ตามลำดับ</div>
      <div className={row}>
        {[0, 1, 2, 3].map(i => (
          <span key={i} className="relative flex w-full justify-center">{i > 0 && <ArrowLeft aria-hidden size={20} strokeWidth={3} className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2" />}<Beat /></span>
        ))}
        <span /><Beat gone />
        <span className="col-span-5" /><span className="mt-1.5 text-[14px] leading-[1.5] font-semibold">หายหมด</span>
      </div>
      <div className="relative my-3.5 flex justify-end">
        <span className="rounded-[8px] px-3 py-1.5 text-[15px] leading-[1.5] font-bold" style={{ background: 'var(--ink)', color: 'var(--poster-paper)' }}>ปิดโปรแกรม หรือรีสตาร์ตเครื่อง</span>
      </div>
      <div className="text-[17px] leading-[1.5] font-bold">commit</div>
      <div className="mb-3 text-[15px] leading-[1.6] text-fg-2">กระโดดกลับไป ภาพไหนก็ได้</div>
      <div className="relative pt-9">
        <div aria-hidden className="absolute top-0 right-[calc((100%-24px)/5.15*0.575)] left-[calc((100%-24px)/5.15*1.5)] h-9 rounded-t-[16px] border-[3px] border-b-0 border-ink" />
        <ArrowDown aria-hidden size={24} strokeWidth={3} className="absolute top-[17px] left-[calc((100%-24px)/5.15*1.5-10.5px)]" />
        <div className={row}>
          {[0, 1, 2, 3].map(i => <Shot key={i} />)}<span /><Shot />
          <span className="col-span-4 mt-1.5 self-start justify-self-start text-[14px] leading-[1.5]">ภาพถ่ายของไฟล์ทุกไฟล์</span><span />
          <span className="mt-1.5 text-center text-[14px] leading-[1.5] font-semibold"><Phrases text="ผ่านไป สามเดือน" /></span>
        </div>
      </div>
    </div>
  </LessonFigure>
);

/** Commits on two lines, drawn top to bottom in time. main is the straight one and never bends. */
function Lines({ works }: { works: boolean }) {
  const y = [18, 78, 138, 232];
  return (
    <svg aria-hidden width="96" height="250" viewBox="0 0 96 250" fill="none" className="shrink-0">
      <path d={`M18 ${y[0]}V${y[3]}`} stroke="var(--ink)" strokeWidth="5" />
      <path d={`M18 ${y[0]}C18 52 76 40 76 ${y[1]}V${y[2]}${works ? `C76 190 18 184 18 ${y[3]}` : 'V188'}`} stroke="var(--ink)" strokeWidth="5" />
      <circle cx="18" cy={y[0]} r="13" fill="var(--poster-teal)" stroke="var(--ink)" strokeWidth="3" />
      <circle cx="76" cy={y[1]} r="13" fill="var(--poster-sun)" stroke="var(--ink)" strokeWidth="3" />
      <circle cx="76" cy={y[2]} r="13" fill="var(--poster-sun)" stroke="var(--ink)" strokeWidth="3" />
      <circle cx="18" cy={y[3]} r="13" fill="var(--poster-teal)" stroke="var(--ink)" strokeWidth="3" />
      {!works && <path d="M66 181l20 20m0 -20l-20 20" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />}
    </svg>
  );
}
function Branch({ works, name, end, main }: { works: boolean; name: string; end: string; main: ReactNode }) {
  const at = (top: number) => ({ top });
  return (
    <div className="text-ink">
      <div className="mb-3 flex items-center gap-2 text-[17px] leading-[1.5] font-bold">{works ? <Check aria-hidden size={24} strokeWidth={3.5} /> : <X aria-hidden size={24} strokeWidth={3.5} />}{name}</div>
      <div className="mb-1 flex text-[14px] leading-[1.5] font-semibold"><span className="w-[52px]">main</span><span>branch</span></div>
      <div className="relative h-[250px]">
        <Lines works={works} />
        <div className="absolute left-[44px] text-[15px] leading-[1.5]" style={at(6)}>หน้าหลักทำงานปกติ</div>
        <div className="absolute left-[104px] text-[15px] leading-[1.5]" style={at(66)}>ลองเพิ่มปุ่มบันทึก</div>
        <div className="absolute left-[104px] text-[15px] leading-[1.5]" style={at(126)}>commit เป็นช่วง&nbsp;ๆ</div>
        <div className="absolute left-[104px] text-[15px] leading-[1.5] font-semibold" style={at(works ? 178 : 180)}>{end}</div>
        <div className="absolute left-[44px] text-[15px] leading-[1.5]" style={at(221)}>{main}</div>
      </div>
    </div>
  );
}

const Commit = ({ text, waiting = false }: { text: string; waiting?: boolean }) => (
  <div className={`rounded-[8px] px-3 py-1.5 text-[15px] leading-[1.5] text-ink ${waiting ? 'border-2 border-dashed border-ink' : 'border-2 border-transparent bg-card'}`}>{text}</div>
);
/** Two places holding the same history. Up is push, down is pull, and the newest commit has not gone up yet. */
const PushPull = () => (
  <LessonFigure title={'push\u00A0ส่งขึ้น pull\u00A0ดึงลง งานที่\u00A0push\u00A0แล้ว เครื่องพังก็ยังอยู่'}>
    <div className="md:grid md:grid-cols-[1fr_auto_1fr] md:gap-3">
    <Place name="GitHub" sub="เว็บไซต์ที่เก็บสำเนา บนออนไลน์" tint="sky" className="!border-0 md:order-3">
      <div className="flex flex-col gap-1.5"><Commit text="หน้าหลักทำงานปกติ" /><Commit text="เพิ่มปุ่มบันทึก" /><Commit text={'ยังไม่ขึ้นมา รอคุณสั่ง\u00A0push'} waiting /></div>
    </Place>
    <div className="grid grid-cols-2 py-2 text-ink md:order-2 md:grid-cols-1 md:content-center md:gap-5 md:py-0">
      <div className="flex items-center justify-center gap-2 md:flex-col md:gap-0 md:text-center"><ArrowUp aria-hidden size={44} strokeWidth={3} className="md:rotate-90" /><span><span className="block text-[18px] leading-[1.4] font-extrabold">push</span><span className="block text-[14px] leading-[1.4]">ส่งขึ้น</span></span></div>
      <div className="flex items-center justify-center gap-2 md:flex-col md:gap-0 md:text-center"><ArrowDown aria-hidden size={44} strokeWidth={3} className="md:rotate-90" /><span><span className="block text-[18px] leading-[1.4] font-extrabold">pull</span><span className="block text-[14px] leading-[1.4]">ดึงลง</span></span></div>
    </div>
    <Place name="เครื่องของคุณ" sub="git จดประวัติไว้ในโฟลเดอร์โปรเจกต์" tint="sun" className="!border-0 md:order-1">
      <div className="flex flex-col gap-1.5"><Commit text="หน้าหลักทำงานปกติ" /><Commit text="เพิ่มปุ่มบันทึก" /><Commit text="อันใหม่ที่เพิ่ง commit" /></div>
    </Place>
    </div>
  </LessonFigure>
);

export const GIT: Record<string, ReactElement> = {
  'git-undo-or-commit': <UndoOrCommit />,
  'git-branch-two-endings': (
    <LessonFigure title={'ลองบนกิ่ง พังก็ทิ้งกิ่ง ระหว่างลอง main\u00A0ไม่ถูกแตะ'}>
      <Split className="gap-y-8">
        <Branch works name="ปุ่มทำงานดี" end="merge" main={<span className="flex items-center gap-2">main มีปุ่มใหม่แล้ว <SaveButton tint="sun" /></span>} />
        <Branch works={false} name="ปุ่มพัง" end="ทิ้งทั้งกิ่ง" main="main สะอาดเหมือนเดิม" />
      </Split>
    </LessonFigure>
  ),
  'git-push-and-pull': <PushPull />,
};

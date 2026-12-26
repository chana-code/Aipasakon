import { Fragment, type ReactElement, type ReactNode } from 'react';
import { ArrowDown, ArrowRight, Check, X } from 'lucide-react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { tint, type Tint } from '../visual-data';
import { Browser, Dot, Lines, SaveButton } from './vibe-coding-a-kit';

function Step({ n, name, says, tint: t }: { n: number; name: string; says: string; tint: Tint }) {
  return (
    <div className="flex min-w-0 items-start gap-2.5 text-ink md:flex-1 md:flex-col">
      <Dot n={n} tint={t} />
      <div className="min-w-0"><div className="text-[17px] leading-[1.5] font-bold"><Phrases text={name} /></div><div className="text-[14px] leading-[1.55]"><Phrases text={says} /></div></div>
    </div>
  );
}
const Where = ({ name, children, className = '' }: { name: string; children: ReactNode; className?: string }) => (
  <div className={`min-w-0 rounded-[16px] border-[3px] border-ink p-3 md:p-3.5 ${className}`}>
    <div className="mb-2.5 text-[14px] leading-[1.5] font-semibold text-ink">{name}</div>
    <div className="flex flex-col gap-3.5 md:flex-row md:gap-2">{children}</div>
  </div>
);
const Hop = ({ children }: { children?: string }) => (
  <div className="flex items-center gap-2 py-0.5 pl-[15px] text-ink md:px-0.5 md:py-0">
    <ArrowDown aria-hidden size={28} strokeWidth={3} className="shrink-0 md:hidden" /><ArrowRight aria-hidden size={24} strokeWidth={3} className="hidden shrink-0 md:block" />
    {children && <span className="text-[14px] leading-[1.5] font-semibold md:hidden">{children}</span>}
  </div>
);

/** Five steps standing in the three places where they really happen. The disc color says whose hands they are in. */
const Belt = () => (
  <LessonFigure
    title="คุณสั่งสามขั้น อีกสองขั้นเครื่องทำเอง"
    lead={<><span className="rounded-[4px] px-1 font-semibold whitespace-nowrap text-ink" style={{ background: tint('sun') }}>คุณสั่ง</span> <span className="rounded-[4px] px-1 font-semibold whitespace-nowrap text-ink" style={{ background: tint('teal') }}>เครื่องทำเอง</span> <Phrases text="แต่ละกรอบคือที่ที่ของไปอยู่" /></>}
  >
    <div className="flex flex-col md:grid md:grid-cols-[2.1fr_auto_1.05fr_auto_2.1fr] md:items-stretch md:[&>*]:self-stretch">
      <Where name="เครื่องของคุณ">
        <Step n={1} name="สั่ง AI แก้ไฟล์" says="ยังไม่มีใคร ในโลกเห็น" tint="sun" />
        <Step n={2} name="commit" says="จุดเซฟ ในเครื่องคุณ" tint="sun" />
      </Where>
      <Hop />
      <Where name="GitHub"><Step n={3} name="push" says="ขึ้นไปอยู่ บนออนไลน์" tint="sun" /></Where>
      <Hop />
      <Where name="ที่ฝากเว็บ">
        <Step n={4} name="build" says="ประกอบไฟล์ ให้พร้อมเสิร์ฟ" tint="teal" />
        <Step n={5} name="deploy" says="เอาขึ้นไป เป็นตัวจริง" tint="teal" />
      </Where>
    </div>
    <ArrowDown aria-hidden size={28} strokeWidth={3} className="mt-0.5 ml-[15px] text-ink md:mr-[14%] md:ml-auto" />
    <div className="mt-1 md:ml-auto md:w-[300px]">
      <Browser address="aipasakon.com"><div className="flex items-center justify-between gap-3 text-[15px] leading-[1.6]"><span><Phrases text="ใครเปิดเว็บ ก็เจอปุ่มใหม่" /></span><SaveButton tint="teal" /></div></Browser>
    </div>
  </LessonFigure>
);

function Ending({ ok, says, children, after }: { ok: boolean; says: string; children: ReactNode; after: string }) {
  return (
    <div className="flex min-w-0 flex-col text-ink">
      <ArrowDown aria-hidden size={28} strokeWidth={3} className="mx-auto" />
      <div className="my-1.5 rounded-[10px] px-2.5 py-2 text-center" style={{ background: tint(ok ? 'leaf' : 'coral') }}>
        <div className="flex items-center justify-center gap-1.5 text-[16px] leading-[1.5] font-bold">{ok ? <Check aria-hidden size={20} strokeWidth={3.5} /> : <X aria-hidden size={20} strokeWidth={3.5} />}{ok ? 'สำเร็จ' : 'ล้ม'}</div>
        <div className="text-[14px] leading-[1.5]"><Phrases text={says} /></div>
      </div>
      <ArrowDown aria-hidden size={28} strokeWidth={3} className={`mx-auto ${ok ? '' : 'opacity-0'}`} />
      <Browser className="mt-1.5 flex-1" address="aipasakon.com">{children}</Browser>
      <div className="mt-2 min-h-[48px] text-[15px] leading-[1.6] font-semibold md:min-h-0"><Phrases text={after} /></div>
    </div>
  );
}
/** One round goes in. Only the branch that succeeds has an arrow reaching the site. */
const BuildGate = () => (
  <LessonFigure title="build ล้ม ของใหม่ไม่ขึ้น แต่เว็บเดิมไม่พัง">
    <div className="mx-auto w-fit rounded-[12px] px-5 py-2.5 text-center text-[17px] leading-[1.5] font-bold" style={{ background: 'var(--ink)', color: 'var(--poster-paper)' }}>คุณ push ปุ่มบันทึก แล้วเครื่อง build</div>
    <div className="grid grid-cols-2 gap-x-3 md:gap-x-8">
      <Ending ok says="ของใหม่ ขึ้นไปแทน" after="คนเปิดเว็บ เห็นปุ่มใหม่">
        <Lines widths={[90, 70]} /><div className="mt-3 text-center"><SaveButton tint="leaf" /></div>
      </Ending>
      <Ending ok={false} says="เครื่องทิ้ง รอบนี้ไป" after="คนเปิดเว็บ เห็นหน้าเดิม ที่ยังดีอยู่">
        <Lines widths={[90, 70, 82, 50]} />
      </Ending>
    </div>
  </LessonFigure>
);

const Rail = () => <span className="min-h-[8px] w-[3px] flex-1 bg-[var(--ink)]" />;
function Ask({ at, q, no, todo, last = false }: { at: number[]; q: string; no: string; todo: string; last?: boolean }) {
  return (
    <div className="flex gap-3.5 text-ink md:gap-5">
      <div className="flex flex-col items-center">
        {at.map((n, i) => <Fragment key={n}>{i > 0 && <Rail />}<Dot n={n} tint={n > 3 ? 'teal' : 'sun'} /></Fragment>)}
        {!last && <><Rail /><ArrowDown aria-hidden size={26} strokeWidth={3} className="-mt-3 shrink-0" /></>}
      </div>
      <div className={`min-w-0 flex-1 pt-1 md:grid md:grid-cols-2 md:gap-4 ${last ? '' : 'pb-5'}`}>
        <div className="text-[17px] leading-[1.5] font-bold"><Phrases text={q} /></div>
        <div className="mt-1.5 flex items-start gap-2 rounded-[10px] px-3 py-2 text-[15px] leading-[1.6] md:mt-0 md:self-start" style={{ background: tint('coral') }}>
          <span className="shrink-0 font-bold">{no}</span><span><Phrases text={todo} /></span>
        </div>
      </div>
    </div>
  );
}
/** The same belt walked backwards, from the live site to the first step. Every stop has one way out. */
const WalkBack = () => (
  <LessonFigure title="ของไม่ขึ้นเว็บ ให้ไล่ย้อนจากปลายสาย" lead={<Phrases text="เลขเดียวกับสายห้าขั้น ถามทีละข้อจากปลายกลับไปต้น ดูว่าของค้างอยู่ตรงไหน" />}>
    <Ask at={[5, 4]} q="deploy เป็น published หรือยัง" no="failed" todo="build พัง ไปดูว่าล้มเพราะอะไร" />
    <Ask at={[3]} q="push ขึ้น main แล้วหรือยัง" no="ยัง" todo="เครื่องเลยไม่เห็นว่ามีของใหม่" />
    <Ask at={[2]} q="commit แล้วหรือยัง" no="ยัง" todo={'ไม่มีอะไรให้\u00A0push ของค้างอยู่ในเครื่อง'} />
    <Ask at={[1]} q="AI แก้ไฟล์จริงหรือเปล่า" no="ไม่" todo="ของไม่เปลี่ยนตั้งแต่ต้นทาง" last />
  </LessonFigure>
);

export const DEPLOY: Record<string, ReactElement> = {
  'deploy-five-steps-three-places': <Belt />,
  'deploy-build-fails-site-stays': <BuildGate />,
  'deploy-walk-back-to-find-it': <WalkBack />,
};

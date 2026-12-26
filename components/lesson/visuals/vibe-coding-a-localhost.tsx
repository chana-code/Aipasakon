import type { ReactElement, ReactNode } from 'react';
import { ArrowDown, ArrowRight, User } from 'lucide-react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { Rule } from '../parts';
import { tint, type Tint } from '../visual-data';


const Typed = ({ children }: { children: string }) => <div className="rounded-[8px] border-2 border-ink bg-card px-2 py-1 font-mono text-[13px] leading-[1.6] break-all text-ink">{children}</div>;
const down = { 'aria-hidden': true, size: 28, strokeWidth: 3, className: 'mx-auto shrink-0 text-ink' } as const;

function Computer({ whose, address, children }: { whose: string; address: string; children?: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col rounded-[14px] border-[3px] border-ink p-2.5 text-ink md:p-4">
      <div className="mb-2 text-[15px] leading-[1.5] font-semibold">{whose}</div>
      <Typed>{address}</Typed>
      {children}
    </div>
  );
}

/** Above, the arrows stay inside each computer. Below, they leave and meet in one place. */
const SameAddress = () => (
  <LessonFigure title="localhost แปลว่าเครื่องนี้เอง ของใครก็ของคนนั้น">
    <div className="mb-3 text-[16px] leading-[1.6] font-semibold text-ink"><Phrases text="พิมพ์ localhost:3000 เหมือนกัน ลูกศรไม่ออกไปนอกเครื่อง" /></div>
    <div className="grid grid-cols-2 gap-3 md:gap-5">
      <Computer whose="เครื่องคุณ" address="localhost:3000"><ArrowDown {...down} /><div className="flex min-h-[64px] flex-1 items-center justify-center rounded-[10px] px-2 py-2 text-center text-[15px] leading-[1.5] font-semibold" style={{ background: tint('sun') }}>แอปของคุณ</div></Computer>
      <Computer whose="เครื่องคนอื่น" address="localhost:3000"><ArrowDown {...down} /><div className="flex min-h-[64px] flex-1 items-center justify-center rounded-[10px] border-2 border-dashed border-ink px-2 py-2 text-center text-[15px] leading-[1.5]"><span><Phrases text="ไม่เจอ แอปของคุณ" /></span></div></Computer>
    </div>
    <Rule />
    <div className="mb-3 text-[16px] leading-[1.6] font-semibold text-ink"><Phrases text="พิมพ์ชื่อเว็บจริงเหมือนกัน ลูกศรออกไปเจอที่เดียวกัน" /></div>
    <div className="grid grid-cols-2 gap-x-3 md:gap-x-5">
      <Computer whose="เครื่องคุณ" address="aipasakon.com" />
      <Computer whose="เครื่องคนอื่น" address="aipasakon.com" />
      <div className="py-1.5"><ArrowDown {...down} /></div><div className="py-1.5"><ArrowDown {...down} /></div>
      <div className="col-span-2 rounded-[14px] px-4 py-3 text-center text-ink" style={{ background: tint('teal') }}>
        <div className="text-[17px] leading-[1.5] font-bold">เว็บจริงบนอินเทอร์เน็ต</div>
        <div className="text-[15px] leading-[1.6]">รันอยู่บนเครื่องที่เปิดตลอด ใครก็เข้าได้</div>
      </div>
    </div>
  </LessonFigure>
);

type Who = { n: number };
const People = ({ n }: Who) => <span aria-hidden className="flex flex-wrap gap-0.5">{Array.from({ length: n }, (_, i) => <User key={i} size={18} strokeWidth={2.75} />)}</span>;

function Field({ name, th, address, says, people, tint: t }: { name: string; th: string; address: ReactNode; says: string; people: number; tint: Tint }) {
  return (
    <div className="flex min-w-0 flex-col rounded-[14px] p-3.5 text-ink md:h-full" style={{ background: tint(t) }}>
      <div className="flex flex-wrap items-baseline gap-x-2 md:flex-col"><span className="text-[17px] leading-[1.45] font-extrabold">{name}</span><span className="text-[14px] leading-[1.5]">{th}</span></div>
      <div className="mt-2 rounded-[8px] bg-card px-1.5 py-1 font-mono text-[13px] leading-[1.6]">{address}</div>
      <div className="mt-2.5 md:min-h-[42px]"><People n={people} /></div>
      <div className="mt-1 text-[15px] leading-[1.55]"><Phrases text={says} /></div>
    </div>
  );
}
const Way = ({ children }: { children: string }) => (
  <div className="flex items-center gap-2 py-1.5 pl-3 text-[14px] leading-[1.5] font-semibold text-ink md:h-full md:w-[66px] md:flex-col md:justify-center md:p-0 md:text-center">
    <ArrowDown aria-hidden size={26} strokeWidth={3} className="shrink-0 md:hidden" /><ArrowRight aria-hidden size={26} strokeWidth={3} className="hidden shrink-0 md:block" /><span><Phrases text={children} /></span>
  </div>
);

/** Three places, each with its own address and its own crowd, and the short cut that skips the middle one. */
const ThreeFields = () => (
  <LessonFigure title="ของชิ้นเดียวกัน วิ่งได้สามสนาม คนเห็นไม่เท่ากัน">
    <div className="relative pr-[88px] md:pr-0 md:pb-[64px]">
      <div className="flex flex-col md:grid md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch md:gap-2">
        <Field name="LOCAL" th="สนามซ้อม" address="localhost:3000" people={1} says="คุณคนเดียว" tint="sun" />
        <Way>กิ่งแยก เปิด pull request</Way>
        <Field name="PREVIEW" th="สำเนาไว้ตรวจ" address={<>deploy-<wbr />preview-42--<wbr /><span className="font-sans whitespace-nowrap">ชื่อเว็บคุณ</span><wbr />.netlify.app</>} people={3} says="ให้คุณหรือคนในทีมตรวจ แต่ที่อยู่ไม่ใช่ความลับ" tint="sky" />
        <Way>รวมเข้า main</Way>
        <Field name="PRODUCTION" th="เวทีจริง" address="aipasakon.com" people={14} says="ผู้ใช้จริงข้างนอก" tint="teal" />
      </div>
      <div aria-hidden className="absolute top-[60px] right-[38px] bottom-[70px] w-[44px] rounded-r-[18px] border-[3px] border-l-0 border-ink md:top-auto md:right-[14%] md:bottom-[24px] md:left-[14%] md:h-[34px] md:w-auto md:rounded-none md:rounded-b-[18px] md:border-t-0 md:border-l-[3px]" />
      <span aria-hidden className="absolute right-[64px] bottom-[58px] text-ink md:right-[calc(14%-12px)] md:bottom-[42px]"><ArrowRight size={26} strokeWidth={3} className="rotate-180 md:-rotate-90" /></span>
      <div className="absolute top-1/2 right-0 w-[78px] -translate-y-1/2 py-1.5 text-center text-[14px] leading-[1.55] font-semibold text-ink md:top-auto md:right-auto md:bottom-[10px] md:left-1/2 md:w-auto md:-translate-x-1/2 md:translate-y-0 md:px-3 md:py-0" style={{ background: 'var(--poster-paper)' }}><Phrases text={'ส่งตรง เข้า\u00A0main ข้ามไปเลย'} /></div>
    </div>
  </LessonFigure>
);

const Seg = ({ t, children, w = 1 }: { t: Tint; children: ReactNode; w?: number }) => (
  <div className="flex h-[52px] min-w-0 items-center justify-center px-1 text-center text-[14px] leading-[1.35] font-semibold text-ink md:text-[15px]" style={{ background: tint(t), gridColumn: `span ${w}` }}>{children}</div>
);
/** The same stretch of time on two lines. The upper one breaks and mends; the lower one does not move until you send. */
const BreakSafely = () => (
  <LessonFigure title="พังกี่รอบก็อยู่บนเครื่องคุณ เว็บจริงยังเป็นของเดิม">
    <div className="relative text-ink">
      <div className="mb-1.5 text-[16px] leading-[1.5] font-bold">บนเครื่องคุณ <span className="text-[14px] font-normal">เห็นคนเดียว</span></div>
      <div className="grid grid-cols-5 overflow-hidden rounded-[10px]"><Seg t="leaf">ของเดิม</Seg><Seg t="coral">พัง</Seg><Seg t="coral">ยังพัง</Seg><Seg t="teal" w={2}>ของใหม่ ใช้ได้แล้ว</Seg></div>
      <div className="grid grid-cols-5"><div className="col-span-4 flex items-center justify-end pr-1 text-right text-[14px] leading-[1.5] font-semibold"><Phrases text="ขึ้นเมื่อคุณ ตั้งใจส่งเอง" /></div><ArrowDown aria-hidden size={40} strokeWidth={3} className="mx-auto my-2" /></div>
      <div className="grid grid-cols-5 overflow-hidden rounded-[10px]"><Seg t="leaf" w={4}>ของเดิมที่ดีอยู่ ไม่ขยับเลย</Seg><Seg t="teal">ของใหม่</Seg></div>
      <div className="mt-1.5 text-[16px] leading-[1.5] font-bold">เว็บจริง <span className="text-[14px] font-normal">คนข้างนอกเห็นเส้นนี้</span></div>
      <div className="mt-4 flex items-center gap-2 text-[14px] leading-[1.5]"><span aria-hidden className="h-0 flex-1 border-t-2 border-ink" />เวลาผ่านไป<ArrowRight aria-hidden size={22} strokeWidth={2.5} /></div>
    </div>
  </LessonFigure>
);

export const LOCALHOST: Record<string, ReactElement> = {
  'localhost-same-address-two-computers': <SameAddress />,
  'localhost-three-fields-and-shortcut': <ThreeFields />,
  'localhost-break-without-harm': <BreakSafely />,
};

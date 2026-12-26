import type { ReactElement, ReactNode } from 'react';
import { ArrowDown, ArrowDownLeft, ArrowDownRight, ArrowUp, Bookmark, MousePointerClick } from 'lucide-react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { Art, Slip } from '../parts';
import { tint, type Tint } from '../visual-data';
import { Browser, SaveButton } from './vibe-coding-a-kit';

const Mark = () => (
  <span className="flex items-center justify-center rounded-[8px] py-2 text-ink" style={{ background: tint('sun') }}><Bookmark aria-hidden size={22} strokeWidth={2.5} /></span>
);
const thin = { 'aria-hidden': true, size: 26, strokeWidth: 3, className: 'mx-auto text-ink' } as const;

/** Three moments left to right. The screen comes and goes; the storage under it is one unbroken bar. */
const ScreenAndStorage = () => (
  <LessonFigure title="หน้าจอแค่หยิบมาแสดง ข้อมูลจริงอยู่ในที่เก็บ">
    <div className="grid grid-cols-3 gap-x-2.5 text-ink md:gap-x-6">
      {['กดเซฟบุ๊กมาร์ก', 'รีเฟรชหน้า', 'บุ๊กมาร์กยังอยู่'].map((t, i) => (
        <div key={t} className="mb-2 self-end text-center text-[14px] leading-[1.5] font-semibold md:text-[16px]"><span className="block text-[24px] leading-[1.2] font-extrabold">{i + 1}</span><Phrases text={t} /></div>
      ))}
      <Browser className="h-[104px]"><Mark /></Browser>
      <Browser className="h-[104px]" />
      <Browser className="h-[104px]"><Mark /></Browser>
      <div className="py-2 text-center text-[14px] leading-[1.5]"><ArrowDown {...thin} />บันทึกลง</div>
      <div />
      <div className="py-2 text-center text-[14px] leading-[1.5]"><ArrowUp {...thin} />หยิบขึ้นมา</div>
      <div className="col-span-3 grid grid-cols-[64px_1fr] items-center gap-4 rounded-[16px] p-4 md:grid-cols-[84px_1fr] md:gap-6 md:px-6" style={{ background: tint('sky') }}>
        <Art name="filing-cabinet" className="h-[72px] w-[64px] md:h-[88px] md:w-[84px]" />
        <div>
          <div className="text-[17px] leading-[1.5] font-bold">ที่เก็บข้อมูล</div>
          <div className="mt-1.5 flex h-9 items-center gap-2 rounded-[8px] px-3 text-[14px] font-semibold" style={{ background: tint('sun') }}>
            <Bookmark aria-hidden size={18} strokeWidth={2.5} className="shrink-0" />อยู่ตลอดทั้งสามจังหวะ
          </div>
        </div>
      </div>
    </div>
  </LessonFigure>
);

function Part({ name, th, tint: t, children }: { name: string; th: string; tint: Tint; children?: ReactNode }) {
  return (
    <div className="min-w-0 rounded-[14px] px-3.5 py-3 text-ink" style={{ background: tint(t) }}>
      <div className="flex items-center justify-between gap-3">
        <div><div className="text-[17px] leading-[1.45] font-extrabold">{th}</div><div className="text-[13px] leading-[1.5]">{name}</div></div>
        {children}
      </div>
    </div>
  );
}

function Hop({ n, icon, text, className = '' }: { n: number; icon: ReactNode; text: string; className?: string }) {
  return (
    <div className={`flex min-w-0 items-center gap-2 text-[15px] leading-[1.5] text-ink ${className}`}>
      <span className="flex shrink-0 flex-col items-center"><span className="text-[22px] leading-[1.15] font-extrabold tabular-nums">{n}</span>{icon}</span>
      <span><Phrases text={text} /></span>
    </div>
  );
}
const go = { 'aria-hidden': true, size: 24, strokeWidth: 3 } as const;

/** One tap traced through a map of the five parts. The host is the frame, because everything runs on it. */
const SaveTap = () => (
  <LessonFigure
    title="กดปุ่มเดียว แตะครบทั้งห้าส่วน"
    lead={<>ไล่ตามเลข 1 ถึง 5 <span className="rounded-[4px] px-1 font-semibold whitespace-nowrap text-ink" style={{ background: tint('sky') }}>สีฟ้า</span> คือส่วนที่คุณเห็น <span className="rounded-[4px] px-1 font-semibold whitespace-nowrap text-ink" style={{ background: tint('sun') }}>สีเหลือง</span> คือส่วนที่ทำงานอยู่ข้างหลัง</>}
  >
    <div className="mb-2 flex items-center gap-2.5 px-1 text-[15px] leading-[1.5] font-semibold text-ink">
      <span className="text-[22px] leading-[1.15] font-extrabold">1</span><MousePointerClick aria-hidden size={24} strokeWidth={2.5} />คุณกดปุ่มบันทึก
    </div>
    <div className="rounded-[20px] border-[3px] border-ink p-3 md:p-5">
      <Part th="หน้าบ้าน" name="frontend" tint="sky"><SaveButton className="!bg-card" /></Part>
      <div className="grid grid-cols-2 gap-3 px-1.5 py-2.5 md:px-8">
        <Hop n={2} icon={<ArrowDown {...go} />} text="มีคนขอ บันทึกนะ" />
        <Hop n={5} icon={<ArrowUp {...go} />} text="บันทึกแล้ว แสดงให้คุณเห็น" />
      </div>
      <Part th="หลังบ้าน" name="backend" tint="sun" />
      <div className="grid grid-cols-2 gap-3 px-1.5 py-2.5 md:px-8">
        <Hop n={3} icon={<ArrowDownLeft {...go} />} text="ล็อกอินอยู่ไหม เป็นใคร" />
        <Hop n={4} icon={<ArrowDownRight {...go} />} text="เก็บไว้ว่า เป็นของคุณ" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Part th="ระบบล็อกอิน" name="auth" tint="sun" />
        <Part th="ที่เก็บข้อมูล" name="database" tint="sun" />
      </div>
      <div className="mt-3 px-1 text-ink"><span className="text-[17px] leading-[1.45] font-extrabold">ที่ฝากเว็บ</span> <span className="text-[13px]">hosting</span> <span className="block text-[15px] leading-[1.6]">กรอบนี้ทั้งกรอบ คือเครื่องที่เปิดรันอยู่ตลอด</span></div>
    </div>
  </LessonFigure>
);

/** How this very site is put together: three services, each as big as the number of parts it carries. */
function Service({ name, does, instead, holds, tint: t }: { name: string; does: string; instead?: string; holds: string[]; tint: Tint }) {
  return (
    <div className="grid min-w-0 grid-cols-2 items-center gap-3 rounded-[16px] p-4 text-ink md:flex md:flex-col md:items-stretch md:gap-3.5" style={{ background: tint(t) }}>
      <div>
        <div className="text-[20px] leading-[1.4] font-extrabold">{name}</div>
        <div className="text-[15px] leading-[1.6]"><Phrases text={does} /></div>
      </div>
      <div className="flex flex-col gap-2">{holds.map(h => <Slip key={h} className="font-semibold md:!px-2 md:text-center">{h}</Slip>)}</div>
      {instead && <div className="col-span-2 text-[14px] leading-[1.5]"><Phrases text={instead} /></div>}
    </div>
  );
}
const Link = ({ text }: { text: string }) => (
  <div className="flex items-center gap-2 py-1.5 pl-6 text-[15px] leading-[1.5] font-semibold text-ink md:w-[62px] md:flex-col md:gap-0.5 md:p-0 md:text-center md:text-[14px]">
    <ArrowDown aria-hidden size={28} strokeWidth={2.5} className="md:-rotate-90" /><span><Phrases text={text} /></span>
  </div>
);
const RentedParts = () => (
  <LessonFigure title="เว็บที่คุณอ่านอยู่นี้ คือสามบริการต่อกัน" lead="ช่องสีขาว คือของที่อยู่กับเจ้านั้น">
    <div className="md:grid md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center md:gap-2">
      <Service name="โดเมน" does="ซื้อชื่อแยกต่างหาก" holds={['aipasakon.com']} tint="sun" />
      <Link text="ชื่อนี้ ชี้มาที่" />
      <Service name="Netlify" does="ที่ฝากเว็บ" instead={'เจ้าอื่นที่ใช้แทนได้ เช่น\u00A0Vercel'} holds={['หน้าบ้าน']} tint="teal" />
      <Link text="ต่อกับ" />
      <Service name="Supabase" does="ได้มาพร้อมกัน สามส่วน" instead={'เจ้าอื่นที่ใช้แทนได้ เช่น\u00A0Firebase'} holds={['หลังบ้าน', 'ที่เก็บข้อมูล', 'ระบบล็อกอิน']} tint="sky" />
    </div>
  </LessonFigure>
);

export const ANATOMY: Record<string, ReactElement> = {
  'web-app-screen-and-storage': <ScreenAndStorage />,
  'web-app-one-save-tap': <SaveTap />,
  'web-app-three-services': <RentedParts />,
};

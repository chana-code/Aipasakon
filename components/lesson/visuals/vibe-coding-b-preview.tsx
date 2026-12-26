import type { ReactElement, ReactNode } from 'react';
import { User } from 'lucide-react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { Split } from '../parts';
import { tint, type Tint } from '../visual-data';
import { Arrow, Verdict } from './vibe-coding-b-parts';

/* 5.12 preview-before-production */

/** One world: its name, its address, and as many people as can see it. */
function World({ name, what, address, people, sees }: { name: string; what: string; address: ReactNode; people: number; sees: string }) {
  return (
    <div className="relative grid gap-x-6 gap-y-2.5 rounded-[14px] p-4 text-ink md:grid-cols-[1.1fr_1fr] md:items-center" style={{ background: tint('sky') }}>
      <div className="min-w-0">
        <div className="text-[19px] leading-[1.4] font-extrabold">{name}</div>
        <div className="text-[15px] leading-[1.6]">{what}</div>
        <div className="mt-1.5 inline-block max-w-full rounded-[8px] bg-card px-2.5 py-1 font-mono text-[13px] leading-[1.6] break-words">{address}</div>
      </div>
      <div className="min-w-0">
        <div aria-hidden className="-ml-[3px] flex flex-wrap gap-x-0.5 gap-y-1">
          {Array.from({ length: people }, (_, i) => <User key={i} size={20} strokeWidth={2.5} />)}
        </div>
        <div className="mt-1 text-[15px] leading-[1.6] font-semibold">{sees}</div>
      </div>
    </div>
  );
}

const Pass = ({ children }: { children: string }) => (
  <div className="flex items-center gap-2 px-1 py-1.5 text-[15px] leading-[1.55] font-semibold text-ink">
    <Arrow to="down" size={26} /><span><Phrases text={children} /></span>
  </div>
);

const Site = ({ name, children }: { name: string; children?: ReactNode }) => (
  <div className="flex flex-col rounded-[12px] bg-card px-3 py-2.5 text-center text-ink md:min-h-[92px]">
    <div className="text-[16px] leading-[1.5] font-bold">{name}</div>
    {children && <div className="text-[14px] leading-[1.5]">{children}</div>}
  </div>
);

/** A database as rows of people. Rows in `gone` were deleted. */
function Data({ name, rows, gone = [], color, className = '' }: { name: string; rows: number; gone?: number[]; color: Tint; className?: string }) {
  return (
    <div className={`rounded-[12px] px-3 py-2.5 text-ink ${className}`} style={{ background: tint(color) }}>
      <div className="mb-2 text-center text-[15px] leading-[1.5] font-bold"><Phrases text={name} /></div>
      <div aria-hidden className="flex flex-col gap-1">
        {Array.from({ length: rows }, (_, i) => gone.includes(i)
          ? <span key={i} className="block h-[14px] rounded-[4px] border-2 border-dashed border-ink" />
          : <span key={i} className="block h-[14px] rounded-[4px] bg-card" />)}
      </div>
    </div>
  );
}

export const PREVIEW: Record<string, ReactElement> = {
  'preview-three-worlds': (
    <LessonFigure title={'ของขึ้นเว็บจริงได้สองทาง ทางหนึ่ง\u2060ไม่ผ่าน\u2060ด่านลองเลย'}>
      <World name="local" what="โลกในเครื่องคุณ" address="localhost:3000" people={1} sees="คุณเห็นคนเดียว" />
      <div className="grid grid-cols-[1fr_84px] gap-2.5 md:grid-cols-[1fr_150px] md:gap-4">
        <div className="min-w-0">
          <Pass>{'push ขึ้น branch แล้วเปิด\u00A0pull\u00A0request'}</Pass>
          <World name="preview" what="โลกสำเนาบนอินเทอร์เน็ต" address={<>deploy-preview-12--<span className="inline-block" style={{ fontFamily: 'var(--font-thai)' }}>ชื่อเว็บ</span>.netlify.app</>} people={4} sees="ใครมีลิงก์ก็เห็น" />
          <Pass>{'คุณสั่ง merge เข้า\u00A0main'}</Pass>
        </div>
        <div className="-my-4 flex flex-col items-center justify-between px-2 pt-6 pb-6 text-center text-[14px] leading-[1.55] text-ink md:text-[15px]" style={{ background: tint('coral') }}>
          <Arrow to="down" size={26} />
          <div><b className="font-bold">ทางลัด</b><br />{'push ตรงเข้า\u00A0main'}<div className="mt-1.5"><Phrases text="ข้าม preview ทั้งโลก" /></div></div>
          <Arrow to="down" size={26} />
        </div>
      </div>
      <World name="production" what="โลกของจริง" address="aipasakon.com" people={12} sees="ทุกคนเห็น" />
    </LessonFigure>
  ),
  'preview-shared-database': (
    <LessonFigure title="เว็บใน preview เป็นสำเนา แต่ข้อมูลข้างหลัง มักเป็นก้อนเดียวกับของจริง">
      <Split className="gap-8 md:gap-8">
        <div className="flex flex-col">
          <div className="mb-3 text-[17px] leading-[1.5] font-bold text-ink">ยังไม่ได้แยกค่าตั้ง</div>
          <div className="grid grid-cols-2 gap-2.5">
            <Site name="preview"><Phrases text="คุณกดลบ ผู้ใช้ทดสอบ" /></Site>
            <Site name="production">คนจริงใช้อยู่</Site>
            <Arrow to="down" className="mx-auto" /><Arrow to="down" className="mx-auto" />
          </div>
          <Data name="ฐานข้อมูลจริง ก้อนเดียว" rows={4} gone={[1, 2, 3]} color="coral" className="mt-2.5" />
          <Verdict ok={false} className="mt-3">ถ้าฟีเจอร์ลบมีบั๊ก ข้อมูลที่หายคือข้อมูลจริง</Verdict>
        </div>
        <div className="flex flex-col">
          <div className="mb-3 text-[17px] leading-[1.5] font-bold text-ink">แยกค่าตั้งแล้ว</div>
          <div className="grid grid-cols-2 gap-2.5">
            <Site name="preview"><Phrases text="คุณกดลบ ผู้ใช้ทดสอบ" /></Site>
            <Site name="production">คนจริงใช้อยู่</Site>
            <Arrow to="down" className="mx-auto" /><Arrow to="down" className="mx-auto" />
            <Data name="ฐานข้อมูลทดสอบ" rows={4} gone={[1, 2, 3]} color="sun" />
            <Data name="ฐานข้อมูลจริง" rows={4} color="leaf" />
          </div>
          <Verdict ok className="mt-3">บั๊กเดียวกัน ข้อมูลจริงยังอยู่ครบ</Verdict>
        </div>
      </Split>
    </LessonFigure>
  ),
};

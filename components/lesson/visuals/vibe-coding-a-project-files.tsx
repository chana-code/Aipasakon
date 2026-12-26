import type { ReactElement, ReactNode } from 'react';
import { ArrowDown, ArrowRight, FileText, Folder, History } from 'lucide-react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { tint, type Tint } from '../visual-data';
import { Browser, Lines, SaveButton } from './vibe-coding-a-kit';

const icon = { 'aria-hidden': true, size: 22, strokeWidth: 2.25, className: 'mt-0.5 shrink-0' } as const;

function Item({ folder = false, name, code, says }: { folder?: boolean; name?: string; code?: string[]; says?: string }) {
  return (
    <div className="flex items-start gap-2.5 text-[15px] leading-[1.6] text-ink">
      {folder ? <Folder {...icon} fill="var(--poster-sun)" /> : <FileText {...icon} />}
      <div className="min-w-0 md:flex md:flex-1 md:gap-4">
        <div className="flex flex-wrap items-baseline gap-x-2 font-semibold md:w-[190px] md:shrink-0">
          {name}{code?.map(c => <span key={c} className="font-mono text-[14px]">{c}</span>)}
        </div>
        {says && <div className="text-[14px] text-fg-2 md:text-[15px]"><Phrases text={says} /></div>}
      </div>
    </div>
  );
}

/** The project as what it is: a folder, on your computer, opened so you can see what lies inside what. */
const OpenFolder = () => (
  <LessonFigure title="เว็บทั้งเว็บ อยู่ในโฟลเดอร์เดียว" note={<Phrases text="ย่อมาให้เห็นโครง ของจริงมีหลายสิบหรือหลายร้อยไฟล์" />}>
    <div className="rounded-[20px] border-[3px] border-ink p-3 md:p-5">
      <div className="mb-3 px-1 text-[15px] leading-[1.5] font-semibold text-ink">เครื่องของคุณ</div>
      <div className="w-fit rounded-t-[12px] px-4 pt-2 pb-1 text-[16px] leading-[1.5] font-extrabold text-ink" style={{ background: tint('sun') }}>โฟลเดอร์โปรเจกต์</div>
      <div className="rounded-[14px] rounded-tl-none p-2.5 md:p-4" style={{ background: tint('sun') }}>
        <div className="flex flex-col gap-3 rounded-[10px] bg-card p-3.5 md:p-5">
          <Item folder name="หน้าบ้าน" />
          <div className="ml-[10px] flex flex-col gap-2.5 border-l-2 border-line-2 pl-4">
            <Item code={['.tsx', '.jsx']} says="หน้าและชิ้นส่วนที่เห็นบนจอ" />
            <Item code={['.css']} says="สี ขนาด ระยะห่าง" />
          </div>
          <Item folder name="สคริปต์" says="ใช้รันงานต่าง&nbsp;ๆ" />
          <Item code={['.json']} says="ข้อมูลหรือการตั้งค่า" />
          <Item code={['package.json']} says="รายชื่อเครื่องมือที่โปรเจกต์ใช้" />
          <Item code={['.md']} says="จดบันทึก เขียนคำอธิบาย" />
          <div className="flex items-start gap-2.5 rounded-[10px] border-2 border-dashed border-ink p-3 text-[15px] leading-[1.6] text-ink">
            <History {...icon} />
            <div className="min-w-0"><span className="font-mono text-[14px] font-semibold">.git</span> โฟลเดอร์ลับ เก็บประวัติ<span className="block font-bold"><Phrases text="พอมีตัวนี้ โฟลเดอร์เดิม ก็เรียกว่า repo" /></span></div>
          </div>
        </div>
      </div>
    </div>
  </LessonFigure>
);

function File({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-full flex-col gap-2 rounded-[10px] bg-card p-3 text-ink">
      <Lines widths={[80, 60]} />{children}<Lines widths={[70]} />
    </div>
  );
}
const Line = ({ tint: t, children }: { tint: Tint; children: ReactNode }) => <div className="rounded-[6px] px-2 py-1 text-[15px] leading-[1.6] font-semibold" style={{ background: tint(t) }}>{children}</div>;
const Reads = () => <div className="flex items-center justify-center gap-1 py-2 text-[14px] leading-[1.4] text-ink"><ArrowDown aria-hidden size={26} strokeWidth={2.5} />อ่านมาแสดง</div>;

/** Files on top, screens below. The only sideways arrow is between the files, because that is the only place anything is changed. */
const OneLine = () => (
  <LessonFigure title="AI แก้แค่ไฟล์ แล้วหน้าจอเปลี่ยนตามเอง" lead="สั่งให้เปลี่ยนสีปุ่มบันทึก จากฟ้าเป็นเขียว">
    <div className="grid grid-cols-[1fr_28px_1fr] items-stretch gap-x-2 text-ink md:grid-cols-[1fr_170px_1fr] md:gap-x-4">
      <div className="mb-2 text-[15px] leading-[1.5] font-bold">ไฟล์ก่อนแก้</div><div /><div className="mb-2 text-[15px] leading-[1.5] font-bold">ไฟล์หลังแก้</div>
      <File><Line tint="sky">ปุ่มสีฟ้า</Line></File>
      <div className="flex flex-col items-center justify-center gap-1 text-center text-[15px] leading-[1.6] font-semibold">
        <ArrowRight aria-hidden size={28} strokeWidth={3} />
        <span className="hidden md:block">AI เปิดไฟล์<br />หาบรรทัดนั้น<br />เขียนทับ แล้วเซฟ</span>
      </div>
      <File><Line tint="leaf">ปุ่มสีเขียว</Line></File>
      <div className="col-span-3 pt-2.5 text-center text-[15px] leading-[1.6] font-semibold md:hidden">AI เปิดไฟล์ หาบรรทัดนั้น เขียนทับ แล้วเซฟ</div>
      <Reads /><div /><Reads />
      <Browser><div className="py-2 text-center"><SaveButton tint="sky" /></div></Browser><div /><Browser><div className="py-2 text-center"><SaveButton tint="leaf" /></div></Browser>
      <div className="mt-2 text-[15px] leading-[1.5] font-bold">หน้าจอเดิม</div><div /><div className="mt-2 text-[15px] leading-[1.5] font-bold">หน้าจอใหม่</div>
    </div>
    <div className="mt-5 border-t-2 border-ink pt-3.5 text-[16px] leading-[1.65] font-semibold text-ink"><Phrases text="ไม่มีลูกศรระหว่างหน้าจอ เพราะไม่มีใครไปแก้ที่หน้าจอ ของจริงอยู่ในโฟลเดอร์เสมอ" /></div>
  </LessonFigure>
);

export const PROJECT_FILES: Record<string, ReactElement> = {
  'project-folder-opened': <OpenFolder />,
  'project-one-line-overwritten': <OneLine />,
};

import type { ReactElement, ReactNode } from 'react';
import { ArrowDown, FileText, Undo2, User } from 'lucide-react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { tint, type Tint } from '../visual-data';

const LAYERS: [string, string][] = [
  ['undo', 'การพิมพ์ล่าสุด ในไฟล์ที่เปิดอยู่'],
  ['checkpoint ของ AI', 'ไฟล์ที่ AI แก้ผ่านเครื่องมือแก้ไฟล์ ในการคุยรอบนั้น'],
  ['commit', 'ทุกไฟล์ กลับไปจุดไหนก็ได้ที่เคยเก็บ'],
  ['branch', 'งานทดลองทั้งเส้น ในครั้งเดียว'],
  ['GitHub', 'ทั้งโปรเจกต์ แม้เครื่องหายหรือพัง'],
  ['deploy เก่า', 'เว็บจริง กลับไปเป็นตัวก่อนได้ทันที'],
];
/** Six bars, each reaching further than the one above. All of them stop at the wall; what lies behind it is out of reach. */
const SixLayers = () => (
  <LessonFigure title="จุดถอยหกชั้น ลึกแค่ไหนก็ไม่ข้ามกำแพง" note={<Phrases text="ความยาวแถบบอกแค่ลำดับ ว่าชั้นลึกกู้ได้กว้างกว่า" />}>
    <div className="text-ink md:grid md:grid-cols-[1fr_210px]">
      <div className="flex flex-col gap-2 border-b-[7px] border-ink pb-4 md:border-r-[7px] md:border-b-0 md:pr-0 md:pb-0">
        {LAYERS.map(([name, reach], i) => (
          <div key={name} className="rounded-r-[10px] rounded-l-[6px] px-3 py-1.5" style={{ background: tint('leaf'), width: `${75 + i * 5}%` }}>
            <div className="text-[16px] leading-[1.45] font-bold"><span className="mr-2 tabular-nums">{i + 1}</span>{name}</div>
            <div className="text-[14px] leading-[1.5]"><Phrases text={reach} /></div>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-[14px] p-3.5 md:mt-0 md:flex md:flex-col md:justify-center md:rounded-l-none md:p-4" style={{ background: tint('coral') }}>
        <div className="mb-2 text-[17px] leading-[1.5] font-bold">ไม่มีชั้นไหนถอยให้</div>
        <ul className="flex flex-col gap-1.5 text-[15px] leading-[1.6] md:gap-3">
          {['ข้อมูลในฐานข้อมูล', 'อีเมลที่ส่งแล้ว เงินที่ตัดแล้ว', 'รหัสลับที่หลุด', 'การตั้งค่าบน host'].map(t => <li key={t}><Phrases text={t} /></li>)}
        </ul>
      </div>
    </div>
  </LessonFigure>
);

const Code = ({ t, children }: { t: Tint; children: string }) => (
  <div className="flex h-[76px] flex-col items-center justify-center gap-1 rounded-[10px] px-1 text-center text-[14px] leading-[1.4] font-semibold text-ink" style={{ background: tint(t) }}><FileText aria-hidden size={24} strokeWidth={2.25} />{children}</div>
);
const People = ({ gone = false, children }: { gone?: boolean; children: string }) => (
  <div className={`flex h-[76px] flex-col items-center justify-center gap-1 rounded-[10px] px-1 text-center text-[14px] leading-[1.4] font-semibold text-ink ${gone ? 'border-2 border-dashed border-ink' : ''}`} style={gone ? undefined : { background: tint('leaf') }}>
    {!gone && <span aria-hidden className="flex">{[0, 1, 2, 3].map(i => <User key={i} size={18} strokeWidth={2.75} />)}</span>}{children}
  </div>
);
/** Two rows through the same three moments. After the revert only the upper row is back. */
const OnlyCodeComesBack = () => (
  <LessonFigure title="revert แล้วโค้ดกลับมา แต่ข้อมูลไม่กลับ">
    <div className="grid grid-cols-3 gap-x-2.5 gap-y-2 text-ink md:gap-x-6">
      {['ตอนที่ยังดี', 'AI ลบข้อมูล ของผู้ใช้', 'หลัง revert'].map((t, i) => (
        <div key={t} className="flex flex-col justify-end text-center text-[14px] leading-[1.5] font-semibold md:text-[16px]"><span className="text-[24px] leading-[1.2] font-extrabold">{i + 1}</span><span><Phrases text={t} /></span></div>
      ))}
      <div className="col-span-3 mt-2 text-[16px] leading-[1.5] font-bold">โค้ดในไฟล์</div>
      <Code t="leaf">แบบเดิม</Code><Code t="coral">ถูกแก้</Code><Code t="leaf">กลับมาแล้ว</Code>
      <div className="col-span-3 mt-3 text-[16px] leading-[1.5] font-bold">ข้อมูลในฐานข้อมูล</div>
      <People>อยู่ครบ</People><People gone>หาย</People><People gone>ยังหายอยู่</People>
    </div>
    <div className="mt-5 border-t-2 border-ink pt-3.5 text-[16px] leading-[1.65] font-semibold text-ink"><Phrases text={'git\u00A0มองไม่เห็นข้อมูลในฐานข้อมูล ต้องมี\u00A0backup\u00A0ของมันเองก่อนแตะ'} /></div>
  </LessonFigure>
);

type Mark = 'kept' | 'lost' | 'new' | 'work' | 'workhalf' | 'workgone' | 'none';
const Node = ({ m, now = false }: { m: Mark; now?: boolean }) => {
  if (m === 'none') return <span className="h-10 w-10" />;
  // git restore: the chosen file is gone, the other unfinished files stay.
  if (m === 'workhalf') return (
    <span className="flex h-10 w-10 flex-col justify-center gap-0.5">
      <span className="h-[17px] w-9 rounded-[6px] border-2 border-ink" style={{ background: tint('sky') }} />
      <span className="h-[17px] w-9 rounded-[6px] border-2 border-dashed border-ink" />
    </span>
  );
  const gone = m === 'lost' || m === 'workgone';
  const work = m === 'work' || m === 'workgone';
  return (
    <span className="relative flex h-10 w-10 items-center justify-center">
      <span className={`flex h-9 w-9 items-center justify-center border-2 border-ink text-ink ${work ? 'rounded-[8px]' : 'rounded-full'} ${gone ? 'border-dashed' : ''}`} style={{ background: gone ? 'var(--poster-paper)' : tint(m === 'new' ? 'sun' : work ? 'sky' : 'teal') }}>
        {m === 'new' && <Undo2 aria-hidden size={20} strokeWidth={3} />}
      </span>
      {now && <span aria-hidden className="absolute -bottom-[13px] h-1.5 w-9 rounded-full bg-[var(--ink)]" />}
    </span>
  );
};
function Track({ marks, now }: { marks: Mark[]; now: number }) {
  return (
    <div className="relative pb-3.5">
      <span aria-hidden className="absolute top-[18.5px] left-[calc(100%/10)] h-[3px] bg-[var(--ink)]" style={{ width: `calc(100%/5*${marks.filter(m => m === 'kept' || m === 'new').length - 1})` }} />
      <div className="relative grid grid-cols-5 justify-items-center">{marks.map((m, i) => <Node key={i} m={m} now={i === now} />)}</div>
    </div>
  );
}
function Command({ code, children, says }: { code: string; children: ReactNode; says: string }) {
  return (
    <div className="text-ink md:grid md:grid-cols-[1fr_300px] md:items-center md:gap-6">
      <div className="mb-2 md:mb-0"><span className={`text-[16px] leading-[1.5] ${code.startsWith('git') ? 'font-mono font-semibold' : 'font-bold'}`}>{code}</span><span className="block text-[15px] leading-[1.6]"><Phrases text={says} /></span></div>
      {children}
    </div>
  );
}
/** The same three commits and one piece of unsaved work, before and after each command. */
const ThreeCommands = () => (
  <LessonFigure
    title="ย้อนกลับเหมือนกัน แต่ของที่หายไม่เท่ากัน"
    note="จำนวน commit สมมติขึ้นให้เห็นภาพ"
    lead={
      <span className="flex flex-wrap gap-x-4 gap-y-1 text-ink">
        <span className="inline-flex items-center gap-1.5"><span aria-hidden className="h-4 w-4 rounded-full border-2 border-ink" style={{ background: tint('teal') }} />commit</span>
        <span className="inline-flex items-center gap-1.5"><span aria-hidden className="h-4 w-4 rounded-[4px] border-2 border-ink" style={{ background: tint('sky') }} />งานที่ยังไม่ commit</span>
        <span className="inline-flex items-center gap-1.5"><span aria-hidden className="h-4 w-4 rounded-full border-2 border-dashed border-ink" />หลุดหรือหายไป</span>
        <span className="inline-flex items-center gap-1.5"><span aria-hidden className="h-1.5 w-6 rounded-full bg-[var(--ink)]" />จุดที่คุณอยู่</span>
      </span>
    }
  >
    <div className="flex flex-col gap-6">
      <Command code="ก่อนย้อน" says="มีสาม commit กับงานที่ค้างอยู่"><Track marks={['kept', 'kept', 'kept', 'none', 'work']} now={2} /></Command>
      <div className="-my-2 flex items-center gap-2 border-t-2 border-ink pt-4 text-[15px] leading-[1.5] font-bold text-ink"><ArrowDown aria-hidden size={24} strokeWidth={3} />หลังใช้แต่ละคำสั่ง</div>
      <Command code="git revert" says="เพิ่ม commit ที่ทำตรงข้าม ประวัติเดิมอยู่ครบ ปลอดภัยที่สุด"><Track marks={['kept', 'kept', 'kept', 'new', 'work']} now={3} /></Command>
      <Command code="git restore" says="ทิ้งงานที่ค้าง เฉพาะไฟล์ที่เลือก เรียกคืนไม่ได้"><Track marks={['kept', 'kept', 'kept', 'none', 'workhalf']} now={2} /></Command>
      <Command code="git reset --hard" says="ย้ายเส้นกลับไปจุดเก่า commit หลังจุดนั้นหลุด งานที่ค้างหายทันที"><Track marks={['kept', 'lost', 'lost', 'none', 'workgone']} now={0} /></Command>
    </div>
  </LessonFigure>
);

export const REVERSIBILITY: Record<string, ReactElement> = {
  'reversibility-three-git-commands': <ThreeCommands />,
  'reversibility-six-layers-one-wall': <SixLayers />,
  'reversibility-code-back-data-gone': <OnlyCodeComesBack />,
};

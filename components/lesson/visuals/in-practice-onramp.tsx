import type { ReactElement, ReactNode } from 'react';
import { X } from 'lucide-react';
import { LessonFigure } from '../LessonFigure';
import { Art, Chip } from '../parts';
import { tint } from '../visual-data';
import { Arrow, Cursor, Soft, Term } from './in-practice-kit';

/** Pictures for in-practice/onramp. */

/* ---- Four windows, one engine ---- */

const Line = ({ w, className = 'bg-ink/20' }: { w: string; className?: string }) => <span className={`block h-1.5 rounded-full ${className}`} style={{ width: w }} />;
const Pane = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div aria-hidden className={`h-[86px] overflow-hidden rounded-[8px] border-2 border-ink bg-card ${className}`}>{children}</div>
);

const FACES = {
  terminal: (
    <div aria-hidden className="h-[86px] rounded-[8px] px-2.5 py-2 font-mono text-[14px] leading-[1.6]" style={{ background: 'var(--ink)', color: 'var(--poster-paper)' }}>
      claude<Cursor />
    </div>
  ),
  desktop: (
    <Pane className="grid grid-cols-[34%_1fr]">
      <div className="flex flex-col gap-2 border-r-2 border-ink px-2 py-2.5"><Line w="90%" /><Line w="70%" /><Line w="80%" /><Line w="60%" /></div>
      <div className="flex flex-col gap-2 px-2 py-2.5"><Line w="90%" /><Line w="65%" /><span className="mt-auto h-5 w-[54%] self-end rounded-[5px] bg-ink" /></div>
    </Pane>
  ),
  web: (
    <Pane>
      <div className="border-b-2 border-ink px-1.5 py-1"><div className="overflow-hidden rounded-full bg-ink/10 px-2 text-[13px] leading-[1.6] whitespace-nowrap text-ink">claude.ai/code</div></div>
      <div className="flex flex-col gap-2 px-2.5 py-2.5"><Line w="85%" /><Line w="60%" /><Line w="75%" /></div>
    </Pane>
  ),
  editor: (
    <Pane className="grid grid-cols-[1fr_42%]">
      <div className="flex flex-col gap-2 px-2 py-2.5"><Line w="60%" /><span className="pl-2"><Line w="80%" /></span><span className="pl-2"><Line w="60%" /></span><Line w="40%" /><Line w="70%" /></div>
      <div className="flex flex-col gap-2 border-l-2 border-ink bg-ink px-2 py-2.5"><Line w="90%" className="bg-card" /><Line w="65%" className="bg-card" /></div>
    </Pane>
  ),
};

function Door({ face, name, says, start = false, below = false }: { face: keyof typeof FACES; name: string; says: string; start?: boolean; below?: boolean }) {
  return (
    <div className={`flex min-w-0 md:flex-col ${below ? 'flex-col-reverse' : 'flex-col'}`}>
      <div className="flex-1 rounded-[14px] bg-card p-2.5 text-ink" style={start ? { background: tint('leaf') } : undefined}>
        {FACES[face]}
        <div className="mt-2 text-[16px] leading-[1.45] font-bold"><Soft text={name} /></div>
        <div className="text-[14px] leading-[1.55]"><Soft text={says} /></div>
      </div>
      <span aria-hidden className="mx-auto h-5 w-[3px] bg-ink" />
    </div>
  );
}

const fourWays = (
  <LessonFigure
    title="เปิดได้ 4 ทาง เครื่องยนต์ข้างในตัวเดียวกัน"
    lead={<><Chip tint="leaf">ช่องสีเขียว</Chip> <Soft text="เริ่มได้เลย ถ้าไม่เคยแตะ~terminal" /></>}
  >
    <div className="grid grid-cols-2 gap-x-3 md:grid-cols-4">
      <Door face="terminal" name="Terminal CLI" says="พิมพ์คำสั่ง ไม่มีปุ่มให้คลิก" />
      <Door face="desktop" name="Desktop app" says="มีหน้าต่าง มีปุ่ม" start />
      <div className="col-span-2 rounded-[16px] p-3.5 text-ink md:order-last md:col-span-4 md:p-4" style={{ background: tint('teal') }}>
        <div className="grid grid-cols-[1fr_auto] items-center gap-3">
          <div>
            <div className="text-[18px] leading-[1.45] font-extrabold">harness</div>
            <div className="text-[15px] leading-[1.6]"><Soft text="งานหลักทำได้|เหมือนกันทั้ง~4~ทาง" /></div>
          </div>
          <div className="rounded-[12px] px-6 py-4 text-[18px] leading-[1.4] font-extrabold md:px-14" style={{ background: 'var(--ink)', color: 'var(--poster-paper)' }}>model</div>
        </div>
      </div>
      <Door face="web" name="เว็บ" says="ไม่ต้องติดตั้ง|อะไรในเครื่อง" start below />
      <Door face="editor" name="ส่วนเสริม" says="อยู่ใน VS~Code หรือ JetBrains" below />
    </div>
  </LessonFigure>
);

/* ---- PS or no PS ---- */

const psOrNot = (
  <LessonFigure title="มี PS นำหน้าไหม ดูตรงนี้ก่อนพิมพ์คำสั่ง">
    <div className="grid grid-cols-2 gap-3 text-ink md:gap-6">
      {([
        { has: true, name: 'PowerShell', command: 'irm', color: 'sun', says: 'มี PS' },
        { has: false, name: 'CMD', command: 'curl', color: 'sky', says: 'ไม่มี PS' },
      ] as const).map(w => (
        <div key={w.name} className="flex min-w-0 flex-col items-stretch">
          <Term className="flex h-[64px] items-center gap-1.5 text-[16px] md:text-[18px]">
            {w.has
              ? <span className="rounded-[4px] px-1.5 font-bold text-ink" style={{ background: tint(w.color) }}>PS</span>
              : <span aria-hidden className="w-[34px] rounded-[4px] border-2 border-dashed" style={{ borderColor: tint(w.color), height: 26 }} />}
            <span>C:\<Cursor /></span>
          </Term>
          <div className="mt-2 text-center text-[15px] leading-[1.5]">{w.says}</div>
          <div className="text-center text-[18px] leading-[1.45] font-extrabold">{w.name}</div>
          <Arrow to="down" className="mx-auto my-1" />
          <div className="flex-1 rounded-[14px] px-3 py-3 text-center" style={{ background: tint(w.color) }}>
            <div className="text-[14px] leading-[1.55]"><Soft text="ใช้คำสั่งที่|ขึ้นต้นด้วย" /></div>
            <div className="font-mono text-[28px] leading-[1.35] font-bold">{w.command}</div>
          </div>
        </div>
      ))}
    </div>
    <div className="mt-4 border-t-2 border-ink pt-3.5 text-[16px] leading-[1.65] font-semibold text-ink"><Soft text="พิมพ์สลับกันก็ไม่พัง เครื่องแค่ฟ้อง error แล้วคุณเปลี่ยนหน้าต่าง" /></div>
  </LessonFigure>
);

/* ---- Login: out to the browser once ---- */

function Lanes({ when, first }: { when: string; first: boolean }) {
  const hop = 'absolute top-1/2 z-10 -translate-y-1/2 rounded-full p-0.5';
  return (
    <div className="flex flex-col text-ink">
      <div className="mb-2 text-[18px] leading-[1.45] font-extrabold">{when}</div>
      <div className="grid flex-1 grid-cols-2 gap-x-3">
        <div aria-hidden className="col-start-1 row-span-3 row-start-1 rounded-[14px] bg-card" />
        <div aria-hidden className="col-start-2 row-span-3 row-start-1 rounded-[14px]" style={first ? { background: tint('sky') } : { border: '2px dashed var(--ink)', opacity: 0.35 }} />
        <div className="relative col-start-1 row-start-1 px-3 pt-2.5 text-[14px] leading-[1.5]">ใน terminal</div>
        <div className="relative col-start-2 row-start-1 px-3 pt-2.5 text-[14px] leading-[1.5]">ใน browser</div>

        <div className="relative col-start-1 row-start-2 flex items-center px-2.5 pt-2 pb-3">
          <Term className="w-full">claude<Cursor /></Term>
          {first && <span className={`${hop} -right-[22px]`} style={{ background: 'var(--poster-paper)' }}><Arrow to="right" size={26} /></span>}
        </div>
        {first && (
          <div className="relative col-start-2 row-start-2 flex items-center px-2.5 pt-2 pb-3 pl-[18px]">
            <div className="w-full rounded-[10px] bg-card px-2.5 py-2.5 text-[15px] leading-[1.6] font-semibold"><Soft text="login ด้วย|บัญชี~Claude" /></div>
          </div>
        )}
        {!first && <div className="relative col-start-2 row-span-2 row-start-2 grid place-items-center px-3 text-center text-[15px] leading-[1.6]"><div><Soft text="ไม่ต้องแวะ|มาทางนี้อีก" /></div></div>}

        <div className="relative col-start-1 row-start-3 flex flex-col justify-end px-2.5 pb-2.5">
          {!first && <Arrow to="down" className="mx-auto mb-2" />}
          <div className="rounded-[10px] px-3 py-2.5 text-[16px] leading-[1.5] font-bold" style={{ background: tint('leaf') }}>พร้อมใช้</div>
        </div>
        {first && (
          <div className="relative col-start-2 row-start-3 flex flex-col px-2.5 pb-2.5 pl-[18px]">
            <Arrow to="down" className="mx-auto" />
            <span className={`${hop} -left-[22px] top-auto bottom-[14px] translate-y-0`} style={{ background: 'var(--poster-paper)' }}><Arrow to="left" size={26} /></span>
            <span className="pt-1 pb-2 text-[15px] leading-[1.5]"><Soft text="เสร็จแล้ว|วิ่งกลับเอง" /></span>
          </div>
        )}
      </div>
    </div>
  );
}

const loginOnce = (
  <LessonFigure title="ออกไป login ในเว็บแค่ครั้งแรก ครั้งต่อไปเปิดได้เลย">
    <div className="grid gap-6 md:grid-cols-2 md:gap-8">
      <Lanes when="ครั้งแรก" first />
      <Lanes when="ครั้งต่อไป" first={false} />
    </div>
  </LessonFigure>
);

/* ---- The gate before a file is touched ---- */

const bar = 'h-3 flex-1 bg-ink';
const Open = () => <div className="my-2 flex items-center"><span className={bar} /><Arrow to="down" size={44} className="mx-1.5" /><span className={bar} /></div>;
const Shut = () => (
  <div className="my-2 flex h-[44px] items-center">
    <span className={bar} />
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink"><X aria-hidden size={24} strokeWidth={3} style={{ color: 'var(--poster-paper)' }} /></span>
    <span className={bar} />
  </div>
);

const asked = 'rounded-[10px] bg-card px-2.5 py-2.5 text-[15px] leading-[1.6]';
const SAFE = 'แก้ไฟล์|ในโฟลเดอร์งานนี้';
const RISKY = 'ลบไฟล์เดิม|แบบกู้คืนไม่ได้';

function Guard({ mode, who, art, color, children }: { mode: string; who: string; art: string; color: 'leaf' | 'blush'; children: ReactNode }) {
  return (
    <div className="rounded-[16px] p-3.5 text-ink md:p-5" style={{ background: tint(color) }}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <div className="text-[14px] leading-[1.5]">{mode}</div>
          <div className="text-[20px] leading-[1.45] font-extrabold"><Soft text={who} /></div>
        </div>
        <Art name={art} className="h-[84px] w-[104px]" />
      </div>
      <div className="grid grid-cols-2 gap-x-3">
        <div className={asked}><Soft text={SAFE} /></div>
        <div className={asked}><Soft text={RISKY} /></div>
        {children}
      </div>
    </div>
  );
}

const gate = (
  <LessonFigure
    title="ก่อนลงมือ ทุกงานต้องผ่านด่าน ต่างกันที่ใครเฝ้า"
    note={<Soft text="ตัวตรวจของ auto~mode ก็พลาดได้ งานที่อ่อนไหว|ให้กลับไปใช้ Manual~mode" />}
  >
    <div className="grid gap-4 md:grid-cols-2 md:gap-5">
      <Guard mode="auto mode" who="model อีกตัวเฝ้า" art="sprout-windows" color="leaf">
        <Open /><Shut />
        <div className="text-center text-[16px] leading-[1.5] font-bold"><Soft text="ผ่านเลย ไม่ถามคุณ" /></div>
        <div className="text-center text-[16px] leading-[1.5] font-bold">ถูกขวาง</div>
      </Guard>
      <Guard mode="Manual mode" who="คุณเฝ้าเอง" art="ong-point" color="blush">
        <div className="col-span-2 my-2 flex h-[44px] items-center">
          <span className={bar} />
          <span className="rounded-full bg-ink px-4 py-1.5 text-[16px] leading-[1.5] font-bold" style={{ color: 'var(--poster-paper)' }}>หยุดถามคุณก่อน</span>
          <span className={bar} />
        </div>
        <div className="col-span-2 text-center text-[16px] leading-[1.5] font-bold"><Soft text="ลงมือเมื่อคุณเลือก Yes" /></div>
      </Guard>
    </div>
  </LessonFigure>
);

export const ONRAMP: Record<string, ReactElement> = {
  'onramp-four-ways-in': fourWays,
  'onramp-ps-or-not': psOrNot,
  'onramp-login-once': loginOnce,
  'onramp-who-guards': gate,
};

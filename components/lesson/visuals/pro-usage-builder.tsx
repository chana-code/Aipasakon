import type { CSSProperties, ReactElement, ReactNode } from 'react';
import { ArrowDown, X } from 'lucide-react';
import { LessonFigure } from '../LessonFigure';
import { Art, Ink, Rule } from '../parts';
import { tint, type Tint } from '../visual-data';
import { fill, Scribble, T, times } from './pro-usage-kit';

/** Pictures for 3.5 builder-track. */

const INK: CSSProperties = { background: 'var(--ink)', color: 'var(--poster-paper)' };

const CHECKS = [
  { name: 'มองเห็น', ready: 12 },
  { name: 'นิ่งแล้ว', ready: 46 },
  { name: 'รับ event ได้', ready: 34 },
  { name: 'enabled', ready: 66 },
];
const EARLY = 20;
const READY = 72;

/** A page loading, left to right. Four things become ready at different moments; the two lines are the two clicks. */
function WaitsForReady() {
  const mark = (at: number, style: CSSProperties) => <span aria-hidden className="absolute inset-y-0 w-1 -translate-x-1/2 rounded-full" style={{ left: `${at}%`, ...style }} />;
  return (
    <LessonFigure
      title="Playwright รอให้ปุ่มพร้อมครบ แล้วค่อยกด"
      lead={<T>แถบเขียวคือช่วงที่พร้อมแล้ว เส้นประคือยังไม่พร้อม</T>}
      note="จังหวะที่แต่ละอย่างพร้อม สมมติขึ้นให้เห็นภาพ"
    >
      <div className="text-ink">
        <div className="relative ml-[92px] h-[36px] text-[14px] leading-[1.4] font-bold md:ml-[140px]">
          <span className="absolute bottom-1.5 rounded-[8px] px-2 py-1 text-center" style={{ left: `${EARLY}%`, transform: 'translateX(-50%)', ...fill('coral') }}>กดเร็วไป</span>
          <span className="absolute bottom-1.5 rounded-[8px] px-2 py-1 text-center whitespace-nowrap" style={{ left: `${READY}%`, transform: 'translateX(-50%)', ...INK }}>Playwright กด</span>
        </div>
        <div className="relative">
          <div className="flex flex-col gap-2">
            {CHECKS.map(c => (
              <div key={c.name} className="grid grid-cols-[92px_1fr] items-center md:grid-cols-[140px_1fr]">
                <span className="text-[15px] leading-[1.4] font-semibold">{c.name}</span>
                <span className="relative block h-9">
                  <span className="absolute inset-y-0 left-0 rounded-[6px] border-2 border-dashed border-ink" style={{ width: `calc(${c.ready}% - 4px)` }} />
                  <span className="absolute inset-y-0 right-0 rounded-[6px]" style={{ left: `${c.ready}%`, ...fill('leaf') }} />
                </span>
              </div>
            ))}
          </div>
          <div className="absolute -inset-y-1.5 right-0 left-[92px] md:left-[140px]">
            {mark(EARLY, fill('coral'))}
            {mark(READY, INK)}
          </div>
        </div>
        <div className="mt-3 ml-[92px] flex justify-between text-[14px] leading-[1.5] text-fg-2 md:ml-[140px]"><span>เปิดหน้าเว็บ</span><span>โหลดเสร็จ</span></div>
      </div>
    </LessonFigure>
  );
}

const JOBS = ['server', 'test', 'agent', 'log'];
const Jobs = ({ lost = false }: { lost?: boolean }) => (
  <div className="grid grid-cols-2 gap-1.5">
    {JOBS.map(j => (
      <span key={j} className={`flex items-center justify-center rounded-[6px] py-1 font-mono text-[13px] leading-[1.6] ${lost ? 'border-2 border-dashed border-ink' : 'border-2 border-transparent'}`} style={lost ? undefined : fill('teal')}>{j}</span>
    ))}
  </div>
);
/** A terminal window. Closed, only its outline is left. */
function Win({ closed = false, children }: { closed?: boolean; children?: ReactNode }) {
  return (
    <div className={`flex flex-col rounded-[10px] border-2 border-ink ${closed ? 'border-dashed' : 'bg-card'}`}>
      <div className={`flex h-[22px] items-center justify-between px-2 text-[13px] leading-none ${closed ? '' : 'rounded-t-[7px]'}`} style={closed ? undefined : INK}>
        <span>{closed ? 'ปิดไปแล้ว' : 'หน้าต่าง'}</span>{!closed && <X aria-hidden size={14} strokeWidth={3} />}
      </div>
      <div className="flex-1 p-2 [&>*]:h-full">{children}</div>
    </div>
  );
}

/** What sits inside the window and what sits behind it. Closing the window takes only what was inside. */
function BehindTheWindow() {
  const room = (
    <div className="rounded-[10px] border-2 border-ink p-2">
      <div className="mb-1.5 text-[14px] leading-[1.4] font-bold">ห้องของ tmux</div>
      <Jobs />
    </div>
  );
  const when = (t: string) => <div className="col-span-2 mb-2 text-[15px] leading-[1.5] text-fg-2">{t}</div>;
  return (
    <LessonFigure title="ใช้ tmux แล้วปิดหน้าต่างได้ เพราะงานไม่ได้อยู่ในหน้าต่าง">
      <div className="grid grid-cols-2 gap-x-4 text-ink md:gap-x-12">
        <div className="mb-3 text-[17px] leading-[1.5] font-bold">ไม่ใช้ tmux</div>
        <div className="mb-3 text-[17px] leading-[1.5] font-bold">ใช้ tmux</div>
        {when('ตอนเปิดอยู่')}
        <Win><Jobs /></Win>
        <div className="flex flex-col gap-1.5"><Win><Scribble lines={2} className="py-1" /></Win>{room}</div>
        <div className="col-span-2 mt-5 mb-3 border-t-2 border-ink" />
        {when('ปิดหน้าต่างไปแล้ว')}
        <Win closed><Jobs lost /></Win>
        <div className="flex flex-col gap-1.5"><Win closed />{room}</div>
        <div className="mt-2.5 text-[15px] leading-[1.6] font-semibold"><T>งานหายไป พร้อมหน้าต่าง</T></div>
        <div className="mt-2.5 text-[15px] leading-[1.6] font-semibold"><T>งานยังเดินอยู่ กลับมาดูต่อได้</T></div>
      </div>
    </LessonFigure>
  );
}

const ROW = 58;
const GRAPH: { name?: string; says: string }[] = [
  { name: 'commit', says: 'จุดบันทึก' },
  { name: 'branch', says: 'ทางทดลองอีกเส้นหนึ่ง' },
  { says: 'AI ลองแก้ตรงนี้ เส้นหลักยังไม่ถูกแตะ' },
  { name: 'pull request', says: 'คำขอให้คนอื่นตรวจ และรวมงาน' },
  { says: 'รวมแล้ว ถ้าพังก็ย้อนกลับไปจุดก่อนได้' },
];

/** The five words on one real shape: a history line with a side line that leaves it and comes back. */
function FiveWords() {
  const y = (row: number) => ROW * row + ROW / 2;
  const line = { fill: 'none', strokeWidth: 6, strokeLinecap: 'round' } as const;
  return (
    <LessonFigure title="ห้าคำของ GitHub อยู่ใน repo เดียวกัน">
      <div className="rounded-[18px] border-2 border-ink p-4 text-ink md:grid md:grid-cols-[200px_1fr] md:gap-x-10 md:p-6">
        <div className="text-[15px] leading-[1.6] md:col-span-2"><span className="text-[18px] font-extrabold">repo</span> <T>คือกรอบนี้ทั้งกรอบ โฟลเดอร์งานที่มีประวัติ</T></div>
        <div className="mt-3 mb-4 rounded-[10px] px-3.5 py-2 text-[15px] leading-[1.6] md:mt-5 md:mb-0 md:self-start md:py-3" style={fill('sun')}>
          <span className="text-[17px] font-extrabold md:block">issue</span> <T>บัตรงาน หรือปัญหาที่ต้องทำ</T>
        </div>
        <div className="relative pl-[84px] md:mt-4 md:pl-[96px]">
          <svg aria-hidden width={76} height={ROW * GRAPH.length} className="absolute top-0 left-0">
            <path d={`M14 ${y(0)} V${y(4)}`} {...line} style={{ stroke: 'var(--ink)' }} />
            <path d={`M14 ${y(0) + 8} C14 ${y(1) - 8} 58 ${y(0) + 20} 58 ${y(1)} V${y(2)} C58 ${y(3) - 14} 14 ${y(2) + 24} 14 ${y(3)}`} {...line} style={{ stroke: tint('coral') }} />
            {[0, 3, 4].map(r => <circle key={r} cx={14} cy={y(r)} r={11} style={{ fill: 'var(--ink)' }} />)}
            {[1, 2].map(r => <circle key={r} cx={58} cy={y(r)} r={11} style={{ fill: tint('coral') }} />)}
          </svg>
          {GRAPH.map(g => (
            <div key={g.says} className="flex flex-col justify-center" style={{ height: ROW }}>
              {g.name && <div className="text-[17px] leading-[1.4] font-extrabold">{g.name}</div>}
              <div className="text-[14px] leading-[1.5] md:text-[15px]"><T>{g.says}</T></div>
            </div>
          ))}
        </div>
      </div>
    </LessonFigure>
  );
}

const TRIES: { key: string; says: string; t: Tint }[] = [
  { key: 'A', says: 'เรียบง่าย', t: 'sky' },
  { key: 'B', says: 'comparison table', t: 'sun' },
  { key: 'C', says: 'เน้น enterprise', t: 'coral' },
];
const MIXED: Tint[][] = [['sky', 'coral', 'sun', 'sky'], ['sun', 'sky', 'coral', 'sun'], ['coral', 'sun', 'sky', 'coral'], ['sky', 'sun', 'coral', 'sky']];

/** Files as bars. In one folder every bar ends up in three colors; in three places each keeps its own. */
function ThreeTables() {
  return (
    <LessonFigure title="ลองสามแบบพร้อมกัน แยกพื้นที่แล้วไฟล์ไม่ปน" lead={<T>งานเดียวกัน ปรับหน้า pricing 3&nbsp;แบบ ทุกแบบแก้ไฟล์เดียวกัน</T>}>
      <div className="text-ink">
        <div className="mb-2 text-[17px] leading-[1.5] font-bold">ทำในโฟลเดอร์เดียว</div>
        <div className="rounded-[12px] border-2 border-ink p-3">
          <div aria-hidden className="flex flex-col gap-1.5">
            {MIXED.map((f, i) => <span key={i} className="flex h-5 overflow-hidden rounded-[4px]">{f.map((t, j) => <span key={j} style={{ ...fill(t), width: `${[30, 22, 28, 20][(i + j) % 4]}%` }} />)}</span>)}
          </div>
          <div className="mt-2 text-[15px] leading-[1.6]"><T>ไฟล์ปนกันสามแบบ ตัดสินใจยาก</T></div>
        </div>
        <Rule />
        <div className="mb-2 text-[17px] leading-[1.5] font-bold">แยกเป็น 3 worktree</div>
        <div className="grid grid-cols-3 gap-2.5 md:gap-5">
          {TRIES.map(t => (
            <div key={t.key} className="flex min-w-0 flex-col rounded-[12px] border-2 border-ink p-2 md:p-3">
              <div className="text-[24px] leading-[1.2] font-extrabold">{t.key}</div>
              <div aria-hidden className="my-2 flex flex-col gap-1.5">
                {times(4, 0).map((_, i) => <span key={i} className="h-5 rounded-[4px]" style={fill(t.t)} />)}
              </div>
              <div className="text-[14px] leading-[1.5]"><T>{t.says}</T></div>
            </div>
          ))}
        </div>
        <ArrowDown aria-hidden size={28} strokeWidth={2.5} className="mx-auto my-1.5" />
        <Ink className="text-center">{'เทียบกันแล้วเลือก ว่าทางไหน จะเข้า\u00A0repo\u00A0หลัก'}</Ink>
      </div>
    </LessonFigure>
  );
}

const BASE = ['GitHub', 'terminal', 'browser automation'];
const ADDS: { job: string; adds: string[] }[] = [
  { job: 'ถ้าจะให้รันทุกคืน', adds: ['headless mode', 'schedule'] },
  { job: 'ถ้าจะให้หลาย agent ทำพร้อมกัน', adds: ['worktree'] },
  { job: 'ถ้าจะเปิดให้คนอื่นใช้', adds: ['Agent SDK', 'gateway', 'observability', 'deployment'] },
];
const Tools = ({ names, t }: { names: string[]; t: Tint }) => (
  <div className="flex flex-wrap gap-1.5">
    {names.map(n => <span key={n} className="rounded-[8px] px-2.5 py-1 text-[15px] leading-[1.6] font-semibold" style={fill(t)}>{n}</span>)}
  </div>
);

/** One small base, and branches that grow from it only when a job asks. No branch needs another. */
function ToolsByJob() {
  return (
    <LessonFigure title="เริ่มจากงานเดียว แล้วเพิ่มเครื่องมือเท่าที่งานบังคับ">
      <div className="text-ink">
        <div className="flex items-center gap-3 rounded-[16px] border-2 border-ink bg-card px-4 py-3.5 md:gap-6">
          <div className="min-w-0 flex-1">
            <div className="mb-2 text-[17px] leading-[1.5] font-bold"><T>จะสร้างเว็บเล็ก&nbsp;ๆ เริ่มแค่นี้</T></div>
            <Tools names={BASE} t="teal" />
          </div>
          <Art name="toolbox" className="h-[78px] w-[84px] md:h-[104px] md:w-[130px]" />
        </div>
        <div className="ml-6">
          {ADDS.map((g, i) => (
            <div key={g.job} className="relative pt-5 pl-9">
              {/* The trunk, stopping at the last branch, then the branch itself. */}
              <span aria-hidden className={`absolute top-0 left-0 w-[3px] bg-ink ${i < ADDS.length - 1 ? 'h-full' : 'h-[34px]'}`} />
              <span aria-hidden className="absolute top-[31px] left-0 h-[3px] w-6 bg-ink" />
              <div className="mb-2 text-[16px] leading-[1.5] font-bold"><T>{g.job}</T></div>
              <div className="flex items-start gap-2">
                <span className="text-[20px] leading-[1.6] font-extrabold">+</span>
                <Tools names={g.adds} t="sun" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </LessonFigure>
  );
}

export const BUILDER: Record<string, ReactElement> = {
  'builder-playwright-waits': <WaitsForReady />,
  'builder-behind-the-window': <BehindTheWindow />,
  'builder-git-five-words': <FiveWords />,
  'builder-three-worktrees': <ThreeTables />,
  'builder-tools-by-job': <ToolsByJob />,
};

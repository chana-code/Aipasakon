import type { ReactElement, ReactNode } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { LessonFigure } from '../LessonFigure';
import { Art, Rule } from '../parts';
import { tint, type Tint } from '../visual-data';
import { fill, Mono, T, times } from './pro-usage-kit';

/** Pictures for 3.3 skills-commands-hooks. */

const STARTERS: { who: string; art: string; what: string; t: Tint; says: ReactNode }[] = [
  { who: 'AI', art: 'sprout-book', what: 'skill', t: 'leaf', says: <T>หยิบมาใช้เอง เมื่อคิดว่าเกี่ยวกับงาน</T> },
  { who: 'คุณ', art: 'ong-point', what: 'slash command', t: 'sun', says: <><T>พิมพ์เรียกเอง เช่น</T> <Mono>/debug</Mono></> },
  { who: 'ระบบ', art: 'gears', what: 'hook', t: 'coral', says: <T>ลั่นไกให้ทุกครั้ง ตามจังหวะที่ตั้งไว้</T> },
];

/** Who presses start, for each of three things. The box around all three is the fourth. */
function WhoStarts() {
  return (
    <LessonFigure title="ต่างกันแค่ใครเป็นคนสั่งให้เริ่ม">
      <div className="rounded-[18px] border-2 border-ink p-3 text-ink md:p-5">
        <div className="mb-3 grid grid-cols-[92px_24px_1fr] gap-x-2 text-[14px] leading-[1.5] text-fg-2 md:grid-cols-[150px_32px_1fr] md:gap-x-5">
          <span className="text-center">คนสั่ง</span><span /><span>สิ่งที่เริ่มทำงาน</span>
        </div>
        <div className="flex flex-col gap-3">
          {STARTERS.map(s => (
            <div key={s.what} className="grid grid-cols-[92px_24px_1fr] items-center gap-x-2 md:grid-cols-[150px_32px_1fr] md:gap-x-5">
              <div className="flex flex-col items-center gap-1 md:flex-row md:gap-3">
                <Art name={s.art} className="h-[74px] w-[88px]" />
                <span className="text-[16px] leading-[1.4] font-bold">{s.who}</span>
              </div>
              <ArrowRight aria-hidden size={24} strokeWidth={2.5} />
              <div className="self-stretch rounded-[14px] px-3.5 py-3" style={fill(s.t)}>
                <div className="text-[18px] leading-[1.45] font-extrabold">{s.what}</div>
                <div className="text-[15px] leading-[1.6]">{s.says}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 border-t-2 border-ink pt-3 text-[15px] leading-[1.65]">
          <span className="font-extrabold">plugin</span> <T>คือกล่องนี้ทั้งกล่อง แพ็กรวมกัน แล้วติดตั้งทีเดียว</T>
        </div>
      </div>
    </LessonFigure>
  );
}

/** A real SKILL.md in two colors, and which of the two is in context at each moment. */
function SkillTwoParts() {
  const moment = (name: string, full: boolean) => (
    <div>
      <div className="mb-1.5 text-[16px] leading-[1.5] font-bold">{name}</div>
      <div className="flex h-[52px] gap-1 rounded-[10px] border-2 border-ink p-1">
        <span className="w-[9%] shrink-0 rounded-[5px]" style={fill('sun')} />
        {full && <span className="w-[52%] rounded-[5px]" style={fill('sky')} />}
      </div>
    </div>
  );
  return (
    <LessonFigure
      title="AI เห็นแค่คำอธิบายก่อน เนื้อหาเต็มโหลดตอนใช้จริง"
      note="ความยาวของแถบใน context วาดให้เห็นภาพ"
    >
      <div className="text-ink">
        <div className="mb-2 text-[14px] leading-[1.5]">ไฟล์ <Mono className="font-medium">meeting-summary/SKILL.md</Mono></div>
        <div className="grid gap-3 rounded-[14px] bg-card p-3 md:p-4">
          <div className="grid gap-x-5 gap-y-1.5 md:grid-cols-[1fr_190px] md:items-center">
            <div className="rounded-[8px] px-3 py-2.5 font-mono text-[13px] leading-[1.65] break-words md:text-[14px]" style={fill('sun')}>
              description: Summarize messy meeting notes into decisions, open questions, owners, and next steps.
            </div>
            <div className="text-[15px] leading-[1.6] font-semibold"><T>คำอธิบาย AI ใช้ตัดสินว่า ควรหยิบ skill นี้ไหม</T></div>
          </div>
          <div className="grid gap-x-5 gap-y-1.5 md:grid-cols-[1fr_190px] md:items-center">
            <div className="rounded-[8px] px-3 py-2.5 font-mono text-[13px] leading-[1.65] md:text-[14px]" style={fill('sky')}>
              <div>Summarize the meeting notes in this format:</div>
              <div className="mt-1.5">## Decisions</div>
              <div>## Open Questions</div>
              <div>## Owners</div>
              <div>## Next Steps</div>
            </div>
            <div className="text-[15px] leading-[1.6] font-semibold"><T>เนื้อหา (ตัดมาบางส่วน) บอกขั้นตอนที่ต้องทำ</T></div>
          </div>
        </div>
        <Rule />
        <div className="mb-3 text-[15px] leading-[1.6] text-fg-2">พื้นที่ที่ skill นี้กินใน context</div>
        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          {moment('ตอนยังไม่ได้ใช้', false)}
          {moment('ตอนที่ใช้', true)}
        </div>
      </div>
    </LessonFigure>
  );
}

const WRITING = [2, 5, 7];
const PLACES: { name: string; says: string; example?: string; t: Tint; on: (n: number) => boolean }[] = [
  { name: 'CLAUDE.md', says: 'กฎถาวร อยู่ทุกงาน', example: 'สีหลักคืออะไร', t: 'teal', on: () => true },
  { name: 'skill', says: 'ขั้นตอน มาเฉพาะงานที่ตรง', example: 'วิธีเขียนบทใหม่หนึ่งบท', t: 'sky', on: n => WRITING.includes(n) },
  { name: 'prompt', says: 'พิมพ์ครั้งนั้น ใช้แล้วจบ', t: 'sun', on: n => n === 4 },
];

/** Eight jobs in a row, and which of them each kind of instruction turns up for. */
function OnceAlwaysWhenNeeded() {
  const cols = 'grid grid-cols-8 gap-1 md:gap-1.5';
  const jobs = times(8, 0).map((_, i) => i + 1);
  return (
    <LessonFigure
      title="เลือกที่เก็บคำสั่ง จากว่างานไหนต้องใช้"
      note="งานทั้ง 8 ครั้งสมมติขึ้นให้เห็นภาพ"
    >
      <div className="text-ink">
        <div className="mb-1.5 text-[15px] leading-[1.6]"><T>งาน 8 ครั้ง ช่องทึบคืองานเขียนบทใหม่</T></div>
        <div className={cols}>
          {jobs.map(n => (
            <span
              key={n}
              className="rounded-[6px] border-2 border-ink py-1 text-center text-[15px] leading-[1.4] font-bold tabular-nums"
              style={WRITING.includes(n) ? { background: 'var(--ink)', color: 'var(--poster-paper)' } : undefined}
            >
              {n}
            </span>
          ))}
        </div>
        <div className="mt-6 flex flex-col gap-5">
          {PLACES.map(p => (
            <div key={p.name}>
              <div className="mb-2 leading-[1.5] md:flex md:items-baseline md:gap-4">
                <div className="text-[17px] font-extrabold">{p.name}</div>
                <div className="text-[15px]"><T>{p.says}</T></div>
              </div>
              <div aria-hidden className={cols}>
                {jobs.map(n => <span key={n} className={`h-9 rounded-[6px] ${p.on(n) ? '' : 'border-2 border-dashed border-ink'}`} style={p.on(n) ? fill(p.t) : undefined} />)}
              </div>
              {p.example && <div className="mt-1.5 text-[14px] leading-[1.6] text-fg-2">เช่น {p.example}</div>}
            </div>
          ))}
        </div>
      </div>
    </LessonFigure>
  );
}

const STOPS = [
  { when: 'ก่อน AI รันคำสั่ง', does: 'ตรวจว่าคำสั่งอันตรายไหม ถ้าใช่ก็ปัดตก' },
  { when: 'หลัง AI แก้ไฟล์เสร็จ', does: 'จัดรูปแบบไฟล์นั้น ให้เป็นระเบียบ' },
  { when: 'เมื่อ AI หยุดรอคุณ', does: 'เด้งข้อความแจ้งเตือน ขึ้นบนหน้าจอ' },
];

/** The AI walks down the line. Each hook hangs at one point of it and catches every time. */
function HooksOnThePath() {
  return (
    <LessonFigure title="เดินผ่านจุดไหน ตะขอตรงนั้นก็ทำงานทุกครั้ง">
      <div className="relative text-ink">
        <span aria-hidden className="absolute top-3 bottom-0 left-[13px] w-1.5 rounded-full bg-ink md:left-[253px]" />
        <div className="pb-5 pl-11 text-[15px] leading-[1.6] md:w-[240px] md:pb-7 md:pl-0 md:text-right">AI เริ่มทำงาน</div>
        <div className="flex flex-col gap-6 md:gap-8">
          {STOPS.map(s => (
            <div key={s.when} className="relative grid gap-y-2 pl-11 md:grid-cols-[240px_1fr] md:gap-x-[92px] md:pl-0">
              <span aria-hidden className="absolute top-[2px] left-[5px] h-[22px] w-[22px] rounded-full border-[5px] border-ink bg-card md:left-[245px]" />
              <div className="text-[17px] leading-[1.5] font-bold md:text-right"><T>{s.when}</T></div>
              <div className="relative md:mt-5">
                {/* The hook itself: down from the line, round and up into the tile. */}
                <svg aria-hidden viewBox="0 0 40 56" className="absolute top-0 -left-[28px] h-14 w-10 overflow-visible md:-left-[76px] md:w-[84px]" preserveAspectRatio="none">
                  <path d="M0 4 V22 Q0 40 20 40 H36" fill="none" strokeWidth={5} strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ stroke: tint('coral') }} />
                </svg>
                <div className="relative rounded-[14px] px-4 py-3 text-[15px] leading-[1.65]" style={fill('coral')}>
                  <div className="text-[14px] font-bold">hook</div>
                  <T>{s.does}</T>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </LessonFigure>
  );
}

const Files = ({ gone }: { gone: boolean }) => (
  <div aria-hidden className="grid grid-cols-4 gap-1.5">
    {times(8, 0).map((_, i) => <span key={i} className={`h-8 rounded-[4px] ${gone ? 'border-2 border-dashed border-ink' : ''}`} style={gone ? undefined : fill('leaf')} />)}
  </div>
);

/** One command, two barriers. The asked one can be walked through. The hook cannot. */
function AskOrBlock() {
  const down = { 'aria-hidden': true, size: 28, strokeWidth: 2.5, className: 'mx-auto my-1.5' } as const;
  const lane = 'flex min-w-0 flex-col';
  return (
    <LessonFigure title="พิมพ์ห้ามในแชท AI อาจเผลอข้าม ตั้ง hook แล้วข้ามไม่ได้">
      <div className="text-ink">
        <div className="flex items-center gap-4 rounded-[14px] bg-card px-4 py-3">
          <Art name="sprout-fix" className="h-[76px] w-[92px]" />
          <div className="text-[16px] leading-[1.6]"><T>AI กำลังจะรันคำสั่ง</T><div className="font-bold"><T>ลบไฟล์ทิ้งทั้งหมด</T></div></div>
        </div>
        <div className="grid grid-cols-2 gap-x-4 md:gap-x-10">
          <div className={lane}>
            <ArrowDown {...down} />
            <div className="flex h-[90px] flex-col items-center justify-center rounded-[10px] border-2 border-dashed border-ink px-2 py-2 text-center">
              <div className="text-[14px] leading-[1.5] text-fg-2">พิมพ์ไว้ในแชท</div>
              <div className="text-[16px] leading-[1.5] font-bold">อย่าลบไฟล์นะ</div>
            </div>
            <ArrowDown {...down} />
            <Files gone />
            <div className="mt-2 text-center text-[15px] leading-[1.6]"><T>ถ้าเผลอข้าม ไฟล์ก็หาย</T></div>
          </div>
          <div className={lane}>
            <ArrowDown {...down} />
            <div className="flex h-[90px] flex-col items-center justify-center rounded-[10px] px-2 py-2 text-center" style={{ background: 'var(--ink)', color: 'var(--poster-paper)' }}>
              <div className="text-[14px] leading-[1.5]">hook ก่อนรันคำสั่ง</div>
              <div className="text-[16px] leading-[1.5] font-bold">ปัดตก ห้ามทำ</div>
            </div>
            <div className="h-10" />
            <Files gone={false} />
            <div className="mt-2 text-center text-[15px] leading-[1.6]"><T>คำสั่งไปไม่ถึง ไฟล์อยู่ครบ</T></div>
          </div>
        </div>
      </div>
    </LessonFigure>
  );
}

export const SKILLS: Record<string, ReactElement> = {
  'skill-who-starts': <WhoStarts />,
  'skill-file-two-parts': <SkillTwoParts />,
  'skill-once-always-when-needed': <OnceAlwaysWhenNeeded />,
  'hook-points-on-the-path': <HooksOnThePath />,
  'hook-ask-or-block': <AskOrBlock />,
};

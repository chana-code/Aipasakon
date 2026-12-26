import type { ReactElement, ReactNode } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { LessonFigure } from '../LessonFigure';
import { Art, Chip, Ink, Rule, Split } from '../parts';
import { tint, type Tint } from '../visual-data';
import { fill, Mono, Scribble, Sheets, T, times, type Mark } from './pro-usage-kit';

/** Pictures for 3.1 memory-context. */

/** One layer of the pile and what it is. The pile is one column, so the layers can be compared by height. */
function Layer({ slab, name, children }: { slab: ReactNode; name: string; children?: string }) {
  return (
    <div className="grid grid-cols-[132px_1fr] gap-x-4 text-ink md:grid-cols-[260px_1fr] md:gap-x-7">
      <div className="flex min-w-0 flex-col gap-1 px-2 pt-1">{slab}</div>
      <div className="flex flex-col justify-center py-1.5">
        <div className="text-[16px] leading-[1.5] font-bold"><T>{name}</T></div>
        {children && <div className="text-[14px] leading-[1.6] text-fg-2"><T>{children}</T></div>}
      </div>
    </div>
  );
}
const Slab = ({ tint: t, className = '', children }: { tint: Tint; className?: string; children?: ReactNode }) => (
  <div className={`rounded-[5px] ${className}`} style={fill(t)}>{children}</div>
);

function ContextGrows() {
  return (
    <LessonFigure
      title={'คุณพิมพ์บรรทัดเดียว แต่\u00A0context\u00A0โตทั้งกอง'}
      note="ความสูงของแต่ละชั้นวาดให้เห็นภาพ ไม่ได้วัดจากงานจริง"
    >
      <div className="relative">
        <div aria-hidden className="absolute inset-y-0 left-0 w-[132px] border-x-2 border-b-2 border-ink md:w-[260px]" />
        <Layer
          name="อาจมีอยู่ก่อนคุณพิมพ์"
          slab={times(5, 0).map((_, i) => <Slab key={i} tint="teal" className="min-h-[15px] flex-1" />)}
        >
          {'system\u00A0prompt, CLAUDE.md, auto\u00A0memory, ชื่อเครื่องมือ\u00A0MCP, คำอธิบาย\u00A0skill'}
        </Layer>
        <Layer
          name="ที่คุณพิมพ์"
          slab={<Slab tint="sun" className="my-auto px-1.5 py-1 text-[13px] leading-[1.6] font-semibold md:px-3 md:text-[15px]"><T>ช่วยดู error นี้หน่อย</T></Slab>}
        />
        <Layer name="log ที่ AI อ่าน" slab={<Slab tint="coral" className="px-2 py-2.5"><Scribble lines={19} /></Slab>}>ยาว 2,000 บรรทัด</Layer>
        <Layer
          name="ไฟล์ที่ AI เปิด"
          slab={(
            <div className="grid grid-cols-4 gap-1">
              {times(8, 0).map((_, i) => <Slab key={i} tint="coral" className="h-9 px-1 py-1.5"><Scribble lines={3} from={i} /></Slab>)}
            </div>
          )}
        >
          อีก 8 ไฟล์
        </Layer>
        <Layer name="output จาก test" slab={<Slab tint="coral" className="mb-2 px-2 py-2.5"><Scribble lines={8} from={4} /></Slab>}>อีกหลายหน้า</Layer>
      </div>
      <Ink className="mt-4">model เห็นทั้งกองนี้ ไม่ใช่แค่บรรทัดที่คุณพิมพ์</Ink>
    </LessonFigure>
  );
}

const SPOTS = [
  { where: 'ต้นกอง', line: 1, good: true, says: 'ใช้ได้ดี' },
  { where: 'กลางกอง', line: 7, good: false, says: 'พลาดง่ายกว่า' },
  { where: 'ท้ายกอง', line: 13, good: true, says: 'ใช้ได้ดี' },
];

/** The same pile three times. Only the place of one line changes, and so does the bar under it. */
function LostMiddle() {
  return (
    <LessonFigure
      title="คำสั่งเดียวกัน กองเดียวกัน ต่างกันแค่ว่าอยู่ตรงไหน"
      lead={<><Chip tint="sun">แถบเหลือง</Chip> <T>คือข้อห้ามที่คุณบอกไว้ ที่เหลือคือ คำตอบเก่า log และไฟล์</T></>}
      note="แท่งวาดให้เห็นทิศทางตามงานวิจัย Lost in the Middle ไม่ใช่ตัวเลขที่วัดได้"
    >
      <div className="grid grid-cols-3 gap-x-2.5 text-ink md:gap-x-6">
        {SPOTS.map(s => (
          <div key={s.where} className="min-w-0">
            <div className="mb-2 text-center text-[16px] leading-[1.5] font-bold">{s.where}</div>
            <div className="flex flex-col gap-[7px] rounded-[10px] bg-card px-2 py-3 md:px-4 md:py-4">
              <Scribble lines={s.line} from={1} className="gap-[7px]" />
              <div className="-mx-1 rounded-[4px] py-0.5 text-center text-[13px] leading-[1.6] font-semibold whitespace-nowrap md:mx-0 md:text-[15px]" style={fill('sun')}>ห้ามใช้สีม่วง</div>
              <Scribble lines={14 - s.line} from={s.line + 1} className="gap-[7px]" />
            </div>
          </div>
        ))}
        <div className="col-span-3 mt-5 mb-3 text-center text-[15px] leading-[1.6]"><T>model หลายตัว ใช้ข้อห้ามนั้นได้ดีแค่ไหน</T></div>
        {SPOTS.map(s => (
          <div key={s.where} className="min-w-0">
            <div className="flex h-[92px] items-end justify-center border-b-2 border-ink">
              <div className="w-[56%] rounded-t-[6px]" style={{ height: s.good ? '100%' : '34%', background: tint(s.good ? 'leaf' : 'coral') }} />
            </div>
            <div className="mt-2 text-center text-[15px] leading-[1.5] font-bold">{s.says}</div>
          </div>
        ))}
      </div>
    </LessonFigure>
  );
}

type Move = { name: ReactNode; when: string; marks: Mark[]; says: string };
const MOVES: Move[] = [
  { name: <><Mono>/clear</Mono> หรือแชทใหม่</>, when: 'เมื่องานเปลี่ยนเรื่อง', marks: ['sun'], says: 'ล้างทุกอย่าง แล้วเริ่มจาก brief ใหม่' },
  { name: <Mono>/compact</Mono>, when: 'เมื่องานเดิมยังเดินต่อ', marks: ['teal', 'teal', 'gone', 'teal', 'plain'], says: 'สั้นลง แต่ข้อห้ามเล็ก\u00A0ๆ อาจหายไป และของเก่า ยังติดมาบางส่วน' },
  { name: 'handoff file', when: 'เมื่อจะเปิด session ใหม่ทำงานเดิม', marks: ['teal', 'teal', 'teal', 'teal'], says: 'คุณเขียนสรุปเอง แล้วพกไปเฉพาะที่ต้องใช้' },
];
const LONG_CHAT: Mark[] = [...times<Mark>(2, 'plain'), 'teal', ...times<Mark>(4, 'plain'), 'teal', ...times<Mark>(3, 'plain'), 'teal', ...times<Mark>(5, 'plain'), 'teal', ...times<Mark>(2, 'plain')];

/** One long chat and what is left of it after each move, on the same scale. */
function ThreeMoves() {
  return (
    <LessonFigure title="สามวิธีลดกอง เหลือของไม่เท่ากัน" note="จำนวนแผ่นวาดให้เห็นภาพ">
      <div className="text-ink">
        <div className="mb-2 text-[17px] leading-[1.5] font-bold">แชทยาวตอนนี้</div>
        <Sheets marks={LONG_CHAT} />
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[14px] leading-[1.6] text-fg-2">
          <span className="flex items-center gap-2"><span aria-hidden className="h-4 w-4 rounded-[3px]" style={fill('teal')} />ยังต้องใช้</span>
          <span className="flex items-center gap-2"><span aria-hidden className="h-4 w-4 rounded-[3px]" style={fill()} />ไม่ใช้แล้ว</span>
          <span className="flex items-center gap-2"><span aria-hidden className="h-4 w-4 rounded-[3px] border-2 border-dashed border-ink" />หายไป</span>
          <span className="flex items-center gap-2"><span aria-hidden className="h-4 w-4 rounded-[3px]" style={fill('sun')} />brief ใหม่</span>
        </div>
        <Rule />
        <div className="flex flex-col gap-6">
          {MOVES.map(m => (
            <div key={m.when} className="grid grid-cols-[74px_1fr] items-center gap-x-4 gap-y-2.5 md:grid-cols-[250px_74px_1fr] md:gap-x-6">
              <div className="col-span-2 md:col-span-1">
                <div className="text-[17px] leading-[1.5] font-bold">{m.name}</div>
                <div className="text-[15px] leading-[1.6] text-fg-2">{m.when}</div>
              </div>
              <Sheets marks={m.marks} />
              <div className="text-[15px] leading-[1.65]"><T>{m.says}</T></div>
            </div>
          ))}
        </div>
      </div>
    </LessonFigure>
  );
}

/** The table edge: what is inside is what that AI has to read. */
const Desk = ({ name, children }: { name: string; children: ReactNode }) => (
  <div className="rounded-[14px] border-2 border-ink p-3.5">
    <div className="mb-2.5 text-[15px] leading-[1.5] font-bold">{name}</div>
    <div className="flex flex-col gap-2.5">{children}</div>
  </div>
);
const Item = ({ tint: t, children }: { tint: Tint; children: string }) => (
  <div className="rounded-[8px] px-3 py-1.5 text-[15px] leading-[1.6] font-semibold" style={fill(t)}><T>{children}</T></div>
);
const Sources = () => (
  <div>
    <div aria-hidden className="grid grid-cols-10 gap-1">
      {times(20, 0).map((_, i) => <span key={i} className="h-9 rounded-[3px]" style={fill('coral')} />)}
    </div>
    <div className="mt-1.5 text-[14px] leading-[1.6] text-fg-2"><T>เนื้อหาเว็บ 20 แหล่ง และผลการค้นหา</T></div>
  </div>
);

function SideDesk() {
  const arrow = { 'aria-hidden': true, size: 26, strokeWidth: 2.5, className: 'shrink-0' } as const;
  return (
    <LessonFigure title="งานค้นเยอะ ให้ไปรกบนโต๊ะอื่น" lead={<T>งานเดียวกัน คือเขียนรายงาน 10&nbsp;หน้า จากข้อมูล&nbsp;20&nbsp;แหล่ง</T>}>
      <Split className="gap-y-8 text-ink md:gap-x-7">
        <div>
          <div className="mb-3 text-[17px] leading-[1.5] font-bold">ให้แชทหลักค้นเอง</div>
          <Desk name="โต๊ะหลัก">
            <Item tint="teal">รายงานที่กำลังเขียน</Item>
            <Sources />
          </Desk>
          <div className="mt-3 text-[15px] leading-[1.65] text-fg-2"><T>โต๊ะหลักหนาขึ้นทันที ทั้งที่อาจต้องการแค่ ข้อสรุป&nbsp;10&nbsp;บรรทัด</T></div>
        </div>
        <div>
          <div className="mb-3 text-[17px] leading-[1.5] font-bold">ส่ง sub-agent ไปค้น</div>
          <Desk name="โต๊ะหลัก">
            <Item tint="teal">รายงานที่กำลังเขียน</Item>
            <Item tint="sun">ข้อสรุป 10 บรรทัด</Item>
          </Desk>
          <div className="my-2 grid grid-cols-2 gap-3 px-1 text-[14px] leading-[1.5]">
            <span className="flex items-center gap-1.5"><ArrowDown {...arrow} /><T>ส่ง prompt ไป</T></span>
            <span className="flex items-center gap-1.5"><ArrowUp {...arrow} /><T>ส่งกลับแค่ข้อสรุป</T></span>
          </div>
          <Desk name="โต๊ะของ sub-agent"><Sources /></Desk>
        </div>
      </Split>
    </LessonFigure>
  );
}

const CHATS = [
  { name: 'แชทที่ 1', told: true },
  { name: 'แชทที่ 2' },
  { name: 'แชทที่ 3' },
];

/** One file feeds every chat. What was only said stays in the chat it was said in. */
function FileFeedsChats() {
  return (
    <LessonFigure title="เขียนลงไฟล์ครั้งเดียว แชทใหม่ในโปรเจกต์ก็ได้อ่าน">
      <div className="text-ink">
        <div className="rounded-[14px] p-4" style={fill('teal')}>
          <Mono className="font-medium">CLAUDE.md</Mono>
          <div className="mt-2 flex items-center gap-3.5 md:gap-6">
            <Art name="filing-cabinet" className="h-[92px] w-[72px] md:h-[104px] md:w-[96px]" />
            <div className="min-w-0 flex-1 rounded-[10px] bg-card px-3.5 py-2.5 text-[15px] leading-[1.8]">
              <div>ใช้ design system นี้</div>
              <div>เวลาตอบให้สั้น</div>
              <div><T>ก่อนแก้ UI ให้อ่านไฟล์ DESIGN.md</T></div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-x-2.5 md:gap-x-6">
          {CHATS.map((c, i) => (
            <div key={c.name} className="flex min-w-0 flex-col">
              <ArrowDown aria-hidden size={26} strokeWidth={2.5} className="mx-auto my-1.5" />
              <div className="flex flex-1 flex-col gap-1.5 rounded-[10px] border-2 border-ink p-1.5 md:p-2.5">
                <div className="rounded-[6px] px-1 py-1.5 text-center text-[13px] leading-[1.5] font-semibold md:text-[14px]" style={fill('teal')}>จากไฟล์</div>
                <div className={`flex min-h-[52px] items-center justify-center rounded-[6px] px-1 py-1.5 text-center text-[13px] leading-[1.5] font-semibold md:text-[14px] ${c.told ? '' : 'border-2 border-dashed border-ink font-normal text-fg-2'}`} style={c.told ? fill('sun') : undefined}>
                  <span><T>{c.told ? 'ที่บอกไว้ ในแชท' : 'ไม่ตามมา'}</T></span>
                </div>
                <Scribble lines={5} from={i * 2} className="px-1 py-1.5" />
              </div>
              <div className="mt-2 text-center text-[15px] leading-[1.5] font-bold">{c.name}</div>
            </div>
          ))}
        </div>
      </div>
      <Ink className="mt-5">ไม่ใช่ความจำลับ แค่ข้อความ ที่ถูกใส่เข้า context ให้อัตโนมัติ</Ink>
    </LessonFigure>
  );
}

export const CONTEXT: Record<string, ReactElement> = {
  'context-grows-behind': <ContextGrows />,
  'context-lost-middle': <LostMiddle />,
  'context-three-moves': <ThreeMoves />,
  'subagent-side-desk': <SideDesk />,
  'context-file-feeds-chats': <FileFeedsChats />,
};

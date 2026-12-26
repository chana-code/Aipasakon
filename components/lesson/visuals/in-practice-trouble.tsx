import { Fragment, type ReactElement, type ReactNode } from 'react';
import { Check, X } from 'lucide-react';
import { LessonFigure } from '../LessonFigure';
import { Art, Chip } from '../parts';
import { tint, type Tint } from '../visual-data';
import { Arrow, Mark, Soft, Term } from './in-practice-kit';

/** Pictures for in-practice/troubleshooting. */

/* ---- Where on the way did it break ---- */

/** The id the reader gives a heading (components/reader/headings.ts). Keep the text here the same as the heading in the lesson. */
const idOf = (heading: string) => heading.trim().toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s+/g, '-');

type Symptom = { see: string; section: number; heading: string };
const STATIONS: { name: string; tint: Tint; symptoms: Symptom[] }[] = [
  {
    name: 'ติดตั้ง|ลงเครื่อง', tint: 'sky', symptoms: [
      { see: 'หาคำสั่งไม่เจอ', section: 1, heading: 'อาการ: พิมพ์ชื่อโปรแกรมแล้วเครื่องบอกว่าหาคำสั่งไม่เจอ' },
      { see: 'โหลดไม่เสร็จ', section: 1, heading: 'อาการ: ตัวติดตั้งโหลดไม่เสร็จ หรือฟ้องเรื่องเครือข่าย' },
      { see: 'ขึ้นคำว่า Killed', section: 1, heading: 'อาการ: ติดตั้งบนเครื่องเซิร์ฟเวอร์เล็ก ๆ แล้วถูกตัดกลางคัน' },
    ],
  },
  {
    name: 'login', tint: 'sky', symptoms: [
      { see: 'วนให้ login ซ้ำ', section: 2, heading: 'อาการ: เข้าสู่ระบบวนไม่จบ หรือเด้งให้ login ซ้ำ' },
      { see: 'เว็บไม่เด้งกลับมา', section: 2, heading: 'อาการ: หน้าต่างเข้าสู่ระบบในเบราว์เซอร์ไม่เด้งกลับมาให้โปรแกรม' },
      { see: 'ไม่ได้รับอนุญาต', section: 2, heading: 'อาการ: เข้าระบบผ่าน แต่พอใช้งานขึ้นว่าไม่ได้รับอนุญาต' },
    ],
  },
  {
    name: 'คำสั่ง|ที่คุณพิมพ์', tint: 'sky', symptoms: [
      { see: 'ได้งานไม่ตรงที่ขอ', section: 6, heading: 'อาการ: ได้คำตอบที่ "ถูกตามตัวอักษร" แต่ไม่ใช่สิ่งที่คุณต้องการ' },
    ],
  },
  {
    name: 'กอง|บทสนทนา', tint: 'coral', symptoms: [
      { see: 'เริ่มลืม ตอบหลุด', section: 3, heading: 'อาการ: คุยไปสักพักแล้วมันเริ่มลืม เริ่มตอบหลุดเรื่อง ทั้งที่ตอนแรกตอบดี' },
      { see: 'ยิ่งคุยนานยิ่งช้า', section: 4, heading: 'อาการ: ยิ่งคุยนานยิ่งตอบช้าลง ทั้งที่คำถามสั้นเท่าเดิม' },
      { see: 'token หมดไว', section: 5, heading: 'อาการ: ใช้ไปไม่นานก็ชนเพดานการใช้งาน หรือบิลแพงกว่าที่คิด' },
    ],
  },
  {
    name: 'เครื่องมือ|ที่ห่อ~AI', tint: 'sky', symptoms: [
      { see: 'ค้างนิ่งไปเลย', section: 4, heading: 'อาการ: โปรแกรมค้างนิ่งไปเลย ไม่ขยับ' },
      { see: 'เครื่องร้อน พัดลมดัง', section: 4, heading: 'อาการ: เครื่องร้อน พัดลมดัง โปรแกรมกินทรัพยากรเครื่องเยอะ' },
      { see: 'อ่านไฟล์ให้ไม่ได้', section: 6, heading: 'อาการ: สั่งให้ใช้เครื่องมือหรืออ่านไฟล์ แต่มันทำไม่ได้หรือไม่ยอมทำ' },
    ],
  },
  {
    name: 'คำตอบ', tint: 'sky', symptoms: [
      { see: 'ฟังมั่นใจ แต่ผิด', section: 3, heading: 'อาการ: ถามแล้วได้คำตอบที่ฟังดูสมเหตุสมผล แต่พอไปเช็กกลับผิด' },
    ],
  },
];

const whereItBroke = (
  <LessonFigure
    title="ดูก่อนว่าพังตรงช่วงไหน แล้วกดไปที่อาการนั้น"
    lead={<><Chip tint="coral">กองบทสนทนา</Chip> <Soft text="คือตัวการ|ที่อยู่หลังอาการมากที่สุด" /></>}
  >
    <div className="grid grid-cols-[104px_1fr] gap-x-3 text-ink md:grid-cols-[132px_1fr] md:gap-x-4">
      {STATIONS.map((s, i) => (
        <Fragment key={s.name}>
          {i > 0 && <><Arrow to="down" size={20} className="mx-auto" /><span /></>}
          <div className="grid place-items-center rounded-[12px] px-2 py-2 text-center text-[15px] leading-[1.45] font-bold md:text-[16px]" style={{ background: tint(s.tint) }}><div><Soft text={s.name} /></div></div>
          <div className="flex flex-col justify-center gap-[5px] md:grid md:grid-cols-3 md:gap-2">
            {s.symptoms.map(x => (
              <a key={x.see} href={`#${idOf(x.heading)}`} className="flex min-h-[40px] items-center justify-between gap-2 rounded-[9px] bg-card px-3 py-1 md:flex-col md:items-start md:justify-center md:gap-0 md:px-2 md:py-2" style={{ color: 'var(--ink)', textDecoration: 'none' }}>
                <span className="text-[15px] leading-[1.45] font-semibold"><Soft text={x.see} /></span>
                <span className="shrink-0 text-[13px] leading-[1.5] underline underline-offset-2">หัวข้อ {x.section}</span>
              </a>
            ))}
          </div>
        </Fragment>
      ))}
    </div>
  </LessonFigure>
);

/* ---- Installed, but not on the list ---- */

const box = 'flex items-center justify-between gap-1 rounded-[7px] border-2 px-2 text-[14px] leading-[1.4]';
const Folder = ({ name }: { name: string }) => (
  <div className={`${box} min-h-[36px] border-ink/25`}><span>{name}</span><X aria-hidden size={16} strokeWidth={3} className="shrink-0 opacity-50" /></div>
);
/** The folder that really holds the program. On the list or off it, that is the whole difference. */
const Holder = ({ listed = false }: { listed?: boolean }) => (
  <div className={`${box} min-h-[54px] border-ink ${listed ? '' : 'border-dashed'}`} style={{ background: tint(listed ? 'teal' : 'coral') }}>
    <span>โฟลเดอร์ ง<span className="block font-mono text-[15px] font-bold">claude</span></span>
    {listed && <Check aria-hidden size={20} strokeWidth={3} className="shrink-0" />}
  </div>
);

function Search({ when, result, listed }: { when: string; result: ReactNode; listed: boolean }) {
  return (
    <div className="flex min-w-0 flex-col text-ink">
      <div className="mb-2 text-[17px] leading-[1.45] font-extrabold">{when}</div>
      <div className="flex flex-col gap-1.5 rounded-[14px] bg-card p-2.5 md:p-4">
        <div className="pb-0.5 text-[14px] leading-[1.45]"><Soft text="โฟลเดอร์ที่|เครื่องไล่หา" /></div>
        <Folder name="โฟลเดอร์ ก" /><Folder name="โฟลเดอร์ ข" /><Folder name="โฟลเดอร์ ค" />
        {listed && <Holder listed />}
      </div>
      {!listed && <div className="px-2.5 pt-2.5 md:px-4"><Holder /><div className="pt-1 text-[14px] leading-[1.45]">อยู่นอกรายการ</div></div>}
      <div className="mt-auto pt-2.5"><Term className="grid min-h-[68px] place-items-center text-center text-[15px] md:min-h-0">{result}</Term></div>
    </div>
  );
}

const notOnTheList = (
  <LessonFigure title="ลงโปรแกรมแล้ว แต่เครื่องไม่ได้หาในโฟลเดอร์นั้น" note="ชื่อโฟลเดอร์สมมติขึ้น">
    <div className="grid grid-cols-2 gap-x-3 md:gap-x-8">
      <Search when="หาไม่เจอ" listed={false} result={<span><Soft text="command not~found" /></span>} />
      <Search when="หาเจอ" listed result={<span className="font-bold" style={{ fontFamily: 'var(--font-thai)' }}>เปิดได้</span>} />
    </div>
    <div className="mt-4 border-t-2 border-ink pt-3.5 text-[16px] leading-[1.65] font-semibold text-ink"><Soft text="ปิดแล้วเปิดหน้าต่างใหม่ก่อน เครื่องจะโหลดรายการใหม่ บ่อยครั้งแค่นี้ก็พอ" /></div>
  </LessonFigure>
);

/* ---- The old key in front of the account ---- */

function Turn({ when, says, blocked, result }: { when: string; says: string; blocked: boolean; result: string }) {
  return (
    <div className="flex min-w-0 flex-col text-ink">
      <div className="text-[17px] leading-[1.45] font-extrabold">{when}</div>
      <div className="mb-2 text-[14px] leading-[1.5]"><Soft text={says} /></div>
      <div className="relative h-[152px]">
        <div className="absolute inset-x-0 top-0 flex h-full flex-col gap-1 rounded-[12px] px-3 py-2.5" style={{ background: tint('leaf') }}>
          <div className={`leading-[1.4] font-bold ${blocked ? 'text-[16px]' : 'mt-auto text-[18px]'}`}>บัญชีของคุณ</div>
          {!blocked && <div className="mb-auto text-[15px] leading-[1.5]"><Soft text="subscription ที่~login ไว้" /></div>}
        </div>
        {blocked && (
          <div className="absolute inset-x-0 bottom-0 flex h-[110px] flex-col justify-between rounded-[12px] border-2 border-ink px-2.5 py-2" style={{ background: tint('coral') }}>
            <div className="flex items-center justify-between"><span className="text-[16px] leading-[1.4] font-bold">คีย์เก่า</span><Art name="keys" className="h-[54px] w-[62px]" /></div>
            <div className="font-mono text-[13px] leading-[1.5] md:text-[14px]"><Soft text="ANTHROPIC_|API_KEY" /></div>
          </div>
        )}
      </div>
      <Arrow to="down" className="mx-auto my-1" />
      <div className="flex flex-1 flex-col justify-center rounded-[12px] px-2 py-3 text-center" style={{ background: 'var(--ink)', color: 'var(--poster-paper)' }}>
        <div className="text-[14px] leading-[1.5]">Claude Code</div>
        <div className="text-[16px] leading-[1.5] font-bold"><Soft text={result} /></div>
      </div>
    </div>
  );
}

const oldKey = (
  <LessonFigure title="คีย์เก่าที่ค้างในเครื่อง บังบัญชีจริงของคุณ">
    <div className="grid grid-cols-2 gap-x-3 md:gap-x-8">
      <Turn when="ยังค้างอยู่" says="คีย์เก่าถูกหยิบไปก่อน" blocked result="อาจขึ้นว่า ไม่ได้รับอนุญาต" />
      <Turn when="ลบคีย์แล้ว" says="ไม่มีอะไรบังแล้ว" blocked={false} result="ใช้บัญชีของคุณ" />
    </div>
  </LessonFigure>
);

/* ---- Six messages typed, how many read ---- */

function Piles({ name, says, sizes }: { name: string; says: string; sizes: number[] }) {
  const total = sizes.reduce((a, b) => a + b, 0);
  return (
    <div className="text-ink">
      <div className="flex items-end justify-between gap-3">
        <div>
          <div className="text-[17px] leading-[1.45] font-extrabold"><Soft text={name} /></div>
          <div className="text-[14px] leading-[1.5]"><Soft text={says} /></div>
        </div>
        <div className="shrink-0 text-right text-[14px] leading-[1.3]">AI อ่าน<div><span className="text-[34px] leading-[1.1] font-extrabold tabular-nums">{total}</span> ข้อความ</div></div>
      </div>
      <div className="mt-2 grid grid-cols-6 items-end gap-1.5 border-b-2 border-ink pb-1.5 md:h-[122px]">
        {sizes.map((n, i) => (
          <div key={i} className="flex flex-col gap-[3px]">
            {Array.from({ length: n }, (_, k) => <span key={k} className="h-[15px] rounded-[3px]" style={{ background: tint(k === 0 ? 'sun' : 'coral') }} />)}
          </div>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-6 gap-1.5 text-center text-[14px] leading-[1.5] tabular-nums">{sizes.map((_, i) => <span key={i}>{i + 1}</span>)}</div>
      <div className="text-center text-[13px] leading-[1.5]">กดส่งครั้งที่</div>
    </div>
  );
}

const piles = (
  <LessonFigure
    title={'พิมพ์ 6\u00A0ข้อความเท่ากัน แชทเดียวยาว\u00A0ๆ เปลืองกว่า'}
    lead={<><Chip tint="sun">เหลือง</Chip> ที่เพิ่งพิมพ์ <span className="ml-1.5"><Chip tint="coral">ส้ม</Chip></span> <Soft text="ของเก่าที่ส่งไปซ้ำ" /></>}
    note={<Soft text="นับแบบสมมติให้ทุกข้อความยาวเท่ากัน ยังไม่รวมคำตอบของ AI และข้อความซ่อนตั้งต้น" />}
  >
    <div className="grid gap-6 md:grid-cols-2 md:gap-10">
      <Piles name="ลากยาวแชทเดียว" says="ทุกครั้งที่กดส่ง ส่งทั้งกอง" sizes={[1, 2, 3, 4, 5, 6]} />
      <Piles name="เปิดแชทใหม่" says="เมื่อเปลี่ยนเรื่อง กองเบาลง" sizes={[1, 2, 3, 1, 2, 3]} />
    </div>
  </LessonFigure>
);

/* ---- What you leave out, the AI fills in ---- */

const ASKED: { slot: string; told: string }[] = [
  { slot: 'น้ำเสียง', told: 'ภาษาไทยสุภาพ' },
  { slot: 'ความยาว', told: '3~ย่อหน้า' },
  { slot: 'ใครอ่าน', told: 'ลูกค้า' },
  { slot: 'เรื่องอะไร', told: 'ของจะส่งช้า 2~วัน พร้อมขอโทษ' },
];

const Told = ({ children }: { children: string }) => <span className="whitespace-nowrap"><Mark tint="teal">{children}</Mark></span>;

const gaps = (
  <LessonFigure title="ช่องที่คุณไม่ได้บอก AI ต้องเดาเอง">
    <div className="grid grid-cols-[62px_92px_minmax(0,1fr)] gap-x-2 gap-y-1.5 text-ink md:grid-cols-[100px_1fr_1.4fr] md:gap-x-4">
      <span className="pt-3 text-[14px] leading-[1.45] font-bold"><Soft text="คุณ|พิมพ์ว่า" /></span>
      <div className="mb-2 rounded-[12px] bg-card px-2.5 py-2.5 text-[15px] leading-[1.85]"><Soft text="เขียนอีเมล|ให้หน่อย" /></div>
      <div className="mb-2 rounded-[12px] bg-card px-2.5 py-2.5 text-[15px] leading-[1.85]">
        เขียนอีเมล <Told>ภาษาไทยสุภาพ</Told> <span className="whitespace-nowrap">ความยาว</span> <Told>3 ย่อหน้า</Told> แจ้ง <Told>ลูกค้า</Told> ว่า <Told>ของจะส่งช้า 2 วัน</Told> <Told>พร้อมขอโทษ</Told>
      </div>
      {ASKED.map(a => (
        <Fragment key={a.slot}>
          <span className="self-center text-[14px] leading-[1.45] font-bold">{a.slot}</span>
          <span className="grid min-h-[52px] place-items-center rounded-[9px] border-2 border-dashed border-ink text-[15px] leading-[1.45]">AI เดา</span>
          <span className="grid min-h-[52px] place-items-center rounded-[9px] px-2 py-1.5 text-center text-[15px] leading-[1.45] font-semibold" style={{ background: tint('teal') }}><span><Soft text={a.told} /></span></span>
        </Fragment>
      ))}
    </div>
  </LessonFigure>
);

export const TROUBLE: Record<string, ReactElement> = {
  'trouble-where-it-broke': whereItBroke,
  'trouble-not-on-the-list': notOnTheList,
  'trouble-old-key': oldKey,
  'trouble-token-piles': piles,
  'trouble-gaps-guessed': gaps,
};

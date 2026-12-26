import type { CSSProperties, ReactElement, ReactNode } from 'react';
import { ArrowDown, Check, Hand, Laptop, Server, Smartphone } from 'lucide-react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { Cut } from '../ProductsText';
import { tint, type Tint } from '../visual-data';

type Reach = { says: string; tint: Tint; w: [phone: number, wide: number] };
const TEXT: Reach = { says: 'ข้อความ', tint: 'sky', w: [58, 118] };
const ARMS: { where: string; reaches: Reach[] }[] = [
  { where: 'แชทบนเว็บ', reaches: [TEXT] },
  { where: 'แอป Claude บนคอม', reaches: [TEXT, { says: 'โฟลเดอร์|ที่คุณเลือก', tint: 'leaf', w: [80, 180] }] },
  { where: 'ในโปรแกรมเขียนโค้ด', reaches: [TEXT, { says: 'ไฟล์|ในโปรเจกต์', tint: 'leaf', w: [80, 180] }] },
  { where: 'ในเทอร์มินัล', reaches: [TEXT, { says: 'ไฟล์|ในเครื่อง', tint: 'leaf', w: [62, 132] }, { says: 'คำสั่ง', tint: 'leaf', w: [46, 100] }, { says: 'เครื่องมือ|ภายนอก', tint: 'sun', w: [66, 162] }] },
  { where: 'ในเบราว์เซอร์', reaches: [TEXT, { says: 'ปุ่มและฟอร์มในเว็บ|ที่คุณล็อกอินไว้', tint: 'sun', w: [142, 290] }] },
];

/** One model, five arms growing out of it, each as long as the things it can touch. */
const Arms = () => (
  <LessonFigure
    title="model ตัวเดียวกัน แต่มือยาวไม่เท่ากัน"
    lead="แต่ละแถบคือสิ่งที่มันแตะได้ จากแต่ละหน้าตา"
    note={<Phrases text="ความยาววาดให้เห็นความต่าง ไม่ใช่ตัวเลขที่วัดมา" />}
  >
    <div className="flex">
      <div className="flex w-[58px] shrink-0 items-center justify-center rounded-l-[14px] text-[15px] font-extrabold md:w-[96px] md:text-[20px]" style={{ background: 'var(--ink)', color: 'var(--poster-paper)' }}>model</div>
      <ul className="flex min-w-0 flex-1 flex-col gap-4 py-3">
        {ARMS.map(a => (
          <li key={a.where} className="text-ink">
            <div className="mb-1 pl-2.5 text-[15px] leading-[1.5] font-bold md:text-[16px]">{a.where}</div>
            <div className="flex items-center">
              {a.reaches.map(r => (
                <span
                  key={r.says}
                  className="mr-[3px] flex h-[46px] w-(--p) shrink-0 items-center justify-center px-1 text-center text-[13px] leading-[1.4] last-of-type:rounded-r-[10px] md:h-[52px] md:w-(--w) md:text-[15px]"
                  style={{ '--p': `${r.w[0]}px`, '--w': `${r.w[1]}px`, background: tint(r.tint) } as CSSProperties}
                >
                  <span><Cut text={r.says} /></span>
                </span>
              ))}
              <Hand aria-hidden size={20} strokeWidth={2.25} className="shrink-0 rotate-90" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  </LessonFigure>
);

function Said({ who, color, children }: { who: string; color?: Tint; children: ReactNode }) {
  return (
    <div className={`rounded-[12px] px-3.5 py-2.5 text-[15px] leading-[1.6] text-ink ${color ? '' : 'bg-card'}`} style={color ? { background: tint(color) } : undefined}>
      <div className="text-[13px] leading-[1.5]">{who}</div>
      {children}
    </div>
  );
}

const TICKS = [['w-[70%]', true], ['w-[52%]', true], ['w-[62%]', false]] as const;

/** A thread read from top to bottom, with the cloud box it works in alongside: same start, same end. */
const Thread = () => (
  <LessonFigure title="แต่ละเธรดได้กล่องทำงาน ของตัวเองบนคลาวด์">
    <div className="grid grid-cols-[minmax(0,1fr)_96px] gap-x-3 gap-y-3 md:grid-cols-[minmax(0,1fr)_220px] md:gap-x-5">
      <div className="flex flex-col gap-2.5">
        <Said who="คุณแท็กในห้อง" color="sky"><b>@Claude</b> ช่วยดูบั๊กนี้หน่อย</Said>
        <Said who="Claude ติ๊กเช็กลิสต์ให้ทั้งห้องเห็น">
          <div className="mt-1.5 flex flex-col gap-2 pb-1">
            {TICKS.map(([w, done], i) => (
              <span key={i} aria-hidden className="flex items-center gap-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] border-2 border-ink" style={done ? { background: tint('leaf') } : undefined}>{done && <Check size={14} strokeWidth={3.5} />}</span>
                <span className={`h-[7px] rounded-full bg-ink opacity-25 ${w}`} />
              </span>
            ))}
          </div>
        </Said>
        <Said who="คนอื่นในห้อง ตอบในเธรด" color="coral"><Phrases text="เปลี่ยนทิศงานได้ แม้ไม่ใช่คนที่แท็ก" /></Said>
        <Said who="Claude ส่งผลในเธรดเดิม"><Phrases text={'ร่าง\u00A0pull\u00A0request รอคนในทีมตรวจ'} /></Said>
      </div>
      <div className="flex flex-col justify-between rounded-[12px] px-2.5 py-3 text-center text-[14px] leading-[1.5] text-ink md:text-[15px]" style={{ background: tint('sun') }}>
        <div><Cut text="สร้างขึ้น|ตอนเริ่มงาน" /></div>
        <div className="flex flex-col items-center gap-1.5">
          <div className="text-[17px] leading-[1.4] font-extrabold"><Cut text="กล่อง|ทำงาน|บนคลาวด์" /></div>
          <ArrowDown aria-hidden size={26} strokeWidth={2.5} />
        </div>
        <div><Cut text="ไม่ได้แตะ|เครื่องคุณ" /></div>
      </div>
      <div className="flex items-center rounded-[12px] border-2 border-dashed border-ink px-3.5 py-2.5 text-[15px] leading-[1.5] text-ink">เธรดเงียบไป</div>
      <div className="rounded-[12px] border-2 border-dashed border-ink px-2 py-2.5 text-center text-[14px] leading-[1.5] text-ink"><Cut text="กล่องถูก|ปล่อยทิ้ง" /></div>
    </div>
  </LessonFigure>
);

const Job = ({ with: holds }: { with: string }) => (
  <div className="flex h-full flex-col gap-1.5 rounded-[12px] p-2" style={{ background: 'var(--ink)' }}>
    <span className="py-1 text-center text-[15px] leading-[1.4] font-bold" style={{ color: 'var(--poster-paper)' }}><Cut text="งานรัน|ตรงนี้" /></span>
    <span className="flex flex-1 items-center justify-center rounded-[8px] px-1.5 py-1.5 text-center text-[13px] leading-[1.45] text-ink md:text-[15px]" style={{ background: tint('leaf') }}><span><Cut text={holds} /></span></span>
  </div>
);
const Idle = ({ says }: { says: string }) => (
  <div className="flex h-full items-center justify-center rounded-[12px] border-2 border-dashed border-ink px-1 py-2 text-center text-[13px] leading-[1.5] text-ink md:text-[15px]"><span><Cut text={says} /></span></div>
);

function Track({ name, far, cells }: { name: string; far: boolean; cells: [ReactNode, ReactNode, ReactNode] }) {
  return (
    <div>
      <div className="text-[18px] leading-[1.5] font-extrabold text-ink">{name}</div>
      <div aria-hidden className="relative mt-1.5 h-6 text-ink">
        <span className="absolute top-1 left-[16.6%] h-5 border-t-[3px] border-r-[3px] border-l-[3px] border-ink" style={{ width: far ? '66.8%' : '33.4%' }} />
        <ArrowDown size={22} strokeWidth={3} className="absolute top-[7px] -translate-x-1/2" style={{ left: `calc(${far ? '83.4%' : '50%'} - 1.5px)` }} />
      </div>
      <div className="mt-1.5 grid grid-cols-3 gap-2.5 md:gap-5">{cells.map((c, i) => <div key={i}>{c}</div>)}</div>
    </div>
  );
}

/** The same three machines twice. What moves is the black box: where the job sits. */
const JobLocation = () => (
  <LessonFigure title="ดูจากมือถือได้ทั้งคู่ แต่งานรันอยู่คนละเครื่อง">
    <div className="mb-3 grid grid-cols-3 gap-2.5 text-center text-[15px] leading-[1.45] font-bold text-ink md:gap-5">
      {([[Smartphone, 'มือถือ'], [Laptop, 'คอมของคุณ'], [Server, 'เครื่องของ|ผู้ให้บริการ']] as const).map(([Icon, name]) => (
        <div key={name} className="flex flex-col items-center gap-1.5"><Icon aria-hidden strokeWidth={1.4} className="h-[60px] w-[60px] md:h-[84px] md:w-[84px]" /><span><Cut text={name} /></span></div>
      ))}
    </div>
    <div className="flex flex-col gap-7">
      <Track name="Remote Control" far={false} cells={[<Idle key="p" says="หน้าต่าง|มองเข้าไปดู" />, <Job key="c" with="ไฟล์ของคุณ|ยังอยู่ครบ" />, <Idle key="s" says="งานไม่ได้|ย้ายขึ้นมา" />]} />
      <Track name="บนคลาวด์" far cells={[<Idle key="p" says="เปิดดู|งานได้" />, <Idle key="c" says="ปิดเครื่องได้ งานยังทำต่อ" />, <Job key="s" with={'โค้ดที่ดึง|จาก\u00A0GitHub'} />]} />
    </div>
  </LessonFigure>
);

export const PRODUCTS_SURFACES: Record<string, ReactElement> = {
  'surfaces-arm-length': <Arms />,
  'surfaces-slack-thread': <Thread />,
  'surfaces-job-location': <JobLocation />,
};

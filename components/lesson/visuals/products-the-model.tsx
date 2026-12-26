import { Fragment, type CSSProperties, type ReactElement } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, FileText, Globe, Lock, Mail, MousePointerClick } from 'lucide-react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { Art, Slip } from '../parts';
import { Cut } from '../ProductsText';
import { tint } from '../visual-data';

const OUT_OF_REACH = [
  { name: 'เปิดเว็บ', Icon: Globe },
  { name: 'เปิดไฟล์', Icon: FileText },
  { name: 'กดปุ่ม', Icon: MousePointerClick },
  { name: 'ส่งอีเมล', Icon: Mail },
];

const WEIGHTS = [['0.021', '-0.874', '0.338', '-0.062'], ['1.306', '0.117', '-0.951', '0.204'], ['-0.450', '0.093', '0.776', '-1.018']];

/** A box with one opening on top and one below. Everything on its side is a wire that never reaches it. */
const TwoSlots = () => (
  <LessonFigure
    title="ตัว model มีแค่ช่องเข้ากับช่องออก"
    note={<Phrases text="ตัวเลขในกล่องสมมติขึ้นให้เห็นภาพ ของจริงมีเป็นพันล้านหรือล้านล้านตัว" />}
  >
    <div className="grid grid-cols-[minmax(0,1fr)_128px] md:grid-cols-[minmax(0,1fr)_260px]">
      <div className="flex flex-col">
        <div className="px-4 md:px-12"><Slip label="ใส่ข้อความเข้าไป" className="rounded-b-none pb-5"><Cut text="ช่วยแก้ประโยคนี้|ให้สุภาพขึ้น" /></Slip></div>
        <div className="relative z-10 -mt-2 rounded-[16px] px-4 pt-3 pb-3" style={{ background: 'var(--ink)', color: 'var(--poster-paper)' }}>
          <div className="mx-auto h-[6px] w-[86%] rounded-full" style={{ background: tint('sky') }} />
          <div className="mt-4 flex items-center gap-2 text-[18px] leading-[1.4] font-bold"><Lock aria-hidden size={18} strokeWidth={2.5} className="shrink-0" />ไฟล์ model</div>
          <div aria-hidden className="mt-2 grid grid-cols-[auto_auto_1fr] gap-x-3 font-mono text-[13px] leading-[1.7] md:grid-cols-[repeat(4,auto)_1fr] md:gap-x-5 md:text-[15px]" style={{ color: tint('sky') }}>
            {WEIGHTS.map((row, i) => (
              <Fragment key={i}>
                {row.map((n, j) => <span key={n} className={`text-right ${j > 1 ? 'hidden md:block' : ''}`}>{n}</span>)}
                <span />
              </Fragment>
            ))}
          </div>
          <div className="mt-2 text-[15px] leading-[1.6]"><Phrases text="อ่าน แล้วเดาคำถัดไป ทีละคำ" /></div>
          <div className="mx-auto mt-4 h-[6px] w-[86%] rounded-full" style={{ background: tint('sky') }} />
        </div>
        <div className="-mt-2 px-4 md:px-12"><Slip label="ได้ข้อความออกมา" className="rounded-t-none pt-5"><Cut text="คำตอบ|ที่มันเดาได้" /></Slip></div>
      </div>
      <div className="flex flex-col justify-center gap-4 md:gap-5">
        {OUT_OF_REACH.map(({ name, Icon }) => (
          <div key={name} className="flex items-center text-ink">
            <span aria-hidden className="w-[14px] shrink-0 md:w-[48px]" />
            <span aria-hidden className="h-[10px] w-[3px] shrink-0 bg-ink" />
            <span aria-hidden className="h-[3px] w-[14px] shrink-0 bg-ink md:w-[56px]" />
            <span className="flex min-w-0 flex-1 items-center gap-1.5 rounded-[10px] border-2 border-dashed border-ink px-2 py-1.5 text-[14px] leading-[1.4] font-semibold whitespace-nowrap md:px-3 md:text-[16px]">
              <Icon aria-hidden size={16} strokeWidth={2.25} className="shrink-0" />{name}
            </span>
          </div>
        ))}
        <div className="pl-[31px] text-[13px] leading-[1.6] text-fg-2 md:pl-[107px] md:text-[15px]"><Cut text="ไม่มีสาย|ต่อถึงสักเส้น" /></div>
      </div>
    </div>
  </LessonFigure>
);

/** Twelve months of 2026. The file is printed up to June and runs off the sheet into the past; the year goes on without it. */
const KnowledgeStops = () => (
  <LessonFigure title="เวลาเดินต่อ แต่ความรู้ในไฟล์ หยุดอยู่ที่เดิม" lead="หนึ่งช่องคือหนึ่งเดือน">
    <div className="grid grid-cols-2 gap-x-5 text-ink">
      <div>
        <Art name="books" className="h-[96px] w-[112px] md:h-[124px] md:w-[150px]" />
        <div className="mt-2 text-[17px] leading-[1.5] font-bold">ไฟล์ Claude รุ่น&nbsp;5</div>
        <div className="text-[15px] leading-[1.6]"><Cut text="ล็อกไว้เหมือนหนังสือ|ที่พิมพ์เสร็จแล้ว" /></div>
      </div>
      <div className="flex flex-col items-end text-right">
        <Art name="radio" className="h-[96px] w-[112px] md:h-[124px] md:w-[150px]" />
        <div className="mt-2 text-[17px] leading-[1.5] font-bold">ข่าววันนี้</div>
        <div className="text-[15px] leading-[1.6]"><Phrases text="เกิดทีหลัง ไฟล์จึงไม่รู้" /></div>
      </div>
    </div>
    <div aria-hidden className="relative mt-3.5">
      <div className="relative grid grid-cols-12 gap-[3px]">
        {Array.from({ length: 12 }, (_, i) => (
          <span
            key={i}
            className={`h-[60px] md:h-[72px] ${i > 5 ? 'rounded-[6px] border-2 border-dashed border-ink' : ''}`}
            style={i < 6 ? { background: tint('teal') } : undefined}
          />
        ))}
      </div>
      <span className="absolute -top-2 -bottom-2 left-1/2 w-[7px] -translate-x-1/2 rounded-full bg-ink" />
    </div>
    <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-start text-[14px] leading-[1.5] text-ink">
      <span>ม.ค. 2026</span>
      <span className="text-center font-bold"><span className="block">ราว&nbsp;ๆ มิ.ย. 2026</span><span className="block font-normal">knowledge cutoff</span></span>
      <span className="text-right">ปลายปี 2026</span>
    </div>
    <div className="mt-5 border-t-2 border-ink pt-4 text-[16px] leading-[1.65] font-semibold text-ink">
      <Cut text="ถ้ามันตอบข่าววันนี้ได้ แปลว่ามีคนไปค้นมา|ป้อนให้มันอ่าน" />
    </div>
  </LessonFigure>
);

const SIZES = [
  { name: 'Haiku 5.5', side: 34, wide: 44, says: 'เล็กที่สุด เร็วที่สุด', job: 'งานง่าย\u00A0ๆ เช่น จัดรูปแบบข้อความ' },
  { name: 'Sonnet 5.5', side: 58, wide: 76, says: 'ตัวกลาง', job: 'งานประจำวันส่วนใหญ่' },
  { name: 'Opus 5.5', side: 84, wide: 112, says: 'เริ่มจากตัวนี้ ถ้ายังไม่แน่ใจ', job: 'งานยากส่วนใหญ่ เช่น เขียนโค้ดยาว\u00A0ๆ' },
  { name: 'Fable 5.2', side: 116, wide: 150, says: 'ค่า\u00A0API สองเท่า|ของ\u00A0Opus', job: 'งานคิดหนักจริง\u00A0ๆ และงานยาวหลายขั้น' },
];

/** The four Claude files as four blocks on one line, small to large. Both ends of the line say what you trade. */
const FourSizes = () => (
  <LessonFigure
    title="ไฟล์ใหญ่ขึ้น เก่งขึ้น แต่ช้าลงและแพงขึ้น"
    note={<Phrases text={'ขนาดกล่องบอกแค่ลำดับ ไม่ได้วาดตามขนาดไฟล์จริง ข้อมูล\u00A0ณ\u00A0ปลายปี\u00A02026'} />}
  >
    <div className="mb-4 flex items-center gap-2 text-[16px] leading-[1.5] font-bold text-ink md:hidden"><ArrowUp aria-hidden size={22} strokeWidth={2.5} />เร็วกว่า ถูกกว่า</div>
    <ul className="grid gap-y-3 md:grid-cols-4 md:gap-x-4">
      {SIZES.map(s => (
        <li key={s.name} className="grid grid-cols-[116px_minmax(0,1fr)] items-center gap-x-4 text-ink md:flex md:flex-col md:items-start md:gap-3">
          <div className="flex justify-end md:h-[150px] md:items-end">
            <span aria-hidden className="block h-(--s) w-(--s) rounded-[10px] md:h-(--w) md:w-(--w)" style={{ '--s': `${s.side}px`, '--w': `${s.wide}px`, background: tint('sky') } as CSSProperties} />
          </div>
          <div className="min-w-0 text-[15px] leading-[1.55]">
            <div className="text-[18px] leading-[1.45] font-extrabold">{s.name}</div>
            <div className="font-semibold"><Cut text={s.says} /></div>
            <div><Phrases text={s.job} /></div>
          </div>
        </li>
      ))}
    </ul>
    <div className="mt-4 flex items-center gap-2 text-[16px] leading-[1.5] font-bold text-ink md:hidden"><ArrowDown aria-hidden size={22} strokeWidth={2.5} />เก่งกว่า แพงกว่า</div>
    <div className="mt-5 hidden items-center gap-3 text-[17px] leading-[1.5] font-bold text-ink md:flex">
      <ArrowLeft aria-hidden size={24} strokeWidth={2.5} className="shrink-0" />เร็วกว่า ถูกกว่า
      <span aria-hidden className="h-[3px] flex-1 bg-ink" />
      เก่งกว่า แพงกว่า<ArrowRight aria-hidden size={24} strokeWidth={2.5} className="shrink-0" />
    </div>
  </LessonFigure>
);

export const PRODUCTS_THE_MODEL: Record<string, ReactElement> = {
  'model-two-slots': <TwoSlots />,
  'model-knowledge-stops': <KnowledgeStops />,
  'model-four-sizes': <FourSizes />,
};

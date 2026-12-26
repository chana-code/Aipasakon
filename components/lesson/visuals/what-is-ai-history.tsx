import type { ReactElement, ReactNode } from 'react';
import { ArrowDown } from 'lucide-react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { Art, Ink, Note } from '../parts';
import { tint, type Tint } from '../visual-data';

const down = <ArrowDown aria-hidden size={28} strokeWidth={2.5} className="mx-auto shrink-0 text-ink" />;

/* ── 2012: three things that arrived in different years ─────────────────────────── */

const FROM = 1986, TO = 2014;
const at = (year: number) => `${((year - FROM) / (TO - FROM)) * 100}%`;

const ARRIVALS: { name: string; what: string; year: number; tint: Tint; art: string; says?: string }[] = [
  { name: 'วิธีคิด', what: 'สูตรฝึกหลัก มาปี 1986', year: 1986, tint: 'teal', art: 'abacus', says: 'รอมาเกือบ 30\u00A0ปี' },
  { name: 'พลังคำนวณ', what: 'การ์ดจอราคาเอื้อมถึง มากลางยุค\u00A02000', year: 2005, tint: 'sun', art: 'graphics-card' },
  { name: 'ข้อมูล', what: 'ImageNet มาปี 2009', year: 2009, tint: 'coral', art: 'camera' },
];

/** Each bar starts in the year that thing arrived. Only where all three overlap could it work. */
function Arrivals() {
  return (
    <div className="text-ink">
      <div className="relative pb-6">
        <ul className="flex flex-col gap-5 md:gap-6">
          {ARRIVALS.map(a => (
            <li key={a.name}>
              <div className="flex items-center gap-3">
                <Art name={a.art} className="h-[52px] w-[60px] md:h-[64px] md:w-[76px]" />
                <div className="min-w-0">
                  <div className="text-[17px] leading-[1.45] font-bold">{a.name}</div>
                  <div className="text-[15px] leading-[1.55] text-fg-2"><Phrases text={a.what} /></div>
                </div>
              </div>
              <div className="relative mt-1.5 h-9">
                <div className="absolute top-1/2 left-0 border-t-2 border-dashed border-ink" style={{ width: at(a.year) }} />
                <div className="absolute inset-y-0 right-0 flex items-center rounded-l-[6px] px-3 text-[15px] font-semibold" style={{ left: at(a.year), background: tint(a.tint) }}>
                  {a.says}
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div aria-hidden className="absolute top-0 bottom-0 w-[3px] -translate-x-1/2" style={{ left: at(2012), background: 'var(--ink)' }} />
      </div>
      <div className="flex items-end justify-between">
        <span className="text-[15px] leading-[1.4] tabular-nums">1986</span>
        <span className="text-[26px] leading-[1.2] font-extrabold tabular-nums">2012</span>
      </div>
      <Ink className="mt-2">ครบสามอย่าง AlexNet จึงทำได้จริง</Ink>
    </div>
  );
}

/* ── Rules in from outside, or found inside ─────────────────────────────────────── */

const Machine = ({ says, children }: { says: string; children?: ReactNode }) => (
  <div className="flex flex-1 flex-col rounded-[14px] border-[3px] border-ink p-2.5 md:p-4">
    <div className="text-[13px] leading-[1.5] text-fg-2">เครื่อง</div>
    <div className="mb-2 text-[16px] leading-[1.45] font-bold"><Phrases text={says} /></div>
    {children}
  </div>
);
const Rule = ({ children }: { children: ReactNode }) => (
  <div className="rounded-[10px] p-3 text-[15px] leading-[1.6]" style={{ background: tint('sun') }}>
    <div className="text-[18px] leading-[1.4] font-extrabold">กฎ</div>
    {typeof children === 'string' ? <Phrases text={children} /> : children}
  </div>
);
/** 100 dots, each standing for 100 pictures: the ten thousand in the lesson. */
const Pictures = ({ color, label }: { color: Tint; label: string }) => (
  <div>
    <svg aria-hidden viewBox="0 0 200 48" className="block w-full">
      {Array.from({ length: 100 }, (_, i) => <rect key={i} x={(i % 20) * 10 + 0.75} y={Math.floor(i / 20) * 10} width="8.2" height="8.2" rx="1.5" fill={tint(color)} />)}
    </svg>
    <div className="mt-1 text-[15px] leading-[1.5]"><Phrases text={label} /></div>
  </div>
);

function WhoWrites() {
  return (
    <div className="grid grid-cols-2 gap-3.5 text-ink md:gap-8">
      {[
        {
          era: 'เขียนกฎเอง', gives: 'คนให้กฎ',
          top: <Rule>ถ้าเห็นตาแบบนี้ บวกจมูกแบบนี้ คือใบหน้า</Rule>,
          machine: <Machine says="ทำตามอย่างเดียว" />,
        },
        {
          era: 'เรียนจากข้อมูล', gives: 'คนให้ตัวอย่าง',
          top: <div className="grid gap-2.5 md:grid-cols-2 md:gap-4"><Pictures color="teal" label="ใบหน้า หมื่นรูป" /><Pictures color="coral" label="ไม่ใช่ใบหน้า หมื่นรูป" /></div>,
          machine: <Machine says="หากฎเอง"><Rule>คนไม่ต้องรู้ก่อน</Rule></Machine>,
        },
      ].map(side => (
        <div key={side.era} className="flex min-w-0 flex-col">
          <div className="text-[14px] leading-[1.5] text-fg-2">{side.era}</div>
          <div className="mb-3 text-[18px] leading-[1.45] font-extrabold md:text-[20px]"><Phrases text={side.gives} /></div>
          <div className="flex min-h-[164px] flex-col justify-center md:min-h-[116px]">{side.top}</div>
          <div className="my-2">{down}</div>
          {side.machine}
        </div>
      ))}
    </div>
  );
}

/* ── One sentence, two ways for a word to reach back ────────────────────────────── */

const WORDS = ['แมว', 'กิน', 'ปลา', 'เพราะ', 'มัน', 'หิว'];

const Sentence = () => (
  <div className="grid grid-cols-6 gap-1 text-center text-[16px] leading-[1.6] font-semibold whitespace-nowrap">
    {WORDS.map(w => (
      <span key={w} className="rounded-[6px] py-1" style={w === 'แมว' ? { background: tint('teal') } : w === 'มัน' ? { background: 'var(--ink)', color: 'var(--poster-paper)' } : { background: 'var(--bg-card)' }}>{w}</span>
    ))}
  </div>
);
/** Six equal columns, so column centers sit at 50, 150 … 550 of a 600-wide drawing stretched to fit. */
const Reach = ({ children, className }: { children: ReactNode; className: string }) => (
  <svg aria-hidden viewBox="0 0 600 100" preserveAspectRatio="none" className={`block w-full ${className}`}>{children}</svg>
);
const arc = (to: number) => `M450 100 C450 ${to === 50 ? -14 : 40}, ${to} ${to === 50 ? -14 : 40}, ${to} 100`;

function Attention() {
  const line = { fill: 'none', vectorEffect: 'non-scaling-stroke' } as const;
  return (
    <div className="grid gap-8 text-ink md:grid-cols-2 md:gap-10">
      <div>
        <div className="text-[14px] leading-[1.5] text-fg-2">โครงสร้างเก่า</div>
        <div className="mb-3 text-[18px] leading-[1.45] font-bold">ส่งต่อทีละทอด</div>
        <Sentence />
        <Reach className="mt-2 h-7"><polygon points="0,0 0,100 450,8 450,0" fill={tint('teal')} /></Reach>
        <Note className="mt-2">กว่าจะถึงคำว่า มัน ข้อมูลต้นประโยคก็เลือนไปแล้ว</Note>
      </div>
      <div>
        <div className="text-[14px] leading-[1.5] text-fg-2">Transformer</div>
        <div className="text-[18px] leading-[1.45] font-bold">มองถึงกันได้ตรง{'\u00A0'}ๆ</div>
        <Reach className="h-[84px] md:h-[96px]">
          <path d={arc(50)} {...line} stroke={tint('teal')} strokeWidth="16" />
          <path d={arc(250)} {...line} stroke={tint('coral')} strokeWidth="5" />
          <path d="M450 100 C450 70, 350 70, 350 100" {...line} stroke="var(--ink)" strokeWidth="1.5" />
          <path d="M450 100 C450 70, 550 70, 550 100" {...line} stroke="var(--ink)" strokeWidth="1.5" />
          <path d="M450 100 C450 14, 150 14, 150 100" {...line} stroke="var(--ink)" strokeWidth="1.5" />
        </Reach>
        <Sentence />
        <Note className="mt-3">เส้นยิ่งหนา ยิ่งสนใจคำนั้นมาก</Note>
      </div>
    </div>
  );
}

/* ── The same ability behind two doors ──────────────────────────────────────────── */

function TwoDoors() {
  return (
    <div className="text-ink">
      <div className="grid grid-cols-2 gap-x-3.5 md:gap-x-8">
        <div className="flex flex-col">
          <div className="text-[26px] leading-[1.25] font-extrabold tabular-nums">2020</div>
          <div className="mb-3 text-[15px] leading-[1.5]">GPT-3</div>
          <div className="min-h-[48px] text-[16px] leading-[1.5] font-bold md:min-h-0">โปรแกรมเมอร์</div>
          <div className="mt-2">{down}</div>
          <div className="mt-2 flex flex-1 flex-col"><ul className="flex flex-1 flex-col gap-2">
            {['ต้องเขียนโค้ด', 'ต้องสมัคร บัญชีนักพัฒนา', 'ต้องรู้จัก API'].map(x => (
              <li key={x} className="flex-1">
                <div className="flex h-full min-h-[58px] items-center justify-center rounded-[8px] px-2 py-2 text-center text-[15px] leading-[1.45] font-semibold" style={{ background: tint('coral') }}><span><Phrases text={x} /></span></div>
              </li>
            ))}
          </ul></div>
        </div>
        <div className="flex flex-col">
          <div className="text-[26px] leading-[1.25] font-extrabold tabular-nums">2022</div>
          <div className="mb-3 text-[15px] leading-[1.5]">ChatGPT</div>
          <div className="min-h-[48px] text-[16px] leading-[1.5] font-bold md:min-h-0"><Phrases text="นักบัญชี ครู พยาบาล นักเรียน" /></div>
          <div className="mt-2">{down}</div>
          <div className="mt-2 flex flex-1 flex-col items-center justify-center gap-3 rounded-[14px] px-3 py-4" style={{ background: tint('leaf') }}>
            <Art name="open-sign" className="h-[84px] w-[110px] md:h-[104px] md:w-[140px]" />
            <div className="w-full rounded-[10px] bg-card px-3 py-2 text-center text-[15px] leading-[1.5] font-semibold">พิมพ์ได้เลย</div>
          </div>
        </div>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-x-3.5 md:gap-x-8">{down}{down}</div>
      <Ink className="mt-2 text-center">{'ความสามารถพื้นฐานเดิม ตั้งแต่ปี\u00A02020'}</Ink>
    </div>
  );
}

export const HISTORY: Record<string, ReactElement> = {
  'history-three-arrive': (
    <LessonFigure title="สูตรมีมาก่อน แต่ต้องรอของอีกสองอย่าง" lead={<Phrases text="แถบสีเริ่มตรงปีที่ของแต่ละอย่างมาถึง เส้นประคือช่วงที่ยังขาด" />}>
      <Arrivals />
    </LessonFigure>
  ),
  'history-who-writes-rules': (
    <LessonFigure title="กฎย้ายที่ จากคนเขียนให้ เป็นเครื่องหาเอง" note="1 ช่องแทนรูป 100 ใบ">
      <WhoWrites />
    </LessonFigure>
  ),
  'history-attention-cat': (
    <LessonFigure title={'คำว่า มัน โยงถึง แมว ได้ตรง\u00A0ๆ'} lead={<Phrases text="ในประโยค แมวกินปลาเพราะมันหิว ตัวที่หิวคือแมว ไม่ใช่ปลา" />} note="ความหนาของเส้นวาดให้เห็นภาพ ไม่ได้วัดจากโมเดลจริง">
      <Attention />
    </LessonFigure>
  ),
  'history-same-ai-new-door': (
    <LessonFigure title="AI แทบไม่เปลี่ยน ที่เปลี่ยนคือทางเข้า">
      <TwoDoors />
    </LessonFigure>
  ),
};

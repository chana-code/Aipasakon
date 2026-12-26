import type { ReactElement, ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { LessonFigure } from '../LessonFigure';
import { Art, Bars, Chip, Rule } from '../parts';
import { tint, type Tint } from '../visual-data';
import { fill, Scribble, T, times } from './pro-usage-kit';

/** Pictures for 3.2 token-optimization. */

/** One cell is one page. 25 to a row in every grid, so the areas compare by eye. Half a page is half a cell. */
function Pages({ parts }: { parts: [Tint, number][] }) {
  const cells = parts.flatMap(([t, n]) => [...times(Math.floor(n), { t, half: false }), ...(n % 1 ? [{ t, half: true }] : [])]);
  return (
    <div aria-hidden className="grid gap-[2px] md:gap-[3px]" style={{ gridTemplateColumns: 'repeat(25, minmax(0, 1fr))' }}>
      {cells.map((c, i) => <span key={i} className={`h-[13px] rounded-[2px] md:h-[17px] ${c.half ? 'w-1/2' : ''}`} style={fill(c.t)} />)}
    </div>
  );
}
function PageRow({ name, amount, parts }: { name: string; amount: string; parts: [Tint, number][] }) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3 text-[15px] leading-[1.5]">
        <span>{name}</span><span className="font-bold tabular-nums">{amount}</span>
      </div>
      <Pages parts={parts} />
    </div>
  );
}

function SentVsPaid() {
  return (
    <LessonFigure
      title="ส่งครบเท่าเดิมทุกรอบ แต่ส่วนที่ซ้ำคิดถูกลงมาก"
      lead={<><T>หนึ่งช่องคือหนึ่งหน้า</T> <Chip tint="teal">เหมือนรอบก่อน</Chip> <Chip tint="sun">ของใหม่</Chip></>}
      note="ตัวอย่างสมมติ รอบต่อไปมี 90 หน้าเดิมคิดที่ 10% และ 10 หน้าใหม่คิดที่ 1.25 เท่าของราคา input (cache แบบ 5 นาที และส่งทันก่อน cache หมดอายุ) model รุ่นใหม่บางตัวคิดส่วนที่ซ้ำถูกกว่านี้"
    >
      <div className="grid gap-7 text-ink md:grid-cols-2 md:gap-10">
        <div className="flex flex-col gap-4">
          <div className="text-[18px] leading-[1.4] font-bold">รอบแรก</div>
          <PageRow name="ส่งไป" amount="100 หน้า" parts={[['sun', 100]]} />
          <PageRow name="คิดเงินเท่ากับ" amount="125 หน้า" parts={[['sun', 125]]} />
        </div>
        <div className="flex flex-col gap-4 border-t-2 border-ink pt-5 md:border-0 md:pt-0">
          <div className="text-[18px] leading-[1.4] font-bold">รอบต่อไป</div>
          <PageRow name="ส่งไป" amount="100 หน้า" parts={[['teal', 90], ['sun', 10]]} />
          <PageRow name="คิดเงินเท่ากับ" amount="21.5 หน้า" parts={[['teal', 9], ['sun', 12.5]]} />
        </div>
      </div>
    </LessonFigure>
  );
}

const Sheet = ({ tint: t, from = 0 }: { tint: Tint; from?: number }) => (
  <span className="block h-[30px] rounded-[3px] px-[3px] pt-[6px] md:h-[36px] md:px-[5px]" style={fill(t)}><Scribble lines={3} from={from} className="gap-[4px]" /></span>
);
const Sheets5 = ({ tint: t, n }: { tint: Tint; n: number }) => (
  <div aria-hidden className="grid grid-cols-5 gap-1">{times(n, 0).map((_, i) => <Sheet key={i} tint={t} from={i} />)}</div>
);

function Job({ name, reads, readsAs, writes, writesAs, save }: { name: string; reads: ReactNode; readsAs: string; writes: ReactNode; writesAs: string; save: string }) {
  return (
    <div className="text-ink">
      <div className="mb-3 text-[17px] leading-[1.5] font-bold"><T>{name}</T></div>
      <div className="grid grid-cols-[1fr_24px_1fr] gap-x-3">
        {reads}<ArrowRight aria-hidden size={24} strokeWidth={2.5} className="self-center" />{writes}
        <div className="mt-1.5 text-[14px] leading-[1.5] text-fg-2"><T>{readsAs}</T></div><span />
        <div className="mt-1.5 text-[14px] leading-[1.5] text-fg-2"><T>{writesAs}</T></div>
      </div>
      <div className="mt-2.5 text-[15px] leading-[1.65] font-semibold"><T>{save}</T></div>
    </div>
  );
}

function InVsOut() {
  return (
    <LessonFigure
      title="สองงานนี้หนักคนละฝั่ง จึงต้องประหยัดคนละที่"
      lead={<><Chip tint="teal">input</Chip> <T>คือสิ่งที่ AI&nbsp;อ่าน</T> <Chip tint="coral">output</Chip> <T>คือสิ่งที่ AI&nbsp;เขียนกลับ</T></>}
      note="ราคา Sonnet 5.5 จากหน้า pricing ของ Claude ณ วันที่ 12 ธันวาคม 2026"
    >
      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <Job
          name="อ่าน brief ยาว แล้วสรุปให้"
          reads={<Sheets5 tint="teal" n={20} />}
          readsAs="20 หน้า"
          writes={(
            <div aria-hidden className="flex w-[70%] flex-col justify-center gap-[7px] self-center rounded-[5px] px-2.5 py-3" style={fill('coral')}>
              {times(5, 0).map((_, i) => <span key={i} className="flex items-center gap-1.5"><span className="h-[5px] w-[5px] rounded-full bg-ink" /><span className="h-[3px] rounded-full bg-ink opacity-25" style={{ width: `${[70, 55, 80, 60, 74][i]}%` }} /></span>)}
            </div>
          )}
          writesAs="5 bullet"
          save="ต้องลดของที่ส่งเข้า"
        />
        <Job
          name="เขียนบทความจาก brief สั้น"
          reads={<div className="self-center"><Sheets5 tint="teal" n={1} /></div>}
          readsAs="brief สั้น"
          writes={<Sheets5 tint="coral" n={10} />}
          writesAs="บทความ 10 แบบ"
          save="ต้องคุมความยาว และจำนวนเวอร์ชัน"
        />
      </div>
      <Rule />
      <div className="mb-2.5 text-[16px] leading-[1.6] font-bold text-ink"><T>ราคาต่อ 1 ล้าน token ฝั่งเขียนแพงกว่าห้าเท่า</T></div>
      <Bars labelWidth={62} rows={[{ label: 'input', value: 2, shown: '$2', tint: 'teal' }, { label: 'output', value: 10, shown: '$10', tint: 'coral' }]} />
    </LessonFigure>
  );
}

/** One block is 1,000 tokens. Dashed blocks are the part that depends on the text and the model. */
function ThousandBlocks({ sure, maybe = 0, extra = false, t }: { sure: number; maybe?: number; extra?: boolean; t: Tint }) {
  const size = 'h-11 w-[17.5%] md:h-14';
  return (
    <div aria-hidden className="flex gap-1.5">
      {times(sure, 0).map((_, i) => <span key={i} className={`rounded-[6px] ${size}`} style={fill(t)} />)}
      {times(maybe, 0).map((_, i) => <span key={`m${i}`} className={`rounded-[6px] border-2 border-dashed border-ink ${size}`} />)}
      {extra && <span className="h-11 w-[9px] rounded-[4px] md:h-14" style={fill('coral')} />}
    </div>
  );
}

function ThaiPaysTwice() {
  const rows = [
    { name: 'brief ภาษาอังกฤษ', amount: '1,000 token', blocks: <ThousandBlocks sure={1} t="sky" /> },
    { name: 'brief เดียวกัน ภาษาไทย', step: 'ต่อแรก', amount: 'แย่สุดอาจถึง 3,000 ถึง 5,000 token', blocks: <ThousandBlocks sure={1} maybe={4} t="sun" /> },
    { name: 'ตอนจ่ายจากไทย', step: 'ต่อที่สอง', amount: 'ถ้าจ่าย API อาจมีค่าเงินและค่าธรรมเนียมบัตรเพิ่ม', blocks: <ThousandBlocks sure={1} maybe={4} extra t="sun" /> },
  ];
  return (
    <LessonFigure
      title="ความหมายเท่ากัน แต่คนไทยมักจ่ายสองต่อ"
      lead={<T>หนึ่งช่องคือ 1,000&nbsp;token เส้นประคือส่วนที่อาจเพิ่ม แล้วแต่ข้อความและ&nbsp;model</T>}
      note="3 ถึง 5 เท่าคือกรณีแย่สุด tokenizer รุ่นใหม่ช่วยให้ช่องว่างนี้แคบลง ความหนาของแถบค่าเงินวาดให้เห็นภาพ"
    >
      <div className="flex flex-col gap-5 text-ink">
        {rows.map(r => (
          <div key={r.name}>
            <div className="mb-2">
              <span className="text-[17px] leading-[1.5] font-bold"><T>{r.step ? `${r.step} ${r.name}` : r.name}</T></span>
              <div className="text-[15px] leading-[1.6] text-fg-2"><T>{r.amount}</T></div>
            </div>
            {r.blocks}
          </div>
        ))}
      </div>
    </LessonFigure>
  );
}

const WAYS = [
  { name: 'Subscription', art: 'ong-couch', t: 'teal' as Tint, who: 'คนนั่งใช้เองทุกวัน', pay: 'เปิดแชท คิดงาน เขียนงาน ทำ\u00A0research' },
  { name: 'API', art: 'gears', t: 'coral' as Tint, who: 'โปรแกรมเรียก AI เอง', pay: 'ฝังใน product หรือรันงานตามเวลา' },
];

function FlatVsMeter() {
  const line = { fill: 'none', strokeWidth: 6, strokeLinecap: 'round', vectorEffect: 'non-scaling-stroke' } as const;
  return (
    <LessonFigure title={'รายเดือนจ่ายคงที่ API\u00A0จ่ายตามที่ใช้'} note="เส้นวาดให้เห็นรูปทรง ไม่ใช่ราคาจริง จุดที่เส้นตัดกันขึ้นกับงานของคุณ">
      <div className="text-ink">
        <div className="mb-1.5 text-[14px] leading-[1.5]">เงินที่จ่าย</div>
        <div className="relative h-[210px] border-b-2 border-l-2 border-ink md:h-[250px]">
          <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
            <path d="M0 62 H78" {...line} style={{ stroke: tint('teal') }} />
            <path d="M0 100 L98 40" {...line} style={{ stroke: tint('coral') }} />
            <path d="M0 100 L58 4" {...line} strokeDasharray="2 11" style={{ stroke: tint('coral') }} />
          </svg>
          <span aria-hidden className="absolute top-[57%] left-[78%] h-[10%] w-1 rounded-full bg-ink" />
          <span className="absolute top-[69%] left-[78%] -translate-x-1/2 whitespace-nowrap text-[14px] leading-[1.4] font-semibold">เพดานโควตา</span>
          <span className="absolute top-[48.5%] left-[34%] text-[15px] leading-[1.4] font-bold">Subscription</span>
          <span className="absolute top-[27%] right-0 text-[15px] leading-[1.4] font-bold">API</span>
          <span className="absolute top-0 left-3 text-[14px] leading-[1.4] font-semibold md:left-[27%]"><T>API ที่ส่ง context รก</T></span>
        </div>
        <div className="mt-1.5 flex items-center justify-end gap-1.5 text-[14px] leading-[1.5]">ใช้งานมากขึ้น <ArrowRight aria-hidden size={18} strokeWidth={2.5} /></div>
        <div className="mt-5 grid gap-4 md:grid-cols-2 md:gap-5">
          {WAYS.map(w => (
            <div key={w.name} className="flex items-center gap-4 rounded-[16px] p-3.5" style={fill(w.t)}>
              <Art name={w.art} className="h-[84px] w-[84px]" />
              <div className="min-w-0 text-[15px] leading-[1.65]">
                <div className="text-[18px] leading-[1.45] font-extrabold">{w.name}</div>
                <div><T>{w.who}</T></div>
                <div><T>{w.pay}</T></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </LessonFigure>
  );
}

export const TOKENS: Record<string, ReactElement> = {
  'cache-sent-vs-paid': <SentVsPaid />,
  'token-in-vs-out': <InVsOut />,
  'token-thai-pays-twice': <ThaiPaysTwice />,
  'token-flat-vs-meter': <FlatVsMeter />,
};

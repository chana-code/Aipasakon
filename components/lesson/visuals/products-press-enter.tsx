import type { ReactElement, ReactNode } from 'react';
import { ArrowDown } from 'lucide-react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { Art, Rule, Slip } from '../parts';
import { Cut } from '../ProductsText';
import { tint, type Tint } from '../visual-data';

const ROUNDS = [1, 2, 3, 4];

function Shelf({ keeps }: { keeps: boolean }) {
  return (
    <div className="grid grid-cols-4 gap-2 md:gap-3">
      {ROUNDS.map(round => (
        <div key={round} className="flex flex-col">
          <div className="flex h-[108px] flex-col-reverse gap-1 rounded-[10px] border-2 border-dashed border-ink p-1 md:h-[120px]">
            {keeps && ROUNDS.slice(0, round - 1).map(past => (
              <span key={past} className="flex h-[30px] items-center justify-center rounded-[6px] text-[13px] leading-none font-semibold text-ink md:h-[34px] md:text-[14px]" style={{ background: tint('sun') }}>รอบ {past}</span>
            ))}
            {(!keeps || round === 1) && <span className="m-auto text-[14px] text-ink">ว่าง</span>}
          </div>
          <div className="mt-1.5 text-center text-[14px] leading-[1.4] text-ink">รอบ {round}</div>
        </div>
      ))}
    </div>
  );
}

/** What is still in the head at the start of each round: a person's shelf fills up, the model's never does. */
const StartsEmpty = () => (
  <LessonFigure title={'คนจำสะสมไปเรื่อย\u00A0ๆ แต่\u00A0model\u00A0เริ่มจากศูนย์ทุกรอบ'} lead="ในกล่องคือสิ่งที่ยังจำอยู่ ตอนเริ่มแต่ละรอบ">
    <div className="flex flex-col gap-7">
      {[
        { art: 'ong-think', who: 'คน', says: 'ความจำยังอยู่ครบ ตลอดบทสนทนา', keeps: true },
        { art: 'sprout-book', who: 'model', says: 'ตอบเสร็จ|ก็ลืมทุกอย่างทิ้ง', keeps: false },
      ].map(r => (
        <div key={r.who} className="grid items-center gap-3 md:grid-cols-[250px_1fr] md:gap-6">
          <div className="flex items-center gap-3 text-ink">
            <Art name={r.art} className="h-[76px] w-[84px] md:h-[104px] md:w-[104px]" />
            <div className="min-w-0 text-[15px] leading-[1.6]"><div className="text-[19px] leading-[1.4] font-extrabold">{r.who}</div><Cut text={r.says} /></div>
          </div>
          <Shelf keeps={r.keeps} />
        </div>
      ))}
    </div>
  </LessonFigure>
);

const TALK = [
  { from: 'คุณ', says: 'ช่วยร่าง|อีเมล' },
  { from: 'AI', says: 'ร่าง|อีเมล' },
  { from: 'คุณ', says: 'กันเอง|กว่านี้' },
  { from: 'AI', says: 'ปรับให้|กันเองแล้ว' },
  { from: 'คุณ', says: 'สั้น|กว่านี้' },
];

/** Three rounds of one chat. Each column is everything the app sends that round; only the yellow piece is new. */
const WholePile = () => (
  <LessonFigure
    title="พิมพ์เพิ่มประโยคเดียว แต่แอปส่งใหม่ทั้งกอง"
    lead={<><span className="rounded-[4px] px-1 font-semibold text-ink" style={{ background: tint('sun') }}>สีเหลือง</span> <Cut text="คือที่คุณเพิ่งพิมพ์ ที่เหลือคือของเก่า|ที่ถูกส่งซ้ำ" /></>}
  >
    <div className="grid grid-cols-3 items-start gap-x-2.5 md:gap-x-6">
      {[1, 3, 5].map((count, i) => (
        <div key={count} className="flex flex-col text-ink">
          <div className="mb-2 text-[16px] leading-[1.5] font-bold">รอบที่ {i + 1}</div>
          <div className="flex flex-col gap-1">
            <div className="rounded-[8px] px-2 py-2 text-[13px] leading-[1.5] md:px-3 md:text-[15px]" style={{ background: 'var(--ink)', color: 'var(--poster-paper)' }}><Cut text="คำสั่งระบบ|ที่ซ่อนอยู่" /></div>
            {TALK.slice(0, count).map((m, j) => (
              <div key={j} className="rounded-[8px] px-2 py-1.5 text-[14px] leading-[1.5] md:px-3 md:text-[15px]" style={{ background: tint(j === count - 1 ? 'sun' : 'sky') }}>
                <span className="block text-[13px]">{j + 1} {m.from}</span>
                <span className="block font-semibold"><Cut text={m.says} /></span>
              </div>
            ))}
          </div>
          <ArrowDown aria-hidden size={26} strokeWidth={2.5} className="mx-auto my-1.5 shrink-0" />
          <div className="text-center text-[14px] leading-[1.5] md:text-[15px]"><b className="block text-[16px]">model</b><Phrases text="อ่านทั้งกอง ตอบ แล้วลืม" /></div>
        </div>
      ))}
    </div>
  </LessonFigure>
);

const HIDDEN = [
  { name: 'system prompt', tokens: 4200 },
  { name: 'ไฟล์ตั้งค่าระดับโปรเจกต์', tokens: 1800 },
  { name: 'ความจำข้ามแชท', tokens: 680 },
  { name: 'คำอธิบาย skills', tokens: 450 },
  { name: 'ไฟล์ตั้งค่าระดับผู้ใช้', tokens: 320 },
  { name: 'ข้อมูลสภาพแวดล้อม', tokens: 280 },
  { name: 'นิยาม tools', tokens: 120 },
];

/** One mark for every ten tokens, in rows of `across`: each row is one dashed line. `n` may end in a half mark. */
function Marks({ n, color, across = 40 }: { n: number; color: Tint; across?: number }) {
  const rows = Math.ceil(n / across);
  const d = Array.from({ length: rows }, (_, r) => `M0 ${r * 8 + 3}h${Math.min(across, n - r * across) * 8 - (n % 1 ? 1 : 2)}`).join('');
  return (
    <svg aria-hidden viewBox={`0 0 ${across * 8 - 2} ${rows * 8 - 2}`} className="block w-full" style={{ maxWidth: across * 8 - 2 }}>
      <path d={d} fill="none" stroke={tint(color)} strokeWidth="6" strokeDasharray="6 2" />
    </svg>
  );
}

function Row({ name, shown, n, color }: { name: ReactNode; shown: string; n: number; color: Tint }) {
  return (
    <li className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 text-[14px] leading-[1.5] text-ink md:grid-cols-[186px_382px_1fr] md:gap-x-4 md:text-[15px]">
      <span className="min-w-0">{name}</span>
      <span className="font-semibold tabular-nums md:order-3 md:text-right">{shown}</span>
      <span className="col-span-2 md:order-2 md:col-span-1">
        <span className="block md:hidden"><Marks n={n} color={color} /></span>
        <span className="hidden md:block"><Marks n={n} color={color} across={48} /></span>
      </span>
    </li>
  );
}

/** Counted marks: what you typed against what was already stuck on top of it. */
const HiddenMarks = () => (
  <LessonFigure
    title="คุณพิมพ์ไปหยิบมือเดียว ที่เหลือถูกแปะไว้ก่อนแล้ว"
    lead="หนึ่งช่องคือ 10 token"
    note={<Phrases text="เป็นตัวเลขตัวอย่าง ให้เห็นสัดส่วน ของจริงต่างกันไป ตามแอปและการตั้งค่าของคุณ และยังไม่รวมบทสนทนาเก่า" />}
  >
    <div className="mb-2 text-[17px] leading-[1.5] font-bold text-ink">ที่คุณพิมพ์</div>
    <ul><Row name={<Slip className="w-fit !px-3 !py-1.5">ทำให้สั้นกว่านี้อีกหน่อย</Slip>} shown="สิบกว่า" n={1.5} color="sun" /></ul>
    <Rule />
    <div className="mb-3 flex items-baseline justify-between gap-3 text-[17px] leading-[1.5] font-bold text-ink"><span>ที่ซ่อนอยู่ข้างบน</span><span className="shrink-0">ราว 7,800</span></div>
    <ul className="flex flex-col gap-2.5 md:gap-3">
      {HIDDEN.map(h => <Row key={h.name} name={h.name} shown={h.tokens.toLocaleString('en-US')} n={h.tokens / 10} color="coral" />)}
    </ul>
  </LessonFigure>
);

export const PRODUCTS_PRESS_ENTER: Record<string, ReactElement> = {
  'press-enter-starts-empty': <StartsEmpty />,
  'press-enter-whole-pile': <WholePile />,
  'press-enter-hidden-marks': <HiddenMarks />,
};

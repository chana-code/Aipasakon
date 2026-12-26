import type { ReactElement, ReactNode } from 'react';
import { ArrowDown } from 'lucide-react';
import { LessonFigure } from '../LessonFigure';
import { Chip, Ink, Slip } from '../parts';
import type { Tint } from '../visual-data';
import { fill, Scribble, T, times } from './pro-usage-kit';

/** Pictures for 3.6 talking-to-ai. */

const SLOTS: { ask: string; short?: string; full: string }[] = [
  { ask: 'งานอะไร', short: 'เขียนอีเมล', full: 'ร่างอีเมลภาษาไทย' },
  { ask: 'ถึงใคร', short: 'ลูกค้า', full: 'ลูกค้าองค์กร' },
  { ask: 'เกิดอะไรขึ้น', short: 'ส่งของช้า', full: 'ช้ากว่ากำหนด\u00A03\u00A0วัน ขนส่งติดปัญหา หน้าคลัง' },
  { ask: 'เป้าหมาย', full: 'ขอโทษแบบจริงใจ ไม่โทษขนส่ง และเสนอวันส่งใหม่' },
  { ask: 'โทน', full: 'สุภาพ สั้น ไม่แก้ตัวเยอะ' },
  { ask: 'ความยาว', full: '2 ย่อหน้า' },
  { ask: 'ห้ามพูด', full: 'ห้ามสัญญาส่วนลด' },
];

/** The same seven questions put to two prompts. What a prompt leaves out is a hole the AI fills by guessing. */
function Gaps() {
  const cols = 'grid grid-cols-[74px_88px_1fr] gap-x-2 md:grid-cols-[130px_190px_1fr] md:gap-x-4';
  return (
    <LessonFigure title="ช่องที่คุณไม่บอก AI จะเดาเติมให้เอง">
      <div className="text-ink">
        <div className={`${cols} mb-2 items-end text-[15px] leading-[1.45] font-bold`}>
          <span /><span><T>สั่งสั้น</T></span><span><T>สั่งแบบ brief</T></span>
        </div>
        <div className="flex flex-col gap-1.5">
          {SLOTS.map(s => (
            <div key={s.ask} className={`${cols} items-stretch text-[15px] leading-[1.55]`}>
              <span className="self-center text-[14px] font-semibold">{s.ask}</span>
              {s.short
                ? <span className="flex items-center rounded-[8px] px-2 py-1.5 md:px-3" style={fill('teal')}>{s.short}</span>
                : <span className="flex items-center rounded-[8px] border-2 border-dashed border-ink px-2 py-1.5 font-semibold md:px-3" style={fill('coral')}>AI เดา</span>}
              <span className="flex items-center rounded-[8px] px-2.5 py-1.5 md:px-3" style={fill('teal')}><span><T>{s.full}</T></span></span>
            </div>
          ))}
        </div>
      </div>
      <Ink className="mt-4">{'ช่องที่เดา จะได้ค่าเฉลี่ย จากสิ่งที่ AI\u00A0เคยเห็น'}</Ink>
    </LessonFigure>
  );
}

const PARTS = ['target', 'message', 'channel', 'budget', 'timeline', 'risk'];
const PICKED = ['channel', 'timeline'];

const YourTurn = ({ children }: { children: string }) => (
  <div className="flex items-center gap-2 py-2.5 text-[15px] leading-[1.6] font-semibold">
    <ArrowDown aria-hidden size={26} strokeWidth={2.5} className="shrink-0" /><Chip tint="sun">คุณ</Chip><span><T>{children}</T></span>
  </div>
);
function Round({ n, says, children }: { n: number; says: string; children: ReactNode }) {
  return (
    <div>
      <div className="mb-2 flex items-baseline gap-3 leading-[1.5]"><span className="shrink-0 text-[17px] font-extrabold">รอบ {n}</span><span className="text-[15px]"><T>{says}</T></span></div>
      {children}
    </div>
  );
}

/** Eight questions, then six parts, then two of the six opened up. The plan gets narrower and deeper each round. */
function RoundsZoomIn() {
  return (
    <LessonFigure title={'แตกงานเป็นรอบ AI\u00A0เดาทีละเรื่อง'} lead={<T>งานเดียวกัน คือทำแผน marketing สำหรับสินค้าใหม่</T>}>
      <div className="text-ink">
        <Round n={1} says="AI ถาม 8 ข้อ ยังไม่เสนอแผน">
          <div aria-hidden className="grid grid-cols-8 gap-1.5">
            {times(8, 0).map((_, i) => <span key={i} className="rounded-[6px] py-1 text-center text-[18px] leading-[1.5] font-extrabold" style={fill('sky')}>?</span>)}
          </div>
        </Round>
        <YourTurn>ตอบคำถาม</YourTurn>
        <Round n={2} says="AI เสนอ outline 1 หน้า 6 ส่วน">
          <div className="grid grid-cols-3 gap-1.5 md:grid-cols-6">
            {PARTS.map(p => <span key={p} className={`rounded-[6px] border-2 py-1.5 text-center text-[15px] leading-[1.5] font-semibold ${PICKED.includes(p) ? 'border-ink' : 'border-transparent'}`} style={fill('sky')}>{p}</span>)}
          </div>
        </Round>
        <YourTurn>เลือกส่วนที่จะขยายก่อน</YourTurn>
        <Round n={3} says="AI ขยายแค่ 2 ส่วน เป็นตาราง 4 สัปดาห์">
          <div className="overflow-hidden rounded-[10px] border-2 border-ink">
            <div className="grid grid-cols-[84px_repeat(4,1fr)] text-[13px] leading-[1.5] md:grid-cols-[140px_repeat(4,1fr)] md:text-[14px]">
              <span className="px-2 py-1.5">สัปดาห์</span>
              {[1, 2, 3, 4].map(w => <span key={w} className="border-l-2 border-ink py-1.5 text-center font-bold">{w}</span>)}
              {PICKED.map((p, r) => [
                <span key={p} className="border-t-2 border-ink px-2 py-2.5 text-[15px] font-semibold" style={fill('sky')}>{p}</span>,
                ...[0, 1, 2, 3].map(w => <span key={p + w} aria-hidden className="border-t-2 border-l-2 border-ink bg-card px-1.5 pt-3"><Scribble lines={3} from={w * 2 + r} /></span>),
              ])}
            </div>
          </div>
        </Round>
      </div>
    </LessonFigure>
  );
}

/** A draft page: a heading, a short paragraph, a heading, the long second paragraph. Colors say what happened to each part. */
function Page({ head, first, second, lines }: { head: Tint; first: Tint; second: Tint; lines: number }) {
  const row = (t: Tint, w: number, key: number, h = 'h-[7px]') => <span key={key} className={`shrink-0 rounded-full ${h}`} style={{ ...fill(t), width: `${w}%` }} />;
  const W = [96, 88, 100, 92, 84, 98, 90, 95, 86, 70];
  return (
    <div aria-hidden className="flex h-[236px] flex-col gap-[6px] rounded-[8px] bg-card px-2.5 py-3 md:px-4">
      {row(head, 62, 0, 'h-[12px]')}
      {[0, 1, 2].map(i => row(first, [94, 86, 78][i] ?? 80, i + 1))}
      <span className="h-1 shrink-0" />
      {row(head, 48, 5, 'h-[12px]')}
      {times(lines, 0).map((_, i) => row(second, i === lines - 1 ? 58 : W[i] ?? 90, i + 6))}
    </div>
  );
}

function FeedbackThreeParts() {
  const pages = [
    { name: 'ฉบับร่าง', page: <Page head="teal" first="coral" second="coral" lines={10} />, says: 'หัวข้อดีแล้ว ที่เหลือยังไม่ตรง' },
    { name: 'บอกแค่ เอาใหม่', page: <Page head="coral" first="coral" second="coral" lines={9} />, says: 'เดาใหม่หมด ของดีอาจหายด้วย' },
    { name: 'บอกครบ สามอย่าง', page: <Page head="teal" first="sun" second="sun" lines={7} />, says: 'หัวข้อเดิมอยู่ แก้แค่ที่พลาด' },
  ];
  const say: { t: Tint; label: string; text: string }[] = [
    { t: 'teal', label: 'อะไรใช้ได้', text: 'ส่วนโครงสร้างใช้ได้แล้ว คงหัวข้อเดิมไว้' },
    { t: 'coral', label: 'อะไรไม่ตรง', text: 'ภาษายังดูขายของเกินไป ย่อหน้าที่ 2 ยาวเกิน' },
    { t: 'sun', label: 'แก้ไปทางไหน', text: 'ให้เป็นโทนประกาศภายในบริษัท ลดความยาวลง ประมาณ\u00A030%' },
  ];
  return (
    <LessonFigure title="feedback ที่บอกสามอย่าง รักษาส่วนที่ดีไว้ได้">
      <div className="text-ink">
        <Slip className="py-3.5">
          <div className="flex flex-col gap-3 md:grid md:grid-cols-3 md:gap-4">
            {say.map(s => (
              <div key={s.t}>
                <Chip tint={s.t}>{s.label}</Chip>
                <div className="mt-1 text-[15px] leading-[1.65]"><T>{s.text}</T></div>
              </div>
            ))}
          </div>
        </Slip>
        <div className="mt-5 grid grid-cols-3 gap-x-2.5 md:gap-x-6">
          {pages.map(p => <div key={p.name} className="mb-2 flex items-end justify-center text-center text-[15px] leading-[1.45] font-bold"><span><T>{p.name}</T></span></div>)}
          {pages.map(p => <div key={p.name}>{p.page}</div>)}
          {pages.map(p => <div key={p.name} className="mt-2 text-center text-[14px] leading-[1.55]"><T>{p.says}</T></div>)}
        </div>
      </div>
    </LessonFigure>
  );
}

export const TALKING: Record<string, ReactElement> = {
  'prompt-gaps-ai-guesses': <Gaps />,
  'prompt-rounds-zoom-in': <RoundsZoomIn />,
  'prompt-feedback-three-parts': <FeedbackThreeParts />,
};

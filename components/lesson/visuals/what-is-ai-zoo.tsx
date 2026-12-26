import type { CSSProperties, ReactElement, ReactNode } from 'react';
import { ArrowRight, ChevronDown, MapPin } from 'lucide-react';
import { artSrc } from '@/lib/content/cover';
import { LessonFigure, Phrases } from '../LessonFigure';
import { Art, Ink, Slip } from '../parts';
import { tint, type Tint } from '../visual-data';
import { Down, inkLine, Soft } from './what-is-ai-kit';

/* ── Same letters sorted, or a new one written ──────────────────────────────────── */

const Letter = ({ color }: { color?: Tint }) => (
  <svg aria-hidden viewBox="0 0 40 28" className="block w-full">
    <rect x="1.2" y="1.2" width="37.6" height="25.6" rx="3" fill={color ? tint(color) : 'var(--bg-card)'} stroke="var(--ink)" strokeWidth="2" />
    <path d="M2 3 L20 16 L38 3" fill="none" stroke="var(--ink)" strokeWidth="2" />
  </svg>
);
const Pile = ({ n, color, cols }: { n: number; color?: Tint; cols: string }) => (
  <div className={`grid gap-1.5 ${cols}`}>{Array.from({ length: n }, (_, i) => <Letter key={i} color={color} />)}</div>
);

function SortOrMake() {
  const top = 'flex h-[64px] flex-col justify-center md:h-[84px]';
  const bottom = 'h-[104px] rounded-[14px] md:h-[122px]';
  return (
    <div className="grid grid-cols-2 gap-x-4 text-ink md:gap-x-12">
      <div className="flex min-w-0 flex-col">
        <div className="text-[14px] leading-[1.5] text-fg-2">งานจำแนก</div>
        <div className="mb-3 text-[18px] leading-[1.45] font-extrabold">ดูแล้วแบ่งพวก</div>
        <div className={top}><Pile n={6} cols="grid-cols-3 w-[108px] md:w-[162px]" /></div>
        <div className="my-2"><Down /></div>
        <div className={`${bottom} grid grid-cols-2`}>
          <div className="flex flex-col gap-2 border-r-[3px] border-ink pr-2 md:pr-4"><div className="text-[15px] leading-[1.5] font-semibold">สแปม</div><Pile n={2} color="coral" cols="grid-cols-2 max-w-[70px] md:max-w-[106px]" /></div>
          <div className="flex flex-col gap-2 pl-2 md:pl-4"><div className="text-[15px] leading-[1.5] font-semibold whitespace-nowrap">ไม่สแปม</div><Pile n={4} color="teal" cols="grid-cols-2 max-w-[70px] md:max-w-[106px]" /></div>
        </div>
        <div className="mt-3 text-[15px] leading-[1.6]"><Soft text={'เข้า 6\u00A0ฉบับ ออก 6\u00A0ฉบับ ไม่มีอะไรใหม่'} /></div>
      </div>
      <div className="flex min-w-0 flex-col">
        <div className="text-[14px] leading-[1.5] text-fg-2">งานสร้าง</div>
        <div className="mb-3 text-[18px] leading-[1.45] font-extrabold">ทำของชิ้นใหม่</div>
        <div className={top}><Slip>ช่วยร่างอีเมล</Slip></div>
        <div className="my-2"><Down /></div>
        <div className={`${bottom} flex flex-col justify-center gap-2.5 px-3.5 md:gap-3 md:px-5`} style={{ background: tint('sun') }}>
          {[46, 92, 80, 60].map((w, i) => <div key={i} aria-hidden className="h-[9px] rounded-[4px]" style={{ width: `${w}%`, background: 'var(--ink)' }} />)}
        </div>
        <div className="mt-3 text-[15px] leading-[1.6]"><Soft text="สั่งหนึ่งบรรทัด ได้อีเมลที่|ไม่เคยมีมาก่อน" /></div>
      </div>
    </div>
  );
}

/* ── From snow to cat ───────────────────────────────────────────────────────────── */

const N = 22;
/** Snow over the picture, one path per color so it stays small. The same seed always gives the same snow. */
function snow(share: number, start: number) {
  let seed = start;
  const next = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const paths = ['', '', ''];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const on = next() < share, k = Math.floor(next() * 3);
    if (on) paths[k] += `M${x} ${y}h1v1h-1z`;
  }
  return paths as [string, string, string];
}
const FRAMES = [
  { says: 'จอซ่าล้วน\u00A0ๆ', snow: snow(1, 11) },
  { says: 'เค้าโครงเลือน\u00A0ๆ', snow: snow(0.66, 29) },
  { says: 'รูปร่างแมว', snow: snow(0.3, 53) },
  { says: 'แมวส้ม ขนชัดเจน', snow: null },
];

const catShape = `url(${artSrc('cat')}) center / contain no-repeat`;
const ORANGE_CAT: CSSProperties = { background: tint('coral'), mask: catShape, WebkitMask: catShape };

function SnowToCat() {
  return (
    <div className="rounded-[16px] p-3.5 text-ink md:p-5" style={{ background: tint('sun') }}>
      <div className="text-[14px] leading-[1.5]">คำสั่งของคุณ กำกับทุกขั้น</div>
      <div className="mb-3 text-[20px] leading-[1.5] font-extrabold">แมวส้ม</div>
      <ol className="grid grid-cols-2 gap-x-7 gap-y-4 md:grid-cols-4">
        {FRAMES.map((f, i) => (
          <li key={i} className="relative min-w-0">
            <div className="relative isolate overflow-hidden rounded-[10px]" style={{ background: tint('sky') }}>
              {/* The cut-out is grey: its shape filled with coral, and the photo multiplied over it, makes an orange cat. */}
              <div className="aspect-square">
                <div aria-hidden className="absolute inset-[6%]" style={ORANGE_CAT} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={artSrc('cat')} alt="" loading="lazy" className="absolute inset-[6%] !h-[88%] w-[88%] object-contain mix-blend-multiply" />
              </div>
              {f.snow && (
                <svg aria-hidden viewBox={`0 0 ${N} ${N}`} shapeRendering="crispEdges" className="absolute inset-0 h-full w-full">
                  <path d={f.snow[0]} fill="var(--ink)" /><path d={f.snow[1]} fill="var(--bg-card)" /><path d={f.snow[2]} fill="var(--poster-coral)" />
                </svg>
              )}
            </div>
            {i < 3 && <ArrowRight aria-hidden size={24} strokeWidth={3} className={`absolute top-[calc(50%-28px)] -right-[26px] text-ink ${i === 1 ? 'hidden md:block' : ''}`} />}
            <div className="mt-1.5 flex gap-1.5 text-[15px] leading-[1.5]"><span className="font-extrabold">{i + 1}</span><span className="font-semibold"><Phrases text={f.says} /></span></div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ── Three machines in a row, or one ────────────────────────────────────────────── */

const Machine = ({ name, color, className = '' }: { name: string; color: Tint; className?: string }) => (
  <div className={`flex items-center justify-center rounded-[10px] px-2 text-center text-[16px] leading-[1.45] font-bold ${className}`} style={{ background: tint(color) }}><span><Soft text={name} /></span></div>
);
const Passed = () => (
  <div className="flex h-[58px] items-center justify-center gap-1"><Down className="!mx-0" /><span className="rounded-[6px] bg-card px-2 py-0.5 text-[14px] leading-[1.5]">ข้อความ</span></div>
);

function VoiceRelay() {
  const ends = 'flex items-center justify-center gap-3 rounded-[12px] border-[3px] border-ink px-3 py-1.5 text-[17px] leading-[1.5] font-bold';
  return (
    <div className="text-ink">
      <div className={ends}><Art name="microphone" className="h-[54px] w-[44px]" />เสียงของคุณ</div>
      <div className="grid grid-cols-2 gap-x-4 md:gap-x-12">
        <div className="flex flex-col">
          <Down className="my-2" />
          <div className="mb-2 text-center text-[15px] leading-[1.5]">แบบเดิม สามเครื่อง</div>
          <Machine name="ถอดเสียง|เป็นข้อความ" color="sky" className="h-[66px]" />
          <Passed />
          <Machine name="LLM คิดคำตอบ" color="sky" className="h-[66px]" />
          <Passed />
          <Machine name="อ่านข้อความ|เป็นเสียง" color="sky" className="h-[66px]" />
          <Down className="my-2" />
        </div>
        <div className="flex flex-col">
          <Down className="my-2" />
          <div className="mb-2 text-center text-[15px] leading-[1.5]">แบบใหม่ model เดียว</div>
          <div className="flex flex-1 flex-col justify-around rounded-[10px] text-center text-[18px] leading-[1.5] font-bold" style={{ background: tint('teal') }}>
            {['ฟัง', 'คิด', 'พูด'].map(x => <span key={x}>{x}</span>)}
          </div>
          <Down className="my-2" />
        </div>
      </div>
      <div className={ends}>เสียงตอบกลับ<Art name="megaphone" className="h-[54px] w-[60px]" /></div>
      <div className="mt-3 grid grid-cols-2 gap-x-4 text-[15px] leading-[1.6] md:gap-x-12">
        <div><Soft text="ช้า และไม่รู้ว่าคุณ|ใช้น้ำเสียงแบบไหน" /></div>
        <div><Soft text="เร็วเกือบเท่าคนคุยกัน และได้ยินน้ำเสียงคุณ" /></div>
      </div>
    </div>
  );
}

/* ── A map where near means alike ───────────────────────────────────────────────── */

const FOOD = [[9, 17], [19, 11], [15, 25], [27, 20], [23, 32], [34, 12]] as const;
const SPORT = [[66, 13], [78, 9], [73, 22], [88, 18], [84, 29], [92, 9]] as const;

const At = ({ x, y, children }: { x: number; y: number; children: ReactNode }) => (
  <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>{children}</div>
);
const Dots = ({ spots, color }: { spots: readonly (readonly [number, number])[]; color: Tint }) => spots.map(([x, y]) => (
  <At key={`${x}-${y}`} x={x} y={y}><div aria-hidden className="h-3.5 w-3.5 rounded-full border-2 border-ink md:h-4 md:w-4" style={{ background: tint(color) }} /></At>
));

function MeaningMap() {
  return (
    <div className="relative h-[380px] overflow-hidden rounded-[14px] bg-card text-ink md:h-[360px]">
      <Dots spots={FOOD} color="leaf" />
      <Dots spots={SPORT} color="sky" />
      <At x={22} y={41}><div className="text-[15px] font-semibold whitespace-nowrap">เรื่องอาหาร</div></At>
      <At x={79} y={38}><div className="text-[15px] font-semibold whitespace-nowrap">เรื่องกีฬา</div></At>
      <div aria-hidden className="absolute top-[51%] left-[13%] h-[43%] w-[80%] rounded-[48px] border-2 border-dashed border-ink md:left-[32%] md:w-[52%]" />
      {([['ที่คุณพิมพ์', 'รองเท้าใส่วิ่งหน้าฝน', 48, 65, 'sun'], ['สินค้าที่เจอ', 'รองเท้ากันลื่นพื้นเปียก', 58, 82, 'coral']] as const).map(([who, text, x, y, color]) => (
        <At key={text} x={x} y={y}>
          <div className="flex items-center gap-1.5">
            <MapPin aria-hidden size={30} strokeWidth={2} fill={tint(color)} className="shrink-0" />
            <div className="whitespace-nowrap"><div className="text-[13px] leading-[1.4] text-fg-2">{who}</div><div className="text-[15px] leading-[1.45] font-bold">{text}</div></div>
          </div>
        </At>
      ))}
    </div>
  );
}

/* ── One request passed between lanes ───────────────────────────────────────────── */

const LANES = ['ตัวจัดการ', 'LLM', 'เครื่องมือ|วาดกราฟ'];
const PASSES: { lane: number; does: string }[] = [
  { lane: 0, does: 'เปิดอ่าน|ไฟล์' }, { lane: 1, does: 'คิดว่าจะ|สรุปยังไง' }, { lane: 2, does: 'ทำกราฟ|ออกมา' }, { lane: 0, does: 'ส่งผลกลับ|มาให้คุณ' },
];
const mid = (lane: number) => (lane * 2 + 1) * (100 / 6);

function OneJobManyHands() {
  return (
    <div className="text-ink">
      <Slip label="คุณพิมพ์"><span className="font-semibold"><Soft text="อ่านไฟล์ยอดขายที่แนบมา แล้วทำกราฟสรุปให้" /></span></Slip>
      <div className="relative mt-4">
        <div aria-hidden className="absolute inset-0 grid grid-cols-3">{LANES.map(l => <div key={l} className="mx-[3px] rounded-[12px] bg-line" />)}</div>
        <div className="relative pb-3">
          <div className="grid h-[58px] grid-cols-3 items-center text-center text-[15px] leading-[1.4] font-bold">{LANES.map(l => <div key={l}><Soft text={l} /></div>)}</div>
          <ol>
            {PASSES.map((p, i) => {
              const from = i > 0 ? mid(PASSES[i - 1]!.lane) : null, to = mid(p.lane);
              return (
                <li key={i}>
                  {from !== null && (
                    <div aria-hidden className="relative h-9">
                      <svg viewBox="0 0 100 36" preserveAspectRatio="none" className="block h-full w-full"><path d={`M${from} 0 V15 H${to} V32`} {...inkLine} /></svg>
                      <ChevronDown size={22} strokeWidth={3} className="absolute -bottom-[3px] -translate-x-1/2" style={{ left: `${to}%` }} />
                    </div>
                  )}
                  <div className="grid grid-cols-3">
                    <div className="mx-2 flex min-h-[58px] items-center justify-center rounded-[10px] px-1 text-center text-[15px] leading-[1.45] font-semibold md:min-h-[52px]" style={{ gridColumnStart: p.lane + 1, background: tint((['sun', 'teal', 'coral'] as const)[p.lane]!) }}><span><Soft text={p.does} /></span></div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
      <Ink className="mt-4 text-center">คุณเห็นแค่ช่องแชทเดียว</Ink>
    </div>
  );
}

export const ZOO: Record<string, ReactElement> = {
  'zoo-sort-or-make': (
    <LessonFigure title="AI บางตัวแค่คัด บางตัวสร้างของใหม่" note="จำนวนอีเมลสมมติขึ้นให้เห็นภาพ">
      <SortOrMake />
    </LessonFigure>
  ),
  'zoo-snow-to-cat': (
    <LessonFigure title={'ภาพไม่ได้ก๊อปมา มันค่อย\u00A0ๆ โผล่จากจอซ่า'} note="ของจริงทำซ้ำหลายสิบขั้น ภาพนี้ย่อเหลือ 4 ขั้น">
      <SnowToCat />
    </LessonFigure>
  ),
  'zoo-voice-relay': (
    <LessonFigure title="คุยด้วยเสียงเหมือนกัน แต่ข้างหลังทำงานคนละแบบ">
      <VoiceRelay />
    </LessonFigure>
  ),
  'zoo-meaning-map': (
    <LessonFigure title="ความหมายใกล้กัน อยู่ใกล้กันบนแผนที่" lead={<Phrases text="แต่ละจุดคือหนึ่งประโยค การค้นหาคือการดูว่ามีอะไรอยู่ใกล้คำค้นของคุณ" />} note="ตำแหน่งวาดให้เห็นภาพ แผนที่จริงไม่ได้มีแค่สองแกน แต่มีหลักพันแกน เช่น 1,536 แกน">
      <MeaningMap />
    </LessonFigure>
  ),
  'zoo-one-job-many-hands': (
    <LessonFigure title="งานชิ้นเดียว ผ่านมือหลายตัว">
      <OneJobManyHands />
    </LessonFigure>
  ),
};

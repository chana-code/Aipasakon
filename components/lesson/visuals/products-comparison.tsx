import type { ReactElement, ReactNode } from 'react';
import { ArrowDown, ArrowRight, FileText, Folder, Hand } from 'lucide-react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { Ink, Slip } from '../parts';
import { CAT_GLASSES, CAT_HAT, NOT_THE_SAME, Pixels, SAME_CAT, type Sprite } from '../ProductsPixels';
import { Cut } from '../ProductsText';
import { tint } from '../visual-data';

const inkBox = { background: 'var(--ink)', color: 'var(--poster-paper)' };

/** The computer drawn as a wall with the folder behind it. On the right the wall has a gap and the arm goes through. */
function Lane({ where, open, result }: { where: string; open: boolean; result: string }) {
  return (
    <div className="flex flex-col text-ink">
      <div className="mb-2 text-[17px] leading-[1.5] font-bold">{where}</div>
      <div className="relative grid flex-1 grid-cols-[112px_1fr_104px] md:grid-cols-[92px_1fr_96px] items-stretch rounded-[16px] p-3 md:p-4" style={{ background: tint(open ? 'leaf' : 'coral') }}>
        <div className="flex items-center">
          <div className="flex h-[72px] w-full flex-col items-center justify-center rounded-[12px]" style={inkBox}>
            <span className="text-[17px] leading-[1.4] font-extrabold">model</span><span className="text-[13px] leading-[1.4]">ตัวเดียวกัน</span>
          </div>
        </div>
        <div aria-hidden className="relative min-h-[136px]">
          <span className="absolute inset-y-0 left-1/2 w-[7px] -translate-x-1/2 rounded-full bg-ink" />
          {open && <span className="absolute top-1/2 left-1/2 h-[60px] w-[9px] -translate-x-1/2 -translate-y-1/2" style={{ background: tint('leaf') }} />}
          <span className={`absolute top-1/2 left-0 h-[4px] -translate-y-1/2 bg-ink ${open ? 'right-[30px]' : 'right-[calc(50%+32px)]'}`} />
          <Hand size={32} strokeWidth={2.25} className={`absolute top-1/2 -translate-y-1/2 rotate-90 ${open ? 'right-0' : 'right-[calc(50%+5px)]'}`} />
        </div>
        <div className="flex flex-col items-center justify-center gap-0.5 text-center text-[14px] leading-[1.5]">
          <span>เครื่องของคุณ</span>
          <Folder aria-hidden size={46} strokeWidth={1.75} fill="var(--bg-card)" />
          <span className="flex items-center gap-1 font-semibold"><FileText aria-hidden size={15} strokeWidth={2.25} className="shrink-0" />{open ? 'ชื่อใหม่' : 'ชื่อเดิม'}</span>
        </div>
      </div>
      <div className="mt-2 text-[15px] leading-[1.6]"><Phrases text={result} /></div>
    </div>
  );
}

const RenameFile = () => (
  <LessonFigure title="สั่งประโยคเดียวกัน ต่างกันที่มือเอื้อมถึงไหม" note={<Phrases text="การทำงานกับไฟล์ในเครื่อง มีในแพ็กเกจที่จ่ายเงิน" />}>
    <Slip label="คุณสั่ง" className="md:mx-auto md:w-fit"><Cut text="ช่วยเปิดไฟล์ในเครื่องฉัน|แล้วเปลี่ยนชื่อให้หน่อย" /></Slip>
    <div aria-hidden className="mx-auto hidden h-6 w-1/2 border-x-[3px] border-t-[3px] border-ink md:mt-3 md:block" />
    <ArrowDown aria-hidden size={26} strokeWidth={2.5} className="mx-auto my-2 text-ink md:hidden" />
    <div className="grid gap-6 md:mt-2 md:grid-cols-2 md:gap-5">
      <Lane where="แชทบนเว็บ" open={false} result="ติดกำแพง บอกได้แค่ว่าควรทำยังไง" />
      <Lane where="แอป Claude บนคอม" open result="เปลี่ยนชื่อให้ได้จริง ในโฟลเดอร์ที่คุณเลือกให้" />
    </div>
  </LessonFigure>
);

const Frames = ({ children }: { children: ReactNode[] }) => (
  <div className="grid grid-cols-4 gap-1.5 md:gap-2.5">{children.map((c, i) => <div key={i} className="overflow-hidden rounded-[6px] border-2 border-ink">{c}</div>)}</div>
);

/** Snow clearing everywhere at once, against a picture laid down block by block. */
const TwoWaysToDraw = () => (
  <LessonFigure
    title="แบบเดิมลบความมั่วทั้งภาพ แบบใหม่ต่อภาพทีละชิ้น"
    lead="คำสั่งเดียวกัน วาดรูปแมวใส่หมวก"
    note={<Phrases text="รูปแมววาดขึ้นให้เห็นลำดับ ไม่ใช่ภาพจาก model จริง" />}
  >
    <div className="grid gap-8 md:grid-cols-2 md:gap-7">
      <div className="text-ink">
        <div className="mb-2.5 text-[18px] leading-[1.5] font-extrabold">แบบเดิม diffusion</div>
        <div className="mb-3 grid grid-cols-[1fr_auto_1fr] items-center gap-1.5 text-center text-[14px] leading-[1.45] font-semibold">
          <span className="rounded-[10px] px-2 py-2" style={{ background: tint('sun') }}><span className="block">LLM</span><span className="block">ที่คุยกับคุณ</span></span>
          <span className="flex flex-col items-center text-[13px] font-normal"><span>คำสั่งสั้น&nbsp;ๆ</span><ArrowRight aria-hidden size={24} strokeWidth={2.5} /></span>
          <span className="rounded-[10px] px-2 py-2" style={{ background: tint('coral') }}><Cut text="เครื่องวาด|แยกอีกตัว" /></span>
        </div>
        <Frames>{[1, 0.55, 0.22, 0].map(s => <Pixels key={s} art={CAT_HAT} snow={s} />)}</Frames>
        <div className="mt-2.5 text-[15px] leading-[1.6]"><Phrases text={'ตัววาดเข้าใจคำสั่งไม่ลึกเท่า\u00A0LLM ตัวหนังสือในรูปจึงมักผิด'} /></div>
      </div>
      <div className="text-ink">
        <div className="mb-2.5 text-[18px] leading-[1.5] font-extrabold">แบบใหม่ ฝังในตัวเดียวกัน</div>
        <div className="mb-3 flex items-center justify-center rounded-[10px] px-3 py-2 text-center text-[14px] leading-[1.45] font-semibold md:h-[57px]" style={{ background: tint('sun') }}><span><Phrases text="model ตัวเดียว เข้าใจคำสั่งและวาดเอง" /></span></div>
        <Frames>{[0.25, 0.5, 0.78, 1].map(s => <Pixels key={s} art={CAT_HAT} upTo={s} />)}</Frames>
        <div className="mt-2.5 text-[15px] leading-[1.6]"><Phrases text="ทำตามคำสั่งได้ตรงกว่า แลกกับช้ากว่า" /></div>
      </div>
    </div>
  </LessonFigure>
);

const Holes = () => <span aria-hidden className="flex justify-between px-1">{Array.from({ length: 16 }, (_, i) => <span key={i} className="h-[7px] w-[9px] rounded-[2px]" style={{ background: 'var(--poster-paper)' }} />)}</span>;

const Film = ({ frames }: { frames: Sprite[] }) => (
  <div className="flex flex-col gap-[7px] rounded-[8px] px-1.5 py-[7px]" style={{ background: 'var(--ink)' }}>
    <Holes />
    <div className="grid grid-cols-4 gap-1.5">{frames.map((f, i) => <Pixels key={i} art={f} className="rounded-[3px]" />)}</div>
    <Holes />
  </div>
);

const SameCat = () => (
  <LessonFigure title="วิดีโอต้องเป็นแมวตัวเดิม ทุกเฟรม" note="ภาพวาดขึ้นให้เห็นความต่าง ไม่ใช่วิดีโอจาก model จริง">
    <div className="flex flex-col gap-6 text-ink">
      {[
        { name: 'เอารูปนิ่งหลายใบมาต่อกัน', says: ['แมวส้ม', 'ขนเปลี่ยนสี', 'หันกลับทาง', 'กลายเป็นหมา'], frames: NOT_THE_SAME },
        { name: 'model วิดีโอ', says: ['แมวส้ม', 'แมวตัวเดิม', 'ขนสีเดิม', 'ไปทางเดิม'], frames: SAME_CAT },
      ].map(s => (
        <div key={s.name}>
          <div className="mb-2 text-[17px] leading-[1.5] font-bold">{s.name}</div>
          <Film frames={s.frames} />
          <div className="mt-1.5 grid grid-cols-4 gap-1.5 px-1.5 text-center text-[13px] leading-[1.5] md:text-[15px]">{s.says.map(t => <span key={t}><Cut text={t} /></span>)}</div>
        </div>
      ))}
    </div>
  </LessonFigure>
);

const Down = () => <ArrowDown aria-hidden size={26} strokeWidth={2.5} className="mx-auto my-1.5 shrink-0 text-ink" />;

/** Two requests go in at the same bar and come out through different models. */
const OneChatTwoModels = () => (
  <LessonFigure title="หน้าจอเดียวกัน แต่ harness ส่งงานไปคนละ model" note="บางระบบ model รูปกับ LLM ฝังอยู่ในตัวเดียวกัน">
    <div className="grid grid-cols-2 gap-x-3 text-[15px] leading-[1.6] text-ink md:gap-x-8">
      <div className="flex flex-col"><Slip className="flex-1"><Cut text="ช่วยสรุปข่าว|เศรษฐกิจไทยวันนี้|ให้หน่อย" /></Slip><Down /></div>
      <div className="flex flex-col"><Slip className="flex-1"><Cut text="วาดรูปแมวสีส้ม|ใส่แว่นให้หน่อย" /></Slip><Down /></div>
      <Ink className="col-span-2 text-center"><Phrases text="harness เลือกว่าจะส่งให้ใครทำ" /></Ink>
      <div className="flex flex-col">
        <Down />
        <div className="flex-1 rounded-[14px] px-3 py-3 text-center" style={{ background: tint('sky') }}><b className="block text-[17px]">LLM</b><Cut text="ทำงานกับ|ข้อความ" /></div>
        <Down />
        <div aria-hidden className="flex aspect-square w-full flex-col justify-center gap-3 rounded-[10px] bg-card px-4 md:aspect-auto md:h-[190px] md:px-8">
          {['w-full', 'w-[88%]', 'w-[94%]', 'w-[70%]', 'w-[90%]', 'w-[42%]'].map((w, i) => <span key={i} className={`h-[7px] rounded-full bg-ink opacity-30 ${w}`} />)}
        </div>
        <div className="mt-2 text-center font-semibold">ได้ข้อความ</div>
      </div>
      <div className="flex flex-col">
        <Down />
        <div className="flex-1 rounded-[14px] px-3 py-3 text-center" style={{ background: tint('coral') }}><b className="block text-[17px]">model รูป</b><Cut text="ทำงานกับ|ภาพ" /></div>
        <Down />
        <div className="aspect-square w-full overflow-hidden rounded-[10px] md:mx-auto md:aspect-auto md:h-[190px] md:w-[190px]"><Pixels art={CAT_GLASSES} /></div>
        <div className="mt-2 text-center font-semibold">ได้รูป</div>
      </div>
    </div>
  </LessonFigure>
);

export const PRODUCTS_COMPARISON: Record<string, ReactElement> = {
  'products-rename-file': <RenameFile />,
  'products-two-ways-to-draw': <TwoWaysToDraw />,
  'products-same-cat': <SameCat />,
  'products-one-chat-two-models': <OneChatTwoModels />,
};

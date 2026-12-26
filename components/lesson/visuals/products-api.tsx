import type { ReactElement, ReactNode } from 'react';
import { ArrowDown } from 'lucide-react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { Art } from '../parts';
import { Cut } from '../ProductsText';
import { tint } from '../visual-data';

const LAYERS = ['หน้าจอ', 'เครื่องมือ', 'คำสั่งตั้งต้น', 'ความจำของ|บทสนทนา'];

function Stack({ art, who, name, says, full }: { art: string; who: string; name: string; says: string; full: boolean }) {
  return (
    <div className="flex flex-col text-ink">
      <div className="flex justify-center"><Art name={art} className="h-[84px] w-[96px] md:h-[116px] md:w-[130px]" /></div>
      <div className="mt-1.5 text-center text-[14px] leading-[1.5]">{who}</div>
      <ArrowDown aria-hidden size={24} strokeWidth={2.5} className="mx-auto my-1 shrink-0" />
      <div className="mb-2 text-center text-[19px] leading-[1.45] font-extrabold">{name}</div>
      <div className="flex flex-col gap-1.5">
        {LAYERS.map(l => (
          <div
            key={l}
            className={`flex h-[52px] items-center justify-center rounded-[10px] border-2 px-2 text-center text-[15px] leading-[1.4] ${full ? 'border-transparent font-semibold' : 'border-dashed border-ink'}`}
            style={full ? { background: tint('teal') } : undefined}
          >
            <span>{full ? <Cut text={l} /> : 'ว่าง'}</span>
          </div>
        ))}
        <div className="flex h-[64px] flex-col items-center justify-center rounded-[10px]" style={{ background: 'var(--ink)', color: 'var(--poster-paper)' }}>
          <span className="text-[18px] leading-[1.4] font-extrabold">model</span>
          <span className="text-[13px] leading-[1.4]">ตัวเดียวกัน</span>
        </div>
      </div>
      <div className="mt-2.5 text-center text-[15px] leading-[1.6]"><Phrases text={says} /></div>
    </div>
  );
}

/** Two stacks on the same base. Every layer the app has is an empty outline in the other. */
const FullAndBare = () => (
  <LessonFigure title={'แอปต่อของมาให้ครบ API\u00A0ส่งมาแค่\u00A0model'}>
    <div className="grid grid-cols-2 gap-x-4 md:gap-x-14 md:px-10">
      <Stack art="mouse" who="คนกดใช้" name="แอป" says="พร้อมใช้ทันที" full />
      <Stack art="gears" who="โปรแกรมเรียกใช้" name="API" says="ช่องที่ว่าง คุณต่อเอง หรือเปิดชิ้นสำเร็จรูป" full={false} />
    </div>
  </LessonFigure>
);

const MESSAGES = [1, 2, 3, 4, 5, 6];
const PIECE = 'h-[22px] rounded-[4px]';

/** Six messages of one chat. By use, each one pays again for the pile before it. On a plan, one block covers them all. */
const GrowingBill = () => (
  <LessonFigure
    title={'จ่ายผ่าน\u00A0API แชทยิ่งยาว ข้อความถัดไปยิ่งแพง'}
    note={<Phrases text="ความสูงสมมติขึ้นให้เห็นภาพ ข้อความจริงยาวไม่เท่ากัน" />}
  >
    <div className="grid gap-8 md:grid-cols-[1fr_230px] md:gap-10">
      <div className="text-ink">
        <div className="text-[18px] leading-[1.5] font-extrabold">API</div>
        <div className="text-[15px] leading-[1.6]"><Phrases text="จ่ายตามจาน เท่าที่กินจริง" /></div>
        <div aria-hidden className="mt-3 grid h-[153px] grid-cols-6 items-end gap-2">
          {MESSAGES.map(m => (
            <div key={m} className="flex flex-col gap-[4px]">
              <span className={PIECE} style={{ background: tint('sun') }} />
              {MESSAGES.slice(0, m - 1).map(old => <span key={old} className={PIECE} style={{ background: tint('coral') }} />)}
            </div>
          ))}
        </div>
        <div className="mt-1.5 grid grid-cols-6 gap-2 border-t-2 border-ink pt-1 text-center text-[14px] leading-[1.5] tabular-nums">{MESSAGES.map(m => <span key={m}>{m}</span>)}</div>
        <div className="text-center text-[14px] leading-[1.5]">ข้อความที่</div>
        <div className="mt-3 flex flex-col gap-1.5 text-[15px] leading-[1.5]">
          <span className="flex items-center gap-2.5"><span aria-hidden className={`${PIECE} w-[34px] shrink-0`} style={{ background: tint('sun') }} />ค่าข้อความใหม่</span>
          <span className="flex items-center gap-2.5"><span aria-hidden className={`${PIECE} w-[34px] shrink-0`} style={{ background: tint('coral') }} />ค่ากองเก่า ที่ส่งซ้ำทุกครั้ง</span>
        </div>
      </div>
      <div className="flex flex-col text-ink">
        <div className="text-[18px] leading-[1.5] font-extrabold">แอปแบบรายเดือน</div>
        <div className="text-[15px] leading-[1.6]"><Phrases text="บุฟเฟต์ จ่ายค่าเข้าครั้งเดียว" /></div>
        <div className="mt-3 flex h-[84px] items-center justify-center rounded-[10px] px-3 text-center text-[16px] leading-[1.5] font-bold md:h-[153px]" style={{ background: tint('teal') }}><span><Cut text="ก้อนเดียว|ต่อเดือน" /></span></div>
        <div className="mt-1.5 grid grid-cols-6 gap-2 border-t-2 border-ink pt-1 text-center text-[14px] leading-[1.5] tabular-nums">{MESSAGES.map(m => <span key={m}>{m}</span>)}</div>
        <div className="text-center text-[14px] leading-[1.5]">ข้อความที่</div>
        <div className="mt-3 text-[15px] leading-[1.6]"><Phrases text="กองเก่าก็หนาขึ้นเหมือนกัน แค่คุณไม่เห็นบิล" /></div>
      </div>
    </div>
  </LessonFigure>
);

const DAYS = Array.from({ length: 30 }, (_, i) => i);

function Month({ who, says, picks, color, children }: { who: string; says: string; picks: string; color: 'teal' | 'sun'; children: ReactNode }) {
  return (
    <div className="text-ink md:grid md:grid-cols-[190px_1fr_120px] md:items-center md:gap-5">
      <div className="mb-2 md:mb-0">
        <div className="text-[17px] leading-[1.5] font-bold">{who}</div>
        <div className="text-[15px] leading-[1.6]"><Phrases text={says} /></div>
      </div>
      <div aria-hidden className="grid h-[48px] grid-cols-[repeat(30,1fr)] overflow-hidden rounded-[8px] bg-card py-1.5 pr-1 pl-1.5">{children}</div>
      <div className="mt-2 w-fit rounded-[8px] px-3 py-1 text-[15px] leading-[1.6] font-bold md:mt-0 md:w-auto md:text-center" style={{ background: tint(color) }}>{picks}</div>
    </div>
  );
}

/** One month of use, three ways. How full the strip is decides which way of paying wastes less. */
const UseRhythm = () => (
  <LessonFigure
    title="จ่ายแบบไหนคุ้ม ดูที่จังหวะการใช้"
    lead="หนึ่งแถบคือหนึ่งเดือน สีเข้มคือตอนที่ AI ทำงาน"
    note="จังหวะการใช้สมมติขึ้นให้เห็นภาพ"
  >
    <div className="flex flex-col gap-6 md:gap-7">
      <Month who="คนนั่งใช้ทุกวัน" says="ใช้หนักแค่ไหนก็ราคาเดิม" picks="รายเดือนคุ้ม" color="teal">
        {DAYS.map(d => <span key={d} className="w-[72%] bg-ink" />)}
      </Month>
      <Month who="ระบบเรียกวันละครั้ง" says="สรุปยอดขาย นาทีเดียวต่อวัน" picks="API ถูกกว่า" color="sun">
        {DAYS.map(d => <span key={d} className="w-[2px] bg-ink" />)}
      </Month>
      <Month who="งาน 10,000 รายการ" says="สั่งทีเดียว รอผลทีหลังได้" picks="API ถูกกว่า" color="sun">
        <span className="col-span-2 col-start-12 bg-ink" />
      </Month>
    </div>
  </LessonFigure>
);

export const PRODUCTS_API: Record<string, ReactElement> = {
  'api-full-and-bare': <FullAndBare />,
  'api-growing-bill': <GrowingBill />,
  'api-use-rhythm': <UseRhythm />,
};

import type { ReactElement, ReactNode } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { Split } from '../parts';
import { tint, type Tint } from '../visual-data';
import { Browser, SaveButton } from './vibe-coding-a-kit';

const head = { 'aria-hidden': true, size: 26, strokeWidth: 3, className: 'shrink-0 text-ink' } as const;

const LANE = { คุณ: [1, 4], AI: [3, 6], เครื่อง: [2, 7] } as const;
/** One message: it starts in the speaker's lane and its arrow touches the listener's line. */
function Said({ by, code = false, children }: { by: keyof typeof LANE; code?: boolean; children: ReactNode }) {
  const color: Tint = by === 'คุณ' ? 'sun' : by === 'AI' ? 'teal' : 'sky';
  const back = by === 'เครื่อง';
  return (
    <div className="flex items-center gap-1" style={{ gridColumn: `${LANE[by][0]} / ${LANE[by][1]}` }}>
      {back && <ArrowLeft {...head} />}
      <div className={`min-w-0 flex-1 rounded-[10px] px-2.5 py-2 text-ink md:px-3.5 ${code ? 'font-mono text-[13px] leading-[1.6]' : 'text-[15px] leading-[1.6]'}`} style={{ background: tint(color) }}>{children}</div>
      {!back && <ArrowRight {...head} />}
    </div>
  );
}

/** Three speakers side by side, time running down. The left lane never holds a command. */
const WhoTypes = () => (
  <LessonFigure title={'คุณพูดภาษาคน AI\u00A0เป็นคนพิมพ์คำสั่ง'}>
    <div className="relative pb-3">
      <div aria-hidden className="absolute inset-0 grid grid-cols-3">{[0, 1, 2].map(i => <span key={i} className="mx-auto h-full border-l-2 border-dashed border-ink" />)}</div>
      <div className="relative grid grid-cols-6 gap-y-3">
        {['คุณ', 'AI', 'เครื่อง'].map(w => (
          <div key={w} className="col-span-2 mx-auto w-fit rounded-full border-2 border-ink bg-card px-4 py-1 text-[15px] leading-[1.5] font-bold whitespace-nowrap text-ink">{w}</div>
        ))}
        <Said by="คุณ"><Phrases text="ช่วยเพิ่มปุ่มบันทึก ให้หน่อย" /></Said>
        <Said by="AI" code>git&nbsp;commit&nbsp;-m <span className="inline-block">&quot;<span className="font-sans">เพิ่มปุ่มบันทึก</span>&quot;</span></Said>
        <Said by="เครื่อง">บันทึก commit เรียบร้อย</Said>
        <Said by="AI" code>npm run dev</Said>
        <Said by="เครื่อง">starting, compiling, ready</Said>
      </div>
    </div>
    <div className="mt-3 grid grid-cols-2 gap-2.5 text-[15px] leading-[1.6] text-ink">
      <div className="col-span-2 text-[17px] leading-[1.5] font-bold">แล้วคุณอ่านผล</div>
      <div className="rounded-[10px] px-3 py-2" style={{ background: tint('sun') }}><span className="font-bold">เห็น ready</span><br />ไปเปิดดูปุ่มได้</div>
      <div className="rounded-[10px] px-3 py-2" style={{ background: tint('sun') }}><span className="font-bold">เห็น error</span><br />หยุด แล้วถาม AI</div>
    </div>
  </LessonFigure>
);

function Term({ lines, verdict, why, tint: t }: { lines: { text: string; mark?: boolean }[]; verdict: string; why: string; tint: Tint }) {
  return (
    <div className="min-w-0 text-ink">
      <div className="rounded-[14px] p-4 font-mono text-[14px] leading-[1.75]" style={{ background: 'var(--ink)', color: 'var(--poster-paper)' }}>
        {lines.map((l, i) => <div key={i}>{l.mark ? <span className="box-decoration-clone rounded-[4px] px-1.5 py-0.5 font-semibold text-ink" style={{ background: tint(t) }}>{l.text}</span> : l.text}</div>)}
      </div>
      <div className="mt-2.5 text-[18px] leading-[1.5] font-bold"><Phrases text={verdict} /></div>
      <div className="text-[15px] leading-[1.65] text-fg-2"><Phrases text={why} /></div>
    </div>
  );
}

/** Two bars on one time line inside the window that holds them, and the app that lives only as long as the lower one. */
const CloseWindow = () => (
  <LessonFigure title="ปิดเทอร์มินอล แอปก็ดับตาม" lead={<Phrases text="เพราะคำสั่งเปิดแอป ไม่ได้จบในวินาทีเดียว แต่ค้างทำงานอยู่ ตลอดเวลาที่แอปเปิด" />}>
    <div className="grid grid-cols-[1fr_96px] text-ink md:grid-cols-[1fr_170px]">
      <div className="rounded-l-[14px] p-3.5 md:p-5" style={{ background: 'var(--ink)', color: 'var(--poster-paper)' }}>
        <div className="mb-3 text-[14px] leading-[1.5]">หน้าต่างเทอร์มินอล</div>
        <div className="font-mono text-[13px] leading-[1.5]">git commit</div>
        <div className="mt-1 flex items-center gap-2.5 text-[14px] leading-[1.5]"><span aria-hidden className="h-6 w-4 rounded-[4px]" style={{ background: tint('sun') }} />บันทึกเสร็จแล้วจบ</div>
        <div className="mt-4 font-mono text-[13px] leading-[1.5]">npm run dev</div>
        <div className="mt-1 -mr-3.5 flex h-9 items-center rounded-l-[6px] px-3 text-[14px] leading-[1.4] font-semibold text-ink md:-mr-5" style={{ background: tint('teal') }}>ค้างทำงาน คอยรันแอปให้</div>
      </div>
      <div className="flex flex-col items-center justify-center gap-1 border-l-[4px] border-dashed border-ink pl-2 text-[15px] leading-[1.5] font-bold whitespace-nowrap"><X aria-hidden size={34} strokeWidth={3.5} />ปิดหน้าต่าง</div>
      <div className="pt-4 pr-3">
        <Browser address="localhost"><div className="flex h-9 items-center justify-center"><SaveButton tint="teal" /></div></Browser>
        <div className="mt-2 text-[15px] leading-[1.5]">แอปเปิดดูได้</div>
      </div>
      <div className="border-l-[4px] border-dashed border-ink pt-4 pl-3">
        <div className="flex h-[88px] items-center justify-center rounded-[10px] border-2 border-dashed border-ink text-[17px] leading-[1.5] font-bold">ดับ</div>
        <div className="mt-2 text-[15px] leading-[1.5]">เปิดไม่ขึ้น</div>
      </div>
    </div>
  </LessonFigure>
);

export const TERMINAL: Record<string, ReactElement> = {
  'terminal-long-is-not-broken': (
    <LessonFigure title="ไหลยาวไม่ได้แปลว่าพัง ให้ดูว่ามีคำอะไร" note="ข้อความในหน้าต่างเป็นตัวอย่างสมมติ">
      <Split className="gap-y-7">
        <Term
          tint="leaf"
          lines={[{ text: 'npm run dev' }, { text: 'starting' }, { text: 'compiling' }, { text: 'building' }, { text: 'compiling' }, { text: 'building' }, { text: 'compiled successfully' }, { text: 'listening on localhost' }, { text: 'ready', mark: true }]}
          verdict="ยาว แต่ปกติดี" why="ลงท้ายว่าพร้อมแล้ว ปล่อยผ่านได้"
        />
        <Term
          tint="coral"
          lines={[{ text: 'npm run dev' }, { text: 'starting' }, { text: 'error: not found', mark: true }]}
          verdict="สั้น แต่ต้องหยุด" why={'มีคำว่า\u00A0error งานค้าง ไม่ไปต่อ หันไปถาม\u00A0AI'}
        />
      </Split>
    </LessonFigure>
  ),
  'terminal-close-window-app-stops': <CloseWindow />,
  'terminal-who-types-what': <WhoTypes />,
};

import type { ReactElement, ReactNode } from 'react';
import { ArrowDown, ArrowUp, Check, X } from 'lucide-react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { Slip, Split } from '../parts';
import { tint } from '../visual-data';
import { Browser, Dot, Lines, SaveButton } from './vibe-coding-a-kit';

/** One stop on the loop. Its disc sits on the track; the drawing beside it is what you see at that moment. */
function Stop({ n, by, name, children }: { n: number; by: 'คุณ' | 'AI'; name: string; children: ReactNode }) {
  return (
    <div className="relative pr-9 pl-[52px] md:grid md:min-h-[72px] md:grid-cols-[1fr_250px] md:items-center md:gap-6 md:pr-14 md:pl-[64px]">
      <div className="absolute top-0 left-0 flex w-9 flex-col items-center md:top-1/2 md:-translate-y-1/2">
        <Dot n={n} tint={by === 'AI' ? 'teal' : 'sun'} />
        <span className="w-full text-center text-[14px] leading-[1.5] font-bold text-ink" style={{ background: 'var(--poster-paper)' }}>{by}</span>
      </div>
      <div className="pt-1.5 text-[17px] leading-[1.5] font-bold text-ink md:pt-0"><Phrases text={name} /></div>
      <div className="mt-2 md:mt-0">{children}</div>
    </div>
  );
}

const Code = ({ className = '' }: { className?: string }) => (
  <div className={`rounded-[6px] px-2.5 py-1 text-[14px] leading-[1.6] font-semibold text-ink ${className}`} style={{ background: tint('teal') }}>โค้ดของปุ่มบันทึก</div>
);

const Loop = () => (
  <LessonFigure title="หนึ่งรอบมี 5 ขั้น AI ทำแค่ขั้นเดียว" lead="ที่เหลือเป็นของคุณ แล้ววนใหม่กับเป้าถัดไป">
    <div className="relative py-7">
      <div aria-hidden className="absolute inset-y-0 right-[9px] left-[16px] rounded-[30px] border-[3px] border-ink" />
      <ArrowUp aria-hidden size={28} strokeWidth={3} className="absolute top-1/2 -right-[3px] -translate-y-1/2 text-ink" style={{ background: 'var(--poster-paper)' }} />
      <div className="relative flex flex-col gap-6">
        <Stop n={1} by="คุณ" name="บอกเป้าหมายเล็ก&nbsp;ๆ เป็นคำพูด"><Slip>ขอเพิ่มปุ่มบันทึกที่หน้านี้ที</Slip></Stop>
        <Stop n={2} by="AI" name="แก้ไฟล์จริง ในเครื่องคุณ">
          <div className="rounded-[10px] bg-card p-3"><Lines widths={[70, 88]} /><Code className="my-2" /><Lines widths={[56]} /></div>
        </Stop>
        <Stop n={3} by="คุณ" name="รันหรือเปิดพรีวิว">
          <Browser><div className="flex items-center justify-between gap-3"><Lines widths={[90, 60]} className="flex-1" /><SaveButton tint="teal" /></div></Browser>
        </Stop>
        <Stop n={4} by="คุณ" name="ตรวจด้วยตาตัวเอง">
          <div className="text-[15px] leading-[1.7] text-fg-2">ปุ่มมาจริงไหม<br />กดแล้วทำงานไหม<br />ของเดิมพังไปด้วยหรือเปล่า</div>
        </Stop>
        <Stop n={5} by="คุณ" name="เก็บไว้ หรือทิ้งไป">
          <div className="flex gap-2 text-[15px] leading-[1.6] font-semibold text-ink">
            <span className="flex flex-1 items-center justify-center gap-1.5 rounded-[10px] bg-card py-2"><Check aria-hidden size={18} strokeWidth={3} />เก็บ</span>
            <span className="flex flex-1 items-center justify-center gap-1.5 rounded-[10px] border-2 border-dashed border-ink py-2"><X aria-hidden size={18} strokeWidth={3} />ทิ้ง</span>
          </div>
        </Stop>
      </div>
    </div>
  </LessonFigure>
);

/** One request, two tools. What differs is which box the new code ends up in. */
function Side({ who, does, reaches, after }: { who: string; does: string; reaches: boolean; after: string }) {
  return (
    <div className="flex min-w-0 flex-col text-ink">
      <div className="text-[14px] leading-[1.5] text-fg-2">{who}</div>
      <div className="mb-2 text-[18px] leading-[1.5] font-bold">{does}</div>
      <div className="flex items-center gap-3 rounded-[14px] bg-card p-3">
        <span className="shrink-0 text-[13px] leading-[1.5] text-fg-3">ช่องคุย</span>
        {reaches ? <span className="py-1 text-[14px] leading-[1.6]">แก้ไฟล์ให้แล้ว</span> : <Code className="flex-1" />}
      </div>
      <div className="flex h-[48px] items-center gap-2.5 pl-5 text-[15px] leading-[1.5] font-semibold">
        {reaches
          ? <><ArrowDown aria-hidden size={30} strokeWidth={3} />ลงไปแก้ให้ถึงในไฟล์</>
          : <><span aria-hidden className="mx-[13px] h-[32px] border-l-[3px] border-dashed border-ink" />คุณต้องก๊อปไปวางเอง</>}
      </div>
      <div className="flex-1 rounded-[14px] border-2 border-ink p-3">
        <div className="mb-2 flex flex-wrap justify-between gap-x-3 text-[14px] leading-[1.5]"><span className="text-fg-2">ไฟล์ในเครื่องคุณ</span><span className="font-semibold">{after}</span></div>
        <div className="flex min-h-[92px] flex-col justify-center gap-2 rounded-[10px] bg-card p-3">
          <Lines widths={[72, 88]} />{reaches && <Code />}<Lines widths={reaches ? [56] : [56, 80]} />
        </div>
      </div>
    </div>
  );
}

export const BUILD_LOOP: Record<string, ReactElement> = {
  'build-loop-one-round': <Loop />,
  'chat-talks-agent-acts': (
    <LessonFigure title="แชทพูด agent ทำ ดูว่าโค้ดไปจบที่ไหน">
      <div className="mb-5 rounded-[12px] px-4 py-2.5 text-[15px] leading-[1.6] text-ink" style={{ background: tint('sun') }}>
        คุณพิมพ์ประโยคเดียวกัน <span className="font-bold whitespace-nowrap">ขอเพิ่มปุ่มบันทึก</span>
      </div>
      <Split className="gap-y-7">
        <Side who="แชทบนเว็บ" does="พิมพ์โค้ดมาให้อ่าน" reaches={false} after="ยังเหมือนเดิม" />
        <Side who="AI coder อย่าง Claude Code" does="แก้ไฟล์ให้เลย" reaches after="เปลี่ยนแล้ว" />
      </Split>
    </LessonFigure>
  ),
};

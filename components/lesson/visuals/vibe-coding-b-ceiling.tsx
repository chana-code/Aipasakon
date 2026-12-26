import type { ReactElement } from 'react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { Art } from '../parts';
import { tint, type Tint } from '../visual-data';
import { Arrow, Tight } from './vibe-coding-b-parts';

/* 5.19 know-your-ceiling */

const Load = ({ children }: { children: string }) => <div className="rounded-[9px] bg-card px-3 py-2 text-[15px] leading-[1.5] text-ink"><Phrases text={children} /></div>;

function Bin({ answer, act, color, items, why }: { answer: string; act: string; color: Tint; items: string[]; why: string }) {
  return (
    <div className="flex flex-col">
      <div className="mb-1 text-center text-[16px] leading-[1.5] font-bold text-ink"><Phrases text={answer} /></div>
      <Arrow to="down" className="mx-auto mb-1" />
      <div className="flex flex-1 flex-col rounded-[16px] p-2.5 text-ink md:p-4" style={{ background: tint(color) }}>
        <div className="mb-2 px-1 text-[21px] leading-[1.4] font-extrabold">{act}</div>
        <div className="grid gap-1.5">
          {items.map(i => <div key={i} className="rounded-[9px] bg-card px-2.5 py-2 text-[14px] leading-[1.5] md:text-[15px]"><Tight text={i} /></div>)}
        </div>
        <div className="mt-auto px-1 pt-3 text-[14px] leading-[1.55] font-semibold md:text-[15px]"><Tight text={why} /></div>
      </div>
    </div>
  );
}

/** Problems at fixed heights, harder ones higher up. Only the ceiling moves from one year to the next. */
const PROBLEMS: [x: number, y: number][] = [[14, 91], [38, 82], [64, 90], [87, 80], [25, 58], [53, 56], [80, 59], [11, 47], [39, 45], [67, 46], [88, 26], [24, 24], [55, 19], [78, 9]];
function Year({ name, ceiling }: { name: string; ceiling: number }) {
  return (
    <div>
      <div className="mb-2 text-[17px] leading-[1.5] font-bold text-ink">{name}</div>
      <div className="relative h-[220px] overflow-hidden rounded-[14px] bg-card md:h-[250px]">
        <div className="absolute inset-x-0 bottom-0" style={{ height: `${ceiling}%`, background: tint('sun') }} />
        <div aria-hidden className="absolute inset-x-0 h-[5px]" style={{ bottom: `${ceiling}%`, background: 'var(--ink)' }} />
        {PROBLEMS.map(([x, y]) => (
          <span key={`${x}-${y}`} aria-hidden className="absolute h-[18px] w-[18px] -translate-x-1/2 -translate-y-1/2 rounded-full border-3 border-ink" style={{ left: `${x}%`, top: `${y}%`, background: 100 - y < ceiling ? 'var(--ink)' : 'var(--bg-card)' }} />
        ))}
      </div>
    </div>
  );
}

export const CEILING: Record<string, ReactElement> = {
  'ceiling-lease-line': (
    <LessonFigure title="แพลตฟอร์มแบกของหนักให้ แต่ไม่ได้แบกให้ทุกอย่าง" note={<Phrases text={'ยกตัวอย่างจาก\u00A0Supabase ไฟล์ที่ผู้ใช้อัปโหลด ไม่ได้อยู่ในการสำรองฐานข้อมูล ไม่ว่าแพ็กเกจไหน'} />}>
      <div className="flex justify-center"><Art name="ong-couch" className="h-[116px] w-[164px] md:h-[136px] md:w-[192px]" /></div>
      <div className="grid grid-cols-[1fr_128px] md:grid-cols-[1fr_220px]">
        <div className="col-span-2 col-start-1 row-start-1 rounded-t-[16px] p-3.5 pr-[140px] md:p-5 md:pr-[240px]" style={{ background: tint('sun') }}>
          <div className="mb-2 text-[17px] leading-[1.45] font-extrabold text-ink md:text-[19px]">หน้าที่คุณเสมอ</div>
          <div className="grid gap-1.5 md:grid-cols-2"><Load>บัญชีของคุณ</Load><Load>ใครเข้าถึงอะไร</Load><Load>ข้อมูล</Load><Load>กฎ RLS</Load></div>
        </div>
        <div className="col-span-2 col-start-1 row-start-2 rounded-b-[16px] border-t-[5px] border-ink p-3.5 pr-[140px] md:p-5 md:pr-[240px]" style={{ background: tint('sky') }}>
          <div className="mb-2 text-[17px] leading-[1.45] font-extrabold text-ink md:text-[19px]">แพลตฟอร์มแบกให้</div>
          <div className="grid gap-1.5 md:grid-cols-2">
            <Load>{'รับคนเยอะ\u00A0ๆ โดยไม่ล่ม'}</Load><Load>{'อุดช่องโหว่ใหม่\u00A0ๆ'}</Load><Load>ไม่ดับตอนตีสาม</Load><Load>ดูแลเครื่อง</Load>
          </div>
        </div>
        <div className="z-10 col-start-2 row-span-2 row-start-1 mr-3 flex flex-col self-center rounded-[12px] border-3 border-ink bg-card text-ink md:mr-5">
          <div className="px-2.5 py-3 text-[14px] leading-[1.5] md:px-4 md:text-[15px]"><b className="font-bold">แพ็กเกจฟรี</b><br /><Tight text="ส่งออกเอง|เป็นประจำ" /></div>
          <div className="border-y-3 border-ink px-2.5 py-2 text-[16px] leading-[1.4] font-extrabold md:px-4">สำรองข้อมูล</div>
          <div className="px-2.5 py-3 text-[14px] leading-[1.5] md:px-4 md:text-[15px]"><b className="font-bold">Pro ขึ้นไป</b><br /><Tight text="เขาสำรอง|ให้ทุกวัน" /></div>
        </div>
      </div>
    </LessonFigure>
  ),
  'ceiling-learn-or-rent': (
    <LessonFigure title="ถามข้อเดียว ก็รู้ว่าควรเช่าหรือควรเรียน">
      <div className="mx-auto rounded-[14px] px-4 py-3 text-center text-[17px] leading-[1.5] font-bold md:w-[70%]" style={{ background: 'var(--ink)', color: 'var(--poster-paper)' }}><Phrases text="ทุกแอปบนโลก เจอเรื่องนี้เหมือนกันไหม" /></div>
      <div className="mt-3 grid grid-cols-2 gap-2.5 md:gap-6">
        <Bin answer="ใช่" act="เช่า" color="sky" items={['ไม่ล่ม|ตอนคนเยอะ', 'เก็บรหัสผ่าน|ให้ปลอดภัย', 'กู้ข้อมูล|ตอนเครื่องพัง', 'ยืนยันตัวตน|คนล็อกอิน']} why="มีคนแก้ไว้|ดีกว่าที่คุณจะทำได้" />
        <Bin answer="ไม่ มีแต่แอปฉัน" act="เรียน" color="sun" items={['ใครบันทึก|บทไหนไว้', 'ใครเห็น|อะไรได้บ้าง', 'หน้าตา|ควรเป็นแบบไหน', 'เนื้อหา|เรียงยังไง']} why="ไม่มีใคร|เข้าใจแทนคุณได้" />
      </div>
    </LessonFigure>
  ),
  'ceiling-moves-up': (
    <LessonFigure title="เพดานขยับขึ้นได้ เรื่องที่เกินมือปีนี้ ปีหน้าอาจไม่เกินแล้ว" lead="จุดเดิม อยู่ที่เดิม ที่ขยับมีแค่เส้นเพดานของคุณ" note="จำนวนจุดและความสูงของเส้น สมมติขึ้นให้เห็นภาพ">
      <div className="grid grid-cols-2 gap-3 md:gap-6">
        <Year name="ปีนี้" ceiling={31} />
        <Year name="ปีหน้า" ceiling={64} />
      </div>
      <div className="mt-4 grid gap-1.5 text-[15px] leading-[1.6] text-ink md:grid-cols-2 md:gap-6">
        <div className="flex items-center gap-2.5"><span aria-hidden className="h-[18px] w-[18px] shrink-0 rounded-full border-3 border-ink bg-card" />เหนือเพดาน เช่าไว้ก่อน</div>
        <div className="flex items-center gap-2.5"><span aria-hidden className="h-[18px] w-[18px] shrink-0 rounded-full" style={{ background: 'var(--ink)' }} />ใต้เพดาน คุณจัดการเองได้</div>
      </div>
    </LessonFigure>
  ),
};

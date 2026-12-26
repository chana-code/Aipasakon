import type { ReactElement, ReactNode } from 'react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { Art, Chip } from '../parts';
import { tint, type Tint } from '../visual-data';
import { Arrow, Tight, Verdict } from './vibe-coding-b-parts';

/* 5.17 the-danger-map */

/** Risk as an area: as wide as the places it touches, as tall as what breaking costs. */
function Area({ job, cost, reach, pages, tall, color }: { job: string; cost: string; reach: string; pages?: number; tall: number; color: Tint }) {
  return (
    <div className="text-ink">
      <div className="text-[17px] leading-[1.5] font-bold"><Phrases text={job} /></div>
      <div className="mb-2 text-[15px] leading-[1.6]"><Phrases text={`${cost} คูณ\u00A0${reach}`} /></div>
      <div aria-hidden className="flex gap-px" style={{ height: tall }}>
        {pages
          ? Array.from({ length: 20 }, (_, i) => <span key={i} className="h-full flex-1 rounded-[2px]" style={i < pages ? { background: tint(color) } : undefined} />)
          : <span className="h-full flex-1 rounded-[6px]" style={{ background: tint(color) }} />}
      </div>
    </div>
  );
}

const Plot = ({ name, breaks }: { name: string; breaks: string }) => (
  <div className="rounded-[12px] px-3 py-2.5" style={{ background: tint('coral') }}>
    <div className="text-[16px] leading-[1.45] font-bold"><Tight text={name} /></div>
    <div className="mt-0.5 text-[14px] leading-[1.5]"><Phrases text={breaks} /></div>
  </div>
);

/** Something the AI is about to do, and whether it goes through the check or stops at it. */
function Lane({ does, passes, color }: { does: ReactNode; passes: boolean; color: Tint }) {
  return (
    <div className={`relative flex min-h-[54px] items-center justify-between gap-2 rounded-[10px] px-3 py-2 text-ink ${passes ? '' : 'mr-[calc(30%+8px)]'}`} style={{ background: tint(color) }}>
      <span className={`text-[15px] leading-[1.5] font-semibold ${passes ? 'w-[62%]' : ''}`}>{does}</span>
      {passes && <span className="flex w-[27%] items-center justify-end gap-1 text-[15px] font-bold">ผ่าน<Arrow to="right" size={22} /></span>}
    </div>
  );
}

export const DANGER: Record<string, ReactElement> = {
  'danger-risk-as-area': (
    <LessonFigure
      title={'สองด้านคูณกัน ด้านไหนโต ความเสี่ยงก็พุ่งทั้งก้อน'}
      lead={<Phrases text={'สูง\u00A0คือราคาของการพัง กว้าง\u00A0คือจำนวนสิ่งที่เกี่ยวข้อง'} />}
      note={<Phrases text="ความกว้าง 1 ต่อ 20 วาดตามสัดส่วน ความสูงกับขนาดของก้อนล่างสุด สมมติขึ้นให้เห็นภาพ" />}
    >
      <div className="grid gap-5">
        <Area job="แก้ข้อความในหน้าเดียว" cost="พังก็แค่กดกลับ" reach={'กระทบ\u00A01\u00A0หน้า'} pages={1} tall={18} color="leaf" />
        <Area job="แก้โค้ดที่ยี่สิบหน้าใช้ร่วมกัน" cost="พังโดยไม่ทันสังเกต" reach={'กระทบ\u00A020\u00A0หน้า'} pages={20} tall={52} color="coral" />
        <Area job="เปลี่ยนโครงสร้างฐานข้อมูล" cost="ข้อมูลจริงอาจหายทั้งหมด" reach="เกี่ยวข้องเยอะ" tall={150} color="coral" />
      </div>
    </LessonFigure>
  ),
  'danger-zones-on-the-land': (
    <LessonFigure title="งานส่วนใหญ่อยู่ในเขตเขียว เขตแดงมีแค่ห้าจุดที่ต้องจำ">
      <div className="rounded-[20px] p-4 text-ink md:p-5" style={{ background: tint('leaf') }}>
        <div className="grid grid-cols-[1fr_112px] items-center gap-x-3 md:grid-cols-[1fr_190px]">
          <div>
            <div className="text-[20px] leading-[1.4] font-extrabold">เขตเขียว ลุยเร็วได้</div>
            <div className="mt-1 text-[15px] leading-[1.65]"><Phrases text={'แก้ข้อความ แก้สี ปรับระยะห่าง ขยับปุ่ม เปลี่ยนรูป'} /></div>
            <div className="mt-1 text-[15px] leading-[1.65] font-semibold">พังก็แค่กดกลับ</div>
          </div>
          <Art name="bicycle" className="h-[96px] w-[112px] md:h-[124px] md:w-[190px]" />
        </div>
        <div className="mt-6 grid grid-cols-2 gap-2.5 md:mt-8 md:grid-cols-3 md:gap-4">
          <Plot name="โครงสร้าง|ฐานข้อมูล" breaks="ข้อมูลจริง อาจหายทั้งหมด" />
          <Plot name="ล็อกอิน|และสิทธิ์" breaks="ประตูเปิดหมด หรือล็อกหมด" />
          <Plot name="จ่ายเงิน" breaks="คิดเงินผิด เก็บซ้ำ หรือเก็บไม่ได้" />
          <Plot name="โค้ดที่หลายหน้า|ใช้ร่วมกัน" breaks={'แก้จุดเดียว เปลี่ยนสิบหน้า'} />
          <Plot name="การลบ" breaks={'ไม่มีสำเนา ก็หายจริง\u00A0ๆ'} />
          <div className="flex items-center gap-2 px-1">
            <Art name="tortoise" className="h-[62px] w-[72px] md:h-[76px] md:w-[92px]" />
            <div className="text-[15px] leading-[1.45] font-bold"><Tight text="เขตแดง|ช้าลง" /></div>
          </div>
        </div>
      </div>
    </LessonFigure>
  ),
  'danger-auto-check': (
    <LessonFigure
      title={'ด่านในโหมด\u00A0auto\u00A0ไม่รู้ว่าอะไร อันตรายกับธุรกิจคุณ'}
      lead={<><Chip tint="coral">แถบสีนี้</Chip> คืองานในเขตแดง ที่คุณต้องมองออกเอง</>}
    >
      <div className="relative">
        <div className="mr-[calc(30%-32px)] mb-1.5 text-right text-[15px] leading-[1.5] font-bold text-ink">ด่าน auto</div>
        <div aria-hidden className="absolute top-[36px] right-[30%] bottom-[-10px] w-[8px] rounded-full" style={{ background: 'var(--ink)' }} />
        <div className="grid gap-2.5">
          <Lane does="แก้สีปุ่ม" passes color="leaf" />
          <Lane does={<Phrases text="แก้ไฟล์กฎ RLS ที่กันข้อมูลลูกค้า" />} passes color="coral" />
          <Lane does={<Tight text="แก้ไฟล์ที่ใช้เปลี่ยน|โครงสร้างฐานข้อมูล" />} passes color="coral" />
          <div className="relative">
            <Lane does={<Tight text="ลบแบบ|ย้อนกลับไม่ได้" />} passes={false} color="coral" />
            <div className="absolute top-1/2 right-0 w-[27%] -translate-y-1/2 pl-1 text-[15px] leading-[1.4] font-bold text-ink">กันไว้ให้</div>
          </div>
        </div>
      </div>
      <Verdict ok className="mt-6">{'ปักเขตแดงลงใน CLAUDE.md แล้ว\u00A0AI\u00A0จะหยุดถามคุณก่อนบ่อยขึ้น'}</Verdict>
    </LessonFigure>
  ),
};

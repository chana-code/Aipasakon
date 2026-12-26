import type { ReactElement } from 'react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { tint } from '../visual-data';

const Cell = ({ on }: { on: boolean }) => <span className={`aspect-square rounded-[4px] ${on ? '' : 'border-2 border-ink'}`} style={on ? { background: tint('leaf') } : undefined} />;

/** A hundred squares. Ten are filled in; the empty ninety are the work nobody sees yet. */
const TenAndNinety = () => (
  <LessonFigure title="ที่คุณเพิ่งทำได้ คือสิบช่องแรกจากร้อย" note="สิบกับเก้าสิบเป็นการพูดให้เห็นภาพ ไม่ใช่ตัวเลขที่มีใครวัดมา">
    <div className="grid gap-5 text-ink md:grid-cols-[300px_1fr] md:gap-8">
      <div>
        <div aria-hidden className="grid grid-cols-10 gap-[5px]">{Array.from({ length: 100 }, (_, i) => <Cell key={i} on={i < 10} />)}</div>
      </div>
      <div className="flex flex-col gap-5 md:gap-6">
        <div>
          <div className="flex items-center gap-2.5 text-[18px] leading-[1.5] font-bold"><span aria-hidden className="h-6 w-6 rounded-[5px]" style={{ background: tint('leaf') }} />10% ที่ง่าย</div>
          <div className="mt-1 text-[15px] leading-[1.65]"><Phrases text="สร้างขึ้นมาหนึ่งครั้ง เพื่อตัวคุณเอง แล้วเอาขึ้นเว็บได้" /></div>
        </div>
        <div>
          <div className="flex items-center gap-2.5 text-[18px] leading-[1.5] font-bold"><span aria-hidden className="h-6 w-6 rounded-[5px] border-2 border-ink" />90% ที่มองไม่เห็น</div>
          <div className="mt-2"><ul className="flex flex-col gap-1.5 text-[15px] leading-[1.6]">
            {['คนใช้จริงเข้ามา ไม่ใช่แค่คุณที่รู้ว่าต้องกดยังไง', 'มีคนกรอกของแปลก\u00A0ๆ ที่คุณไม่เคยคิด', 'ของพังขึ้นมาเอง ทั้งที่ไม่ได้แตะอะไร', 'ผ่านไปสามเดือน คุณลืมแล้ว ว่าทำไมถึงเขียนแบบนี้'].map(t => <li key={t}><Phrases text={t} /></li>)}
          </ul></div>
        </div>
      </div>
    </div>
  </LessonFigure>
);

export const CAPSTONE: Record<string, ReactElement> = { 'capstone-ten-of-a-hundred': <TenAndNinety /> };

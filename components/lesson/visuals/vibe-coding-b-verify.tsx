import type { ReactElement } from 'react';
import { Check, X } from 'lucide-react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { tint } from '../visual-data';
import { Verdict } from './vibe-coding-b-parts';

/* 5.16 verification */

/** One way through the same form. Only the first was ever walked. */
function Way({ does, tried = false, last = false }: { does: string; tried?: boolean; last?: boolean }) {
  return (
    <div className={`relative border-ink pt-2.5 pl-7 ${last ? 'ml-[23px]' : 'ml-[20px] border-l-3'}`}>
      <span aria-hidden className={`absolute top-0 left-[-3px] h-[33px] w-[26px] border-b-3 border-ink ${last ? 'border-l-3' : ''}`} />
      <div className={`grid grid-cols-[1fr_auto] items-center gap-2 rounded-[10px] py-2 pr-2 pl-3.5 text-[15px] leading-[1.55] text-ink ${tried ? 'font-bold' : 'border-2 border-dashed border-ink py-1.5'}`} style={tried ? { background: tint('leaf') } : undefined}>
        <span><Phrases text={does} /></span>
        <span className={`rounded-[7px] px-2.5 py-0.5 text-[14px] font-bold whitespace-nowrap ${tried ? 'bg-card' : ''}`}>{tried ? 'ใช้ได้' : 'ไม่รู้'}</span>
      </div>
    </div>
  );
}

const PATHS = ['สมัคร', 'ล็อกอิน', 'ทำสิ่งหลัก', 'จ่ายเงิน'];
const TIMES = [1, 10, 20, 30, 40, 50];
/** Every critical path against every change. `seen` = how many were checked that time; `broke` marks the one that failed. */
function Checks({ seen, caught = false }: { seen: number[]; caught?: boolean }) {
  return (
    <div className="grid grid-cols-[74px_repeat(6,1fr)] items-center gap-1 text-[14px] leading-[1.4] text-ink">
      <span className="text-[13px] text-fg-2">แก้ครั้งที่</span>
      {TIMES.map(t => <span key={t} className="text-center font-semibold tabular-nums">{t}</span>)}
      {PATHS.map((path, r) => [
        <span key={path}>{path}</span>,
        ...TIMES.map((t, c) => {
          const checked = r < (seen[c] ?? 0);
          const bad = caught && r === 3 && c === 5;
          return (
            <span key={`${path}${t}`} className={`flex h-[30px] items-center justify-center rounded-[6px] ${checked ? '' : 'border-2 border-dashed'}`} style={checked ? { background: tint(bad ? 'coral' : 'leaf') } : { borderColor: 'var(--fg-3)' }}>
              {checked && (bad ? <X aria-hidden size={18} strokeWidth={3} /> : <Check aria-hidden size={18} strokeWidth={3} />)}
            </span>
          );
        }),
      ])}
    </div>
  );
}
function Checker({ who, says, ok, end, ...grid }: { who: string; says: string; ok: boolean; end: string; seen: number[]; caught?: boolean }) {
  return (
    <div>
      <div className="text-[17px] leading-[1.5] font-bold text-ink">{who}</div>
      <div className="mb-2.5 text-[15px] leading-[1.6] text-fg-2"><Phrases text={says} /></div>
      <Checks {...grid} />
      <Verdict ok={ok} className="mt-2.5">{end}</Verdict>
    </div>
  );
}

/** A moment on the way from an edit to the live site. */
const Moment = ({ children }: { children: string }) => (
  <div className="flex items-center gap-3 text-[16px] leading-[1.5] font-bold text-ink">
    <span aria-hidden className="h-[15px] w-[15px] shrink-0 rounded-full" style={{ background: 'var(--ink)' }} />{children}
  </div>
);
/** A gate across that way. Solid when a system runs the tests, dashed when a person has to remember. */
function Gate({ name, who, solid = false }: { name: string; who: string; solid?: boolean }) {
  return (
    <div className="ml-[6px] border-l-3 border-ink py-2.5">
      <div className={`-ml-[9px] rounded-[10px] py-2.5 pr-3 pl-[30px] text-ink md:grid md:grid-cols-[150px_1fr] md:items-center ${solid ? 'border-2 border-transparent' : 'border-2 border-dashed border-ink'}`} style={{ background: solid ? tint('leaf') : 'var(--poster-paper)' }}>
        <div className="font-mono text-[15px] leading-[1.6] font-medium">{name}</div>
        <div className="text-[15px] leading-[1.6]"><Phrases text={who} /></div>
      </div>
    </div>
  );
}

export const VERIFY: Record<string, ReactElement> = {
  'verify-one-way-walked': (
    <LessonFigure title="คุณลองทางเดียว ก็รู้แค่ว่าทางนั้นใช้ได้">
      <div className="inline-block rounded-[10px] px-4 py-2 text-[16px] leading-[1.5] font-bold text-ink" style={{ background: tint('sun') }}>หน้าจอเดียวกัน</div>
      <Way does="กรอกถูก กดตามลำดับ" tried />
      <Way does="กรอกเว้นช่อง" />
      <Way does="ใส่ตัวอักษร ในช่องตัวเลข" />
      <Way does="กดข้ามขั้น" />
      <Way does="กดปุ่มเดิมสองครั้ง" last />
      <div className="mt-4 text-[15px] leading-[1.65] text-fg-2"><Phrases text={'ทางแรกคือทางที่คุณเดิน อีกสี่ทาง ผู้ใช้จริงทำหมด'} /></div>
    </LessonFigure>
  ),
  'verify-hand-and-test': (
    <LessonFigure title={'แก้หลายครั้งเข้า คนเริ่มข้าม แต่\u00A0test\u00A0ยังตรวจครบ'} note="จำนวนครั้งและช่องที่ถูกข้าม สมมติขึ้นให้เห็นภาพ">
      <div className="grid gap-7 md:grid-cols-2 md:gap-7">
        <Checker who="คุณตรวจด้วยมือ" says="ช่องเส้นประคือทางที่ไม่ได้เดิน" seen={[4, 4, 3, 2, 1, 1]} ok={false} end="จ่ายเงินพังครั้งที่ 50 ไม่มีใครเห็น" />
        <Checker who="test ตรวจให้" says="รันทั้งชุดใหม่ทุกครั้งที่แก้" seen={[4, 4, 4, 4, 4, 4]} caught ok end="จ่ายเงินพังครั้งที่ 50 จับได้ทันที" />
      </div>
    </LessonFigure>
  ),
  'verify-who-runs-tests': (
    <LessonFigure title={'test ไม่ได้รันเอง ต้องมีด่านที่สั่งมัน ก่อนของถึงเว็บจริง'} lead={<Phrases text={'เส้นประ\u00A0คือด่านที่พึ่งความจำคน สีเขียว\u00A0คือด่านที่ตั้งไว้แล้วรันเอง'} />}>
      <Moment>AI แก้ไฟล์เสร็จ</Moment>
      <Gate name="hook" who={'Claude Code สั่งรันเอง ถ้าไม่ผ่าน\u00A0AI\u00A0ต้องแก้ต่อ'} solid />
      <Moment>ก่อนส่งงาน</Moment>
      <Gate name="npm test" who={'คุณหรือ AI พิมพ์สั่งเอง ถ้าลืม\u00A0ก็ไม่มีการตรวจ'} />
      <Moment>push ขึ้น GitHub</Moment>
      <Gate name="CI" who="GitHub Actions รันให้ทุกครั้งที่ push แล้วขึ้นว่าผ่านหรือไม่ผ่าน" solid />
      <Moment>Netlify เอาขึ้นเว็บจริง</Moment>
      <div className="mt-1 ml-[27px] text-[15px] leading-[1.65] text-ink"><Phrases text="ตรงนี้รันแค่คำสั่ง build ไม่ได้รัน test ให้" /></div>
      <div className="mt-5 border-t-2 border-ink pt-3.5"><Verdict ok={false}>ไม่ได้ตั้งไว้สักด่าน ของที่ test ไม่ผ่าน ก็ขึ้นเว็บจริงได้</Verdict></div>
    </LessonFigure>
  ),
};

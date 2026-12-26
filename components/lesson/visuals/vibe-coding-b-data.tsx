import type { CSSProperties, ReactElement, ReactNode } from 'react';
import { Plus } from 'lucide-react';
import { LessonFigure, Phrases } from '../LessonFigure';
import { Chip } from '../parts';
import { tint, type Tint } from '../visual-data';
import { Arrow, Verdict } from './vibe-coding-b-parts';

/* 5.15 reading-your-data */

/** One color per person, so a row can be traced to its owner by color and by number. */
type Who = 1 | 2;
const OWNER: Record<Who, { name: string; tint: Tint }> = { 1: { name: 'สมชาย', tint: 'sun' }, 2: { name: 'สมหญิง', tint: 'sky' } };

type Cell = ReactNode;
/** A small spreadsheet. The first column holds a person's number and wears that person's color. */
function Sheet({ head, rows, cols }: { head: Cell[]; rows: [owner: Who, ...rest: Cell[]][]; cols: string }) {
  const grid: CSSProperties = { gridTemplateColumns: cols };
  return (
    <div className="overflow-hidden rounded-[10px] border-2 border-ink bg-card text-[14px] leading-[1.5] text-ink">
      <div className="grid border-b-2 border-ink font-bold" style={grid}>
        {head.map((h, i) => <span key={i} className="min-w-0 px-2 py-1.5 md:px-2.5">{h}</span>)}
      </div>
      {rows.map(([owner, ...rest], i) => (
        <div key={i} className={`grid ${i ? 'border-t border-ink' : ''}`} style={grid}>
          <span className="px-2 py-1.5 font-bold tabular-nums md:px-2.5" style={{ background: tint(OWNER[owner].tint) }}>{owner}</span>
          {rest.map((c, j) => <span key={j} className="min-w-0 px-2 py-1.5 md:px-2.5">{c}</span>)}
        </div>
      ))}
    </div>
  );
}

const TableName = ({ children }: { children: string }) => <div className="mb-1.5 text-[16px] leading-[1.5] font-bold text-ink">{children}</div>;

type Look = 'plain' | 'pick' | 'new' | 'gone' | 'edit';
/** Four rows of the same table, drawn small. Only what happens to the rows changes. */
function Mini({ looks }: { looks: Look[] }) {
  return (
    <div aria-hidden className="flex h-[92px] flex-col gap-1 rounded-[10px] p-1.5" style={{ background: 'var(--line)' }}>
      {looks.map((look, i) => {
        const empty = look === 'new' || look === 'gone';
        return (
          <div key={i} className={`relative grid h-[17px] shrink-0 grid-cols-[1fr_1.6fr_1.2fr] items-center gap-1 rounded-[4px] px-1 ${empty ? 'border-2 border-dashed border-ink' : ''}`} style={{ background: look === 'pick' || look === 'new' ? tint('teal') : look === 'gone' ? tint('coral') : 'var(--bg-card)' }}>
            {look === 'new' ? <Plus size={13} strokeWidth={3.5} className="absolute left-1/2 -translate-x-1/2 text-ink" /> : look === 'gone' ? null : [0, 1, 2].map(c => (
              <span key={c} className={`rounded-[2px] ${look === 'edit' && c === 1 ? 'h-[13px]' : 'h-[5px]'}`} style={{ background: look === 'edit' && c === 1 ? tint('sun') : look === 'pick' ? 'var(--ink)' : 'var(--line-2)' }} />
            ))}
          </div>
        );
      })}
    </div>
  );
}
const FEATURES: { name: string; does: string; looks: Look[] }[] = [
  { name: 'หน้ารายการ', does: 'หยิบทุก row มาเรียงให้ดู', looks: ['pick', 'pick', 'pick', 'pick'] },
  { name: 'ปุ่มเพิ่ม', does: 'สร้าง row ใหม่', looks: ['plain', 'plain', 'plain', 'new'] },
  { name: 'ปุ่มลบ', does: 'เอา row นี้ออกไป', looks: ['plain', 'gone', 'plain', 'plain'] },
  { name: 'ปุ่มแก้ไข', does: 'เปลี่ยนค่าในช่อง ของ\u00A0row\u00A0นี้', looks: ['plain', 'plain', 'edit', 'plain'] },
  { name: 'หน้าของฉัน', does: 'หยิบเฉพาะ row ที่เป็นของฉัน', looks: ['pick', 'plain', 'pick', 'plain'] },
];

const SAVED: [Who, string][] = [[1, 'เปลี่ยนที\u2060ละ\u2060นิด'], [2, 'ลองบนสำเนา'], [1, 'ชี้ให้ตรงจุด'], [2, 'เขตอันตราย'], [2, 'ถอยกลับได้']];
function Sees({ who }: { who: Who }) {
  return (
    <div>
      <div className="mb-1.5 text-[15px] leading-[1.5] text-ink"><Chip tint={OWNER[who].tint}>{OWNER[who].name}</Chip> เห็น</div>
      <Sheet head={['user_id', 'บท']} cols="70px 1fr" rows={SAVED.filter(([o]) => o === who)} />
    </div>
  );
}

export const DATA: Record<string, ReactElement> = {
  'data-table-parts': (
    <LessonFigure title="ข้อมูลของแอปแทบทุกตัว มีแค่ ตาราง แถว ช่อง และเลขที่โยงถึงกัน" note="ชื่อคนและบทเรียนในตารางเป็นตัวอย่างสมมติ">
      <div className="grid grid-cols-[50px_1fr] gap-x-1.5 md:grid-cols-[72px_1fr] md:gap-x-3">
        <div className="col-start-2 grid grid-cols-[140px_1fr] items-end md:grid-cols-[204px_1fr]">
          <TableName>table ผู้ใช้</TableName>
          <div className="mb-1 flex items-center gap-1 px-2 text-[15px] leading-[1.4] font-bold text-ink md:px-2.5">column<Arrow to="down" size={20} /></div>
        </div>
        <div className="flex items-center justify-end gap-0.5 self-start pt-[42px] text-[15px] leading-[1.4] font-bold text-ink">row<Arrow to="right" size={18} /></div>
        <Sheet head={['id', 'ชื่อ', 'อีเมล']} cols="minmax(72px,12%) minmax(66px,24%) 1fr" rows={[[1, 'สมชาย', 'somchai@…'], [2, 'สมหญิง', 'somying@…']]} />
        <div className="col-start-2 my-1.5 grid grid-cols-[72px_1fr] items-center gap-x-2">
          <Arrow to="up" size={40} className="mx-auto" />
          <div className="py-1 text-[15px] leading-[1.55] text-ink"><b className="font-bold">relationship</b><br />เลขนี้บอกว่าเป็นของใคร</div>
        </div>
        <div className="col-start-2"><TableName>table บทความที่บันทึก</TableName>
          <Sheet head={['user_id', 'ชื่อบทความ']} cols="minmax(72px,12%) 1fr" rows={SAVED.slice(0, 3)} />
        </div>
      </div>
      <div className="mt-5 grid gap-x-6 gap-y-1.5 border-t-2 border-ink pt-3.5 text-[15px] leading-[1.6] text-ink md:grid-cols-3">
        <div><b className="font-bold">table</b> คือชนิดของของ</div>
        <div><b className="font-bold">row</b> คือของทีละชิ้น</div>
        <div><b className="font-bold">column</b> คือช่องรายละเอียด</div>
      </div>
    </LessonFigure>
  ),
  'data-features-on-rows': (
    <LessonFigure title="ห้าฟีเจอร์ที่ดูคนละเรื่อง ทำงานกับตารางเดียวกันทั้งหมด">
      <div className="grid gap-3.5 md:grid-cols-5 md:gap-3">
        {FEATURES.map(f => (
          <div key={f.name} className="grid grid-cols-[132px_1fr] items-center gap-x-4 text-ink md:block">
            <Mini looks={f.looks} />
            <div className="md:mt-2">
              <div className="text-[16px] leading-[1.5] font-bold">{f.name}</div>
              <div className="text-[15px] leading-[1.55]"><Phrases text={f.does} /></div>
            </div>
          </div>
        ))}
      </div>
    </LessonFigure>
  ),
  'data-row-level-security': (
    <LessonFigure title="ขอดูตารางเดียวกัน แต่ละคนเห็นแค่แถวของตัวเอง" note="ชื่อคนและบทเรียนในตารางเป็นตัวอย่างสมมติ">
      <div className="md:mx-auto md:w-[440px]">
        <TableName>user_bookmarks ในฐานข้อมูล</TableName>
        <Sheet head={['user_id', 'บทที่บันทึก']} cols="88px 1fr" rows={SAVED} />
      </div>
      <Arrow to="down" className="mx-auto my-1.5" />
      <div className="rounded-[14px] px-4 py-3 text-center" style={{ background: 'var(--ink)', color: 'var(--poster-paper)' }}>
        <div className="text-[17px] leading-[1.5] font-bold">กฎ RLS</div>
        <div className="text-[15px] leading-[1.6]"><Phrases text="ใครขอดู ส่งกลับแค่ row ที่เป็นของคนนั้น" /></div>
      </div>
      <div className="mt-1.5 grid grid-cols-2 gap-x-3 md:gap-x-5">
        <Arrow to="down" className="mx-auto mb-1" /><Arrow to="down" className="mx-auto mb-1" />
        <Sees who={1} /><Sees who={2} />
      </div>
      <Verdict ok={false} className="mt-4">ถ้าตั้งกฎพลาด คนหนึ่งจะเห็นข้อมูลของอีกคนได้ทันที</Verdict>
    </LessonFigure>
  ),
};

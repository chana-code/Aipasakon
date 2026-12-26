import type { CSSProperties, ReactElement, ReactNode } from 'react';
import { LessonFigure } from '../LessonFigure';
import { Chip } from '../parts';
import { tint, type Tint } from '../visual-data';
import { Arrow, Mark, Soft, Term } from './in-practice-kit';

/** Pictures for in-practice/reading-docs. */

/* ---- One sentence, four words to translate ---- */

type Word = { tint: Tint; docs: string; means: string };
const PILE: Word = { tint: 'sky', docs: 'context window', means: 'กองข้อความ' };
const PROMPT: Word = { tint: 'sun', docs: 'system prompt', means: 'คำสั่งงาน' };
const TOOLS: Word = { tint: 'coral', docs: 'tool access', means: 'เครื่องมือที่ใช้ได้' };
const RULES: Word = { tint: 'leaf', docs: 'permission rules', means: 'กฎขออนุญาต' };

/** A docs word with its plain meaning stuck underneath. */
function Gloss({ word, comma = false }: { word: Word; comma?: boolean }) {
  return (
    <span className="inline-flex items-start"><span className="inline-flex flex-col overflow-hidden rounded-[8px] text-center" style={{ background: tint(word.tint) }}>
      <span className="px-2 py-0.5 text-[16px] leading-[1.6] font-bold">{word.docs}</span>
      <span className="m-1 mt-0 rounded-[5px] bg-card px-2 py-0.5 text-[14px] leading-[1.55]">{word.means}</span>
    </span>{comma && <span className="py-0.5 pl-0.5 text-[16px] leading-[1.6]">,</span>}</span>
  );
}
const Plain = ({ children }: { children: string }) => children.split(' ').map((w, i) => <span key={i} className="py-0.5 text-[16px] leading-[1.6]">{w}</span>);

const sentence = (
  <LessonFigure title="แปลศัพท์ไม่กี่คำ ประโยคนี้ก็อ่านออก">
    <div className="text-ink">
      <div className="mb-2 text-[15px] leading-[1.5] font-bold">ประโยคจากหน้า docs</div>
      <div className="flex flex-wrap items-start gap-x-[7px] gap-y-2.5">
        <Plain>Each subagent runs in its own</Plain>
        <Gloss word={PILE} />
        <Plain>with a custom</Plain>
        <Gloss word={PROMPT} comma />
        <Plain>specific</Plain>
        <Gloss word={TOOLS} comma />
        <Plain>and your</Plain>
        <Gloss word={RULES} />
      </div>
      <Arrow to="down" className="mx-auto my-4" />
      <div className="mb-2 text-[15px] leading-[1.5] font-bold">อ่านเป็นภาษาคน</div>
      <div className="rounded-[14px] bg-card px-4 py-3.5 text-[17px] leading-[2]">
        <Soft text="ผู้ช่วยแต่ละตัว|ทำงานใน" /> <Mark tint={PILE.tint}>กองข้อความของมันเอง</Mark> <Soft text="มี" /> <Mark tint={PROMPT.tint}>คำสั่งงานเฉพาะตัว</Mark>{' '}
        <Soft text="ใช้ได้แค่" /> <Mark tint={TOOLS.tint}>เครื่องมือที่กำหนด</Mark> <Soft text="และอยู่ใต้" /> <Mark tint={RULES.tint}>กฎขออนุญาตของคุณ</Mark>
      </div>
    </div>
  </LessonFigure>
);

/* ---- The settings block is a form ---- */

const FIELDS: { key: string; value: string; label: string; filled: string }[] = [
  { key: 'name', value: 'code-reviewer', label: 'ชื่อ', filled: 'code-reviewer' },
  { key: 'description', value: 'Reviews code for quality and best practices', label: 'คำอธิบาย', filled: 'เอาไว้ตรวจโค้ด' },
  { key: 'tools', value: 'Read, Glob, Grep', label: 'เครื่องมือ', filled: 'อ่าน กับค้นหาสองแบบ' },
  { key: 'model', value: 'sonnet', label: 'เครื่องยนต์', filled: 'Sonnet' },
];

const form = (
  <LessonFigure
    title="บล็อกนี้ไม่ใช่โค้ด มันคือแบบฟอร์มที่กรอกแล้ว"
    lead={<><Chip tint="sun">ซ้ายของ :</Chip> คือชื่อช่อง <Chip tint="teal">ขวาของ :</Chip> คือสิ่งที่กรอก</>}
  >
    <div className="grid gap-2 text-ink md:grid-cols-[1fr_auto_1fr] md:items-stretch md:gap-4">
      <Term className="flex flex-col gap-1.5 md:py-4 md:text-[14px]">
        <span>---</span>
        {FIELDS.map(f => (
          <span key={f.key} className="md:flex md:min-h-[52px] md:items-center">
            <span><Mark tint="sun">{f.key}</Mark>: <Mark tint="teal">{f.value}</Mark></span>
          </span>
        ))}
        <span>---</span>
      </Term>
      <Arrow to="down" className="mx-auto md:hidden" />
      <Arrow to="right" className="hidden self-center md:block" />
      <div className="rounded-[14px] bg-card px-4 py-3 md:flex md:flex-col md:gap-1.5 md:py-4">
        <div className="pb-2 text-[15px] leading-[1.6] md:pb-0">ใบสมัครของผู้ช่วยหนึ่งตัว</div>
        {FIELDS.map(f => (
          <div key={f.key} className="grid min-h-[46px] grid-cols-[92px_1fr] items-end gap-2 pb-1.5 text-[15px] leading-[1.5] md:min-h-[52px]">
            <span className="justify-self-start rounded-[5px] px-1.5 font-semibold" style={{ background: tint('sun') }}>{f.label}</span>
            <span className="border-b-2 border-dotted border-ink pb-0.5"><Mark tint="teal"><Soft text={f.filled} /></Mark></span>
          </div>
        ))}
      </div>
    </div>
  </LessonFigure>
);

/* ---- The same page, read in two places ---- */

const Faint = ({ w }: { w: string }) => <span className="block h-1.5 rounded-full bg-ink/20" style={{ width: w }} />;

function Page({ reads }: { reads: 'intro' | 'row' }) {
  const lit = (on: boolean): CSSProperties | undefined => (on ? { background: tint(reads === 'intro' ? 'teal' : 'coral') } : undefined);
  const intro = reads === 'intro';
  return (
    <div className="flex flex-col gap-2.5 rounded-[12px] bg-card p-2.5 text-ink md:p-4">
      <div className="flex min-h-[92px] flex-col justify-center gap-2 rounded-[8px] px-2 py-2" style={lit(intro)}>
        {intro
          ? <span className="text-[14px] leading-[1.6] font-semibold"><Soft text="ฟีเจอร์นี้เอาไว้ทำอะไร แก้ปัญหาอะไร" /></span>
          : <><Faint w="92%" /><Faint w="80%" /><Faint w="88%" /><Faint w="46%" /></>}
      </div>
      <div className="flex flex-col gap-2 rounded-[8px] bg-ink/10 px-2 py-2.5"><Faint w="55%" /><Faint w="85%" /><Faint w="70%" /></div>
      <div className="overflow-hidden rounded-[8px] border-2 border-ink/20">
        {['a', 'b', 'c', 'd', 'e'].map(row => {
          const on = !intro && row === 'c';
          return (
            <div key={row} className={`grid ${row === 'c' ? 'min-h-[46px] md:min-h-[34px]' : 'min-h-[26px]'} grid-cols-[38%_1fr] items-center gap-2 border-b-2 border-ink/20 px-2 last:border-b-0`} style={lit(on)}>
              {on ? <><span className="font-mono text-[14px] leading-[1.5] font-bold">tools</span><span className="text-[14px] leading-[1.4]"><Soft text="เขียนได้|กี่แบบ" /></span></> : <><Faint w="80%" /><Faint w={row === 'b' ? '60%' : '85%'} /></>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Reader({ who, says, then, children }: { who: string; says: string; then: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col text-ink">
      <div className="text-[18px] leading-[1.45] font-extrabold">{who}</div>
      <div className="mb-2 text-[15px] leading-[1.55]"><Soft text={says} /></div>
      {children}
      <div className="mt-2.5 grid min-h-[47px] place-items-center px-2 text-center text-[15px] leading-[1.55] font-semibold md:min-h-0"><div><Soft text={then} /></div></div>
      <Arrow to="down" className="mx-auto my-1" />
    </div>
  );
}

const samePage = (
  <LessonFigure title="หน้าเดียวกัน สายเทคกับคุณ อ่านคนละส่วน">
    <div className="grid grid-cols-2 gap-x-3 md:gap-x-8">
      <Reader who="สายเทค" says="กระโดดไปหา|ช่องเดียว" then="เอาค่าไป|กรอกลงไฟล์เอง"><Page reads="row" /></Reader>
      <Reader who="คุณ" says="อ่านแค่ย่อหน้า|บนสุด" then="วางลิงก์ให้~Claude กรอกแทน"><Page reads="intro" /></Reader>
    </div>
    <div className="rounded-[14px] px-4 py-3 text-center text-[17px] leading-[1.5] font-bold" style={{ background: 'var(--ink)', color: 'var(--poster-paper)' }}><Soft text="ได้แบบฟอร์มที่กรอกแล้ว|เหมือนกัน" /></div>
  </LessonFigure>
);

export const DOCS: Record<string, ReactElement> = {
  'docs-four-words': sentence,
  'docs-block-is-a-form': form,
  'docs-same-page-two-readers': samePage,
};

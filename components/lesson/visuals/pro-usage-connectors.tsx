import type { ReactElement, ReactNode } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { LessonFigure } from '../LessonFigure';
import { Art, Chip } from '../parts';
import type { Tint } from '../visual-data';
import { fill, Mono, T } from './pro-usage-kit';

/** Pictures for 3.4 connectors. */

/** An arrow with the name of the connection on it: down on a phone, across on a wide screen. */
const Way = ({ name }: { name: string }) => (
  <div className="flex items-center justify-center gap-1.5 py-1.5 text-ink md:flex-col md:py-0">
    <span className="rounded-[8px] px-2.5 py-0.5 text-[17px] leading-[1.5] font-extrabold" style={fill('sun')}>{name}</span>
    <ArrowDown aria-hidden size={28} strokeWidth={2.5} className="md:hidden" />
    <ArrowRight aria-hidden size={34} strokeWidth={2.5} className="hidden md:block" />
  </div>
);

const Place = ({ name, t, children }: { name: string; t: Tint; children: ReactNode }) => (
  <div className="flex flex-col justify-center rounded-[14px] px-4 py-3.5 text-ink" style={fill(t)}>
    <div className="text-[17px] leading-[1.45] font-extrabold"><T>{name}</T></div>
    <div className="mt-0.5 text-[15px] leading-[1.6]">{children}</div>
  </div>
);

/** Everything on one line of travel: who calls comes before the arrow, who gets called comes after. */
function WhoCallsWhom() {
  return (
    <LessonFigure title={'API คือโปรแกรมเรียก AI ส่วน\u00A0CLI\u00A0กับ\u00A0MCP คือ\u00A0AI\u00A0เรียกของอื่น'} lead={<T>ลูกศรชี้จากฝั่งที่เรียก ไปหาฝั่งที่ถูกเรียก</T>} note={<T>CLI ยังมีอีกมุม คือคุณใช้พิมพ์คุยกับ AI</T>}>
      <div className="grid md:grid-cols-[1.3fr_70px_140px_76px_1fr] md:items-center">
        <Place name="โปรแกรมของคุณ" t="coral"><T>เช่น chatbot ในเว็บบริษัท ระบบสรุป&nbsp;ticket&nbsp;อัตโนมัติ</T></Place>
        <Way name="API" />
        <div className="flex items-center justify-center gap-4 self-stretch rounded-[14px] border-2 border-ink bg-card px-3 py-3 text-ink md:flex-col">
          <Art name="sprout-windows" className="h-[96px] w-[96px]" />
          <div className="text-[17px] leading-[1.5] font-extrabold md:text-center"><T>model หรือ agent</T></div>
        </div>
        <div className="grid grid-cols-2 gap-x-3 md:hidden"><Way name="CLI" /><Way name="MCP" /></div>
        <div className="hidden h-full md:grid md:grid-rows-2 md:items-center"><Way name="CLI" /><Way name="MCP" /></div>
        <div className="grid grid-cols-2 gap-3 md:h-full md:grid-cols-1">
          <Place name="โปรแกรม ในเครื่อง" t="sky"><Mono>git</Mono>, <Mono>gh</Mono>, <Mono className="whitespace-nowrap">npm test</Mono></Place>
          <Place name="ระบบภายนอก" t="sky">GitHub, database, docs, Slack</Place>
        </div>
      </div>
    </LessonFigure>
  );
}

const PLUGS: { name: string; gives: string; t: Tint }[] = [
  { name: 'GitHub', gives: 'อ่าน\u00A0issue สร้าง\u00A0pull\u00A0request คอมเมนต์\u00A0review', t: 'sky' },
  { name: 'Postgres', gives: 'ดู\u00A0schema หรือ query\u00A0ฐานข้อมูล', t: 'leaf' },
  { name: 'Docs', gives: 'ค้นเอกสารภายในบริษัท', t: 'blush' },
];

/** Three unlike systems with the same plug, and one host with the same socket three times. */
function OnePlug() {
  return (
    <LessonFigure title="ต่างระบบกัน แต่หัวเสียบเดียวกัน เลยต่อกับ AI ได้" lead={<T>ในกล่องคือตัวอย่างงาน ที่อาจเปิดให้ AI ทำ</T>}>
      <div className="relative text-ink">
        <div className="absolute inset-y-0 left-0 flex w-[104px] items-center justify-center rounded-[16px] border-2 border-ink bg-card pr-5 pl-2 text-center text-[15px] leading-[1.5] md:w-[190px]">
          <div><div className="text-[17px] font-extrabold">AI host</div><T>เช่น Claude Code</T></div>
        </div>
        <div className="flex flex-col gap-3 pl-[89px] md:pl-[172px]">
          {PLUGS.map(p => (
            <div key={p.name} className="flex items-stretch py-0">
              {/* Socket in the host, then the plug on its way in. */}
              <span aria-hidden className="z-10 my-auto h-[34px] w-[15px] shrink-0 rounded-l-[8px] bg-ink md:w-[18px]" />
              <span aria-hidden className="w-[10px] shrink-0 md:w-[46px]" />
              <span aria-hidden className="my-auto h-[24px] w-[20px] shrink-0 rounded-l-[7px] bg-ink md:w-[30px]" />
              <div className="flex min-h-[92px] min-w-0 flex-1 flex-col justify-center rounded-[14px] px-3.5 py-3" style={fill(p.t)}>
                <div className="text-[17px] leading-[1.45] font-extrabold">{p.name}</div>
                <div className="text-[15px] leading-[1.6]"><T>{p.gives}</T></div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 text-[15px] leading-[1.65] text-ink"><T>หัวเสียบคือ MCP มาตรฐานกลางที่บอกว่า แต่ละระบบควรประกาศตัวเองกับ AI แบบไหน</T></div>
    </LessonFigure>
  );
}

const STEPS: { ask: string; use: string; example: string; width: number; t: Tint }[] = [
  { ask: 'ใช้ครั้งเดียวไหม', use: 'prompt', example: 'คิดหัวข้อบทความ 20 หัวข้อ', width: 32, t: 'leaf' },
  { ask: 'ทำซ้ำแบบเดิมบ่อยไหม', use: 'skill', example: 'สรุป meeting note รูปแบบเดิมทุกครั้ง', width: 46, t: 'leaf' },
  { ask: 'ต้องรันเครื่องมือในเครื่องไหม', use: 'CLI', example: 'รัน test ใน repo แล้วอธิบาย error', width: 62, t: 'sky' },
  { ask: 'ต้องเข้าถึงระบบภายนอกซ้ำ\u00A0ๆ ไหม', use: 'MCP', example: 'อ่าน issue จาก GitHub', width: 80, t: 'sky' },
  { ask: 'โปรแกรมต้องเรียก model เองไหม', use: 'API', example: 'เว็บที่ลูกค้าคุยกับ chatbot ได้', width: 100, t: 'sky' },
];

/** Five questions in order. The answer to each is a bar, longer the further it reaches. */
function StartSimple() {
  return (
    <LessonFigure
      title="ไล่ถามจากง่ายไปยาก ใช้เท่าที่งานต้องใช้"
      lead={<><Chip tint="leaf">ยังไม่ต้องต่ออะไร</Chip> <Chip tint="sky">เริ่มต่อกับของจริง</Chip> <T>แถบยิ่งยาว ความเสี่ยงกับต้นทุนยิ่งเพิ่ม</T></>}
      note="ความยาวของแถบวาดให้เห็นลำดับ ไม่ใช่ค่าที่วัดได้"
    >
      <div className="flex flex-col gap-1 text-ink">
        {STEPS.map((s, i) => (
          <div key={s.use}>
            {i > 0 && (
              <div className="flex items-center gap-1.5 py-1 text-[14px] leading-[1.5] text-fg-2">
                <ArrowDown aria-hidden size={22} strokeWidth={2.5} className="text-ink" />ถามต่อ
              </div>
            )}
            <div className="grid gap-x-6 gap-y-1.5 md:grid-cols-[240px_1fr] md:items-center">
              <div className="text-[16px] leading-[1.5] font-bold"><T>{s.ask}</T></div>
              <div>
                <div className="flex items-center justify-between gap-2 rounded-[10px] px-3 py-1.5" style={{ ...fill(s.t), width: `${s.width}%` }}>
                  <span className="text-[17px] leading-[1.5] font-extrabold">{s.use}</span>
                </div>
                <div className="mt-1 text-[14px] leading-[1.6] text-fg-2"><T>{s.example}</T></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </LessonFigure>
  );
}

export const CONNECTORS: Record<string, ReactElement> = {
  'connector-who-calls-whom': <WhoCallsWhom />,
  'connector-one-plug': <OnePlug />,
  'connector-start-simple': <StartSimple />,
};

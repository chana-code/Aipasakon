'use client';

import { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { YouTubeEmbed } from '@/components/video/YouTubeEmbed';
import type { LibraryRow } from '@/lib/content/video-library';
import { ExampleShot, ShotStage } from './ExampleShot';

/** How many more each press shows. */
const STEP = 12;

const toggle = (on: boolean) =>
  `cursor-pointer rounded-full px-4 py-2.5 text-[15px] leading-[1.5] font-medium transition-colors ${
    on ? 'bg-accent text-on-accent' : 'bg-card text-fg-2 hover:bg-sunk hover:text-fg'
  }`;
const action = 'inline-flex cursor-pointer items-center gap-1.5 py-2 text-[15px] leading-[1.5] font-semibold text-accent no-underline underline-offset-4 hover:underline';
const outside = { target: '_blank', rel: 'noopener noreferrer' } as const;

/** One tool: its example when there is one, what it makes, and the ways to see more. */
function Tool({ row, big = false }: { row: LibraryRow; big?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const alt = `ตัวอย่างคลิปจาก ${row.name}`;
  const upright = row.shot && row.shot.w < row.shot.h;

  return (
    <div className={big && row.shot ? 'grid gap-x-8 gap-y-3 md:grid-cols-2 md:items-center' : ''}>
      {playing && row.yt ? (
        <YouTubeEmbed id={row.yt} title={alt} kind={upright ? 'short' : 'film'} autoplay />
      ) : row.shot && (
        <div>
          {big ? <ExampleShot shot={row.shot} loop={row.loop} alt={alt} /> : <ShotStage shot={row.shot} alt={alt} />}
          <span className="mt-1.5 block text-[13px] leading-[1.5] text-fg-3">ภาพจาก {row.by}</span>
        </div>
      )}
      <div className={`min-w-0 ${row.shot && !big ? 'mt-2' : ''}`}>
        {row.page && <span className="block text-[14px] leading-[1.5] font-semibold text-accent">{row.starter ? 'เริ่มจากตัวนี้ มีวิธีใช้ภาษาไทย' : 'มีวิธีใช้ภาษาไทย'}</span>}
        <a
          href={row.page ?? `https://github.com/${row.id}`}
          {...(row.page ? {} : outside)}
          className={`block leading-[1.45] font-semibold break-words text-fg no-underline transition-colors hover:text-accent ${big ? 'text-[20px]' : 'text-[17px]'}`}
        >
          {row.name}
        </a>
        <p className="mt-0.5 text-[15px] leading-[1.65] text-fg-2">{row.th}</p>
        {(row.thai || row.key !== 'unknown' || row.other) && (
          <p className="mt-1 flex flex-wrap gap-x-3 text-[13px] leading-[1.6]">
            {row.thai && <span className="font-semibold text-accent">มีภาษาไทย</span>}
            {row.key === 'no' && <span className="font-semibold text-accent">ไม่ต้องใช้คีย์</span>}
            {row.key === 'mentions' && <span className="text-fg-2">อาจต้องใช้คีย์</span>}
            {row.other && <span className="text-fg-2">หน้าโปรเจกต์ไม่ได้พูดถึง Claude</span>}
          </p>
        )}
        <p className="mt-1 text-[13px] leading-[1.6] text-fg-3">{row.small}</p>
        {(row.watch || row.yt) && (
          <p className="flex flex-wrap gap-x-5">
            {row.yt && !playing && (
              <button type="button" onClick={() => setPlaying(true)} aria-label={`เล่นคลิปตัวอย่างของ ${row.name}`} className={action}>
                <Play size={14} fill="currentColor" aria-hidden />
                เล่นคลิปตรงนี้
              </button>
            )}
            {row.watch && (
              <a href={row.watch} {...outside} aria-label={`ดูตัวอย่างของ ${row.name} ที่หน้าเจ้าของ`} className={action}>
                ดูตัวอย่าง
                <ExternalLink size={14} aria-hidden />
              </a>
            )}
          </p>
        )}
      </div>
    </div>
  );
}

/** Every tool is in the HTML for search engines. The first ones show, and pictures load only when they come near the screen. */
function Shelf({ rows, className, item = '' }: { rows: LibraryRow[]; className: string; item?: string }) {
  const [limit, setLimit] = useState(STEP);
  const left = rows.length - limit;
  return (
    <>
      <ul data-pagefind-ignore className={`grid gap-x-8 md:grid-cols-2 lg:grid-cols-3 ${className}`}>
        {rows.map((r, i) => <li key={r.id} hidden={i >= limit} className={item}><Tool row={r} /></li>)}
      </ul>
      {left > 0 && (
        <button
          type="button"
          onClick={() => setLimit(n => n + STEP)}
          className="mt-7 w-full cursor-pointer rounded-full border border-accent px-5 py-3 text-[15px] leading-[1.5] font-semibold text-accent transition-colors hover:bg-accent hover:text-on-accent md:w-auto md:px-8"
        >
          ดูอีก {Math.min(STEP, left)} ตัว จากที่เหลือ {left}
        </button>
      )}
    </>
  );
}

/** One kind of clip: where to start, then the tools with a picture, then those without one as plain text. */
export function VideoLibrary({ rows, thaiFilter = true }: { rows: LibraryRow[]; thaiFilter?: boolean }) {
  const [thai, setThai] = useState(false);
  const [free, setFree] = useState(false);

  const shown = rows.filter(r => (!thai || r.thai) && (!free || r.key === 'no'));
  const starters = shown.filter(r => r.starter);
  const pictured = shown.filter(r => !r.starter && r.shot);
  const plain = shown.filter(r => !r.starter && !r.shot);
  const thaiCount = rows.filter(r => r.thai).length;
  const freeCount = rows.filter(r => r.key === 'no').length;
  // A new choice starts each shelf from the top again.
  const view = `${thai}${free}`;

  return (
    <div>
      <div className="flex flex-wrap gap-2.5">
        {thaiFilter && thaiCount > 0 && (
          <button type="button" aria-pressed={thai} onClick={() => setThai(v => !v)} className={toggle(thai)}>มีภาษาไทย {thaiCount}</button>
        )}
        {freeCount > 0 && (
          <button type="button" aria-pressed={free} onClick={() => setFree(v => !v)} className={toggle(free)}>ไม่ต้องใช้คีย์ {freeCount}</button>
        )}
      </div>
      <p aria-live="polite" className="mt-3 text-[14px] leading-[1.6] text-fg-3 tabular-nums">
        {shown.length === 0 ? 'ไม่มีตัวที่ตรงกับทั้งสองข้อ ลองปิดข้อหนึ่ง' : `${shown.length} ตัว มีภาพตัวอย่าง ${shown.filter(r => r.shot).length} ตัว`}
      </p>

      {starters.length > 0 && (
        <ul data-pagefind-ignore className="mt-5 grid gap-5">
          {starters.map(r => <li key={r.id} className="rounded-[20px] bg-card p-4 md:p-5 [&_.bg-card]:bg-sunk"><Tool row={r} big /></li>)}
        </ul>
      )}
      {pictured.length > 0 && (
        <section className="mt-10">
          <h2 className="text-[19px] leading-[1.4] font-bold text-fg md:text-[21px]">มีภาพตัวอย่าง</h2>
          <Shelf key={view} rows={pictured} className="mt-5 gap-y-8" />
        </section>
      )}
      {plain.length > 0 && (
        <section className="mt-12">
          <h2 className="text-[19px] leading-[1.4] font-bold text-fg md:text-[21px]">{pictured.length > 0 ? 'ไม่มีภาพในหน้านี้' : 'ตัวอื่นในแนวนี้'}</h2>
          <Shelf key={view} rows={plain} className="mt-2" item="border-b border-line py-4" />
        </section>
      )}
    </div>
  );
}

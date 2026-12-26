import type { ReactNode } from 'react';
import { Phrases } from '../LessonFigure';
import { tint as color, type Tint } from '../visual-data';

/** Drawing pieces shared by the pictures of lessons 5.1 to 5.10, so a browser, a computer and a file look the same in all of them. */

/** The one button the whole level follows, from an idea to the live site. */
export function SaveButton({ tint = 'sky', className = '' }: { tint?: Tint; className?: string }) {
  return <span className={`inline-block rounded-[8px] px-3 py-1 text-[14px] leading-[1.5] font-semibold whitespace-nowrap text-ink ${className}`} style={{ background: color(tint) }}>บันทึก</span>;
}

/** A browser window, in outline: an address and what the page shows. */
export function Browser({ address, children, className = '' }: { address?: string; children?: ReactNode; className?: string }) {
  return (
    <div className={`flex min-w-0 flex-col overflow-hidden rounded-[10px] border-2 border-ink bg-card text-ink ${className}`}>
      <div className="flex items-center gap-2 border-b-2 border-ink px-2 py-1">
        <span aria-hidden className="flex shrink-0 gap-[3px]">{[0, 1, 2].map(i => <span key={i} className="h-[6px] w-[6px] rounded-full bg-[var(--ink)]" />)}</span>
        {address ? <span className="min-w-0 font-mono text-[13px] leading-[1.5] break-all">{address}</span> : <span aria-hidden className="h-[10px]" />}
      </div>
      <div className="min-w-0 flex-1 p-3">{children}</div>
    </div>
  );
}

/** Grey lines standing for text nobody needs to read. */
export function Lines({ widths, className = '' }: { widths: number[]; className?: string }) {
  return (
    <span aria-hidden className={`flex flex-col gap-[7px] ${className}`}>
      {widths.map((w, i) => <span key={i} className="h-[6px] rounded-full bg-line" style={{ width: `${w}%` }} />)}
    </span>
  );
}

/** Where things live: an outlined area with its name on top. Your computer, GitHub, the web host. */
export function Place({ name, sub, tint, children, className = '' }: { name: string; sub?: string; tint?: Tint; children?: ReactNode; className?: string }) {
  return (
    <div className={`flex min-w-0 flex-col rounded-[16px] border-2 border-ink p-3.5 text-ink md:p-4 ${className}`} style={tint ? { background: color(tint) } : undefined}>
      <div className="mb-2.5">
        <div className="text-[17px] leading-[1.5] font-bold"><Phrases text={name} /></div>
        {sub && <div className="text-[14px] leading-[1.55]"><Phrases text={sub} /></div>}
      </div>
      {children}
    </div>
  );
}

/** Step number on a disc. The color says who does the step. */
export function Dot({ n, tint, className = '' }: { n: ReactNode; tint: Tint; className?: string }) {
  return (
    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-ink text-[17px] leading-none font-extrabold text-ink tabular-nums ${className}`} style={{ background: color(tint) }}>{n}</span>
  );
}

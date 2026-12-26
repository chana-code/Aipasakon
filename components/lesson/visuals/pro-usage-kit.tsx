import type { CSSProperties, ReactNode } from 'react';
import { Phrases } from '../LessonFigure';
import { tint, type Tint } from '../visual-data';

/** Small shapes shared by the level 3 pictures. Everything else comes from ../parts. */

export const T = ({ children }: { children: string }) => <Phrases text={children} />;

/** Terminal text and file names inside a sentence. Not a <code>, which the lesson page styles for dark. */
export const Mono = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <span className={`font-mono text-[0.94em] ${className}`}>{children}</span>
);

/** Unnamed things: old chat, pages nobody needs. */
export const PLAIN = 'var(--line-2)';
export const fill = (t?: Tint): CSSProperties => ({ background: t ? tint(t) : PLAIN });

/** What a sheet or block is worth saying: a color, or 'gone' for something that should be there and is not. */
export type Mark = Tint | 'plain' | 'gone';

/** A row of sheets seen from the side, one per item, so length can be compared between rows. */
export function Sheets({ marks, className = 'h-11 w-[11px]' }: { marks: Mark[]; className?: string }) {
  return (
    <div aria-hidden className="flex flex-wrap gap-1">
      {marks.map((m, i) => (
        <span
          key={i}
          className={`rounded-[3px] ${className} ${m === 'gone' ? 'border-2 border-dashed border-ink' : ''}`}
          style={m === 'gone' ? undefined : fill(m === 'plain' ? undefined : m)}
        />
      ))}
    </div>
  );
}

/** Lines of writing too small to read. Widths repeat so it looks like text, not a pattern. */
const WIDTHS = [92, 78, 96, 64, 88, 72, 94, 58, 84];
export function Scribble({ lines, from = 0, className = '' }: { lines: number; from?: number; className?: string }) {
  return (
    <div aria-hidden className={`flex flex-col gap-[5px] ${className}`}>
      {Array.from({ length: lines }, (_, i) => (
        <span key={i} className="h-[3px] rounded-full bg-ink opacity-25" style={{ width: `${WIDTHS[(i + from) % WIDTHS.length]}%` }} />
      ))}
    </div>
  );
}

export const times = <V,>(n: number, value: V): V[] => Array.from({ length: n }, () => value);

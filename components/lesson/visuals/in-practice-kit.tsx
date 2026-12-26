import type { ReactNode } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react';
import { tint, type Tint } from '../visual-data';

/** Small pieces shared by the level 4 pictures. */

/** A strip of terminal: ink with paper type, the way the lessons describe it. */
export function Term({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`min-w-0 rounded-[10px] px-3 py-2.5 font-mono text-[15px] leading-[1.6] ${className}`} style={{ background: 'var(--ink)', color: 'var(--poster-paper)' }}>
      {children}
    </div>
  );
}

/** The blinking block that waits for typing. */
export const Cursor = () => <span aria-hidden className="ml-1 inline-block h-[15px] w-[8px] translate-y-[2px]" style={{ background: 'var(--poster-paper)' }} />;

/** Part of a line of code or a sentence, picked out by color. */
export function Mark({ tint: color, children }: { tint: Tint; children: ReactNode }) {
  return <span className="box-decoration-clone rounded-[4px] px-1 py-px font-semibold text-ink" style={{ background: tint(color) }}>{children}</span>;
}

const ARROWS = { down: ArrowDown, up: ArrowUp, left: ArrowLeft, right: ArrowRight };
export function Arrow({ to, size = 28, className = '' }: { to: keyof typeof ARROWS; size?: number; className?: string }) {
  const Icon = ARROWS[to];
  return <Icon aria-hidden size={size} strokeWidth={2.5} className={`shrink-0 text-ink ${className}`} />;
}

/** Text that may break only at a space or at "|", which never shows itself. "~" is a space that must not break. */
export function Soft({ text }: { text: string }) {
  return text.split(/([ |])/).map((piece, i) => {
    if (piece === '|') return null;
    if (piece === ' ') return ' ';
    return <span key={i} className="inline-block">{piece.replaceAll('~', '\u00A0')}</span>;
  });
}

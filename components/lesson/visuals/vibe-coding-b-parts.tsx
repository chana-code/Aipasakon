import type { ReactNode } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Check, X } from 'lucide-react';
import { Phrases } from '../LessonFigure';
import { tint, type Tint } from '../visual-data';

/**
 * Small pieces shared by the pictures of vibe-coding 11 to 19. Colors keep one meaning in all nine lessons:
 * coral = broken or at risk, leaf = still fine, sun = what you do, sky = what the AI does.
 */

/** A file as lines of code nobody has to read. Lines listed in `marked` are the ones that matter. */
export function CodeSheet({ lines, marked = [], color = 'coral', className = '' }: { lines: number[]; marked?: number[]; color?: Tint; className?: string }) {
  return (
    <div aria-hidden className={`flex flex-col gap-[4px] rounded-[6px] bg-card px-1.5 py-2 ${className}`}>
      {lines.map((w, i) => (
        <span key={i} className="block h-[6px] rounded-[2px]" style={{ width: `${w}%`, background: marked.includes(i) ? tint(color) : 'var(--line-2)' }} />
      ))}
    </div>
  );
}

/** Pass or fail as a mark and a word, so it never rests on color alone. */
export function Verdict({ ok, children, className = '' }: { ok: boolean; children: ReactNode; className?: string }) {
  const Icon = ok ? Check : X;
  return (
    <div className={`flex items-start gap-1.5 text-[15px] leading-[1.6] font-semibold text-ink ${className}`}>
      <Icon aria-hidden size={18} strokeWidth={3} className="mt-[3px] shrink-0" />
      <span>{typeof children === 'string' ? <Phrases text={children} /> : children}</span>
    </div>
  );
}

const heads = { up: ArrowUp, down: ArrowDown, left: ArrowLeft, right: ArrowRight };

/** An arrow the same weight as the ones in Flow. */
export function Arrow({ to, size = 28, className = '' }: { to: keyof typeof heads; size?: number; className?: string }) {
  const Icon = heads[to];
  return <Icon aria-hidden size={size} strokeWidth={2.5} className={`shrink-0 text-ink ${className}`} />;
}

/** Text that may only break where it says `|`, with no space shown there. For long Thai words in narrow columns. */
export function Tight({ text }: { text: string }) {
  return text.split('|').map((piece, i) => <span key={i} className="inline-block">{piece}</span>);
}

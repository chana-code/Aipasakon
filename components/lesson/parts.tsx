import { Children, Fragment, type ReactNode } from 'react';
import { ArrowDown, ArrowRight, RotateCcw } from 'lucide-react';
import { artSrc } from '@/lib/content/cover';
import { Phrases } from './LessonFigure';
import { tint as color, type Tint } from './visual-data';

/** Building blocks for lesson pictures. Compose these inside <LessonFigure>; see DESIGN.md, "Lesson pictures". */

const Text = ({ children }: { children: ReactNode }) => (typeof children === 'string' ? <Phrases text={children} /> : children);

/** A flat field of poster color. One field = one idea, so two or three in a picture, not six. */
export function Tile({ tint, eyebrow, title, children, className = '' }: { tint: Tint; eyebrow?: string; title?: string; children?: ReactNode; className?: string }) {
  return (
    <div className={`flex min-w-0 flex-col rounded-[16px] p-4 text-ink md:p-5 ${className}`} style={{ background: color(tint) }}>
      {eyebrow && <div className="text-[14px] leading-[1.5]"><Text>{eyebrow}</Text></div>}
      {title && <div className="text-[20px] leading-[1.45] font-extrabold"><Text>{title}</Text></div>}
      {children && <div className={`min-w-0 text-[15px] leading-[1.65] ${eyebrow || title ? 'mt-2.5' : ''}`}>{children}</div>}
    </div>
  );
}

/** A white slip of paper: something typed, written or shown on a screen. `code` for terminal text and file names. */
export function Slip({ label, code = false, children, className = '' }: { label?: string; code?: boolean; children: ReactNode; className?: string }) {
  return (
    <div className={`min-w-0 rounded-[10px] bg-card px-3.5 py-2.5 text-ink ${className}`}>
      {label && <div className="text-[13px] leading-[1.5] text-fg-3">{label}</div>}
      <div className={code ? 'font-mono text-[14px] leading-[1.7] break-words whitespace-pre-wrap' : 'text-[15px] leading-[1.7]'}>{children}</div>
    </div>
  );
}

/** A solid ink block for the end of a flow or the one line that matters most. */
export function Ink({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-[14px] px-4 py-3 text-[17px] leading-[1.5] font-bold ${className}`} style={{ background: 'var(--ink)', color: 'var(--poster-paper)' }}>
      <Text>{children}</Text>
    </div>
  );
}

/** One of the site's cut-outs, by name: an object from public/art/photo, or our own Ong and sprout drawings. */
export function Art({ name, className = 'h-[104px] w-[104px]' }: { name: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={artSrc(name)} alt="" loading="lazy" className={`shrink-0 object-contain ${className}`} />;
}

/** A word or short label on color. Same color = same meaning, everywhere in one picture. */
export function Chip({ tint, children }: { tint: Tint; children: ReactNode }) {
  return <span className="box-decoration-clone rounded-[6px] px-1.5 py-0.5 font-semibold text-ink" style={{ background: color(tint) }}>{children}</span>;
}

/** Supporting line under a part. */
export function Note({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`text-[15px] leading-[1.65] text-fg-2 ${className}`}><Text>{children}</Text></div>;
}

/** A big ordinal with the step's name, and its content below. */
export function Step({ n, name, children }: { n: number | string; name: string; children?: ReactNode }) {
  return (
    <div className="min-w-0 text-ink">
      <div className="flex items-center gap-2.5">
        <span className="text-[30px] leading-[1.1] font-extrabold tabular-nums md:text-[34px]">{n}</span>
        <span className="text-[17px] leading-[1.5] font-bold"><Text>{name}</Text></span>
      </div>
      {children && <div className="mt-2">{children}</div>}
    </div>
  );
}

const arrow = { 'aria-hidden': true, size: 28, strokeWidth: 2.5 } as const;

/** Things in order with arrows between them: down on a phone, across on a wide screen. Two or three across at most. */
export function Flow({ children, across = true }: { children: ReactNode; across?: boolean }) {
  const items = Children.toArray(children);
  return (
    <div className={`flex flex-col items-stretch gap-1.5 ${across ? 'md:flex-row md:items-center md:gap-2.5' : ''}`}>
      {items.map((item, i) => (
        <Fragment key={i}>
          {i > 0 && (
            <>
              <ArrowDown {...arrow} className={`mx-auto shrink-0 text-ink ${across ? 'md:hidden' : ''}`} />
              {across && <ArrowRight {...arrow} className="hidden shrink-0 text-ink md:block" />}
            </>
          )}
          <div className={`min-w-0 ${across ? 'md:flex-1 md:self-stretch md:[&>*]:h-full' : ''}`}>{item}</div>
        </Fragment>
      ))}
    </div>
  );
}

/** Closes a cycle: goes under the last step and says where it returns to. */
export function Again({ children }: { children: string }) {
  return (
    <div className="flex items-center gap-2.5 rounded-[10px] px-3.5 py-2.5 text-[16px] leading-[1.6] font-semibold text-ink" style={{ background: color('sun') }}>
      <RotateCcw aria-hidden size={20} strokeWidth={2.5} className="shrink-0" />
      <span><Phrases text={children} /></span>
    </div>
  );
}

/** Two sides of one comparison: side by side on a wide screen, stacked on a phone. */
export function Split({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`grid items-stretch gap-4 md:grid-cols-2 md:gap-5 ${className}`}>{children}</div>;
}

export type BarRow = { label: string; value: number; shown?: string; tint?: Tint };

/** Lengths drawn to scale. `shown` is the figure as the lesson writes it; leave it out when only the proportion matters. */
export function Bars({ rows, max, labelWidth = 84 }: { rows: BarRow[]; max?: number; labelWidth?: number }) {
  const top = max ?? Math.max(...rows.map(r => r.value));
  return (
    <ul className="flex flex-col gap-2">
      {rows.map(r => (
        <li key={r.label} className="grid items-center gap-2.5 text-[15px] leading-[1.4] text-ink" style={{ gridTemplateColumns: `${labelWidth}px 1fr` }}>
          <span><Phrases text={r.label} /></span>
          <span className="flex min-w-0 items-center gap-2">
            <span className="h-6 min-w-[4px] rounded-[4px]" style={{ width: `${(r.value / top) * 72}%`, background: color(r.tint ?? 'teal') }} />
            {r.shown && <span className="shrink-0 text-[14px] font-semibold tabular-nums">{r.shown}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Ink rule between two parts of one picture. */
export const Rule = () => <div className="my-5 border-t-2 border-ink md:my-6" />;

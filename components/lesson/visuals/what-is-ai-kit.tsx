import { Fragment } from 'react';
import { ArrowDown } from 'lucide-react';

/** Like Phrases, and `|` marks a place where a line may break without showing a space. */
export function Soft({ text }: { text: string }) {
  return text.split(' ').map((phrase, i) => (
    <Fragment key={i}>{i > 0 && ' '}{phrase.split('|').map((part, j) => <span key={j} className="inline-block">{part}</span>)}</Fragment>
  ));
}

export const Down = ({ className = '' }: { className?: string }) => (
  <ArrowDown aria-hidden size={28} strokeWidth={2.5} className={`mx-auto shrink-0 text-ink ${className}`} />
);

/** For strokes in a drawing that is stretched to fit: the line keeps its weight. */
export const inkLine = { fill: 'none', stroke: 'var(--ink)', strokeWidth: 2.5, vectorEffect: 'non-scaling-stroke' } as const;

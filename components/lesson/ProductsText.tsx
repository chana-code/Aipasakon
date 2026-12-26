import { Fragment } from 'react';
import { Phrases } from './LessonFigure';

/** Like Phrases, but `|` marks a place to break where Thai is written without a space. */
export function Cut({ text }: { text: string }) {
  return text.split('|').map((part, i) => (
    <Fragment key={i}>{part.includes(' ') ? <Phrases text={part} /> : <span className="inline-block">{part}</span>}</Fragment>
  ));
}

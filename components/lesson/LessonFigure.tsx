import { Fragment, type ReactNode } from 'react';

/** Thai has no spaces between words, so browsers guess where to break. Breaking at the author's own spaces reads better. */
export function Phrases({ text }: { text: string }) {
  return text.split(' ').map((phrase, i) => (
    <Fragment key={i}>{i > 0 && ' '}<span className="inline-block">{phrase}</span></Fragment>
  ));
}

/**
 * The sheet every lesson picture is drawn on: flat paper, ink type, the takeaway as its title.
 * The words inside are real text, so they scale, wrap and can be read aloud. No headings in here,
 * or the picture would show up in the contents list.
 */
export function LessonFigure({ title, lead, note, children }: { title: string; lead?: ReactNode; note?: ReactNode; children: ReactNode }) {
  return (
    <figure
      className="lesson-figure on-paper rounded-[20px] px-4 py-6 min-[430px]:px-5 md:px-8 md:py-8"
      style={{ background: 'var(--poster-paper)' }}
    >
      <figcaption className="mb-5 md:mb-6">
        <span className="block text-[21px] leading-[1.4] font-bold text-ink md:text-[25px]"><Phrases text={title} /></span>
        {lead && <span className="mt-1.5 block text-[15px] leading-[1.7] text-fg-2 md:text-[16px]">{lead}</span>}
      </figcaption>
      {children}
      {note && <div className="mt-5 text-[13px] leading-[1.65] text-fg-3 md:mt-6">{note}</div>}
    </figure>
  );
}

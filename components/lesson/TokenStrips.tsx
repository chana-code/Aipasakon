import { LessonFigure } from './LessonFigure';
import { tint, type TokenRow } from './visual-data';

/** A Thai vowel or tone mark that lost its consonant. After a no-break space the font draws a dotted circle in its place. */
const isLoose = (piece: string) => /^[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/.test(piece);

/** Sentences cut into the pieces a model really receives, one block per token with its number under it. */
export function TokenStrips({ title, lead, note, rows }: { title: string; lead?: string; note?: string; rows: TokenRow[] }) {
  return (
    <LessonFigure title={title} lead={lead} note={note}>
      <div className="flex flex-col gap-7">
        {rows.map(row => {
          const total = row.words.reduce((n, w) => n + w.pieces.length, 0);
          return (
            <div key={row.language}>
              <div className="mb-3 flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-[13px] leading-[1.5] text-fg-3">{row.language}</div>
                  <div className="text-[17px] leading-[1.5] font-semibold text-ink md:text-[19px]">{row.sentence}</div>
                </div>
                <div className="shrink-0 text-[15px] leading-[1.3] text-ink">
                  <span className="text-[30px] font-extrabold tabular-nums md:text-[36px]">{total}</span> ชิ้น
                </div>
              </div>
              <div aria-hidden className="flex flex-wrap gap-x-2.5 gap-y-2">
                {row.words.map((w, i) => (
                  <div key={i} className="flex flex-wrap gap-[3px]">
                    {w.pieces.map((p, j) => (
                      <span key={j} className="flex min-w-[46px] flex-col items-center rounded-[6px] px-1.5 pt-1 pb-0.5 text-ink" style={{ background: tint(w.tint) }}>
                        <span className={`text-[18px] leading-[1.6] font-semibold ${isLoose(p.text) ? '-ml-[0.55em]' : ''}`}>{isLoose(p.text) && '\u00A0'}{p.text}</span>
                        <span className="text-[13px] leading-[1.5] tabular-nums">{p.id}</span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </LessonFigure>
  );
}

import type { CSSProperties } from 'react';

/**
 * Thai text for next/og.
 *
 * The renderer behind next/og ignores a font's mark-positioning tables, so a tone mark
 * lands on top of the vowel below it (ทิ้ง, น้ำ) and long Thai runs never wrap, because
 * Thai puts no spaces between words. Here words are found with Intl.Segmenter and each
 * becomes a flex item, and stacked tone marks are drawn separately, one storey higher.
 */
const LIFT = 0.25; // em, distance between the vowel storey and the tone storey in Prompt

// base + upper vowel + tone, or base + tone + sara am (whose circle sits on the vowel storey)
const STACK = /([\u0E01-\u0E2E])(?:([\u0E31\u0E34-\u0E37\u0E47\u0E4D])([\u0E48-\u0E4C])|([\u0E48-\u0E4B])(?=\u0E33))/g;

export type ThaiPart = { text: string; tone?: string };

export function splitThaiMarks(word: string): ThaiPart[] {
  const parts: ThaiPart[] = [];
  let last = 0;
  for (const m of word.matchAll(STACK)) {
    if (m.index > last) parts.push({ text: word.slice(last, m.index) });
    parts.push({ text: m[1]! + (m[2] ?? ''), tone: m[3] ?? m[4] });
    last = m.index + m[0].length;
  }
  if (last < word.length) parts.push({ text: word.slice(last) });
  return parts;
}

const segmenter = new Intl.Segmenter('th', { granularity: 'word' });

export function ThaiOgText({ text, style, nowrap = false }: { text: string; style?: CSSProperties; nowrap?: boolean }) {
  const words = nowrap
    ? text.split(/(\s+)/).filter(Boolean)
    : [...segmenter.segment(text)].map(s => s.segment);
  return (
    <div style={{ display: 'flex', flexWrap: nowrap ? 'nowrap' : 'wrap', ...style }}>
      {words.map((word, i) =>
        /^\s+$/.test(word) ? (
          <div key={i} style={{ width: '0.28em' }} />
        ) : (
          <div key={i} style={{ display: 'flex', whiteSpace: 'nowrap' }}>
            {splitThaiMarks(word).map((p, j) => (
              <div key={j} style={{ display: 'flex', position: 'relative' }}>
                {p.text}
                {/* A mark alone has no width and is skipped, so it rides on a no-break space. */}
                {p.tone ? <div style={{ position: 'absolute', right: 0, top: `-${LIFT}em` }}>{`\u00A0${p.tone}`}</div> : null}
              </div>
            ))}
          </div>
        ),
      )}
    </div>
  );
}

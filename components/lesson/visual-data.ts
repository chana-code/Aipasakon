/** What the lesson pictures say. Words and examples come from the lesson itself; the layout lives in the components. */

/** Flat colors from the poster palette. Always under ink text. */
export type Tint = 'teal' | 'sun' | 'coral' | 'sky' | 'leaf' | 'blush';
export const tint = (name: Tint) => `var(--poster-${name})`;

export type TokenPiece = { text: string; id: number };
/** One word of the sentence. Words that mean the same thing share a tint across languages. */
export type TokenWord = { tint: Tint; pieces: TokenPiece[] };
export type TokenRow = { language: string; sentence: string; words: TokenWord[] };

const word = (color: Tint, ...pieces: [string, number][]): TokenWord => ({
  tint: color,
  pieces: pieces.map(([text, id]) => ({ text, id })),
});

/**
 * Real output, not an illustration: js-tiktoken, encoding o200k_base (GPT-4o), run 2026-12-27.
 * To redo it: getEncoding('o200k_base').encode(sentence), then decode each id on its own.
 */
export const NOODLE_TOKENS: TokenRow[] = [
  {
    language: 'ภาษาไทย',
    sentence: 'ฉันอยากกินก๋วยเตี๋ยวเรือ',
    words: [
      word('sky', ['ฉ', 97797], ['ัน', 6560]),
      word('sun', ['อย', 29105], ['าก', 11545]),
      word('leaf', ['กิน', 147106]),
      word('coral', ['ก', 3015], ['๋', 109020], ['วย', 21999], ['เต', 20596], ['ี', 2293], ['๋', 109020], ['ย', 3718], ['ว', 3788]),
      word('blush', ['เร', 34189], ['ือ', 13935]),
    ],
  },
  {
    language: 'ภาษาอังกฤษ',
    sentence: 'I want to eat boat noodles',
    words: [
      word('sky', ['I', 40]),
      word('sun', ['want', 1682], ['to', 316]),
      word('leaf', ['eat', 11237]),
      word('blush', ['boat', 19736]),
      word('coral', ['noodles', 90723]),
    ],
  },
];

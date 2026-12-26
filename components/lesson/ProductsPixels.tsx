import { tint } from './visual-data';

/** Little drawings made of flat squares, so a picture can be shown half made. One letter is one square. */
export type Sprite = readonly string[];

const PAINT: Record<string, string> = {
  '.': tint('sky'), o: tint('coral'), k: 'var(--ink)', w: 'var(--bg-card)', p: tint('blush'), b: tint('sun'), g: tint('leaf'),
};

export const CAT_HAT: Sprite = [
  '.....kkkk.....',
  '.o...kkkk...o.',
  '.oo..bbbb..oo.',
  '.oookkkkkkooo.',
  '.oooooooooooo.',
  '.oooooooooooo.',
  '.ookkooookkoo.',
  '.ookkooookkoo.',
  '.oooooppooooo.',
  '.ooowwwwwwooo.',
  '.ooowwkkwwooo.',
  '..oowwwwwwoo..',
  '...oooooooo...',
  '..............',
];

export const CAT_GLASSES: Sprite = [
  '..............',
  '.o..........o.',
  '.oo........oo.',
  '.oooooooooooo.',
  '.oooooooooooo.',
  '.kkkkkookkkkk.',
  '.kwwwkkkkwwwk.',
  '.kwkwkookwkwk.',
  '.kkkkkookkkkk.',
  '.oooooppooooo.',
  '.ooowwwwwwooo.',
  '..oowwkkwwoo..',
  '...oooooooo...',
  '..............',
];

const CAT_WALK = [
  ['.o.......o.o.', '.o.......ooo.', '.o.......oko.', '.oo......ooop', '..oooooooooo.', '..ooooooooo..', '..ooooooooo..', '..o.o...o.o..', '..o.o...o.o..'],
  ['.o.......o.o.', '.o.......ooo.', '.o.......oko.', '.oo......ooop', '..oooooooooo.', '..ooooooooo..', '..ooooooooo..', '..o..o.o..o..', '.o...o.o...o.'],
] as const;
const DOG: Sprite = ['.........ooo..', 'o.......kokoo.', 'o.......kooook', 'oo......kooo..', '.oooooooooo...', '.ooooooooo....', '.ooooooooo....', '.o.o...o.o....', '.o.o...o.o....'];

const WIDE = 20, TALL = 14, FLOOR = 12;
/** Puts a walker on a 20 by 14 frame with a floor, `x` squares from the left. */
function scene(body: Sprite, x: number, fur = 'o', back = false): Sprite {
  const rows = Array.from({ length: TALL }, (_, y) => Array.from({ length: WIDE }, (): string => (y >= FLOOR ? 'g' : '.')));
  body.forEach((line, j) => {
    const cells = back ? [...line].reverse() : [...line];
    cells.forEach((c, i) => { const row = rows[FLOOR - body.length + j]!; if (c !== '.' && x + i >= 0 && x + i < WIDE) row[x + i] = c === 'o' ? fur : c; });
  });
  return rows.map(r => r.join(''));
}
export const SAME_CAT = [scene(CAT_WALK[0], 0), scene(CAT_WALK[1], 2), scene(CAT_WALK[0], 5), scene(CAT_WALK[1], 7)];
export const NOT_THE_SAME = [scene(CAT_WALK[0], 0), scene(CAT_WALK[1], 2, 'w'), scene(CAT_WALK[0], 4, 'o', true), scene(DOG, 5)];

/** A fixed scatter, so the server and the browser draw the same snow. */
const scatter = (x: number, y: number) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };

/** `snow` replaces that share of the squares with static. `upTo` draws only the first share of blocks, in reading order. */
export function Pixels({ art, snow = 0, upTo = 1, block = 2, className = '' }: { art: Sprite; snow?: number; upTo?: number; block?: number; className?: string }) {
  const w = art[0]!.length, h = art.length, across = Math.ceil(w / block), drawn = Math.round(across * Math.ceil(h / block) * upTo);
  const color = (x: number, y: number) => {
    if (Math.floor(y / block) * across + Math.floor(x / block) >= drawn) return 'w';
    if (scatter(x + 1, y + 1) < snow) return scatter(y + 40, x + 7) < 0.5 ? 'k' : 'w';
    return art[y]![x]!;
  };
  // One path per color, one run per stretch of equal squares: a few hundred bytes instead of a tag per square.
  const paths: Record<string, string> = {};
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w;) {
      const c = color(x, y);
      let n = 1;
      while (x + n < w && color(x + n, y) === c) n++;
      paths[c] = `${paths[c] ?? ''}M${x} ${y}h${n}v1h-${n}z`;
      x += n;
    }
  }
  return <svg aria-hidden viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges" className={`block w-full bg-card ${className}`}>{Object.entries(paths).map(([c, d]) => <path key={c} d={d} fill={PAINT[c]} />)}</svg>;
}

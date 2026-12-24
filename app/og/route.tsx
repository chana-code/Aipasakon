import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { isArt, isDrawing, lineWidthEm } from '@/lib/content/cover';
import { SITE } from '@/lib/seo/site';
import { ThaiOgText } from '@/lib/seo/thai-og-text';

export const runtime = 'nodejs';

/**
 * Dynamic Open Graph / Twitter card image.
 *
 *   /og?title=...&tag=...&kicker=...&color=sun
 *   /og?title=line%0Aline&art=piggy-bank  news cover: short lines beside a picture
 *
 * Renders a branded 1200x630 card: a flat poster color with ink type, matching
 * the covers on the site. `color` picks the field (see COVER_COLORS). Thai glyphs require a Thai-capable font, so
 * we fetch the brand font (Prompt) from Google Fonts, subsetted to exactly the
 * characters on the card (the documented next/og pattern). If the fetch fails
 * we still return a card using the default font rather than erroring.
 */

const WIDTH = 1200;
const HEIGHT = 630;
const INK = '#00143C';
/** Same values as --poster-* in styles/colors_and_type.css (next/og cannot read CSS variables). */
const FIELDS: Record<string, string> = {
  teal: '#2FD6C9', sun: '#FFCF4A', coral: '#FF8466', sky: '#86BCFF',
  leaf: '#95DE8C', blush: '#FFB6C8', paper: '#F4EEE0',
};

async function loadFont(text: string, weight: 500 | 700): Promise<ArrayBuffer | null> {
  try {
    const url = `https://fonts.googleapis.com/css2?family=Prompt:wght@${weight}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(url)).text();
    const match = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
    const fontUrl = match?.[1];
    if (!fontUrl) return null;
    const res = await fetch(fontUrl);
    if (res.status !== 200) return null;
    return await res.arrayBuffer();
  } catch {
    return null;
  }
}

/** The picture as a data URI. A missing file only costs the picture, never the card. */
async function loadArt(name: string | null): Promise<string | null> {
  if (!name || !isArt(name)) return null;
  try {
    const png = await readFile(path.join(process.cwd(), 'public/art/og', `${name}.png`));
    return `data:image/png;base64,${png.toString('base64')}`;
  } catch {
    return null;
  }
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const title = (searchParams.get('title') || SITE.tagline).slice(0, 120);
  const tag = (searchParams.get('tag') || '').slice(0, 40);
  const field = FIELDS[searchParams.get('color') ?? 'teal'] ?? FIELDS.teal;
  const kicker = (searchParams.get('kicker') || SITE.name).slice(0, 40);

  const lines = title.split('\n');
  const art = await loadArt(searchParams.get('art'));

  // Subset the font to every glyph we'll actually draw.
  const glyphs = `${title}${tag}${kicker}aipasakon.com\u00A0`;
  const [medium, bold] = await Promise.all([loadFont(glyphs, 500), loadFont(glyphs, 700)]);

  const fonts = [
    medium && { name: 'Prompt', data: medium, weight: 500 as const, style: 'normal' as const },
    bold && { name: 'Prompt', data: bold, weight: 700 as const, style: 'normal' as const },
  ].filter(Boolean) as { name: string; data: ArrayBuffer; weight: 500 | 700; style: 'normal' }[];

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: field,
          color: INK,
          padding: '64px 72px 60px',
          fontFamily: fonts.length ? 'Prompt' : 'sans-serif',
          fontWeight: 700,
          position: 'relative',
        }}
      >
        {art ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={art} alt="" width={470} height={470} style={isDrawing(searchParams.get('art')!)
            ? { position: 'absolute', right: 20, bottom: 0, objectFit: 'contain', objectPosition: 'right bottom' }
            : { position: 'absolute', right: 30, top: 80, objectFit: 'contain' }} />
        ) : null}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, fontSize: 32 }}>
          <ThaiOgText text={kicker} nowrap />
          {tag && tag !== kicker ? (
            <div style={{ display: 'flex', fontSize: 28, fontWeight: 500, color: '#fff', background: INK, padding: '6px 22px 8px', borderRadius: 999 }}>
              <ThaiOgText text={tag} nowrap />
            </div>
          ) : null}
        </div>

        {searchParams.has('art') ? (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {lines.map(line => (
              <ThaiOgText key={line} text={line} nowrap style={{ lineHeight: 1.34, fontSize: Math.min(150, 620 / lineWidthEm(line)) }} />
            ))}
          </div>
        ) : (
          <ThaiOgText text={title} style={{ fontSize: title.length > 80 ? 54 : title.length > 45 ? 62 : 84, lineHeight: 1.36 }} />
        )}

        <div style={{ display: 'flex', fontSize: 28, fontWeight: 500 }}>aipasakon.com</div>
      </div>
    ),
    { width: WIDTH, height: HEIGHT, fonts: fonts.length ? fonts : undefined },
  );
}

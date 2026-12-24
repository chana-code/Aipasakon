/**
 * Adds a picture to the news cover library: cuts the subject out of a photo, recolors it to
 * ink and white, writes both files and the credit. Needs a Mac (see cut-subject.swift).
 *
 *   npm run art:add -- <name> <photo> --source <Commons page> --by "<maker>" --license "CC BY 4.0" \
 *     --license-url <url> --title "<title>" [--topics tools,agent] [--words "กล้อง,ภาพ"] [--light 1.2]
 *
 * --cut       the photo is already cut out (a PNG with a clear background)
 * --light n   above 1 darkens the middle tones, below 1 lightens them
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { parseArgs } from 'node:util';
import sharp from 'sharp';

const LIBRARY = path.resolve(process.cwd(), 'content/cover-art.json');
const INK = [0, 20, 60] as const;
const SIZE = 600;
const OG_SIZE = 490;

/** Ink-and-white version of a cut-out, with a thin paper edge so it stands off any poster color. */
export async function toInk(png: string | Buffer, light = 1): Promise<Buffer> {
  const { data, info } = await sharp(png).ensureAlpha().trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 40 })
    .resize(SIZE, SIZE, { fit: 'inside' }).raw().toBuffer({ resolveWithObject: true });
  const n = info.width * info.height;
  const grey = new Float32Array(n);
  const solid: number[] = [];
  for (let i = 0; i < n; i++) {
    grey[i] = 0.299 * data[i * 4]! + 0.587 * data[i * 4 + 1]! + 0.114 * data[i * 4 + 2]!;
    if (data[i * 4 + 3]! > 127) solid.push(grey[i]!);
  }
  solid.sort((a, b) => a - b);
  const at = (q: number) => solid[Math.floor(q * (solid.length - 1))] ?? 0;
  const lo = at(0.03);
  const span = Math.max(at(0.95) - lo, 1);
  // Pull the middle tone to a light grey: the subject should read as white paper with ink on it.
  const middle = Math.min(Math.max((at(0.5) - lo) / span, 0.05), 0.95);
  const gamma = Math.min(Math.max(Math.log(0.62) / Math.log(middle), 0.45), 1.5) * light;

  const out = Buffer.alloc(n * 4);
  for (let i = 0; i < n; i++) {
    let t = Math.min(Math.max((grey[i]! - lo) / span, 0), 1) ** gamma;
    t = t * 0.55 + t * t * (3 - 2 * t) * 0.45;
    for (let c = 0; c < 3; c++) out[i * 4 + c] = Math.round(INK[c]! + (255 - INK[c]!) * t);
    out[i * 4 + 3] = Math.round(Math.min(Math.max((data[i * 4 + 3]! / 255 - 0.25) / 0.6, 0), 1) * 255);
  }

  const pad = 12;
  const picture = await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  const width = info.width + pad * 2;
  const height = info.height + pad * 2;
  const mask = await sharp(picture).extractChannel(3).blur(3.2).linear(6, -330).blur(0.7).raw().toBuffer();
  const edge = Buffer.alloc(width * height * 4, 255);
  for (let i = 0; i < width * height; i++) edge[i * 4 + 3] = mask[i]!;
  return sharp(edge, { raw: { width, height, channels: 4 } }).composite([{ input: picture }]).png().toBuffer();
}

type Entry = { topics: string[]; words: string[]; title: string; by: string; license: string; license_url: string; source: string; reserved?: true };

/** Writes both files and the library entry for one cut-out. */
export async function saveArt(name: string, cut: string, light: number, entry: Entry) {
  const picture = await toInk(cut, light);
  const { width, height } = await sharp(picture).metadata();
  await sharp(picture).webp({ quality: 72, alphaQuality: 85, effort: 6 }).toFile(`public/art/photo/${name}.webp`);
  await sharp(picture).resize(OG_SIZE, OG_SIZE, { fit: 'inside' }).png({ palette: true, colours: 48 }).toFile(`public/art/og/${name}.png`);
  const library = JSON.parse(readFileSync(LIBRARY, 'utf-8')) as Record<string, unknown>;
  library[name] = { ratio: Number((width! / height!).toFixed(2)), ...entry };
  const sorted = Object.entries(library).sort(([a], [b]) => a.localeCompare(b));
  writeFileSync(LIBRARY, `${JSON.stringify(Object.fromEntries(sorted), null, 2)}\n`);
}

async function main() {
  const { values: v, positionals: [name, photo] } = parseArgs({
    args: process.argv.slice(2),
    allowPositionals: true,
    options: {
      source: { type: 'string' }, by: { type: 'string' }, license: { type: 'string' }, 'license-url': { type: 'string', default: '' },
      title: { type: 'string' }, topics: { type: 'string', default: '' }, words: { type: 'string', default: '' },
      light: { type: 'string', default: '1' }, cut: { type: 'boolean', default: false },
    },
  });
  if (!name || !/^[a-z0-9-]+$/.test(name) || !photo || !v.source || !v.by || !v.license) {
    throw new Error('Needed: <name in a-z, 0-9 and dashes> <photo> --source --by --license');
  }
  if (!/^(CC0|Public domain|CC BY [1-4]\.\d)/i.test(v.license)) throw new Error(`License "${v.license}" is not allowed here. Use public domain, CC0 or CC BY.`);

  let cut = photo;
  if (!v.cut) {
    cut = path.join(mkdtempSync(path.join(tmpdir(), 'cover-art-')), 'cut.png');
    execFileSync('swift', [path.resolve(process.cwd(), 'scripts/cut-subject.swift'), photo, cut], { stdio: 'inherit' });
  }
  const list = (x: string) => x.split(',').map(y => y.trim()).filter(Boolean);
  await saveArt(name, cut, Number(v.light), {
    topics: list(v.topics), words: list(v.words),
    title: v.title ?? name, by: v.by, license: v.license, license_url: v['license-url'], source: v.source,
  });
  console.log(`added ${name}`);
}

if (process.argv[1]?.endsWith('add-cover-art.ts')) main().catch(e => { console.error(e.message); process.exit(1); });

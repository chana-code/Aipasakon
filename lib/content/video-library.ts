import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { z } from 'zod';
import { clipStarter } from './clip-starters';
import { formatStars, isSubfolder, repoPath } from './github-stars';
import { loadSkills } from './skills';

/**
 * Free video skills and templates other people give away on GitHub: /skills/video and one page per kind.
 * The list is gathered and checked by a program. Nobody here has run them, and the pages say so.
 * To refresh it, replace content/video-library.json with a new list of the same shape and move LIBRARY_CHECKED.
 */
export const LIBRARY_CHECKED = '2 มกราคม 2027';
export const LIBRARY_PATH = '/skills/video';

export const LIBRARY_GROUPS = [
  { key: 'block', label: 'ตัวบล็อก 3 มิติ', make: 'ทำคลิปตัวบล็อก 3 มิติ' },
  { key: 'cartoon', label: 'การ์ตูน', make: 'ทำคลิปการ์ตูน' },
  { key: 'paper', label: 'ตัดแปะ กระดาษ ดินปั้น', make: 'ทำคลิปภาพตัดแปะและดินปั้น' },
  { key: 'doc', label: 'เรื่องจริงและสารคดี', make: 'ทำสารคดีสั้น' },
  { key: 'sell', label: 'ขายของและโฆษณา', make: 'ทำคลิปขายของ' },
  { key: 'talk', label: 'ตัดคลิปคนพูด', make: 'ตัดคลิปคนพูด' },
  { key: 'clip', label: 'คลิปยาวเป็นคลิปสั้น', make: 'ตัดคลิปยาวเป็นคลิปสั้น' },
  { key: 'caption', label: 'ซับและเสียงพากย์', make: 'ทำซับและพากย์เสียง' },
  { key: 'map', label: 'แผนที่', make: 'ทำคลิปแผนที่' },
  { key: 'sci', label: 'อธิบายและสอน', make: 'ทำคลิปอธิบาย' },
  { key: 'data', label: 'กราฟและการเงิน', make: 'ทำคลิปกราฟและการเงิน' },
  { key: 'type', label: 'กราฟิกเคลื่อนไหว', make: 'ทำกราฟิกและตัวหนังสือเคลื่อนไหว' },
  { key: 'screen', label: 'อัดหน้าจอ', make: 'อัดคลิปหน้าจอ' },
  { key: 'aigen', label: 'ให้ AI สร้างภาพ', make: 'ทำคลิปจากภาพที่ AI สร้าง' },
  { key: 'threed', label: 'ภาพ 3 มิติ', make: 'ทำคลิป 3 มิติ' },
  { key: 'music', label: 'เพลงและเนื้อเพลง', make: 'ทำคลิปเพลง' },
  { key: 'studio', label: 'ทำได้หลายแบบ', make: 'ทำวิดีโอหลายแบบในชุดเดียว' },
] as const;
export type GroupKey = (typeof LIBRARY_GROUPS)[number]['key'];

/** Not a kind of clip: everything whose page has Thai, from all kinds, for people who want to start in Thai. */
export const THAI_GROUP = { key: 'thai', label: 'มีภาษาไทย', make: 'ทำวิดีโอที่มีภาษาไทย' } as const;

export const LIBRARY_PAGES = [THAI_GROUP, ...LIBRARY_GROUPS];
export const libraryHref = (key: string) => `${LIBRARY_PATH}/${key}`;

export const LibraryEntry = z.object({
  id: z.string().regex(/^[\w.-]+\/[\w.-]+$/),
  name: z.string().min(1),
  /** What it makes, one Thai line. */
  th: z.string().min(1),
  group: z.enum(LIBRARY_GROUPS.map(g => g.key) as [GroupKey, ...GroupKey[]]),
  lic: z.string().min(1),
  stars: z.number().int().nonnegative(),
  pushed: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  /** Its page has Thai text or Thai support. Not a promise that a Thai person made it. */
  thai: z.boolean(),
  /** Its project page names Claude. Without it the tool may be written for another agent. */
  claude: z.boolean(),
  /** What its page says about a key for a paid service. */
  key: z.enum(['no', 'mentions', 'unknown']),
  /** Its page mentions the system. Nobody tested it there. */
  win: z.boolean(),
  mac: z.boolean(),
  remotion: z.boolean(),
  /** How many skills are inside. */
  nsk: z.number().int().nonnegative(),
  /** A small still from the maker's own example, in /public, with its real size. */
  shot: z.object({ src: z.string().startsWith('/assets/clip-examples/'), w: z.number().int().positive(), h: z.number().int().positive() }).nullable(),
  /** The same example moving, short and silent. */
  loop: z.string().startsWith('/assets/clip-examples/').nullable(),
  /** Where the maker shows the example. */
  watch: z.string().url().nullable(),
  /** The example on YouTube. */
  yt: z.string().regex(/^[\w-]{11}$/).nullable(),
});
export type LibraryEntry = z.infer<typeof LibraryEntry>;
export type Shot = NonNullable<LibraryEntry['shot']>;

export async function loadLibrary(): Promise<LibraryEntry[]> {
  return z.array(LibraryEntry).parse(JSON.parse(await readFile(path.resolve(process.cwd(), 'content/video-library.json'), 'utf-8')));
}

export const inGroup = (e: LibraryEntry, key: string) => (key === THAI_GROUP.key ? e.thai : e.group === key);

/** One row, ready to show. Everything is worked out on the server, so the phone gets plain text. */
export type LibraryRow = {
  id: string;
  name: string;
  th: string;
  small: string;
  thai: boolean;
  /** Its project page does not mention Claude. */
  other?: true;
  key: LibraryEntry['key'];
  /** The maker's account name, for the credit under a picture. */
  by: string;
  shot?: Shot;
  loop?: string;
  watch?: string;
  yt?: string;
  /** Our own Thai page about it, when there is one. */
  page?: string;
  starter?: true;
};

const MONTHS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];

export const maker = (e: Pick<LibraryEntry, 'id'>) => e.id.split('/')[0]!;

export function licenceLabel(lic: string): string {
  if (lic === 'CC BY-NC') return 'คู่มือข้างในห้ามขายต่อ แต่คลิปที่ทำใช้ได้';
  return lic.endsWith('+') ? `${lic.slice(0, -1)} มีเงื่อนไขเพิ่ม` : lic;
}

export function smallPrint(e: LibraryEntry): string {
  const [year, month] = e.pushed.split('-');
  const systems = [e.mac && 'Mac', e.win && 'Windows'].filter(Boolean).join(', ');
  return [
    `โดย ${maker(e)}`,
    licenceLabel(e.lic),
    e.stars > 0 && `${formatStars(e.stars)} ดาว`,
    e.nsk > 1 && `${e.nsk} Skill`,
    e.remotion && 'ใช้ Remotion',
    systems && `พูดถึง ${systems}`,
    `อัปเดต ${MONTHS[Number(month) - 1]} ${year}`,
  ].filter(Boolean).join(' · ');
}

export const entryFor = (library: LibraryEntry[], repoUrl: string) =>
  library.find(e => e.id.toLowerCase() === repoPath(repoUrl)?.toLowerCase());

/** The rows of one page: where to start, then those with Thai, then the most starred. */
export async function libraryRows(key: string): Promise<LibraryRow[]> {
  const [all, skills] = await Promise.all([loadLibrary(), loadSkills()]);
  const pages = new Map(skills.filter(s => !isSubfolder(s.repo)).map(s => [repoPath(s.repo)?.toLowerCase(), s.slug]));
  const rank = (e: LibraryEntry) => (clipStarter(pages.get(e.id.toLowerCase()) ?? '') ? 2 : 0) + (e.thai ? 1 : 0);
  return all
    .filter(e => inGroup(e, key))
    .sort((a, b) => rank(b) - rank(a) || b.stars - a.stars)
    .map(e => {
      const slug = pages.get(e.id.toLowerCase());
      return {
        id: e.id, name: e.name, th: e.th, small: smallPrint(e), thai: e.thai, key: e.key, by: maker(e),
        // Left out when empty, so a hundred rows do not each carry empty fields to the phone.
        ...(e.claude ? {} : { other: true as const }),
        ...(e.shot ? { shot: e.shot } : {}), ...(e.loop ? { loop: e.loop } : {}),
        ...(e.watch ? { watch: e.watch } : {}), ...(e.yt ? { yt: e.yt } : {}),
        ...(slug ? { page: `/skills/${slug}` } : {}),
        ...(slug && clipStarter(slug) ? { starter: true as const } : {}),
      };
    });
}

import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { z } from 'zod';

/**
 * Every subscription price on the site comes from content/ai-prices.json, so a
 * price change is one edit. Guides show it with <PriceTable vendor="claude" />.
 */
const Plan = z.object({
  name: z.string(),
  /** Official price per month in US dollars, paid monthly. null = not sold in dollars or not published. */
  usd: z.number().nullable(),
  /** Official price per month in baht. null = the vendor does not publish one; an estimate is shown instead. */
  thb: z.number().nullable(),
  /** Anything that changes what you really pay: yearly price, per seat, VAT. */
  note: z.string().default(''),
  /** What you get, in a few words. */
  gets: z.string(),
});
const Vendor = z.object({
  id: z.string(),
  name: z.string(),
  source: z.string().url(),
  checked: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  plans: z.array(Plan).min(1),
});
const PriceFile = z.object({
  /** Baht per US dollar used for estimates, with where and when it was read. */
  rate: z.object({ thb: z.number(), date: z.string(), source: z.string().url() }),
  vendors: z.array(Vendor),
});
export type PriceVendor = z.infer<typeof Vendor>;
export type PriceData = z.infer<typeof PriceFile>;

export async function loadPrices(): Promise<PriceData> {
  return PriceFile.parse(JSON.parse(await readFile(path.resolve(process.cwd(), 'content/ai-prices.json'), 'utf-8')));
}

/** "฿699" when the vendor sells in baht, "ราว ฿650" when we convert from dollars. */
export function bahtLabel(plan: { usd: number | null; thb: number | null }, rate: number): string {
  if (plan.usd === 0 || plan.thb === 0) return 'ฟรี';
  if (plan.thb != null) return `฿${plan.thb.toLocaleString('en-US')}`;
  if (plan.usd == null) return 'ไม่ได้ประกาศ';
  return `ราว ฿${(Math.round((plan.usd * rate) / 10) * 10).toLocaleString('en-US')}`;
}

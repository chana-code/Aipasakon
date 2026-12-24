/**
 * The parts of Claude a use case can run on, and the cheapest plan that includes each one.
 * Checked against https://claude.com/pricing on FEATURES_CHECKED. Use cases never type a plan
 * themselves: change it here and every page follows.
 */
export const FEATURES_CHECKED = '2026-12-24';

export type ClaudePlan = 'free' | 'pro';

export const PLAN_LABEL: Record<ClaudePlan, string> = { free: 'ใช้ฟรีได้', pro: 'ต้องมี Pro' };

type Feature = {
  label: string;
  plan: ClaudePlan;
  /** What it is, in one plain sentence. */
  what: string;
  /** True when claude.ai can be opened with the prompt already typed in. */
  opens: boolean;
};

export const FEATURES = {
  chat: { label: 'แชต', plan: 'free', opens: true, what: 'พิมพ์คุยหรือแนบไฟล์ แล้วได้คำตอบในหน้าเดียว' },
  files: { label: 'สร้างไฟล์', plan: 'free', opens: true, what: 'ได้ไฟล์ Word, Excel, PowerPoint หรือ PDF ออกมาดาวน์โหลด' },
  docs: { label: 'Claude Docs', plan: 'free', opens: true, what: 'เอกสารที่คุณกับ Claude แก้ด้วยกันได้ แล้วแชร์เป็นลิงก์' },
  sheets: { label: 'Claude Sheets', plan: 'free', opens: true, what: 'ตารางที่คำนวณได้และแก้ต่อได้ในแชต' },
  slides: { label: 'Claude Slides', plan: 'free', opens: true, what: 'สไลด์ที่แก้ต่อได้ นำเสนอได้ และโหลดเป็น PowerPoint หรือ PDF' },
  design: { label: 'Claude Design', plan: 'free', opens: true, what: 'งานออกแบบ โปสเตอร์ และต้นแบบหน้าเว็บ' },
  artifacts: { label: 'Artifacts', plan: 'free', opens: true, what: 'เครื่องมือหรือหน้าเว็บเล็ก ๆ ที่กดใช้ได้จริงในแชต' },
  projects: { label: 'Projects', plan: 'free', opens: false, what: 'ห้องทำงานที่เก็บไฟล์และคำสั่งประจำไว้ใช้ทุกแชต แบบฟรีมีได้ 5 ห้อง' },
  connectors: { label: 'ต่อแอปอื่น', plan: 'free', opens: true, what: 'ให้ Claude อ่านข้อมูลจาก Gmail, Google Drive, ปฏิทิน และแอปอื่นที่คุณต่อไว้' },
  research: { label: 'Research', plan: 'pro', opens: true, what: 'ค้นหลายแหล่งแล้วเขียนรายงานพร้อมที่มา' },
  tasks: { label: 'ฝากงานและตั้งเวลา', plan: 'pro', opens: true, what: 'ให้ Claude ทำงานหลายขั้นเอง หรือทำซ้ำตามเวลา (ชื่อเดิมคือ Cowork)' },
  data: { label: 'Claude Data', plan: 'pro', opens: true, what: 'ต่อฐานข้อมูลหรือแอปแล้วถามเป็นภาษาคน ได้แดชบอร์ดที่เปิดดูวิธีคำนวณได้' },
  chrome: { label: 'Claude in Chrome', plan: 'pro', opens: false, what: 'ส่วนขยายที่ให้ Claude อ่านและกดหน้าเว็บใน Chrome แทนคุณ' },
  office: { label: 'Claude ใน Microsoft 365', plan: 'pro', opens: false, what: 'ส่วนเสริมที่ทำงานใน Word, Excel และ PowerPoint โดยตรง' },
  code: { label: 'Claude Code', plan: 'pro', opens: false, what: 'ให้ Claude ทำงานกับโฟลเดอร์โปรเจกต์ เขียนและแก้โปรแกรมจริง' },
} as const satisfies Record<string, Feature>;

export type FeatureKey = keyof typeof FEATURES;
export const FEATURE_KEYS = Object.keys(FEATURES) as [FeatureKey, ...FeatureKey[]];

/**
 * A link that opens Claude with the prompt typed in, not sent. The same link form claude.com uses.
 * Each Thai letter becomes nine characters, and very long links get cut, so long prompts return null.
 */
export function openInClaude(feature: FeatureKey, prompt: string): string | null {
  if (!FEATURES[feature].opens) return null;
  const url = `https://claude.ai/new?q=${encodeURIComponent(prompt.trim())}`;
  return url.length <= 7000 ? url : null;
}

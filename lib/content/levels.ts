export const LEVELS = [
  // V.3 core taxonomy (primary site IA) — see AI-Pasa-Kon/website-content/v3/
  'what-is-ai',
  'products',
  'pro-usage',
  'in-practice',
  'vibe-coding',
  // Archived legacy curriculum — still routable, hidden from primary nav (see /archive)
  'foundations',
  'using-ai',
  'building-with-ai',
  'advanced',
  'layer-1',
] as const;
export type Level = typeof LEVELS[number];

export type LevelGroup = 'core' | 'archive';

/** `color` is a flat poster color: put --ink text on it, never white. Matches --level-* in the tokens. */
export const LEVEL_META: Record<
  Level,
  { label: string; label_th: string; tagline_th: string; color: string; order: number; group: LevelGroup }
> = {
  // ---- V.3 core taxonomy ----
  'what-is-ai':  { label: 'What is AI',  label_th: 'AI คืออะไร',     tagline_th: 'ทำความเข้าใจ AI ตั้งแต่ประวัติ การเทรน ไปจนถึงกลไกและขีดจำกัดที่แท้จริง', color: '#2FD6C9', order: 1, group: 'core' },
  'products':    { label: 'Products',    label_th: 'รู้จัก Product', tagline_th: 'Model, harness และผลิตภัณฑ์ AI ต่าง ๆ ทำงานและต่างกันยังไง',          color: '#86BCFF', order: 2, group: 'core' },
  'pro-usage':   { label: 'Pro Usage',   label_th: 'ใช้ขั้นโปร',     tagline_th: 'Context, token, skills, connectors และการสั่งงาน AI อย่างมือโปร',       color: '#FF8466', order: 3, group: 'core' },
  'in-practice': { label: 'In Practice', label_th: 'ลงมือใช้จริง',   tagline_th: 'ติดตั้ง เริ่มใช้ อ่าน docs และสร้างให้ AI ทำงานแทนคุณ',                 color: '#FFB6C8', order: 4, group: 'core' },
  'vibe-coding': { label: 'Vibe Coding', label_th: 'Vibe Coding',    tagline_th: 'สร้างแอปของคุณเองด้วยการสั่ง AI ตั้งแต่เข้าใจเครื่องไปจนถึงดูแลให้รันได้จริงบน production', color: '#95DE8C', order: 5, group: 'core' },

  // ---- Archived legacy curriculum ----
  foundations:        { label: 'Foundations',      label_th: 'พื้นฐาน',      tagline_th: 'AI/ML/LLM คืออะไร ทำงานยังไง',                  color: '#2FD6C9', order: 1, group: 'archive' },
  'using-ai':         { label: 'Using AI',         label_th: 'ใช้งาน AI',    tagline_th: 'Prompt, workflow และเครื่องมือที่ใช้จริง',       color: '#86BCFF', order: 2, group: 'archive' },
  'building-with-ai': { label: 'Building with AI', label_th: 'สร้างด้วย AI', tagline_th: 'API, RAG และ agents',                           color: '#FF8466', order: 3, group: 'archive' },
  advanced:           { label: 'Advanced',         label_th: 'เชี่ยวชาญ',    tagline_th: 'Transformer, การเทรนโมเดล และกลยุทธ์องค์กร',     color: '#FFB6C8', order: 4, group: 'archive' },
  'layer-1':          { label: 'Layer 1',          label_th: 'Layer 1',      tagline_th: 'ฉบับร่างเก่า (30 บท)',                          color: '#2FD6C9', order: 0, group: 'archive' },
};

/** Browser title and search snippet for each level page, in the words people search with. */
export const LEVEL_SEO: Partial<Record<Level, { title: string; description: string }>> = {
  'what-is-ai': {
    title: 'เรียน AI เบื้องต้น AI คืออะไร ทำงานยังไง',
    description: 'บทเรียนพื้นฐาน AI ภาษาไทย AI ทำงานยังไง ถูกเทรนมายังไง ประวัติ ชนิดของ AI และสิ่งที่มันทำไม่ได้ อ่านฟรี ไม่ต้องมีพื้นฐาน',
  },
  products: {
    title: 'ChatGPT Claude Gemini ทำงานยังไงข้างใน',
    description: 'บทเรียนที่เปิดดูข้างในแอป AI โมเดลคืออะไร harness คืออะไร กด Enter แล้วเกิดอะไรขึ้น และทำไมแต่ละแอปทำงานได้ไม่เท่ากัน',
  },
  'pro-usage': {
    title: 'ใช้ AI ให้เก่งขึ้น context, token, skill, connector',
    description: 'บทเรียนสำหรับคนที่ใช้ AI อยู่แล้วและอยากได้งานดีขึ้น วิธีสั่งงาน จัดการ context ประหยัด token ต่อ AI กับแอปอื่น และตรวจงานให้เป็น',
  },
  'in-practice': {
    title: 'เริ่มใช้ Claude Code ติดตั้ง แก้ปัญหา ทีละขั้น',
    description: 'บทเรียนสำหรับคนไม่ใช่โปรแกรมเมอร์ ติดตั้งและเปิดใช้ Claude Code ครั้งแรก อ่านคู่มือทางการให้รู้เรื่อง และแก้อาการที่เจอบ่อย',
  },
  'vibe-coding': {
    title: 'เรียน Vibe Coding ฟรี สร้างแอปด้วย AI ภาษาไทย',
    description: 'บทเรียนสำหรับคนเขียนโค้ดไม่เป็นที่อยากสร้างเว็บหรือแอปด้วย AI ตั้งแต่ Git, terminal, database ไปจนถึง deploy และดูแลไม่ให้พัง',
  },
};

export const CORE_LEVELS = LEVELS.filter(l => LEVEL_META[l].group === 'core');
export const ARCHIVE_LEVELS = LEVELS.filter(l => LEVEL_META[l].group === 'archive');

export function isLevel(value: string): value is Level {
  return (LEVELS as readonly string[]).includes(value);
}

/** True only for live (core) levels. Archived levels exist on disk but are never served. */
export function isCoreLevel(value: string): value is Level {
  return isLevel(value) && LEVEL_META[value].group === 'core';
}

/** The ordered list of sibling levels in the same group as `level` (for prev/next + spine). */
export function levelsInGroup(level: Level): Level[] {
  const group = LEVEL_META[level].group;
  return LEVELS.filter(l => LEVEL_META[l].group === group)
    .sort((a, b) => LEVEL_META[a].order - LEVEL_META[b].order);
}

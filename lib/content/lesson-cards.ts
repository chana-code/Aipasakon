import type { Chapter } from './chapters';
import type { Level } from './levels';

/**
 * How each lesson introduces itself on /curriculum and the level pages: one picture from the photo
 * library and one plain sentence. The sentences reuse comparisons the lessons themselves make, so a
 * card never promises something the lesson does not say. Keyed by "level/slug", like chapter-titles.
 * A lesson without an entry still shows, with its level's drawing and no sentence.
 */
export type LessonCardText = { art: string; hook: string };

export const LESSON_CARDS: Record<string, LessonCardText> = {
  'what-is-ai/history': { art: 'macintosh', hook: 'กว่าจะมาเป็น ChatGPT เงินทุนเคยหายเกลี้ยงมาแล้วสองรอบ' },
  'what-is-ai/how-it-trains': { art: 'typewriter', hook: 'ฝึกอยู่เกมเดียว คือทายคำถัดไป ซ้ำเป็นล้านล้านครั้ง' },
  'what-is-ai/what-it-really-is': { art: 'abacus', hook: 'ข้างในไม่มีใครนั่งคิด มีแต่การคูณเลขก้อนใหญ่มาก' },
  'what-is-ai/llm-mechanics': { art: 'boxing-gloves', hook: 'ทุกตัวทายคำเหมือนกัน แล้วอะไรทำให้เก่งไม่เท่ากัน' },
  'what-is-ai/the-zoo': { art: 'elephant', hook: 'เดินดูสวนสัตว์ AI ทีละกรง ตัวคุย ตัววาดรูป ตัวทำวิดีโอ' },
  'what-is-ai/hard-limits': { art: 'stop-sign', hook: 'เรื่องที่รอรุ่นใหม่ก็ไม่หาย เพราะติดมากับวิธีสร้าง' },

  'products/the-model': { art: 'hard-disk', hook: 'เป็นแค่ไฟล์ก้อนหนึ่ง จำอะไรไม่ได้ ต่อเน็ตเองก็ไม่ได้' },
  'products/the-harness': { art: 'toolbox', hook: 'โมเดลแค่เขียนใบสั่ง ส่วนนี้คือมือที่ลงไปทำจริง' },
  'products/press-enter': { art: 'mouse', hook: 'ทุกครั้งที่กดส่ง ทั้งแชตถูกส่งไปให้มันอ่านใหม่หมด' },
  'products/surfaces': { art: 'smartphone', hook: 'เหมือนส้มตำเจ้าเดียว แต่ไปตั้งรถเข็นคนละที่' },
  'products/product-comparison': { art: 'scales', hook: 'ดูเหมือนของคนละอย่าง แต่ประกอบจากสูตรเดียวกัน' },
  'products/api-vs-app': { art: 'pad-thai', hook: 'แอปคือนั่งกินในร้าน API คือเดินเข้าครัวไปสั่งแม่ครัวเอง' },

  'pro-usage/memory-context': { art: 'sticky-notes', hook: 'แชตก็เหมือนโต๊ะทำงาน ยิ่งของกองเยอะ AI ยิ่งหยิบพลาด' },
  'pro-usage/token-optimization': { art: 'piggy-bank', hook: 'ดูว่าค่าใช้จ่ายหายไปตรงไหน แล้วตัดเฉพาะของรก' },
  'pro-usage/skills-commands-hooks': { art: 'swiss-knife', hook: 'แยกสี่อย่างนี้ได้ด้วยคำถามเดียว ใครเป็นคนสั่ง' },
  'pro-usage/connectors': { art: 'ethernet', hook: 'ถ้าไม่ต่ออะไรเลย AI อ่านได้แค่ของที่คุณยื่นให้' },
  'pro-usage/builder-track': { art: 'luggage-tag', hook: 'ติดป้ายเครื่องมือทีละตัว เจออีกทีจะรู้ว่ามีไว้ทำอะไร' },
  'pro-usage/talking-to-ai': { art: 'megaphone', hook: 'บรีฟมันเหมือนบรีฟพนักงานใหม่ ฉลาดมากแต่ยังไม่รู้จักงานคุณ' },
  'pro-usage/judgment-safety': { art: 'combination-lock', hook: 'งานไหนเชื่อได้ งานไหนต้องตรวจ และอะไรห้ามส่งให้มัน' },

  'in-practice/onramp': { art: 'keys', hook: 'ยากแค่ตอนเปิดครั้งแรก ทำตามทีละขั้นได้เลย' },
  'in-practice/reading-docs': { art: 'compass', hook: 'คู่มือคือแผนที่ ไม่ใช่กำแพง รู้ไม่กี่คำก็อ่านออก' },
  'in-practice/build-once': { art: 'digital-clock', hook: 'ให้ AI สร้างตัวช่วยไว้ แล้วมันทำงานเองทุกวัน' },
  'in-practice/troubleshooting': { art: 'stethoscope', hook: 'หาอาการที่ตรงกับบนจอ แล้วแก้ตามทีละข้อ' },

  'vibe-coding/build-loop': { art: 'bricks', hook: 'เหมือนกำกับช่างก่อสร้าง คุณบอกว่าอยากได้อะไร ช่างเป็นคนก่อ' },
  'vibe-coding/anatomy': { art: 'open-sign', hook: 'เว็บเหมือนร้านอาหาร มีหน้าร้าน มีครัว มีห้องเก็บของ' },
  'vibe-coding/project-files-repo': { art: 'paper-stack', hook: 'เหมือนแฟ้มสูตรอาหาร หนึ่งเมนูคือหนึ่งไฟล์' },
  'vibe-coding/git': { art: 'joystick', hook: 'เหมือนเซฟเกมก่อนสู้บอส พลาดก็โหลดกลับมาใหม่' },
  'vibe-coding/terminal': { art: 'crt-tv', hook: 'เหมือนส่งข้อความสั่งผู้ช่วย แล้วเขาพิมพ์รายงานกลับมา' },
  'vibe-coding/localhost': { art: 'door-knocker', hook: 'เว็บในเครื่องตัวเอง คุณเห็นคนเดียว ไว้ลองก่อนขึ้นจริง' },
  'vibe-coding/deploy': { art: 'rocket', hook: 'ส่งเว็บจากเครื่องเรา ขึ้นไปให้ใครก็เปิดได้' },
  'vibe-coding/capstone': { art: 'trophy', hook: 'ตามรอยปุ่มเดียว ตั้งแต่เป็นความคิดจนขึ้นเว็บจริง' },
  'vibe-coding/the-reframe': { art: 'cash-register', hook: 'ทำกับข้าวกินเอง กับเปิดร้านรับ 500 คน เป็นคนละงานกัน' },
  'vibe-coding/reversibility': { art: 'parachute', hook: 'ตั้งจุดถอยไว้ก่อนลงมือ พังแล้วยังมีทางกลับ' },
  'vibe-coding/the-small-change': { art: 'tortoise', hook: 'ช้าลงนิดเดียว แต่รู้ทันทีว่าอะไรทำให้พัง' },
  'vibe-coding/preview-before-production': { art: 'clapperboard', hook: 'ซ้อมใหญ่บนเวทีจริง ก่อนเปิดประตูให้คนดู' },
  'vibe-coding/external-memory': { art: 'notebook-pen', hook: 'จดเรื่องสำคัญใส่สมุดไว้ ให้มันอ่านก่อนเริ่มงานทุกครั้ง' },
  'vibe-coding/pointing-precisely': { art: 'taxi', hook: 'เหมือนบอกทางแท็กซี่ บอกชื่อซอยไปเลย อย่าบอกแค่ "ตรงนั้น"' },
  'vibe-coding/reading-your-data': { art: 'filing-cabinet', hook: 'ข้อมูลในแอปก็เหมือนตู้เอกสาร มีลิ้นชัก มีแฟ้ม' },
  'vibe-coding/verification': { art: 'headphones', hook: 'ไล่เช็กทีละข้อทุกครั้ง เหมือนนักบินก่อนขึ้นบิน' },
  'vibe-coding/the-danger-map': { art: 'light-switch', hook: 'ทาสีผนังทำเองได้ แต่รื้อตู้ไฟต้องระวัง โค้ดก็เหมือนกัน' },
  'vibe-coding/when-it-breaks': { art: 'lifebuoy', hook: 'อย่าเพิ่งรีบสั่งแก้ ถอยกลับไปจุดที่ยังดีก่อน' },
  'vibe-coding/know-your-ceiling': { art: 'wallet', hook: 'เรื่องไหนควรเรียนเอง เรื่องไหนจ่ายให้คนเก่งทำดีกว่า' },
};

/** The five levels as answers to "where am I now?", in the reader's own voice, and what each one leaves them able to do. */
export const LEVEL_GUIDE: Partial<Record<Level, { voice: string; after: string[] }>> = {
  'what-is-ai': {
    voice: 'ยังไม่รู้เลยว่า AI คืออะไร',
    after: [
      'เล่าให้คนอื่นฟังได้ว่า ChatGPT คิดคำตอบออกมายังไง',
      'แยกออกว่า AI ตัวไหนไว้คุย ตัวไหนไว้ทำรูปหรือเสียง',
      'รู้ว่าเรื่องแบบไหนยังไม่ควรเชื่อมันทันที',
    ],
  },
  products: {
    voice: 'ใช้อยู่ แต่อยากรู้ว่าข้างในทำงานยังไง',
    after: [
      'รู้ว่ากดส่งแล้วหลังจอเกิดอะไรขึ้นบ้าง',
      'เข้าใจว่าทำไมใช้โมเดลเดียวกัน แต่ละแอปยังเก่งไม่เท่ากัน',
      'มองออกว่าแอปใหม่ที่เจอประกอบจากอะไร',
    ],
  },
  'pro-usage': {
    voice: 'ใช้ทุกวัน แต่ยังไม่ได้งานอย่างใจ',
    after: [
      'สั่งงานแล้วได้งานตรงใจขึ้น โดยไม่ต้องท่องสูตร',
      'รู้ว่าเมื่อไหร่ควรเปิดแชตใหม่ และจ่ายเท่าที่จำเป็น',
      'รู้ว่าข้อมูลแบบไหนห้ามส่งให้ AI',
    ],
  },
  'in-practice': {
    voice: 'อยากให้ AI ลงมือทำงานแทน',
    after: [
      'ติดตั้ง Claude Code เองได้ แม้ไม่เคยเปิด terminal',
      'เปิดคู่มือทางการแล้วอ่านรู้เรื่อง',
      'เจออาการที่พบบ่อย แก้เองได้',
    ],
  },
  'vibe-coding': {
    voice: 'อยากมีเว็บหรือแอปของตัวเอง',
    after: [
      'พาไอเดียในหัวไปเป็นเว็บที่คนอื่นเปิดได้',
      'แก้แล้วพังก็รู้ว่าเพราะอะไร และถอยกลับได้',
      'รู้ว่าถึงจุดไหนควรจ้างคนหรือเช่าบริการ',
    ],
  },
};

/** Long levels are split into stages. Each one starts at the named lesson and runs to the next stage. */
const STAGES: Partial<Record<Level, { title: string; from: string }[]>> = {
  'vibe-coding': [
    { title: 'เห็นภาพก่อนลงมือ', from: 'build-loop' },
    { title: 'จากเครื่องเรา ขึ้นเว็บจริง', from: 'git' },
    { title: 'แก้ยังไงไม่ให้พัง', from: 'the-reframe' },
    { title: 'ดูแลของที่มีคนใช้จริง', from: 'reading-your-data' },
  ],
};

export type Stage = { title?: string; lessons: { chapter: Chapter; number: number }[] };

/** One level's lessons in reading order, numbered, split into stages where the level has them. */
export function stagesOf(level: Level, chapters: Chapter[]): Stage[] {
  const starts = STAGES[level] ?? [];
  const out: Stage[] = [];
  chapters.forEach((chapter, i) => {
    const start = starts.find(s => s.from === chapter.slug);
    if (start || out.length === 0) out.push({ title: start?.title, lessons: [] });
    out[out.length - 1]!.lessons.push({ chapter, number: i + 1 });
  });
  return out;
}

/** "ราว 2 ชั่วโมงครึ่ง". Rounded to half hours, because nobody plans an evening to the minute. */
export function aboutHours(minutes: number): string {
  const halves = Math.max(1, Math.round(minutes / 30));
  if (halves === 1) return 'ราวครึ่งชั่วโมง';
  return `ราว ${Math.floor(halves / 2)} ชั่วโมง${halves % 2 ? 'ครึ่ง' : ''}`;
}

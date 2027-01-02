/**
 * The kinds of clip on /skills#video. A visitor knows the clip they want, not the name of a tool, so the
 * card shows the kind and one tool to start from. Each of these had the risky parts of its code read.
 * The line under the kind comes from skill-goals.ts, the page itself from content/skills.json.
 */
export type ClipStarter = {
  /** A slug in content/skills.json, also placed in the video group of skill-goals.ts. */
  slug: string;
  /** The clip, as a viewer would describe it. */
  kind: string;
  /** One object from the photo library. */
  art: string;
  /** Made in Thai from the start, so beginners begin here. */
  thai?: true;
  /** Computers its maker says it works on, short. */
  on: string;
};

export const CLIP_STARTERS: ClipStarter[] = [
  { slug: 'in-this-town-thai', kind: 'เล่าเรื่องด้วยตัวบล็อก 3 มิติ', art: 'lego', thai: true, on: 'Mac (Windows ผู้ทำยังไม่ทดสอบ)' },
  { slug: 'stick-figure-skill', kind: 'การ์ตูนหัวกลมอธิบายเรื่อง', art: 'pencils', thai: true, on: 'Mac, Windows, Linux' },
  { slug: 'collage-skill', kind: 'ภาพตัดแปะกระดาษ', art: 'sticky-notes', on: 'ดีที่สุดบน Mac' },
  { slug: 'true-story-video', kind: 'สารคดีสั้นจากเรื่องจริง', art: 'film-projector', on: 'Mac, Windows, Linux' },
  { slug: 'ecommerce-video-skills', kind: 'คลิปขายของ', art: 'shopping-cart', on: 'ผู้ทำไม่ได้ระบุเครื่อง' },
  { slug: 'video-editing-skill', kind: 'ตัดคลิปคนพูด', art: 'microphone', on: 'Mac, Windows, Linux' },
  { slug: 'mapcast', kind: 'แผนที่เคลื่อนไหว', art: 'globe', on: 'ผู้ทำไม่ได้ระบุเครื่อง' },
  { slug: 'motion-educator', kind: 'วิทยาศาสตร์และของรอบตัว', art: 'microscope', on: 'Mac, Windows, Linux' },
  { slug: 'stickman-explainer', kind: 'เรื่องเงินและกราฟ', art: 'piggy-bank', on: 'Mac, Linux (Windows ผ่าน WSL)' },
  { slug: 'motion-skills', kind: 'กราฟิกเคลื่อนไหว', art: 'clapperboard', on: 'ผู้ทำไม่ได้ระบุเครื่อง' },
  { slug: 'cursorcam', kind: 'สอนใช้เว็บ อัดหน้าจอ', art: 'mouse', on: 'Mac, Windows, Linux' },
  { slug: 'huashu-art-motion', kind: 'ภาพวาดหลายสไตล์ที่ขยับได้', art: 'paint-palette', on: 'Mac, Windows, Linux' },
];

export const clipStarter = (slug: string) => CLIP_STARTERS.find(s => s.slug === slug);

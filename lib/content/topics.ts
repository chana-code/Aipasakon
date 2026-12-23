import type { BlogPost } from './blog';

/**
 * News topics. A topic is just a named set of tags, so a post joins the right
 * pages from the tags it already has: no extra field to fill in when writing.
 *
 *  - kind "category" is what the story is about. A post's badge is the first
 *    of its tags that belongs to a category, so tag order sets the priority.
 *  - kind "company" is who the story is about.
 */
export type Topic = {
  slug: string;
  label: string;
  blurb: string;
  kind: 'category' | 'company';
  tags: string[];
};

export const TOPICS: Topic[] = [
  {
    slug: 'agent',
    label: 'AI agent',
    blurb: 'AI ที่ไม่ได้แค่ตอบ แต่ลงมือทำงานแทนคน ทำอะไรได้จริง และพลาดตรงไหน',
    kind: 'category',
    tags: ['AI agent', 'agent', 'dots', 'Skydive', 'MCP', 'Cowork', 'Gemini Live'],
  },
  {
    slug: 'safety',
    label: 'ความปลอดภัย',
    blurb: 'ข้อมูลส่วนตัว ช่องโหว่ กฎหมาย และสิ่งที่ควรตั้งค่าก่อนใช้ AI',
    kind: 'category',
    tags: [
      'ความปลอดภัย', 'ความปลอดภัย AI', 'ความเป็นส่วนตัว', 'ข้อมูลส่วนบุคคล', 'การเข้ารหัส',
      'prompt injection', 'กฎหมาย AI', 'ลิขสิทธิ์', 'ใช้ AI อย่างปลอดภัย', 'การตรวจงาน AI', 'distillation',
    ],
  },
  {
    slug: 'business',
    label: 'ธุรกิจ',
    blurb: 'AI กับร้านค้า การตลาด ต้นทุน และการตัดสินใจของคนทำธุรกิจไทย',
    kind: 'category',
    tags: [
      'ธุรกิจ', 'ธุรกิจ SME', 'SME', 'การตลาด', 'โฆษณา', 'SEO', 'คอนเทนต์', 'ร้านค้าออนไลน์',
      'ช้อปปิ้งออนไลน์', 'ต้นทุน AI', 'สตาร์ตอัป', 'สตาร์ทอัพ', 'กลยุทธ์ AI', 'ข้อมูลองค์กร', 'ธนาคาร',
    ],
  },
  {
    slug: 'models',
    label: 'โมเดลใหม่',
    blurb: 'โมเดล AI ที่เพิ่งออก เก่งขึ้นตรงไหน ราคาเท่าไร และควรเปลี่ยนไปใช้ไหม',
    kind: 'category',
    tags: [
      'โมเดลใหม่', 'เลือกโมเดล', 'โมเดลเปิด', 'open-weight', 'โมเดลโอเพนซอร์ส', 'GPT-6.3 Astra',
      'Opus 5', 'Kimi K3', 'Thinking Machines',
    ],
  },
  {
    slug: 'tools',
    label: 'เครื่องมือ',
    blurb: 'ฟีเจอร์และแอป AI ที่หยิบมาใช้ทำงานได้ พร้อมวิธีใช้และข้อจำกัด',
    kind: 'category',
    tags: [
      'เครื่องมือทำงาน', 'เครื่องมือ AI', 'ทำงานให้เร็วขึ้น', 'ทำงานกับ AI', 'การทำงาน', 'ภาพ AI',
      'สร้างรูปด้วย AI', 'ภาพ', 'วิดีโอ', 'เสียง', 'AI เสียง', 'ถอดเสียง', 'vibe coding', 'Vibe Coding',
      'การเขียนโปรแกรม', 'Claude Code', 'ออกแบบ', 'มือถือ', 'ผู้ช่วย AI', 'Workspace',
    ],
  },
  {
    slug: 'society',
    label: 'งานวิจัยและสังคม',
    blurb: 'AI เปลี่ยนการเรียน การงาน สุขภาพ และสิ่งแวดล้อมอย่างไร อ่านจากตัวเลขจริง',
    kind: 'category',
    tags: [
      'งานวิจัย', 'การศึกษา', 'ตลาดแรงงาน', 'ทักษะ', 'สุขภาพ', 'พลังงาน', 'สิ่งแวดล้อม',
      'ข้อมูลและสถิติ', 'hallucination', 'ภาษาไทย', 'AI สาธารณะ', 'ประเทศไทย', 'วิธีใช้ AI',
    ],
  },
  {
    slug: 'openai',
    label: 'OpenAI',
    blurb: 'ข่าว ChatGPT, GPT และทุกความเคลื่อนไหวของ OpenAI',
    kind: 'company',
    tags: ['OpenAI', 'ChatGPT', 'Codex'],
  },
  {
    slug: 'google',
    label: 'Google',
    blurb: 'ข่าว Gemini, Google Search และ AI ในบริการของ Google',
    kind: 'company',
    tags: ['Google', 'Gemini', 'Gemini Live'],
  },
  {
    slug: 'anthropic',
    label: 'Anthropic',
    blurb: 'ข่าว Claude และทุกความเคลื่อนไหวของ Anthropic',
    kind: 'company',
    tags: ['Anthropic', 'Claude', 'Claude Code', 'Cowork', 'Opus 5'],
  },
  {
    slug: 'meta',
    label: 'Meta',
    blurb: 'ข่าว AI ใน Facebook, Instagram และผู้ช่วย Muse',
    kind: 'company',
    tags: ['Meta', 'Facebook', 'Instagram'],
  },
  {
    slug: 'apple',
    label: 'Apple',
    blurb: 'ข่าว Siri และ AI บน iPhone กับ Mac',
    kind: 'company',
    tags: ['Apple', 'Siri'],
  },
];

export const CATEGORIES = TOPICS.filter(t => t.kind === 'category');
export const COMPANIES = TOPICS.filter(t => t.kind === 'company');

export function getTopic(slug: string): Topic | undefined {
  return TOPICS.find(t => t.slug === slug);
}

export function topicHref(topic: Topic): string {
  return `/blog/topic/${topic.slug}`;
}

/** The topic page a single tag leads to, if there is one. */
export function topicForTag(tag: string): Topic | undefined {
  return TOPICS.find(t => t.tags.includes(tag));
}

/** The one category shown as the post's badge. */
export function primaryCategory(post: Pick<BlogPost, 'tags'>): Topic | undefined {
  for (const tag of post.tags) {
    const hit = CATEGORIES.find(t => t.tags.includes(tag));
    if (hit) return hit;
  }
  return undefined;
}

/** Badge text for any post: its category, else the company it is about. */
export function postLabel(post: Pick<BlogPost, 'tags'>): string {
  const topic = primaryCategory(post) ?? COMPANIES.find(c => post.tags.some(t => c.tags.includes(t)));
  return topic?.label ?? 'ข่าว AI';
}

export function postsInTopic(posts: BlogPost[], topic: Topic): BlogPost[] {
  return posts.filter(p => p.tags.some(t => topic.tags.includes(t)));
}

/** Other posts ranked by how many specific tags they share; ties go to the newest. */
export function relatedPosts(post: BlogPost, all: BlogPost[], limit: number): BlogPost[] {
  const own = new Set(post.tags.filter(t => t !== 'ข่าว AI'));
  return all
    .filter(p => p.slug !== post.slug)
    .map((p, i) => ({ p, i, score: p.tags.filter(t => own.has(t)).length }))
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, limit)
    .map(x => x.p);
}

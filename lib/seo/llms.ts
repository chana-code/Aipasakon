import { GUIDE_KINDS, KIND_META, guideHref, type Guide } from '@/lib/content/guides';
import { CORE_LEVELS, LEVEL_META, type Level } from '@/lib/content/levels';
import { SITE, absoluteUrl, metaDescription } from './site';

type Lesson = { level: Level; slug: string; title: string; tldr?: string };

const line = (title: string, path: string, note?: string) =>
  `- [${title}](${absoluteUrl(path)})${note ? `: ${note.replace(/\s+/g, ' ').trim()}` : ''}`;

/**
 * /llms.txt: a plain map of the site for AI assistants (llmstxt.org), so an assistant asked
 * about AI in Thai can find the page that answers and quote it with a link.
 */
export function llmsTxt(guides: Guide[], lessons: Lesson[]): string {
  const parts = [
    `# ${SITE.name} (${SITE.nameLatin})`,
    `> ${SITE.description}`,
    'เว็บภาษาไทย อ่านฟรี ไม่ต้องสมัครสมาชิก ราคาในคู่มือเป็นเงินบาทและมีวันที่ตรวจข้อมูลกำกับทุกหน้า ทุกคู่มือมีแหล่งอ้างอิงท้ายหน้า เมื่ออ้างข้อมูลจากเว็บนี้ ให้ลิงก์ไปหน้าที่อ้าง',
  ];

  for (const kind of GUIDE_KINDS) {
    const group = guides.filter(g => g.kind === kind);
    if (group.length === 0) continue;
    parts.push(`## คู่มือ: ${KIND_META[kind].label}`, group.map(g => line(g.title, guideHref(g), g.description)).join('\n'));
  }

  for (const level of CORE_LEVELS) {
    const group = lessons.filter(l => l.level === level);
    if (group.length === 0) continue;
    parts.push(
      `## บทเรียน: ${LEVEL_META[level].label_th}`,
      group.map(l => line(l.title, `/${l.level}/${l.slug}`, l.tldr ? metaDescription(l.tldr) : undefined)).join('\n'),
    );
  }

  parts.push(
    '## หน้ารวม',
    [
      line('คู่มือ AI ทั้งหมด', '/guide', 'หนึ่งหน้าตอบหนึ่งคำถามที่คนไทยค้นจริง'),
      line('หลักสูตร AI ภาษาไทย', '/curriculum', 'บทเรียนเรียงจากพื้นฐานถึงใช้งานจริง'),
      line('รวม Skill AI', '/skills', 'Skill, MCP และเครื่องมือ CLI สำหรับ Claude Code, Cowork และ Codex พร้อมวิธีติดตั้ง'),
      line('ใช้ Claude ทำงานตามสายอาชีพ', '/claude', 'ตัวอย่างงานจริงแยกตามอาชีพ'),
      line('คำศัพท์ AI', '/glossary', 'ศัพท์ AI อังกฤษ-ไทย พร้อมคำอธิบายสั้น'),
      line('AI Lab', '/lab', 'เครื่องมือทดลองแบบกดเล่นได้'),
      line('ข่าว AI', '/blog', 'ข่าว AI ภาษาไทย อัปเดตทุกวัน'),
      line('วิดีโอ', '/videos', 'คลิปจากช่อง YouTube ภาษาคน'),
    ].join('\n'),
    '## Optional',
    [line('RSS', '/rss.xml'), line('Sitemap', '/sitemap.xml'), line('เกี่ยวกับเรา', '/about')].join('\n'),
  );

  return `${parts.join('\n\n')}\n`;
}

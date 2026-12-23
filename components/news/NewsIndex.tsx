import type { BlogPost } from '@/lib/content/blog';
import type { Topic } from '@/lib/content/topics';
import { loadAllGuides } from '@/lib/content/guides';
import { PageHead } from '@/components/chrome/PageHead';
import { PostListing } from './PostListing';
import { TopicStrip } from './TopicStrip';
import { SectionHead } from './SectionHead';
import { GuideGrid } from '@/components/guide/GuideCards';

export const NEWS_DESC = 'ข่าว AI ล่าสุดเป็นภาษาไทย เล่าว่าเกิดอะไรขึ้น เกี่ยวอะไรกับคุณ และควรทำอะไรต่อ';

/** Search snippet for a topic page: the blurb alone is too short to fill the space Google gives it. */
export function topicDescription(topic: Topic): string {
  return `${topic.blurb} รวมข่าว ${topic.label} ภาษาไทยเรียงจากใหม่ไปเก่า พร้อมบอกว่าเกี่ยวกับคนทำงานไทยยังไง`;
}

/** The guides a reader of each topic is most likely to need next. */
const TOPIC_GUIDES: Record<string, string[]> = {
  agent: ['ai-agent', 'agentic-ai', 'mcp'],
  safety: ['hallucination', 'ai-agent', 'ai-checker'],
  business: ['ai-price', 'aeo-geo', 'which-ai'],
  models: ['which-ai', 'llm', 'ai-price'],
  tools: ['which-ai', 'ai-free', 'ai-slides'],
  society: ['what-is-ai', 'learn-ai-free', 'ai-checker'],
  openai: ['chatgpt', 'chatgpt-price', 'codex'],
  google: ['gemini', 'gemini-price', 'notebooklm'],
  anthropic: ['claude', 'claude-price', 'claude-code'],
  meta: ['which-ai', 'ai-image', 'ai-video'],
  apple: ['which-ai', 'ai-agent', 'ai-translate'],
};

/** Shared body of /blog, /blog/topic/x and all their numbered pages. */
export async function NewsIndex({ posts, page, topic }: { posts: BlogPost[]; page: number; topic?: Topic }) {
  const base = topic ? `/blog/topic/${topic.slug}` : '/blog';
  const guides = topic && page === 1 ? await loadAllGuides() : [];
  const picks = (TOPIC_GUIDES[topic?.slug ?? ''] ?? []).map(s => guides.find(g => g.slug === s)).filter(g => g !== undefined);
  const title = topic ? `ข่าว ${topic.label}` : 'ข่าว AI';
  return (
    <div className="shell">
      <PageHead title={page > 1 ? `${title} หน้า ${page}` : title}>{topic?.blurb ?? NEWS_DESC}</PageHead>
      <div className="mb-8 md:mb-10"><TopicStrip current={topic?.slug ?? 'all'} /></div>
      <PostListing posts={posts} page={page} basePath={base} />
      {picks.length > 0 && (
        <section className="mt-16 md:mt-20">
          <SectionHead title="คู่มือที่เกี่ยวข้อง" href="/guide" linkLabel="คู่มือทั้งหมด" />
          <GuideGrid guides={picks} />
        </section>
      )}
    </div>
  );
}

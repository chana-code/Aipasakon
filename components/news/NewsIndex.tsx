import type { BlogPost } from '@/lib/content/blog';
import type { Topic } from '@/lib/content/topics';
import { PageHead } from '@/components/chrome/PageHead';
import { PostListing } from './PostListing';
import { TopicStrip } from './TopicStrip';

export const NEWS_DESC = 'ข่าว AI ล่าสุดเป็นภาษาไทย เล่าว่าเกิดอะไรขึ้น เกี่ยวอะไรกับคุณ และควรทำอะไรต่อ';

/** Shared body of /blog, /blog/topic/x and all their numbered pages. */
export function NewsIndex({ posts, page, topic }: { posts: BlogPost[]; page: number; topic?: Topic }) {
  const base = topic ? `/blog/topic/${topic.slug}` : '/blog';
  const title = topic ? `ข่าว ${topic.label}` : 'ข่าว AI';
  return (
    <div className="shell">
      <PageHead title={page > 1 ? `${title} หน้า ${page}` : title}>{topic?.blurb ?? NEWS_DESC}</PageHead>
      <div className="mb-8 md:mb-10"><TopicStrip current={topic?.slug ?? 'all'} /></div>
      <PostListing posts={posts} page={page} basePath={base} />
    </div>
  );
}

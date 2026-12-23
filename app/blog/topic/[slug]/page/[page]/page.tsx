import { notFound } from 'next/navigation';
import { loadAllPosts } from '@/lib/content/blog';
import { TOPICS, getTopic, postsInTopic, topicHref } from '@/lib/content/topics';
import { NewsIndex, topicDescription } from '@/components/news/NewsIndex';
import { pageCount } from '@/components/news/PostListing';
import { pageMetadata } from '@/lib/seo/page-metadata';

type Props = { params: Promise<{ slug: string; page: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await loadAllPosts();
  return TOPICS.flatMap(t =>
    Array.from({ length: pageCount(postsInTopic(posts, t).length) - 1 }, (_, i) => ({ slug: t.slug, page: String(i + 2) })),
  );
}

export async function generateMetadata({ params }: Props) {
  const { slug, page } = await params;
  const topic = getTopic(slug);
  if (!topic) return {};
  return pageMetadata({
    title: `ข่าว ${topic.label} หน้า ${page}`,
    description: `หน้า ${page} ${topicDescription(topic)}`,
    path: `${topicHref(topic)}/page/${page}`,
    tag: 'ข่าว AI',
  });
}

export default async function TopicPageN({ params }: Props) {
  const { slug, page } = await params;
  const topic = getTopic(slug);
  if (!topic) notFound();
  return <NewsIndex posts={postsInTopic(await loadAllPosts(), topic)} page={Number(page)} topic={topic} />;
}

import { notFound } from 'next/navigation';
import { loadAllPosts } from '@/lib/content/blog';
import { TOPICS, getTopic, postsInTopic, topicHref } from '@/lib/content/topics';
import { NewsIndex, topicDescription } from '@/components/news/NewsIndex';
import { pageMetadata } from '@/lib/seo/page-metadata';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return TOPICS.map(t => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props) {
  const topic = getTopic((await params).slug);
  if (!topic) return {};
  return pageMetadata({ title: `ข่าว ${topic.label} ล่าสุด`, description: topicDescription(topic), path: topicHref(topic), tag: 'ข่าว AI' });
}

export default async function TopicPage({ params }: Props) {
  const topic = getTopic((await params).slug);
  if (!topic) notFound();
  return <NewsIndex posts={postsInTopic(await loadAllPosts(), topic)} page={1} topic={topic} />;
}

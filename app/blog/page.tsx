import { loadAllPosts } from '@/lib/content/blog';
import { NEWS_DESC, NewsIndex } from '@/components/news/NewsIndex';
import { pageMetadata } from '@/lib/seo/page-metadata';

export const metadata = pageMetadata({ title: 'ข่าว AI ล่าสุด ภาษาไทย', description: NEWS_DESC, path: '/blog' });

export default async function BlogIndex() {
  return <NewsIndex posts={await loadAllPosts()} page={1} />;
}

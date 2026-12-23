import { loadAllPosts } from '@/lib/content/blog';
import { NEWS_DESC, NewsIndex } from '@/components/news/NewsIndex';
import { pageCount } from '@/components/news/PostListing';
import { pageMetadata } from '@/lib/seo/page-metadata';

type Props = { params: Promise<{ page: string }> };

export const dynamicParams = false;

/** Page 1 lives at /blog, so numbering here starts at 2. */
export async function generateStaticParams() {
  const pages = pageCount((await loadAllPosts()).length);
  return Array.from({ length: pages - 1 }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: Props) {
  const { page } = await params;
  return pageMetadata({ title: `ข่าว AI หน้า ${page}`, description: `ข่าว AI ภาษาไทยย้อนหลัง หน้า ${page} ${NEWS_DESC}`, path: `/blog/page/${page}` });
}

export default async function BlogPageN({ params }: Props) {
  const { page } = await params;
  return <NewsIndex posts={await loadAllPosts()} page={Number(page)} />;
}

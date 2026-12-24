import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import Link from 'next/link';
import { formatPostDate, loadAllPosts, loadPost } from '@/lib/content/blog';
import { LIBRARY, coverFor, postOgImage } from '@/lib/content/cover';
import { primaryCategory, relatedPosts, topicForTag, topicHref } from '@/lib/content/topics';
import { guidesForPost, loadAllGuides } from '@/lib/content/guides';
import { Crumbs } from '@/components/chrome/Crumbs';
import { GuideLinks } from '@/components/guide/GuideCards';
import { PostMeta, ShelfCard } from '@/components/news/PostCards';
import { PostCover, PosterArt } from '@/components/news/Cover';
import { PostVideo } from '@/components/video/VideoCards';
import { loadAllVideos, videoForPost } from '@/lib/content/videos';
import { SectionHead } from '@/components/news/SectionHead';
import { Shelf } from '@/components/news/Shelf';
import { SITE, metaDescription } from '@/lib/seo/site';
import { JsonLd } from '@/components/seo/JsonLd';
import { articleLd, breadcrumbLd } from '@/lib/seo/jsonld';

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await loadAllPosts();
  return posts.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  let post;
  try { post = await loadPost(slug); } catch { return {}; }

  const description = metaDescription(post.summary || post.body);
  const path = `/blog/${post.slug}`;
  const image = postOgImage(post);

  return {
    // Headlines are long; the site name after them would only be cut off in search results.
    title: { absolute: post.title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      url: path,
      title: post.title,
      description,
      publishedTime: post.date,
      modifiedTime: post.updated,
      tags: post.tags,
      images: [{ url: image, width: 1200, height: 630, alt: post.title }],
    },
    twitter: { card: 'summary_large_image', title: post.title, description, images: [image] },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let post;
  try { post = await loadPost(slug); } catch { notFound(); }
  if (!post) notFound();

  const description = metaDescription(post.summary || post.body);
  const all = await loadAllPosts();
  const cover = coverFor(post);
  const photo = post.cover ? undefined : LIBRARY[cover.art];
  const category = primaryCategory(post);
  const highlights = all.filter(p => p.slug !== post.slug).slice(0, 4);
  const shown = new Set(highlights.map(p => p.slug));
  const related = relatedPosts(post, all.filter(p => !shown.has(p.slug)), 8);
  const guides = guidesForPost(post, await loadAllGuides(), 3);
  const video = videoForPost(await loadAllVideos(), post.slug);

  return (
    <div>
      <JsonLd
        data={[
          articleLd({
            title: post.title,
            description,
            path: `/blog/${post.slug}`,
            datePublished: post.date,
            dateModified: post.updated,
            image: postOgImage(post),
            tags: post.tags,
          }),
          breadcrumbLd([
            { name: 'ข่าว AI', path: '/blog' },
            ...(category ? [{ name: category.label, path: topicHref(category) }] : []),
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />
      <article>
        <div className="shell py-4 md:py-5">
          <Crumbs items={[{ label: 'ข่าว AI', href: '/blog' }, ...(category ? [{ label: category.label, href: topicHref(category) }] : [])]} />
        </div>

        {post.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.cover} alt="" className="max-h-[560px] w-full object-cover" />
        ) : (
          <div style={{ background: `var(--poster-${cover.color})` }}>
            <div className="mx-auto max-w-[900px]"><PosterArt cover={cover} /></div>
          </div>
        )}

        <div className="shell pt-8 md:pt-10">
          <h1 className="max-w-[1000px] text-[26px] leading-[1.45] font-bold text-fg md:text-[38px] md:leading-[1.38]">{post.title}</h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-fg-3">
            <Link href="/about" className="font-semibold text-accent no-underline underline-offset-4 hover:underline">{SITE.author}</Link>
            <time dateTime={post.date} className="tabular-nums">{formatPostDate(post.date)}</time>
            {post.updated && <span>อัปเดต <time dateTime={post.updated} className="tabular-nums">{formatPostDate(post.updated)}</time></span>}
            <span>อ่าน {post.readMinutes} นาที</span>
          </p>

          <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-14">
            <div className="min-w-0">
              <div className="prose-chapter max-w-[740px] text-[17px] leading-[1.85] text-fg-2">
                <MDXRemote source={post.body} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
              </div>
              {video && <PostVideo video={video} />}
              <GuideLinks guides={guides} />
              {photo && (
                <p data-pagefind-ignore className="mt-10 max-w-[740px] text-[13px] leading-[1.7] text-fg-3">
                  ภาพปก: <a href={photo.source} target="_blank" rel="noopener" className="text-fg-3 underline underline-offset-4 hover:text-fg">{photo.by}</a>, {photo.license} (ตัดพื้นหลังและปรับสี)
                </p>
              )}
              {post.tags.length > 0 && (
                <ul aria-label="แท็ก" className="mt-5 flex max-w-[740px] flex-wrap gap-2 border-t border-line pt-6">
                  {post.tags.map(t => {
                    const topic = topicForTag(t);
                    const chip = 'inline-block rounded-full bg-card px-3.5 py-1.5 text-[14px] leading-[1.5]';
                    return (
                      <li key={t}>
                        {topic ? (
                          <Link href={topicHref(topic)} className={`${chip} text-fg-2 no-underline transition-colors hover:bg-sunk hover:text-fg`}>{t}</Link>
                        ) : (
                          <span className={`${chip} text-fg-3`}>{t}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <aside data-pagefind-ignore className="h-fit rounded-[20px] border border-accent p-4 lg:sticky lg:top-[92px]">
              <h2 className="px-1 text-[20px] font-bold text-accent">ข่าวเด่น</h2>
              <ul className="mt-3 space-y-3">
                {highlights.map(p => (
                  <li key={p.slug}>
                    <Link href={`/blog/${p.slug}`} className="grid grid-cols-[116px_1fr] items-start gap-3 rounded-[14px] bg-card p-2 no-underline transition-colors hover:bg-sunk">
                      <PostCover post={p} className="rounded-[8px]" />
                      <div className="min-w-0">
                        <p className="line-clamp-3 text-[14px] leading-[1.5] font-semibold text-fg">{p.title}</p>
                        <PostMeta post={p} className="mt-0.5 text-[12px]" />
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </article>

      <section data-pagefind-ignore className="shell mt-16 md:mt-20">
        <SectionHead title="เรื่องที่เกี่ยวข้อง" href={category ? topicHref(category) : '/blog'} />
        <Shelf label="ข่าวที่เกี่ยวข้อง">
          {related.map(p => <ShelfCard key={p.slug} post={p} />)}
        </Shelf>
      </section>
    </div>
  );
}

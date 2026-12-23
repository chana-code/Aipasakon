import type { Metadata } from 'next';
import { ogImageUrl } from './site';

/** Title, description, canonical and share cards for an index page, from one set of values. */
export function pageMetadata(opts: { title: string; description: string; path: string; tag?: string }): Metadata {
  const { title, description, path, tag } = opts;
  const image = ogImageUrl({ title, tag });
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      url: path,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

/**
 * Schema.org JSON-LD builders. Each returns a plain object that the <JsonLd>
 * component serialises into a <script type="application/ld+json"> tag.
 *
 * These power rich results in Google and give AI answer engines (ChatGPT,
 * Perplexity, Gemini, Google AI Overviews) structured, citable facts about
 * each page — author, type, breadcrumb trail, and how pages relate.
 */
import { SITE, absoluteUrl } from './site';

const ORG_ID = `${SITE.url}/#organization`;
const SITE_ID = `${SITE.url}/#website`;
const AUTHOR_ID = `${SITE.url}/about#ong`;

/** Stable Organization node, referenced by @id from every other node. */
export function organizationLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE.name,
    alternateName: SITE.nameLatin,
    url: SITE.url,
    description: SITE.description,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl('/icon.png'),
    },
    founder: { '@id': AUTHOR_ID },
    publishingPrinciples: absoluteUrl('/about#how-we-work'),
    knowsAbout: ['Artificial Intelligence', 'Large Language Models', 'Prompt Engineering', 'ChatGPT', 'Claude'],
  };
}

/** Ong, the person behind the site. Facts here are the ones shown on /about. */
export function authorLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': AUTHOR_ID,
    name: SITE.author,
    url: absoluteUrl('/about'),
    jobTitle: 'ผู้ก่อตั้งและเรียบเรียงเนื้อหา AI ภาษาคน',
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'มหาวิทยาลัยธรรมศาสตร์' },
    worksFor: { '@id': ORG_ID },
  };
}

/** WebSite node with a SearchAction so engines surface the on-site search box. */
export function webSiteLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': SITE_ID,
    name: SITE.name,
    alternateName: SITE.nameLatin,
    url: SITE.url,
    description: SITE.description,
    inLanguage: SITE.lang,
    publisher: { '@id': ORG_ID },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE.url}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export type BreadcrumbItem = { name: string; path: string };

export function breadcrumbLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

/** A learning chapter — modelled as both an Article and a LearningResource. */
export function chapterLd(opts: {
  title: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
  section: string;
  image: string;
  readMinutes?: number;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': ['LearningResource', 'TechArticle'],
    '@id': `${absoluteUrl(opts.path)}#article`,
    headline: opts.title,
    name: opts.title,
    description: opts.description,
    url: absoluteUrl(opts.path),
    image: opts.image,
    inLanguage: SITE.lang,
    isAccessibleForFree: true,
    learningResourceType: 'Lesson',
    educationalLevel: opts.section,
    articleSection: opts.section,
    ...(opts.datePublished ? { datePublished: opts.datePublished } : {}),
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
    ...(opts.readMinutes ? { timeRequired: `PT${opts.readMinutes}M` } : {}),
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    isPartOf: { '@id': SITE_ID },
    mainEntityOfPage: absoluteUrl(opts.path),
  };
}

/** A guide: one question, one sourced answer. */
export function guideLd(opts: {
  title: string;
  description: string;
  answer: string;
  name: string;
  path: string;
  datePublished: string;
  dateModified: string;
  section: string;
  image: string;
  sources: { title: string; url: string }[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${absoluteUrl(opts.path)}#article`,
    headline: opts.title,
    description: opts.description,
    abstract: opts.answer,
    url: absoluteUrl(opts.path),
    image: opts.image,
    inLanguage: SITE.lang,
    isAccessibleForFree: true,
    articleSection: opts.section,
    about: { '@type': 'Thing', name: opts.name },
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    citation: opts.sources.map(s => ({ '@type': 'WebPage', name: s.title, url: s.url })),
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    isPartOf: { '@id': SITE_ID },
    mainEntityOfPage: absoluteUrl(opts.path),
  };
}

/** A news story. */
export function articleLd(opts: {
  title: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
  image: string;
  tags?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    '@id': `${absoluteUrl(opts.path)}#article`,
    headline: opts.title,
    description: opts.description,
    url: absoluteUrl(opts.path),
    image: opts.image,
    inLanguage: SITE.lang,
    isAccessibleForFree: true,
    ...(opts.datePublished ? { datePublished: opts.datePublished } : {}),
    ...(opts.dateModified ?? opts.datePublished ? { dateModified: opts.dateModified ?? opts.datePublished } : {}),
    ...(opts.tags && opts.tags.length ? { keywords: opts.tags.join(', ') } : {}),
    author: { '@type': 'Person', '@id': AUTHOR_ID, name: SITE.author, url: absoluteUrl('/about') },
    publisher: { '@id': ORG_ID },
    isPartOf: { '@id': SITE_ID },
    mainEntityOfPage: absoluteUrl(opts.path),
  };
}

/** The curriculum as a whole, or a single level, as a Course. */
export function courseLd(opts: {
  name: string;
  description: string;
  path: string;
  numberOfLessons?: number;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    inLanguage: SITE.lang,
    provider: { '@id': ORG_ID },
    isAccessibleForFree: true,
    educationalLevel: 'Beginner to Advanced',
    teaches: 'การใช้งาน AI และ Large Language Models',
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'online',
      courseWorkload: opts.numberOfLessons ? `PT${opts.numberOfLessons * 12}M` : undefined,
    },
  };
}

/** A clip from the YouTube channel. Google needs the upload date to show it as a video result. */
export function videoLd(opts: {
  title: string;
  description: string;
  path: string;
  youtubeId: string;
  uploadDate: string;
  seconds?: number;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: opts.title,
    description: opts.description || opts.title,
    url: absoluteUrl(opts.path),
    inLanguage: SITE.lang,
    thumbnailUrl: `https://i.ytimg.com/vi/${opts.youtubeId}/hqdefault.jpg`,
    uploadDate: opts.uploadDate,
    ...(opts.seconds ? { duration: `PT${Math.floor(opts.seconds / 60)}M${opts.seconds % 60}S` } : {}),
    embedUrl: `https://www.youtube.com/embed/${opts.youtubeId}`,
    contentUrl: `https://www.youtube.com/watch?v=${opts.youtubeId}`,
    publisher: { '@id': ORG_ID },
  };
}

export type FaqItem = { question: string; answer: string };

export function faqLd(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(it => ({
      '@type': 'Question',
      name: it.question,
      acceptedAnswer: { '@type': 'Answer', text: it.answer },
    })),
  };
}

/** One tool in the skills catalog. */
export function skillLd(opts: { name: string; description: string; path: string; repo: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': `${absoluteUrl(opts.path)}#article`,
    headline: `${opts.name} คืออะไร วิธีใช้`,
    description: opts.description,
    url: absoluteUrl(opts.path),
    inLanguage: SITE.lang,
    isAccessibleForFree: true,
    about: { '@type': 'SoftwareSourceCode', name: opts.name, codeRepository: opts.repo },
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    isPartOf: { '@id': SITE_ID },
    mainEntityOfPage: absoluteUrl(opts.path),
  };
}

/** The glossary as a set of defined terms, so an engine can lift one definition on its own. */
export function glossaryLd(opts: { name: string; description: string; path: string; terms: { name: string; alternateName?: string; description: string }[] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    '@id': `${absoluteUrl(opts.path)}#terms`,
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    inLanguage: SITE.lang,
    publisher: { '@id': ORG_ID },
    hasDefinedTerm: opts.terms.map(t => ({
      '@type': 'DefinedTerm',
      name: t.name,
      ...(t.alternateName ? { alternateName: t.alternateName } : {}),
      description: t.description,
    })),
  };
}

/** A list of items (skills, blog index, guides) as a CollectionPage. */
export function collectionLd(opts: {
  name: string;
  description: string;
  path: string;
  items: { name: string; path: string }[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    inLanguage: SITE.lang,
    isPartOf: { '@id': SITE_ID },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: opts.items.length,
      itemListElement: opts.items.map((it, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: it.name,
        url: absoluteUrl(it.path),
      })),
    },
  };
}

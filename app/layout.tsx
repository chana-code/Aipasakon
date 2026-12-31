import './globals.css';
import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Prompt } from 'next/font/google';
import { TopNav } from '@/components/chrome/TopNav';
import { Footer } from '@/components/chrome/Footer';
import { TabBar } from '@/components/chrome/TabBar';
import { SITE, ogImageUrl } from '@/lib/seo/site';
import { JsonLd } from '@/components/seo/JsonLd';
import { authorLd, organizationLd, webSiteLd } from '@/lib/seo/jsonld';

// The fonts are served from this site, so no page waits on a stylesheet from Google before it can draw.
// Not preloaded: Prompt is one file per weight, and the text shows in the system font until its weight arrives.
const prompt = Prompt({
  weight: ['400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
  subsets: ['thai', 'latin'],
  display: 'swap',
  preload: false,
  variable: '--font-prompt',
});
const mono = JetBrains_Mono({
  weight: ['400', '500'],
  subsets: ['latin'],
  display: 'swap',
  preload: false,
  variable: '--font-jetbrains',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#060E24',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [...SITE.keywords],
  authors: [{ name: SITE.author }],
  creator: SITE.author,
  publisher: SITE.name,
  applicationName: SITE.name,
  openGraph: {
    type: 'website',
    locale: SITE.locale,
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    images: [{ url: ogImageUrl({ title: SITE.tagline }), width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    images: [ogImageUrl({ title: SITE.tagline })],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  alternates: { types: { 'application/rss+xml': '/rss.xml' } },
  icons: { icon: '/icon.png', apple: '/icon.png' },
  category: 'education',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={SITE.lang} className={`${prompt.variable} ${mono.variable}`}>
      <head>
        {/* Google AdSense. A plain tag, not next/script, so it is in the HTML that Google's site check reads. Same account as public/ads.txt. */}
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9772284144483477" crossOrigin="anonymous" />
      </head>
      <body className="flex min-h-screen flex-col">
        <JsonLd data={[organizationLd(), webSiteLd(), authorLd()]} />
        <TopNav />
        {/* Search indexes this element only, so menus and footers never show up as results. */}
        <main className="flex-1" data-pagefind-body>{children}</main>
        <Footer />
        <TabBar />
      </body>
    </html>
  );
}

import Link from 'next/link';
import { CATEGORIES, COMPANIES, topicHref, type Topic } from '@/lib/content/topics';

/** One line of links to every topic. Scrolls sideways on a phone. */
export function TopicStrip({ current }: { current?: string }) {
  const item = (href: string, label: string, on: boolean) => (
    <Link
      key={href}
      href={href}
      aria-current={on ? 'page' : undefined}
      className={`rounded-full px-3.5 py-1.5 text-[14px] leading-[1.5] font-medium whitespace-nowrap no-underline transition-colors ${
        on ? 'bg-accent text-on-accent' : 'bg-card text-fg-2 hover:bg-sunk hover:text-fg'
      }`}
    >
      {label}
    </Link>
  );
  const link = (t: Topic) => item(topicHref(t), t.label, current === t.slug);
  return (
    <nav aria-label="หัวข้อข่าว" className="shelf -mx-4 items-center gap-2 scroll-px-4 px-4 md:mx-0 md:scroll-px-0 md:px-0">
      {item('/blog', 'ข่าวทั้งหมด', current === 'all')}
      {CATEGORIES.map(link)}
      <span aria-hidden className="mx-1 h-5 w-px bg-line-strong" />
      {COMPANIES.map(link)}
    </nav>
  );
}

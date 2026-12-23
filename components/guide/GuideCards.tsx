import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { guideHref, type Guide } from '@/lib/content/guides';

/** The question on top, the start of the answer below. */
export function GuideCard({ guide }: { guide: Guide }) {
  return (
    <Link
      href={guideHref(guide)}
      className="group flex h-full flex-col rounded-[18px] bg-card p-5 no-underline transition-colors hover:bg-sunk"
    >
      <span className="text-[17px] leading-[1.5] font-semibold text-fg transition-colors group-hover:text-accent">{guide.title}</span>
      <span className="mt-1.5 line-clamp-2 text-[14px] leading-[1.65] text-fg-2">{guide.description}</span>
    </Link>
  );
}

export function GuideGrid({ guides }: { guides: Guide[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
      {guides.map(g => <li key={g.slug}><GuideCard guide={g} /></li>)}
    </ul>
  );
}

/** Inside a news story or lesson: the plain-language pages behind the names it mentions. */
export function GuideLinks({ guides, title = 'อ่านพื้นฐานเรื่องนี้' }: { guides: Guide[]; title?: string }) {
  if (guides.length === 0) return null;
  return (
    <section data-pagefind-ignore className="mt-10 max-w-[740px] rounded-[18px] bg-card p-5 md:p-6">
      <h2 className="text-[18px] font-bold text-fg">{title}</h2>
      <ul className="mt-2 divide-y divide-line">
        {guides.map(g => (
          <li key={g.slug}>
            <Link href={guideHref(g)} className="group flex items-center justify-between gap-4 py-3 text-[16px] leading-[1.5] font-medium text-fg-2 no-underline transition-colors hover:text-accent">
              {g.title}
              <ArrowRight size={17} aria-hidden className="shrink-0 text-fg-3 group-hover:text-accent" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/** Accent title, "see all" pill, accent rule. Opens every section on the site. */
export function SectionHead({
  title,
  href,
  linkLabel = 'ดูทั้งหมด',
  note,
}: {
  title: string;
  href?: string;
  linkLabel?: string;
  note?: string;
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4 border-b border-accent pb-3 md:mb-7">
      <div className="min-w-0">
        <h2 className="text-[22px] leading-[1.35] font-bold text-accent md:text-[26px]">{title}</h2>
        {note && <p className="mt-0.5 text-[14px] leading-[1.6] text-fg-2">{note}</p>}
      </div>
      {href && (
        <Link
          href={href}
          aria-label={`${linkLabel}: ${title}`}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent px-3.5 py-1.5 text-[14px] leading-[1.5] font-medium whitespace-nowrap text-accent no-underline transition-colors hover:bg-accent hover:text-on-accent"
        >
          {linkLabel}
          <ArrowRight size={16} aria-hidden />
        </Link>
      )}
    </div>
  );
}

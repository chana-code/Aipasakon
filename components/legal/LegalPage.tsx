import type { ReactNode } from 'react';
import { formatPostDate } from '@/lib/content/blog';
import { LEGAL } from '@/lib/legal';

const LINK = 'text-accent underline-offset-4 hover:underline';

export type LegalSection = { id: string; title: string; body: ReactNode };

/** Privacy policy and terms of use: short answer first, then numbered sections with a contents list. */
export function LegalPage({ title, lead, summary, sections }: {
  title: string; lead: string; summary: string[]; sections: LegalSection[];
}) {
  return (
    <article className="shell">
      <header className="max-w-[820px] pt-6 md:pt-10">
        <h1 className="text-[30px] leading-[1.35] font-bold text-fg md:text-[40px]">{title}</h1>
        <p className="mt-2 max-w-[680px] text-[16px] leading-[1.8] text-fg-2 md:text-[17px]">{lead}</p>
        <p className="mt-2 text-[15px] text-fg-3">
          ปรับปรุงล่าสุด <time dateTime={LEGAL.updated} className="tabular-nums">{formatPostDate(LEGAL.updated)}</time>
        </p>
      </header>

      <div className="mt-7 grid gap-12 md:mt-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-14">
        <div className="max-w-[740px] min-w-0">
          <section aria-label="สรุปสั้น ๆ" className="rounded-[18px] bg-mark-bg p-5 md:p-6">
            <p className="text-[15px] font-bold text-mark">สรุปสั้น ๆ</p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[17px] leading-[1.8] text-fg">
              {summary.map(s => <li key={s}>{s}</li>)}
            </ul>
          </section>

          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="mt-10 scroll-mt-[96px] space-y-4 text-[17px] leading-[1.85] text-fg-2">
              <h2 className="text-[22px] leading-[1.35] font-bold text-accent md:text-[26px]">{i + 1}. {s.title}</h2>
              {s.body}
            </section>
          ))}
        </div>

        <aside data-pagefind-ignore className="hidden h-fit lg:sticky lg:top-[96px] lg:block">
          <nav aria-label="ในหน้านี้">
            <p className="border-b border-line pb-2 text-[15px] font-bold text-fg">ในหน้านี้</p>
            <ul className="mt-2">
              {sections.map(s => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="block py-1.5 text-[14px] leading-[1.55] text-fg-3 no-underline transition-colors hover:text-accent">{s.title}</a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
    </article>
  );
}

export function List({ items }: { items: ReactNode[] }) {
  return <ul className="list-disc space-y-2 pl-5">{items.map((item, i) => <li key={i}>{item}</li>)}</ul>;
}

/** What it is on the left, what it means on the right. Stacks on a phone. */
export function Rows({ rows }: { rows: { label: string; text: ReactNode }[] }) {
  return (
    <dl className="rounded-[18px] bg-card px-5 py-2 md:px-6">
      {rows.map(r => (
        <div key={r.label} className="grid gap-x-4 border-b border-line py-3.5 last:border-0 sm:grid-cols-[170px_1fr]">
          <dt className="text-[16px] leading-[1.7] font-semibold text-fg">{r.label}</dt>
          <dd className="text-[16px] leading-[1.7] text-fg-2">{r.text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Ext({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener" className={LINK}>{children}</a>;
}

export function ContactEmail() {
  return <a href={`mailto:${LEGAL.contactEmail}`} className={LINK}>{LEGAL.contactEmail}</a>;
}

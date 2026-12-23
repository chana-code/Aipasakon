import Link from 'next/link';
import { COVER_COLORS } from '@/lib/content/cover';
import { jobHref, type Job } from '@/lib/content/use-cases';

const tile = 'group flex h-full min-h-[108px] flex-col justify-between rounded-[16px] p-4 text-ink no-underline';

/** The browser does not know this loanword and splits it over two lines. A word joiner holds it together. */
const unbroken = (name: string) => name.replace('คอนเทนต์', 'คอน\u2060เทนต์');

/** One flat poster per line of work. Paper is left for the extra tile. */
export function JobPosters({ jobs, extra }: { jobs: Job[]; extra?: { href: string; title: string; note: string } }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
      {jobs.map((job, i) => (
        <li key={job.slug}>
          <Link href={jobHref(job)} className={tile} style={{ background: `var(--poster-${COVER_COLORS[i % 6]})` }}>
            <span className="text-[18px] leading-[1.4] font-bold underline-offset-4 group-hover:underline">{unbroken(job.name)}</span>
            <span className="mt-3 text-[14px] font-semibold tabular-nums">{job.cases.length} งาน</span>
          </Link>
        </li>
      ))}
      {extra && (
        <li>
          <Link href={extra.href} className={tile} style={{ background: 'var(--poster-paper)' }}>
            <span className="text-[18px] leading-[1.4] font-bold underline-offset-4 group-hover:underline">{extra.title}</span>
            <span className="mt-3 text-[14px] font-semibold">{extra.note}</span>
          </Link>
        </li>
      )}
    </ul>
  );
}

/** The same jobs as plain chips, for pages that are about something else. */
export function JobChips({ jobs, current }: { jobs: Pick<Job, 'slug' | 'name'>[]; current?: string }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {jobs.filter(j => j.slug !== current).map(job => (
        <li key={job.slug}>
          <Link href={jobHref(job)} className="inline-block rounded-full bg-card px-4 py-2 text-[15px] leading-[1.5] font-medium text-fg-2 no-underline transition-colors hover:bg-sunk hover:text-fg">
            {job.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import { FEATURES, type FeatureKey } from '@/lib/content/claude-features';
import { PlanBadge } from './PlanBadge';

export type BrowserJob = {
  slug: string;
  name: string;
  who: string;
  cases: { id: string; title: string; result: string; feature: FeatureKey }[];
};

/** Every use case on one page: type a word, or keep only what the free plan can do. */
export function UseCaseBrowser({ jobs }: { jobs: BrowserJob[] }) {
  const [query, setQuery] = useState('');
  const [freeOnly, setFreeOnly] = useState(false);
  const q = query.trim().toLowerCase();

  const shown = jobs
    .map(job => ({
      ...job,
      cases: job.cases.filter(c =>
        (!freeOnly || FEATURES[c.feature].plan === 'free') &&
        (q === '' || `${job.name} ${c.title} ${c.result} ${FEATURES[c.feature].label}`.toLowerCase().includes(q))),
    }))
    .filter(job => job.cases.length > 0);
  const count = shown.reduce((n, j) => n + j.cases.length, 0);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[230px] flex-1">
          <Search size={18} aria-hidden className="absolute top-1/2 left-4 -translate-y-1/2 text-fg-3" />
          <input
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="ค้นหางาน เช่น สัญญา สต็อก ข้อสอบ"
            aria-label="ค้นหางานที่ให้ Claude ทำ"
            className="w-full rounded-full border border-line-strong bg-transparent py-2.5 pr-4 pl-11 text-[15px] text-fg outline-none placeholder:text-fg-3 focus:border-accent"
          />
        </div>
        <button
          type="button"
          aria-pressed={freeOnly}
          onClick={() => setFreeOnly(v => !v)}
          className={`cursor-pointer rounded-full px-4 py-2.5 text-[15px] leading-[1.5] font-medium transition-colors ${
            freeOnly ? 'bg-accent text-on-accent' : 'bg-card text-fg-2 hover:bg-sunk hover:text-fg'
          }`}
        >
          เฉพาะที่ใช้ฟรีได้
        </button>
      </div>
      <p aria-live="polite" className="mt-3 text-[14px] text-fg-3 tabular-nums">
        {count > 0 ? `${count} งาน` : 'ไม่พบงานที่ตรงกับคำนี้ ลองคำที่สั้นลง'}
      </p>

      <div className="mt-8 flex flex-col gap-14">
        {shown.map(job => (
          <section key={job.slug}>
            <div className="mb-5 flex items-end justify-between gap-4 border-b border-accent pb-3">
              <div className="min-w-0">
                <h2 className="text-[22px] leading-[1.35] font-bold text-accent md:text-[26px]">{job.name}</h2>
                <p className="mt-0.5 text-[14px] leading-[1.6] text-fg-2">{job.who}</p>
              </div>
              <Link
                href={`/claude/${job.slug}`}
                aria-label={`ดู prompt ทั้งหมด: ${job.name}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent px-3.5 py-1.5 text-[14px] leading-[1.5] font-medium whitespace-nowrap text-accent no-underline transition-colors hover:bg-accent hover:text-on-accent"
              >
                ดู prompt
                <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
              {job.cases.map(c => (
                <li key={c.id}>
                  <Link href={`/claude/${job.slug}#${c.id}`} className="group flex h-full flex-col rounded-[18px] bg-card p-5 no-underline transition-colors hover:bg-sunk">
                    <span className="text-[17px] leading-[1.5] font-semibold text-fg transition-colors group-hover:text-accent">{c.title}</span>
                    <span className="mt-1.5 mb-4 text-[14px] leading-[1.65] text-fg-2">{c.result}</span>
                    <span className="mt-auto"><PlanBadge feature={c.feature} /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

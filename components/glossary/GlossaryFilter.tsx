'use client';
import { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import type { GlossaryEntry } from '@/lib/content/schemas';

export function GlossaryFilter({ entries, guides = {} }: { entries: GlossaryEntry[]; guides?: Record<string, string> }) {
  const [q, setQ] = useState('');

  const grouped = useMemo(() => {
    const filtered = entries.filter(e => {
      if (!q) return true;
      const s = q.toLowerCase();
      return (
        e.term_en.toLowerCase().includes(s) ||
        (e.term_th ?? '').toLowerCase().includes(s) ||
        e.definition_th.toLowerCase().includes(s)
      );
    });
    const map = new Map<string, GlossaryEntry[]>();
    for (const e of filtered) {
      const letter = (e.term_en[0] ?? '#').toUpperCase();
      if (!map.has(letter)) map.set(letter, []);
      map.get(letter)!.push(e);
    }
    return [...map.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [q, entries]);

  const total = grouped.reduce((sum, [, items]) => sum + items.length, 0);

  return (
    <>
      <div className="sticky top-16 z-10 -mx-4 bg-page px-4 py-3 md:mx-0 md:px-0 lg:top-[72px]">
        <label className="flex h-12 items-center gap-3 rounded-full border border-line-strong px-5 focus-within:border-accent">
          <Search size={18} aria-hidden className="shrink-0 text-fg-3" />
          <span className="sr-only">ค้นหาคำศัพท์</span>
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="ค้นหาคำศัพท์ เช่น token, agent, prompt"
            className="min-w-0 flex-1 bg-transparent text-[16px] text-fg outline-none placeholder:text-fg-3"
          />
          <span className="text-[14px] whitespace-nowrap text-fg-3 tabular-nums" aria-live="polite">{total} คำ</span>
        </label>
      </div>

      <div className="mt-8 flex flex-col gap-12">
        {grouped.map(([letter, items]) => (
          <section key={letter} className="grid gap-4 md:grid-cols-[72px_1fr] md:gap-8">
            <h2 className="h-fit text-[40px] leading-none font-extrabold text-accent md:sticky md:top-[156px] md:text-[52px]">{letter}</h2>
            <dl className="divide-y divide-line border-t border-line">
              {items.map(e => (
                <div key={e.term_en} className="grid gap-1.5 py-5 lg:grid-cols-[220px_1fr] lg:gap-8">
                  <dt>
                    <span className="text-[18px] leading-[1.45] font-semibold text-fg">{e.term_en}</span>
                    {e.term_th && <span className="ml-2 text-[15px] text-fg-3 lg:ml-0 lg:block">{e.term_th}</span>}
                  </dt>
                  <dd className="text-[16px] leading-[1.8] text-fg-2">
                    {e.definition_th}
                    <span className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1">
                      {guides[e.term_en] && (
                        <Link href={`/guide/${guides[e.term_en]}`} className="flex w-fit items-center gap-1.5 text-[15px] font-medium text-accent no-underline hover:underline">
                          {e.term_en} คืออะไร แบบละเอียด <ArrowRight size={15} aria-hidden />
                        </Link>
                      )}
                      {e.full_chapter && (
                        <Link href={e.full_chapter} className="flex w-fit items-center gap-1.5 text-[15px] font-medium text-accent no-underline hover:underline">
                          อ่านบทเต็ม <ArrowRight size={15} aria-hidden />
                        </Link>
                      )}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
        {grouped.length === 0 && <p className="py-12 text-fg-2">ไม่พบคำว่า “{q}” ลองสะกดเป็นภาษาอังกฤษ หรือพิมพ์สั้นลง</p>}
      </div>
    </>
  );
}

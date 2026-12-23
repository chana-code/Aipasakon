'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Search, Star, Terminal } from 'lucide-react';
import type { SkillType } from '@/lib/content/skills';

export type SkillCard = {
  name: string;
  slug: string;
  repo: string;
  type: SkillType;
  tagline: string;
  tags: string[];
  commandCount: number;
  stars: number | null;
};

export type TypeInfo = { key: SkillType; label: string; blurb: string };

type SortKey = 'stars' | 'name';

function formatStars(n: number): string {
  if (n < 1000) return String(n);
  const k = n / 1000;
  const rounded = k >= 100 ? Math.round(k) : Math.round(k * 10) / 10;
  return `${rounded}k`;
}

function StarBadge({ stars }: { stars: number | null }) {
  if (stars == null) return null;
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full bg-sunk px-2.5 py-0.5 text-[13px] font-semibold text-fg tabular-nums"
      title={`${stars.toLocaleString()} stars บน GitHub`}
    >
      <Star size={13} fill="currentColor" className="text-mark" aria-hidden />
      {formatStars(stars)}
    </span>
  );
}

function Card({ s }: { s: SkillCard }) {
  return (
    <div className="flex flex-col rounded-[18px] bg-card p-5 md:p-6">
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="text-[20px] leading-[1.3] font-semibold text-fg">{s.name}</h3>
        <StarBadge stars={s.stars} />
      </div>
      <p className="text-[15px] leading-[1.7] text-fg-2 mb-4">{s.tagline}</p>

      <div className="flex flex-wrap items-center gap-2 mb-5">
        {s.commandCount > 0 && (
          <span className="inline-flex items-center gap-1 text-[12px] px-2.5 py-0.5 rounded-full bg-sunk text-fg-2 font-medium">
            <Terminal size={13} aria-hidden />
            {s.commandCount} คำสั่ง
          </span>
        )}
        {s.tags.map(t => (
          <span
            key={t}
            className="text-[13px] px-3 py-0.5 rounded-full bg-accent-wash text-accent"
          >
            #{t}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center gap-4">
        <Link
          href={`/skills/${s.slug}`}
          className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-accent hover:text-accent-hover no-underline transition-colors"
        >
          อ่านวิธีใช้
          <ArrowRight size={16} aria-hidden />
        </Link>
        <a
          href={s.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[13px] text-fg-3 hover:text-fg no-underline transition-colors"
        >
          GitHub
          <ExternalLink size={14} aria-hidden />
        </a>
      </div>
    </div>
  );
}

export default function SkillsBrowser({
  items,
  types,
}: {
  items: SkillCard[];
  types: TypeInfo[];
}) {
  const [query, setQuery] = useState('');
  const [activeType, setActiveType] = useState<'all' | SkillType>('all');
  const [sort, setSort] = useState<SortKey>('stars');

  const q = query.trim().toLowerCase();

  const sortItems = useMemo(() => {
    return (arr: SkillCard[]) =>
      [...arr].sort((a, b) =>
        sort === 'stars'
          ? (b.stars ?? -1) - (a.stars ?? -1)
          : a.name.localeCompare(b.name),
      );
  }, [sort]);

  const matches = (s: SkillCard) =>
    (activeType === 'all' || s.type === activeType) &&
    (q === '' ||
      s.name.toLowerCase().includes(q) ||
      s.tagline.toLowerCase().includes(q) ||
      s.tags.some(t => t.toLowerCase().includes(q)));

  const filtered = items.filter(matches);
  const flat = q !== '' || activeType !== 'all';

  return (
    <div>
      {/* Control bar */}
      <div className="z-10 mb-10 border-b border-line bg-page pb-5 md:sticky md:top-16 md:pt-4 lg:top-[72px]">
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search size={18} aria-hidden className="absolute top-1/2 left-4 -translate-y-1/2 text-fg-3" />
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="ค้นหาเครื่องมือ…"
                aria-label="ค้นหาเครื่องมือ"
                className="w-full rounded-full border border-line-strong bg-transparent py-2.5 pr-4 pl-11 text-[15px] text-fg placeholder:text-fg-3 outline-none focus:border-accent transition-colors"
              />
            </div>
            <div className="inline-flex rounded-full bg-card p-1 text-[13px]">
              {(['stars', 'name'] as SortKey[]).map(k => (
                <button
                  key={k}
                  onClick={() => setSort(k)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 font-medium transition-colors ${
                    sort === k
                      ? 'bg-accent text-on-accent'
                      : 'text-fg-3 hover:text-fg'
                  }`}
                >
                  {k === 'stars' ? 'ยอดนิยม' : 'ตามชื่อ'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Chip active={activeType === 'all'} onClick={() => setActiveType('all')}>
              ทั้งหมด <span className="opacity-85">{items.length}</span>
            </Chip>
            {types.map(t => {
              const count = items.filter(s => s.type === t.key).length;
              return (
                <Chip
                  key={t.key}
                  active={activeType === t.key}
                  onClick={() => setActiveType(t.key)}
                >
                  {t.label} <span className="opacity-85">{count}</span>
                </Chip>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <p className="text-fg-3 italic py-8">ไม่พบเครื่องมือที่ตรงกับการค้นหา</p>
      ) : flat ? (
        <>
          <p className="text-[14px] text-fg-3 mb-5">พบ {filtered.length} เครื่องมือ</p>
          <div className="grid md:grid-cols-2 gap-5">
            {sortItems(filtered).map(s => (
              <Card key={s.slug} s={s} />
            ))}
          </div>
        </>
      ) : (
        types.map(t => {
          const group = sortItems(items.filter(s => s.type === t.key));
          if (group.length === 0) return null;
          return (
            <section key={t.key} className="mb-14">
              <h2 className="mb-1 text-[22px] leading-[1.35] font-bold text-accent md:text-[26px]">
                {t.label} <span className="text-fg-3 font-medium">{group.length}</span>
              </h2>
              <p className="mb-6 border-b border-accent pb-3 text-[15px] leading-[1.7] text-fg-2">{t.blurb}</p>
              <div className="grid md:grid-cols-2 gap-5">
                {group.map(s => (
                  <Card key={s.slug} s={s} />
                ))}
              </div>
            </section>
          );
        })
      )}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`cursor-pointer text-[14px] px-4 py-1.5 rounded-full border font-medium transition-colors ${
        active
          ? 'bg-accent text-on-accent border-accent'
          : 'bg-card text-fg-2 border-card hover:bg-sunk hover:text-fg'
      }`}
    >
      {children}
    </button>
  );
}

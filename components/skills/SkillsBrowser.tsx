'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowUp, Search, Star } from 'lucide-react';
import { SectionHead } from '@/components/news/SectionHead';
import { ACCESS_META, matchesQuery, type Access } from '@/lib/content/skill-goals';
import { ClipStarters, type ClipCard } from './ClipStarters';

export type ToolRow = {
  slug: string;
  name: string;
  href: string;
  /** What it gives for the job of the group it is in. */
  gives: string;
  access: Access;
  /** Already formatted, "148k". */
  stars: { short: string; full: string } | null;
  /** Tagline and tags: not shown, only searched. */
  find: string;
  /** The kind of clip it makes, shown instead of the group's name when it is found by searching. */
  kind?: string;
};

export type GoalGroup = {
  key: string;
  label: string;
  tag?: string;
  result: string;
  words: string;
  note?: string;
  /** Background of the tile, a poster color. */
  color: string;
  links: { href: string; label: string }[];
  tools: ToolRow[];
  /** The video group only: chosen by kind of clip first. These tools are not repeated as rows. */
  clips?: { cards: ClipCard[]; library: { href: string; count: number }; rights: ReactNode };
};

function Meta({ tool }: { tool: ToolRow }) {
  return (
    <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] leading-[1.5]">
      <span className={tool.access === 'app' ? 'font-semibold text-accent' : 'text-fg-3'}>{ACCESS_META[tool.access].label}</span>
      {tool.stars && (
        <span title={`${tool.stars.full} stars บน GitHub`} className="inline-flex items-center gap-1 font-medium text-fg-3 tabular-nums">
          <Star size={13} fill="currentColor" className="text-mark" aria-hidden />
          {tool.stars.short}
        </span>
      )}
    </span>
  );
}

function Row({ tool, groups }: { tool: ToolRow; groups?: string }) {
  return (
    <div className="h-full border-b border-line">
      <Link href={tool.href} className="group block py-4 no-underline">
        {groups && <span className="block text-[13px] leading-[1.5] font-semibold text-fg-3">{groups}</span>}
        <span className="block text-[17px] leading-[1.45] font-semibold text-fg transition-colors group-hover:text-accent">{tool.name}</span>
        <span className="mt-0.5 block text-[15px] leading-[1.65] text-fg-2">{tool.gives}</span>
        <Meta tool={tool} />
      </Link>
    </div>
  );
}

function Group({ group }: { group: GoalGroup }) {
  const [start, ...rest] = group.tools.filter(t => !t.kind);
  if (!start) return null;
  return (
    <section id={group.key} className="scroll-mt-[88px]">
      <SectionHead title={group.label} note={group.result} />
      {group.clips && (
        <>
          <ClipStarters {...group.clips} />
          <h3 className="mt-12 mb-4 text-[19px] leading-[1.4] font-bold text-fg md:mt-14 md:text-[21px]">ยังไม่มีแบบในใจ ใช้ตัวที่ทำได้หลายอย่าง</h3>
        </>
      )}
      <div className="grid gap-x-8 gap-y-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div>
          <Link href={start.href} className="group block rounded-[18px] bg-card p-5 no-underline transition-colors hover:bg-sunk">
            <span className="block text-[14px] leading-[1.5] font-semibold text-accent">เริ่มที่ตัวนี้</span>
            <span className="mt-1 block text-[20px] leading-[1.45] font-semibold text-fg transition-colors group-hover:text-accent">{start.name}</span>
            <span className="mt-1 block text-[15px] leading-[1.7] text-fg-2">{start.gives}</span>
            <Meta tool={start} />
          </Link>
          {group.note && <p className="mt-4 text-[15px] leading-[1.7] text-fg-2">{group.note}</p>}
          <ul className="mt-4 flex flex-wrap gap-2">
            {group.links.map(l => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block rounded-full border border-line-strong px-3.5 py-1.5 text-[14px] leading-[1.5] font-medium text-fg-2 no-underline transition-colors hover:border-accent hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <ul className="grid gap-x-8 md:grid-cols-2 lg:-mt-4">
            {rest.map(t => <li key={t.slug}><Row tool={t} /></li>)}
          </ul>
          <a href="#goals" className="mt-4 inline-flex items-center gap-1.5 text-[14px] leading-[1.5] font-medium text-fg-3 no-underline transition-colors hover:text-accent">
            <ArrowUp size={15} aria-hidden />
            เลือกงานอื่น
          </a>
        </div>
      </div>
    </section>
  );
}

/** Pick a job from the tiles, or type it. The tiles are plain links, so they work before the script loads. */
export default function SkillsBrowser({ groups, children }: { groups: GoalGroup[]; children?: ReactNode }) {
  const [query, setQuery] = useState('');
  const searching = query.trim() !== '';

  // A tool in several groups is listed once, with the line from the first group that matches.
  const found = new Map<string, { tool: ToolRow; labels: string[] }>();
  if (searching) {
    for (const g of groups) {
      for (const tool of g.tools) {
        if (!matchesQuery(`${g.label} ${g.words} ${tool.name} ${tool.gives} ${tool.find}`, query)) continue;
        const hit = found.get(tool.slug);
        const label = tool.kind ?? g.label;
        if (hit) hit.labels.push(label);
        else found.set(tool.slug, { tool, labels: [label] });
      }
    }
  }

  return (
    <div>
      <section id="goals" className="scroll-mt-[88px]">
        <SectionHead title="อยากให้ AI ช่วยทำอะไร" />
        <div className="relative">
          <Search size={18} aria-hidden className="absolute top-1/2 left-4 -translate-y-1/2 text-fg-3" />
          <input
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="พิมพ์งานที่อยากทำ เช่น คลิป ใบเสนอราคา"
            aria-label="ค้นหาจากงานที่อยากทำ"
            className="w-full rounded-full border border-line-strong bg-transparent py-2.5 pr-4 pl-11 text-[15px] text-fg outline-none transition-colors placeholder:text-fg-3 focus:border-accent"
          />
        </div>
        <p aria-live="polite" className={searching ? 'mt-3 text-[14px] text-fg-3 tabular-nums' : 'sr-only'}>
          {searching && (found.size > 0 ? `พบ ${found.size} ตัว` : 'ไม่พบตัวที่ตรงกับคำนี้ ลองคำที่สั้นลง')}
        </p>

        {!searching && (
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {groups.map(g => (
              <li key={g.key}>
                <a
                  href={`#${g.key}`}
                  className="group flex h-full min-h-[108px] flex-col justify-between rounded-[16px] p-4 text-ink no-underline"
                  style={{ background: `var(--poster-${g.color})` }}
                >
                  <span className="text-[18px] leading-[1.4] font-bold underline-offset-4 group-hover:underline">{g.label}</span>
                  <span className="mt-3 text-[14px] font-semibold tabular-nums">{g.tools.length} ตัว{g.tag && ` · ${g.tag}`}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>

      {searching ? (
        <ul className="mt-4 grid gap-x-8 md:grid-cols-2 lg:grid-cols-3">
          {[...found.values()].map(({ tool, labels }) => (
            <li key={tool.slug}><Row tool={tool} groups={labels.join(' · ')} /></li>
          ))}
        </ul>
      ) : (
        <>
          {children}
          <div className="mt-14 flex flex-col gap-14 md:mt-16 md:gap-16">
            {groups.map(g => <Group key={g.key} group={g} />)}
          </div>
        </>
      )}
    </div>
  );
}

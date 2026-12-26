'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown, List } from 'lucide-react';
import { collectHeadings, type TocItem } from './headings';

const scrollStyle = (): ScrollBehavior =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

type Section = TocItem & { number?: number };

/** Space kept above a section when jumping to it: site header (64, or 72 from lg) + this bar (52) + a little air. */
const JUMP_OFFSET = 136;
/** Tallest the open list gets (480) plus the phone tab bar under it. */
const LIST_ROOM = 545;

/**
 * Contents for screens too narrow for the side list. A bar that stays under the site header, says which
 * section you are in, and opens the full list to jump. The lesson's own sections are numbered; sources,
 * FAQ and related links are listed without a number.
 */
export function SectionNav({ articleId }: { articleId: string }) {
  const [sections, setSections] = useState<Section[]>([]);
  const [activeId, setActiveId] = useState('');
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const root = document.getElementById(articleId);
    if (!root) return;
    const { headings, items } = collectHeadings(root);
    let n = 0;
    setSections(items.map((item, i) => {
      const isPart = item.level === 2 && item.text !== 'แหล่งอ้างอิง' && headings[i]!.closest('.prose-chapter');
      return isPart ? { ...item, number: ++n } : item;
    }));

    let waiting = false;
    const update = () => {
      waiting = false;
      const passed = headings.filter(h => h.getBoundingClientRect().top <= JUMP_OFFSET + 8);
      setActiveId(passed.at(-1)?.id ?? '');
    };
    const onScroll = () => {
      if (waiting) return;
      waiting = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [articleId]);

  useEffect(() => {
    if (!open) return;
    box.current?.querySelector('[aria-current]')?.scrollIntoView?.({ block: 'nearest' });
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  const total = sections.filter(s => s.number).length;
  // The bar names the big section, so a sub-section counts as the one above it.
  const at = sections.findIndex(s => s.id === activeId);
  const current = sections.slice(0, at + 1).findLast(s => s.level === 2);

  function toggle() {
    // Opened before the bar has reached the top: bring it there first, or the end of the list falls off the screen.
    const bar = box.current!.getBoundingClientRect();
    const stuckAt = parseFloat(getComputedStyle(box.current!).top) || 0;
    if (!open && window.innerHeight - bar.bottom < LIST_ROOM && bar.top > stuckAt) {
      window.scrollTo({ top: window.scrollY + bar.top - stuckAt, behavior: scrollStyle() });
    }
    setOpen(!open);
  }

  function jump(id: string) {
    const target = document.getElementById(id);
    if (!target) return;
    setOpen(false);
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - JUMP_OFFSET, behavior: scrollStyle() });
    history.replaceState(null, '', `#${id}`);
  }

  // Keeps its height before the list is known, so the text below does not move.
  if (sections.length === 0) return <div className="mb-8 h-[52px] xl:hidden" />;

  return (
    <div ref={box} data-pagefind-ignore className="sticky top-16 z-30 -mx-4 mb-8 border-y border-line bg-page md:-mx-6 lg:top-[72px] lg:mx-0 xl:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="section-nav-list"
        onClick={toggle}
        className="flex h-[50px] w-full cursor-pointer items-center gap-3 px-4 text-left text-[15px] leading-[1.6] text-fg md:px-6 lg:px-3"
      >
        <List size={19} aria-hidden className="shrink-0 text-accent" />
        {current ? (
          <span className="min-w-0 flex-1 truncate">
            {current.number && <span className="mr-2.5 font-semibold text-accent tabular-nums">{current.number}/{total}</span>}
            {current.text}
          </span>
        ) : (
          <span className="flex-1 font-semibold">บทนี้มี {total} ตอน</span>
        )}
        <ChevronDown size={18} aria-hidden className={`shrink-0 text-fg-3 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <nav
          id="section-nav-list"
          aria-label="สารบัญของบทนี้"
          className="absolute inset-x-0 top-full max-h-[min(480px,calc(100dvh-200px))] overflow-y-auto overscroll-contain border-y border-line bg-card py-1.5"
        >
          {sections.map(s => {
            const on = s.id === activeId;
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                aria-current={on ? 'location' : undefined}
                onClick={e => { e.preventDefault(); jump(s.id); }}
                className={`grid min-h-11 grid-cols-[26px_1fr] items-center px-4 py-2 leading-[1.55] no-underline transition-colors hover:bg-sunk md:px-6 lg:px-3 ${
                  on ? 'bg-accent-wash text-accent' : s.level === 2 ? 'text-fg' : 'text-fg-2'
                } ${s.level === 2 ? 'text-[15px] font-medium' : 'text-[14px]'}`}
              >
                <span className="font-semibold text-accent tabular-nums">{s.number}</span>
                <span>{s.text}</span>
              </a>
            );
          })}
        </nav>
      )}
    </div>
  );
}

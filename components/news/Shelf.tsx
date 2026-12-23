'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/** Sideways row of cards. Swipes on touch; arrows appear for a mouse only when there is more to see. */
export function Shelf({ label, children }: { label: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: true });

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdge({
      start: el.scrollLeft < 8,
      end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8,
    });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  const move = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' });
  };

  const arrow =
    'absolute top-1/2 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-accent text-on-accent transition-colors hover:bg-accent-hover md:flex';

  return (
    <div className="relative">
      <div
        ref={ref}
        onScroll={measure}
        role="region"
        aria-label={label}
        tabIndex={0}
        className="shelf -mx-4 gap-4 px-4 scroll-px-4 md:mx-0 md:gap-5 md:px-0 md:scroll-px-0"
      >
        {children}
      </div>
      {!edge.start && (
        <button type="button" onClick={() => move(-1)} aria-label="เลื่อนกลับ" className={`${arrow} -left-4`}>
          <ChevronLeft size={22} aria-hidden />
        </button>
      )}
      {!edge.end && (
        <button type="button" onClick={() => move(1)} aria-label="เลื่อนต่อ" className={`${arrow} -right-4`}>
          <ChevronRight size={22} aria-hidden />
        </button>
      )}
    </div>
  );
}

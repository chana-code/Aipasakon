'use client';

import { useRef, useSyncExternalStore } from 'react';
import { ChevronDown } from 'lucide-react';

export type Step = {
  id: string;
  order: number;
  label: string;
  voice: string;
  meta: string;
  color: string;
  /** Path of the drawing standing on this step. */
  art: string;
  /** What opens under the stairs when the step is chosen. Rendered on the server. */
  panel: React.ReactNode;
};

/** Height of each step on a wide screen. The page title sits in the empty corner above the first two. */
const RISE = [236, 286, 346, 416, 496];
const WIDE = '(min-width: 1024px)';
const PICK = 'level-picked';

function onPick(changed: () => void) {
  const events = [PICK, 'hashchange', 'popstate'];
  events.forEach(e => window.addEventListener(e, changed));
  return () => events.forEach(e => window.removeEventListener(e, changed));
}
function onWidth(changed: () => void) {
  const query = window.matchMedia(WIDE);
  query.addEventListener('change', changed);
  return () => query.removeEventListener('change', changed);
}

/**
 * The five levels as a staircase the reader picks a place on. Wide screens: stairs on top, the chosen
 * level's lessons below, first level open. Phones: five rows, each opening in place, all closed at first
 * so every choice fits on one screen. The address is the only record of the choice (#vibe-coding), so a
 * level can be linked to, and Back from a lesson finds the page as it was left.
 */
export function LevelStairs({ steps, children }: { steps: Step[]; children: React.ReactNode }) {
  const hash = useSyncExternalStore(onPick, () => window.location.hash.slice(1), () => '');
  const wide = useSyncExternalStore(onWidth, () => window.matchMedia(WIDE).matches, () => false);
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const chosen = steps.find(s => s.id === hash)?.id;

  function choose(id: string) {
    const next = chosen === id && !wide ? undefined : id;
    history.replaceState(history.state, '', next ? `#${next}` : window.location.pathname);
    window.dispatchEvent(new Event(PICK));
    // On a phone the row above may have just closed, which would carry this one off the screen.
    if (next && !wide) requestAnimationFrame(() => buttons.current.get(id)?.scrollIntoView({ block: 'start' }));
  }

  return (
    <div className="flex flex-col gap-2.5 lg:grid lg:grid-cols-5 lg:gap-x-3 lg:gap-y-0">
      <div className="mb-5 lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:mb-0">{children}</div>
      {steps.map((s, i) => {
        // With nothing chosen the first level is open on wide screens only. CSS decides, so it is right before hydration too.
        const first = !chosen && i === 0;
        const on = chosen === s.id || (first && wide);
        const standing = chosen === s.id || first;
        return (
          <div key={s.id} className="contents">
            <h2 className="lg:row-start-1 lg:self-end lg:[grid-column:var(--col)]" style={{ '--col': i + 1 } as React.CSSProperties}>
              <button
                ref={el => { if (el) buttons.current.set(s.id, el); }}
                type="button"
                aria-expanded={on}
                aria-controls={`level-${s.id}`}
                onClick={() => choose(s.id)}
                className={`group flex w-full scroll-mt-[76px] cursor-pointer items-center gap-3 overflow-hidden rounded-[18px] py-3 pr-2 pl-4 text-left text-ink lg:h-[var(--rise)] lg:flex-col lg:items-stretch lg:gap-0 lg:rounded-[20px] lg:px-4 lg:pt-3 lg:pb-0 ${standing ? 'lg:rounded-b-none' : 'lg:mb-3'}`}
                style={{ background: s.color, '--rise': `${RISE[i]! + (standing ? 12 : 0)}px` } as React.CSSProperties}
              >
                <span className="w-7 shrink-0 text-[34px] leading-[1.2] font-extrabold tabular-nums lg:w-auto lg:text-[40px]">{s.order}</span>
                <span className="min-w-0 flex-1 lg:flex-none">
                  <span className="block text-[17px] leading-[1.45] font-bold text-balance underline-offset-4 group-hover:underline lg:text-[18px]">{s.voice}</span>
                  <span className="mt-0.5 flex items-center gap-x-1.5 text-[14px] leading-[1.5] font-medium flex-wrap lg:mt-1">
                    <span>{s.label}</span><span className="whitespace-nowrap">· {s.meta}</span>
                    <ChevronDown size={17} aria-hidden className={`shrink-0 transition-transform duration-150 lg:hidden ${on ? 'rotate-180' : ''}`} />
                  </span>
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.art} alt="" className="h-[76px] w-[92px] shrink-0 object-contain lg:mt-2 lg:h-auto lg:min-h-0 lg:w-full lg:flex-1 lg:object-bottom lg:pb-3" />
              </button>
            </h2>
            <div
              // Not the bare name in the address: the browser would jump here on Back instead of restoring the place.
              id={`level-${s.id}`}
              className={`${chosen === s.id ? 'block' : first ? 'hidden lg:block' : 'hidden'} pt-3 pb-8 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:border-t-[6px] lg:pt-12 lg:pb-0`}
              style={{ borderColor: s.color }}
            >
              {s.panel}
            </div>
          </div>
        );
      })}
    </div>
  );
}

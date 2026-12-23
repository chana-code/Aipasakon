'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Pause, Play } from 'lucide-react';

export type HeroSlide = {
  href: string;
  title: string;
  category: string;
  date: string;
  dateLabel: string;
  /** Rendered on the server and passed in, so no cover code ships to the browser. */
  cover: React.ReactNode;
  thumb: React.ReactNode;
};

const INTERVAL = 6000;

/** Top stories: a big stage and a rail. The rail is a list of links; hovering or focusing one puts it on stage. */
export function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const held = useRef(false);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      if (!held.current && !document.hidden) setIndex(i => (i + 1) % slides.length);
    }, INTERVAL);
    return () => clearInterval(id);
  }, [playing, slides.length]);

  const hold = () => { held.current = true; };
  const release = () => { held.current = false; };

  return (
    <div
      onMouseEnter={hold}
      onMouseLeave={release}
      onFocus={hold}
      onBlur={release}
      className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"
    >
      <div>
        <div
          className="grid touch-pan-y"
          onTouchStart={e => { touchX.current = e.touches[0]?.clientX ?? null; }}
          onTouchEnd={e => {
            const from = touchX.current;
            const to = e.changedTouches[0]?.clientX;
            touchX.current = null;
            if (from === null || to === undefined || Math.abs(to - from) < 40) return;
            setIndex(i => (i + (to < from ? 1 : -1) + slides.length) % slides.length);
          }}
        >
          {slides.map((s, i) => (
            <Link
              key={s.href}
              href={s.href}
              inert={i !== index}
              className={`group col-start-1 row-start-1 block no-underline transition-opacity duration-300 ${
                i === index ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            >
              <div className="overflow-hidden rounded-[16px] md:rounded-[20px]">{s.cover}</div>
              <p className="mt-4 flex gap-x-2.5 text-[14px] leading-[1.5]">
                <span className="font-semibold text-accent">{s.category}</span>
                <time dateTime={s.date} className="text-fg-3 tabular-nums">{s.dateLabel}</time>
              </p>
              <h2 className="mt-1 text-[20px] leading-[1.45] font-bold text-fg underline-offset-4 group-hover:underline md:text-[26px] md:leading-[1.4]">
                {s.title}
              </h2>
            </Link>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-1">
          <button
            type="button"
            onClick={() => setPlaying(p => !p)}
            aria-label={playing ? 'หยุดเลื่อนข่าวอัตโนมัติ' : 'เลื่อนข่าวอัตโนมัติ'}
            className="mr-1 -ml-1 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-fg-3 transition-colors hover:bg-card hover:text-fg"
          >
            {playing ? <Pause size={15} aria-hidden /> : <Play size={15} aria-hidden />}
          </button>
          {slides.map((s, i) => (
            <button
              key={s.href}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`ข่าวที่ ${i + 1}: ${s.title}`}
              aria-current={i === index}
              className="group/dot flex h-8 cursor-pointer items-center px-1"
            >
              <span
                className={`block h-1 rounded-full transition-all duration-200 ${
                  i === index ? 'w-9 bg-accent' : 'w-5 bg-line-strong group-hover/dot:bg-fg-3'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <ol className="hidden flex-col justify-between rounded-[20px] bg-card p-2 lg:flex">
        {slides.map((s, i) => (
          <li key={s.href}>
            <Link
              href={s.href}
              onMouseEnter={() => setIndex(i)}
              onFocus={() => setIndex(i)}
              className={`grid grid-cols-[136px_1fr] items-start gap-3 rounded-[14px] p-2 no-underline transition-colors ${
                i === index ? 'bg-sunk' : ''
              }`}
            >
              <div className="overflow-hidden rounded-[8px]">{s.thumb}</div>
              <div className="min-w-0">
                <p className="line-clamp-3 text-[14px] leading-[1.5] font-semibold text-fg">{s.title}</p>
                <time dateTime={s.date} className="text-[12px] leading-[1.5] text-fg-3 tabular-nums">{s.dateLabel}</time>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

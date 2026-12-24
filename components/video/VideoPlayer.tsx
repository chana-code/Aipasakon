'use client';

import { useRef, useState } from 'react';
import type { VideoText } from '@/lib/content/videos';
import { YouTubeEmbed } from './YouTubeEmbed';

/** Player with its chapter list. Picking a chapter starts the clip from there. */
export function VideoPlayer({ id, title, kind, chapters }: {
  id: string; title: string; kind: 'film' | 'short'; chapters: VideoText['chapters'];
}) {
  const [start, setStart] = useState<number | null>(null);
  const frame = useRef<HTMLDivElement>(null);
  const jump = (seconds: number) => {
    setStart(seconds);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    frame.current?.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
  };
  return (
    <>
      <div ref={frame}>
        <YouTubeEmbed key={start ?? 'top'} id={id} title={title} kind={kind} start={start ?? 0} autoplay={start !== null} />
      </div>
      {chapters.length > 1 && (
        <section className="mt-8">
          <h2 className="text-[20px] font-bold text-accent">ช่วงเวลาในคลิป</h2>
          <ol className="mt-3 grid gap-x-8 sm:grid-cols-2">
            {chapters.map(c => (
              <li key={c.seconds} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => jump(c.seconds)}
                  aria-label={`เล่นจากนาทีที่ ${c.time} ${c.label}`}
                  className="group grid w-full cursor-pointer grid-cols-[56px_1fr] py-3 text-left text-[16px] leading-[1.6]"
                >
                  <span className="font-semibold text-accent tabular-nums">{c.time}</span>
                  <span className={`transition-colors group-hover:text-accent ${start === c.seconds ? 'font-semibold text-accent' : 'text-fg-2'}`}>{c.label}</span>
                </button>
              </li>
            ))}
          </ol>
        </section>
      )}
    </>
  );
}

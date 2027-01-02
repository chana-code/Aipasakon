'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { Shot } from '@/lib/content/video-library';

/**
 * A still from the maker's own example, whole, on a stage of fixed shape. Upright clips stand in the
 * middle and wide ones fill it, so a mixed grid stays level, nothing is cut off and nothing jumps.
 */
export function ShotStage({ shot, alt }: { shot: Shot; alt: string }) {
  return (
    <span className="flex aspect-video items-center justify-center overflow-hidden rounded-[14px] bg-card">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={shot.src}
        alt={alt}
        width={shot.w}
        height={shot.h}
        loading="lazy"
        decoding="async"
        className={shot.w / shot.h >= 16 / 9 ? 'h-auto w-full' : 'h-full w-auto'}
      />
    </span>
  );
}

/** The bigger one, for a tool to start from. It moves only while on screen, and never when the reader asked for less motion. */
export function ExampleShot({ shot, loop, alt }: { shot: Shot; loop?: string | null; alt: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [moving, setMoving] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (loop && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) setMoving(true);
  }, [loop]);

  useEffect(() => {
    const el = video.current;
    if (!moving || !el) return;
    const seen = new IntersectionObserver(([entry]) => {
      if (entry!.isIntersecting && !paused) el.play().catch(() => {});
      else el.pause();
    }, { threshold: 0.35 });
    seen.observe(el);
    return () => seen.disconnect();
  }, [moving, paused]);

  const size = { aspectRatio: `${shot.w} / ${shot.h}`, width: `min(100%, ${Math.round((440 * shot.w) / shot.h)}px)` };
  return (
    <span className="relative flex justify-center overflow-hidden rounded-[18px] bg-card">
      {moving && loop ? (
        <video ref={video} src={loop} poster={shot.src} style={size} muted loop playsInline preload="none" aria-label={alt} className="block" />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={shot.src} alt={alt} width={shot.w} height={shot.h} style={size} loading="lazy" decoding="async" className="block h-auto" />
      )}
      {moving && (
        <button
          type="button"
          onClick={() => setPaused(v => !v)}
          aria-label={paused ? 'เล่นภาพเคลื่อนไหว' : 'หยุดภาพเคลื่อนไหว'}
          className="absolute right-3 bottom-3 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-ink text-white transition-colors hover:bg-accent hover:text-on-accent"
        >
          {paused ? <Play size={17} fill="currentColor" aria-hidden /> : <Pause size={17} fill="currentColor" aria-hidden />}
        </button>
      )}
    </span>
  );
}

'use client';

import { useState } from 'react';

/** Sharpest first. Every clip has the last one. */
const SOURCES = {
  film: ['maxresdefault', 'hqdefault'],
  short: ['oardefault', 'oar2', 'hqdefault'],
} as const;

/** YouTube answers a missing size with a 120px grey picture instead of an error the browser would notice. */
const MISSING_WIDTH = 120;

/** The clip's own YouTube cover. Films are 16:9, Shorts upright. */
export function VideoThumb({ id, kind, className = '' }: { id: string; kind: 'film' | 'short'; className?: string }) {
  const [step, setStep] = useState(0);
  const names = SOURCES[kind];
  const next = () => setStep(s => Math.min(s + 1, names.length - 1));
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      // An image that failed before the page came alive fires no event, so look at it once on mount too.
      ref={el => { if (el?.complete && el.naturalWidth <= MISSING_WIDTH && step < names.length - 1) next(); }}
      src={`https://i.ytimg.com/vi/${id}/${names[step]}.jpg`}
      alt=""
      loading="lazy"
      decoding="async"
      onError={next}
      onLoad={e => { if (e.currentTarget.naturalWidth <= MISSING_WIDTH) next(); }}
      className={`w-full object-cover ${kind === 'film' ? 'aspect-video' : 'aspect-[9/16]'} ${className}`}
    />
  );
}

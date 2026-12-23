'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useReduced } from './useReduced';
import { useEffect, useState } from 'react';

const LABEL = 'ผมถนัด';
const PHRASES = [
  'อธิบาย AI เป็นภาษาคน',
  'ทำเรื่องยาก ให้เข้าใจง่าย',
  'ใช้ AI ได้จริงในงาน',
  'เล่าจากมุมคนทำธุรกิจ',
];

export function SpecialtyBand() {
  const reduce = useReduced();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const id = setInterval(() => setI(n => (n + 1) % PHRASES.length), 2600);
    return () => clearInterval(id);
  }, [reduce, paused]);

  const pause = () => setPaused(true);
  const resume = () => setPaused(false);
  // Only resume when focus actually leaves the band, not when it moves between children.
  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) resume();
  };

  return (
    <section className="border-b border-line">
      <div
        data-rotating-band
        data-paused={paused ? 'true' : 'false'}
        role="group"
        aria-label="ความถนัดของผม (วางเมาส์หรือโฟกัสเพื่อหยุด)"
        tabIndex={0}
        onMouseEnter={pause}
        onMouseLeave={resume}
        onFocus={pause}
        onBlur={handleBlur}
        className="mx-auto flex max-w-[1200px] flex-col items-start gap-2 px-6 py-10 outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-page md:flex-row md:items-baseline md:gap-6 md:py-12"
      >
        <span className="text-[17px] font-medium text-fg-2">
          {LABEL}
        </span>
        <div className="relative h-[44px] overflow-hidden md:h-[60px]">
          {reduce ? (
            <span data-phrase className="block text-[30px] font-bold text-accent md:text-[44px]">
              {PHRASES[0]}
            </span>
          ) : (
            <AnimatePresence mode="wait">
              <motion.span
                key={i}
                data-phrase
                className="block text-[30px] font-bold text-accent md:text-[44px]"
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -40, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.2, 0.6, 0.2, 1] }}
              >
                {PHRASES[i]}
              </motion.span>
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
}

'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion, type Variants } from 'framer-motion';
import { useReduced } from './useReduced';
import { Doodle } from './Doodle';
import { AvatarMedia } from './AvatarMedia';
import { PlaneFlyby } from './PlaneFlyby';
import { NowPlaying } from './NowPlaying';
import { ToolStrip } from './ToolStrip';

/* ---- Editable copy (Ong: tweak freely) ---------------------------------- */
const COPY = {
  greeting: 'สวัสดีครับ ผมอ๋อง',
  headline: 'ผมทำให้ AI เข้าใจง่าย เป็นภาษาคน',
  sub: 'เรียนรู้ AI ตั้งแต่ศูนย์ จนใช้งานได้จริง — เล่าโดยคนทำธุรกิจ ไม่ใช่โปรแกรมเมอร์',
  ctaPrimary: 'เริ่มเรียนจากศูนย์',
  ctaPrimaryHref: '/what-is-ai',
  ctaSecondary: 'ดูบทเรียนทั้งหมด',
  ctaSecondaryHref: '/curriculum',
  nowPlaying: 'Lo-Fi เพื่อสมาธิ',
};
/* ------------------------------------------------------------------------- */


const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.2, 0.6, 0.2, 1] } },
};

export function Hero() {
  const reduce = useReduced();
  const initial = reduce ? 'show' : 'hidden';

  return (
    <section className="relative overflow-hidden bg-[var(--poster-sun)] text-ink">
      <div className="relative mx-auto grid max-w-[1200px] items-center gap-10 px-6 py-14 md:grid-cols-2 md:py-20">
        {/* ---- Left: copy ---- */}
        <motion.div variants={container} initial={initial} animate="show">
          <motion.p
            variants={item}
            className={`mb-3 text-[20px] font-semibold md:text-[22px]`}
          >
            {COPY.greeting}
          </motion.p>

          <motion.h1
            variants={item}
            className={`mb-6 text-[40px] font-extrabold leading-[1.28] md:text-[54px]`}
          >
            {COPY.headline}
          </motion.h1>

          <motion.p
            variants={item}
            className="mb-9 max-w-[480px] text-[17px] leading-[1.85]"
          >
            {COPY.sub}
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap items-center gap-4">
            <Link
              href={COPY.ctaPrimaryHref}
              className="group flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-[15px] font-semibold text-white no-underline transition-colors hover:bg-[#0B2A66]"
            >
              {COPY.ctaPrimary}
              <ArrowRight size={17} aria-hidden />
            </Link>
            <Link
              href={COPY.ctaSecondaryHref}
              className="rounded-full border-2 border-ink px-7 py-3 text-[15px] font-semibold text-ink no-underline transition-colors hover:bg-ink hover:text-white"
            >
              {COPY.ctaSecondary}
            </Link>
          </motion.div>
        </motion.div>

        {/* ---- Right: avatar + decorations ---- */}
        <div className="relative mx-auto w-full max-w-[420px]">
          {/* avatar card */}
          {/* plain wrapper — no opacity/transform/z so it does NOT create a stacking
              context, letting the avatar's mix-blend-mode:multiply key its white background
              against the page gradient */}
          <div className="relative">
            <AvatarMedia
              video="/landing/video/ong-hero.mp4"
              poster="/art/ong-hero.webp"
              priority
              className="mx-auto w-full"
            />
          </div>

          {/* floating doodles — balanced ring around the figure.
              left column = star (TL) · squares (ML) · rainbow (BL); top = flower;
              right column is held by the sticky note (TR) + now-playing (BR) widgets. */}
          <Doodle name="star" idle="float" size={42} className="-top-3 left-1" />
          <Doodle name="flower" idle="bob" size={48} className="-top-7 left-[42%]" />
          <Doodle name="squares" idle="spin" size={34} className="top-[42%] -left-6" />
          <Doodle name="rainbow" idle="bob" size={50} className="bottom-6 -left-3" />

          {/* paper plane orbits the avatar */}
          <PlaneFlyby />

          {/* tools-I-use strip, tucked under the avatar */}
          <ToolStrip />

        </div>
      </div>

      {/* now playing widget — lo-fi mini player, pinned to the viewport corner (self-positions
          fixed; kept OUTSIDE any framer-motion transform so `position: fixed` tracks the window) */}
      <NowPlaying />
    </section>
  );
}

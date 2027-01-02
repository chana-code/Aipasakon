import Link from 'next/link';
import { ArrowRight, Monitor } from 'lucide-react';
import type { Shot } from '@/lib/content/video-library';
import { ClipNote } from './ClipNote';
import { PhoneNote } from './PhoneNote';

export type ClipCard = {
  slug: string;
  href: string;
  kind: string;
  gives: string;
  on: string;
  thai: boolean;
  /** One of our own objects, shown when there is no example picture we may use. */
  img: string;
  /** The maker's own example, and who made it. */
  shot?: Shot;
  by?: string;
  /** A poster color. */
  color: string;
};

/** Pick the clip, not the tool: a small poster and one line for each kind, then the way to the whole library. */
export function ClipStarters({ cards, library, rights }: {
  cards: ClipCard[];
  library: { href: string; count: number };
  /** The line about who owns the pictures, made on the server. */
  rights: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="text-[19px] leading-[1.4] font-bold text-fg md:text-[21px]">อยากได้คลิปแบบไหน</h3>
      <p className="mt-1 text-[15px] leading-[1.7] text-fg-2">แต่ละแบบมีตัวเริ่มต้นให้หนึ่งตัว มือใหม่เริ่มจากตัวที่มีป้ายภาษาไทยได้เลย</p>
      <PhoneNote className="mt-2" />
      <ul className="mt-5 grid gap-x-5 gap-y-5 md:grid-cols-3 md:gap-y-8 lg:grid-cols-4">
        {cards.map(c => (
          <li key={c.slug}>
            <Link href={c.href} className="group grid grid-cols-[128px_1fr] items-start gap-x-4 no-underline md:block">
              <span
                className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[16px] md:aspect-[3/2] md:rounded-[18px]"
                style={{ background: `var(--poster-${c.color})` }}
              >
                {c.shot ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.shot.src} alt={`ตัวอย่าง${c.kind}`} width={c.shot.w} height={c.shot.h} loading="lazy" decoding="async" className="h-auto w-[88%] rounded-[6px] md:rounded-[10px]" />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.img} alt="" loading="lazy" decoding="async" className="h-[74%] w-[62%] object-contain md:h-[78%]" />
                )}
              </span>
              <span className="block min-w-0 md:mt-3.5">
                <span className="block text-[17px] leading-[1.45] font-semibold text-fg transition-colors group-hover:text-accent">{c.kind.replace('3 มิติ', '3\u00A0มิติ')}</span>
                <span className="mt-0.5 block text-[15px] leading-[1.6] text-fg-2">{c.gives}</span>
                <span className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] leading-[1.5] text-fg-3">
                  {c.thai && <span className="rounded-full bg-accent px-2.5 py-px font-semibold text-on-accent">ภาษาไทย</span>}
                  <span className="inline-flex items-center gap-1.5"><Monitor size={14} aria-hidden />{c.on}</span>
                </span>
                {c.by && <span className="mt-0.5 block text-[13px] leading-[1.5] text-fg-3">ภาพจาก {c.by}</span>}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {rights}

      <Link href={library.href} className="group mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 rounded-[18px] bg-card p-5 no-underline transition-colors hover:bg-sunk md:mt-8 md:p-6">
        <span className="min-w-0">
          <span className="block text-[19px] leading-[1.45] font-bold text-fg md:text-[21px]">คลัง Skill ทำวิดีโอแจกฟรี {library.count.toLocaleString('en-US')} ตัว</span>
          <span className="mt-0.5 block text-[15px] leading-[1.65] text-fg-2">แยกตามแนวคลิป พร้อมวิธีปรับให้เป็นแบบของคุณเอง</span>
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[15px] font-semibold text-on-accent transition-colors group-hover:bg-accent-hover">
          เปิดคลัง
          <ArrowRight size={17} aria-hidden />
        </span>
      </Link>
      <ClipNote className="mt-4" />
    </div>
  );
}

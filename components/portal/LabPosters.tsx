import Link from 'next/link';
import { Play } from 'lucide-react';
import type { Lab } from '@/lib/lab/registry';
import { artSrc, isDrawing, type CoverColor } from '@/lib/content/cover';

const LOOK: Record<string, { art: string; color: CoverColor }> = {
  'dissection-lab': { art: 'microscope', color: 'sun' },
  'harness-simulator': { art: 'satellite-dish', color: 'teal' },
  'after-send-walkthrough': { art: 'pigeon', color: 'sky' },
  'prompt-creator': { art: 'camera', color: 'blush' },
  'harness-replay': { art: 'gears', color: 'leaf' },
};

/** One hands-on lab: a poster with a play button, then what you will see. */
export function LabPoster({ lab }: { lab: Lab }) {
  const look = LOOK[lab.id] ?? { art: 'sprout-windows', color: 'teal' as const };
  const soon = lab.status === 'soon';
  const body = (
    <>
      <div
        className="relative flex aspect-[4/3] items-end justify-center overflow-hidden rounded-[18px] px-6 pt-6"
        style={{ background: `var(--poster-${look.color})` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={artSrc(look.art)}
          alt=""
          loading="lazy"
          className={`w-full object-contain ${isDrawing(look.art) ? 'h-[88%] pb-5' : 'h-full pb-6'}`}
        />
        {soon ? (
          <span className="absolute bottom-3 left-3 rounded-full bg-ink px-3.5 py-1.5 text-[14px] font-semibold text-white">เร็ว ๆ นี้</span>
        ) : (
          <span className="absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white transition-colors group-hover:bg-white group-hover:text-ink">
            <Play size={19} fill="currentColor" aria-hidden />
          </span>
        )}
      </div>
      <h3 className="mt-3.5 text-[17px] leading-[1.5] font-semibold text-fg transition-colors group-hover:text-accent">
        {lab.title_th}
        {lab.status === 'beta' && <span className="ml-2 text-[13px] whitespace-nowrap font-medium text-fg-3">ทดลองใช้</span>}
      </h3>
      <p className="mt-1 text-[14px] leading-[1.65] text-fg-2">{lab.blurb}</p>
    </>
  );
  // A lab that is not ready yet is shown, but is not a dead link.
  return soon ? <div>{body}</div> : <Link href={`/lab/${lab.id}`} className="group block no-underline">{body}</Link>;
}

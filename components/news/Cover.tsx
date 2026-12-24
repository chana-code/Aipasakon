import type { CSSProperties } from 'react';
import type { BlogPost } from '@/lib/content/blog';
import { LIBRARY, artSrc, coverFor, isDrawing, lineWidthEm, type Cover } from '@/lib/content/cover';

/** Share of the cover's width given to type; the drawing takes the rest. */
const TEXT_WIDTH = 52;

/** Each line is sized to fill the column, so short lines shout and long ones stay readable. */
function fitLine(line: string, max: number): string {
  return `${Math.min(max, TEXT_WIDTH / lineWidthEm(line)).toFixed(2)}cqw`;
}

/** Where the picture stands. Drawings keep their feet on the edge; photos float in the free half, wide ones run off it. */
function artBox(art: string): CSSProperties {
  if (art.startsWith('ong')) return { width: '46%', height: '86%', right: '-2%', bottom: 0, objectPosition: 'right bottom' };
  if (isDrawing(art)) return { width: '42%', height: '70%', right: '2%', bottom: '4%', objectPosition: 'right bottom' };
  const ratio = LIBRARY[art]?.ratio ?? 1;
  if (ratio > 1.35) return { width: '53%', height: '80%', right: '-12%', top: '10%', objectPosition: 'left center' };
  return { width: '38%', height: '84%', right: '3%', top: '8%', objectPosition: 'center' };
}

export function PosterArt({ cover, className = '' }: { cover: Cover; className?: string }) {
  const max = cover.lines.length > 2 ? 13 : 17;
  return (
    <div
      aria-hidden
      data-pagefind-ignore
      className={`relative aspect-video w-full overflow-hidden [container-type:inline-size] ${className}`}
      style={{ background: `var(--poster-${cover.color})`, color: 'var(--ink)' }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={artSrc(cover.art)}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute object-contain"
        style={artBox(cover.art)}
      />
      <div
        className="absolute inset-y-0 left-[5%] flex flex-col justify-center gap-[1.6cqw] font-extrabold"
        style={{ width: `${TEXT_WIDTH}%` }}
      >
        {cover.lines.map(line => (
          <span
            key={line}
            className="block whitespace-nowrap"
            style={{ fontSize: fitLine(line, max), lineHeight: 1.32 } as CSSProperties}
          >
            {line}
          </span>
        ))}
      </div>
    </div>
  );
}

/** The post's own image when it has one, otherwise its drawn poster. Always 16:9. */
export function PostCover({ post, className = '' }: { post: BlogPost; className?: string }) {
  if (post.cover) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={post.cover}
        alt=""
        loading="lazy"
        decoding="async"
        className={`aspect-video w-full object-cover ${className}`}
      />
    );
  }
  return <PosterArt cover={coverFor(post)} className={className} />;
}

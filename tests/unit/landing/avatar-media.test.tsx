import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';
import { AvatarMedia } from '@/components/landing/AvatarMedia';

describe('AvatarMedia first paint', () => {
  it('sends the still picture and leaves the video for later', () => {
    const html = renderToString(<AvatarMedia video="/v.mp4" poster="/p.webp" priority />);
    expect(html).toContain('src="/p.webp"');
    expect(html).toMatch(/fetchpriority="high"/i);
    expect(html).not.toContain('<video');
  });

  it('loads the picture lazily when it is not the main one', () => {
    const html = renderToString(<AvatarMedia video="/v.mp4" poster="/p.webp" />);
    expect(html).toContain('loading="lazy"');
    expect(html).not.toMatch(/fetchpriority="high"/i);
  });
});

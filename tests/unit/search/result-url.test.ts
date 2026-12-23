import { describe, it, expect } from 'vitest';
import { cleanResultUrl } from '@/lib/search/result-url';

describe('cleanResultUrl', () => {
  it('drops .html so the link opens a real page', () => {
    expect(cleanResultUrl('/blog/gemini-live-2026.html')).toBe('/blog/gemini-live-2026');
    expect(cleanResultUrl('/skills.html')).toBe('/skills');
  });

  it('turns the home file into the home address', () => {
    expect(cleanResultUrl('/index.html')).toBe('/');
  });

  it('keeps anchors and highlights', () => {
    expect(cleanResultUrl('/what-is-ai/history.html#section-2')).toBe('/what-is-ai/history#section-2');
  });

  it('leaves clean addresses alone', () => {
    expect(cleanResultUrl('/blog/reading-html')).toBe('/blog/reading-html');
    expect(cleanResultUrl('/')).toBe('/');
  });
});

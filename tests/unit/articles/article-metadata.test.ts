import { describe, it, expect, vi } from 'vitest';

vi.mock('@/lib/supabase/server', () => ({ createClient: vi.fn() }));

import { generateMetadata } from '@/app/articles/[slug]/page';
import { getGatedArticle } from '@/lib/content/gated-articles';

const meta = (slug: string) => generateMetadata({ params: Promise.resolve({ slug }) });

describe('members-only article metadata', () => {
  it('uses the article title and address instead of the homepage ones', async () => {
    const m = await meta('sample-locked');
    expect(m.title).toBe(getGatedArticle('sample-locked')!.title);
    expect(m.description).toBeTruthy();
    expect(m.alternates?.canonical).toBe('/articles/sample-locked');
  });

  it('stays out of search engines, known or unknown', async () => {
    expect((await meta('sample-locked')).robots).toEqual({ index: false });
    expect((await meta('nope')).robots).toEqual({ index: false });
  });
});

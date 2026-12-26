import { test, expect, type Page } from '@playwright/test';

const lessons = (page: Page) => page.locator('main ol a:visible');
const step = (page: Page, voice: string) => page.getByRole('button', { name: new RegExp(voice) });

test.describe('on a wide screen', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('opens on the first level and swaps lessons in place', async ({ page }) => {
    await page.goto('/curriculum');
    await expect(step(page, 'ยังไม่รู้เลย')).toHaveAttribute('aria-expanded', 'true');
    await expect(lessons(page)).toHaveCount(6);

    await step(page, 'ใช้ทุกวัน').click();
    await expect(page).toHaveURL(/#pro-usage$/);
    await expect(lessons(page)).toHaveCount(7);
    await expect(step(page, 'ยังไม่รู้เลย')).toHaveAttribute('aria-expanded', 'false');
  });
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test('shows all five choices at once, then opens the one tapped', async ({ page }) => {
    await page.goto('/curriculum');
    await expect(lessons(page)).toHaveCount(0);
    await expect(step(page, 'อยากมีเว็บ')).toBeInViewport();

    await step(page, 'อยากมีเว็บ').tap();
    await expect(lessons(page)).toHaveCount(19);
    await expect(page.getByRole('heading', { name: 'จากเครื่องเรา ขึ้นเว็บจริง' })).toBeVisible();

    // Choosing one higher up closes the long list below without losing the reader's place.
    await step(page, 'ใช้ทุกวัน').tap();
    await expect(lessons(page)).toHaveCount(7);
    await expect(step(page, 'ใช้ทุกวัน')).toBeInViewport();
    await step(page, 'ใช้ทุกวัน').tap();
    await expect(lessons(page)).toHaveCount(0);
  });

  test('Back from a lesson returns to the same level at the same place', async ({ page }) => {
    await page.goto('/curriculum');
    await step(page, 'อยากมีเว็บ').tap();
    const lesson = page.locator('main a[href="/vibe-coding/pointing-precisely"]');
    await lesson.scrollIntoViewIfNeeded();
    await lesson.tap();
    await expect(page.locator('h1')).toContainText('วิธีบอก AI');
    await page.goBack();
    await expect(lessons(page)).toHaveCount(19);
    await expect(lesson).toBeInViewport();
  });
});

test('every lesson is in the page for search engines, chosen or not', async ({ request }) => {
  const html = await (await request.get('/curriculum')).text();
  const links = new Set(html.match(/href="\/(what-is-ai|products|pro-usage|in-practice|vibe-coding)\/[\w-]+"/g));
  expect(links.size).toBe(42);
});

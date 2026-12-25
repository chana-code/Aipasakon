import { test, expect } from '@playwright/test';

test.describe('AI Lab', () => {
  test('hub renders with section groups and lab cards', async ({ page }) => {
    await page.goto('/lab');
    await expect(page.locator('h1')).toContainText('AI Lab');
    await expect(page.getByRole('heading', { name: 'AI คืออะไร' })).toBeVisible();
    await expect(page.locator('a[href="/lab/dissection-lab"]')).toBeVisible();
  });

  test('clicking a lab card opens its standalone page', async ({ page }) => {
    await page.goto('/lab');
    await page.locator('a[href="/lab/prompt-creator"]').first().click();
    await expect(page).toHaveURL(/\/lab\/prompt-creator$/);
    await expect(page.locator('iframe')).toBeVisible();
  });

  test('a standalone react lab page renders related chapters', async ({ page }) => {
    await page.goto('/lab/dissection-lab');
    await expect(page.getByText('บทเรียนที่เกี่ยวข้อง')).toBeVisible();
  });

  for (const id of ['harness-simulator', 'dissection-lab', 'harness-replay', 'prompt-creator', 'after-send-walkthrough']) {
    test(`${id} opens inside the site, and the lab itself runs`, async ({ page }) => {
      const missing: string[] = [];
      page.on('response', r => { if (r.url().includes('/lab-files/') && r.status() >= 400) missing.push(r.url()); });
      await page.goto(`/lab/${id}`);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{40,}/);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(`/lab/${id}$`));
      await expect(page.locator('nav a[href="/lab"]').first()).toBeAttached();
      await page.locator('iframe').scrollIntoViewIfNeeded();
      await expect(page.frameLocator('iframe').locator('button:visible').first()).toBeVisible();
      expect(missing).toEqual([]);
    });
  }

  test('old links to the raw lab files land on the lab pages', async ({ request }) => {
    for (const [from, to] of [
      ['/lab/harness-replay.html', '/lab/harness-replay'],
      ['/lab/what_happens_after_send_thai_steps.html', '/lab/after-send-walkthrough'],
    ] as const) {
      const res = await request.get(from, { maxRedirects: 0 });
      expect(res.status()).toBe(308);
      expect(res.headers().location).toContain(to);
    }
  });

  test('unknown lab id returns 404', async ({ page }) => {
    const res = await page.goto('/lab/does-not-exist');
    expect(res?.status()).toBe(404);
  });

  test('AI Lab appears in the top nav', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('nav a[href="/lab"]').first()).toBeVisible();
  });
});

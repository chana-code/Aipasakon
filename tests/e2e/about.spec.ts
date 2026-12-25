import { test, expect } from '@playwright/test';

test.describe('About page character', () => {
  test('starts as a picture, then the video takes over', async ({ page }) => {
    const order: string[] = [];
    page.on('request', r => { if (/ong-hero\.(webp|mp4)/.test(r.url())) order.push(r.url().split('.').pop()!); });
    await page.goto('/about');
    const video = page.locator('video[src*="ong-hero"]');
    await expect(video).toHaveCSS('visibility', 'visible');
    await expect(page.locator('img[src="/art/ong-hero.webp"]')).toHaveCount(0);
    expect(order[0]).toBe('webp');
  });

  test('the lower video waits until the reader gets there', async ({ page }) => {
    const faces: string[] = [];
    page.on('request', r => { if (r.url().includes('ong-face.mp4')) faces.push(r.url()); });
    await page.goto('/about');
    await expect(page.locator('video[src*="ong-hero"]')).toHaveCSS('visibility', 'visible');
    expect(faces).toEqual([]);
    await page.locator('img[src="/art/ong-portrait.webp"]').scrollIntoViewIfNeeded();
    await expect(page.locator('video[src*="ong-face"]')).toHaveCSS('visibility', 'visible');
  });

  test('reduced motion keeps the picture', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/about');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('img[src="/art/ong-hero.webp"]')).toBeVisible();
    await expect(page.locator('video')).toHaveCount(0);
  });
});

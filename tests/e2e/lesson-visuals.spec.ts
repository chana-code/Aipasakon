import { readdirSync } from 'node:fs';
import { test, expect } from '@playwright/test';

const LESSON = '/what-is-ai/how-it-trains';

for (const width of [390, 768, 1440]) {
  test(`lesson pictures fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(LESSON);
    await expect(page.locator('.lesson-figure')).toHaveCount(5);
    const spill = await page.evaluate(() => {
      const wide = document.documentElement.scrollWidth - document.documentElement.clientWidth;
      const outside = [...document.querySelectorAll('.lesson-figure')].flatMap(f => {
        const box = f.getBoundingClientRect();
        return [...f.querySelectorAll('*')].filter(e => {
          const r = e.getBoundingClientRect();
          return r.width > 0 && (r.left < box.left - 1 || r.right > box.right + 1);
        });
      }).length;
      return { wide, outside };
    });
    expect(spill).toEqual({ wide: 0, outside: 0 });
  });
}

test('a phone reader can see the sections, jump to one and see where they are', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(LESSON);
  await page.getByRole('button', { name: 'บทนี้มี 6 ตอน' }).click();
  const list = page.getByRole('navigation', { name: 'สารบัญของบทนี้' });
  await expect(list).toBeVisible();
  const box = (await list.boundingBox())!;
  expect(box.y + box.height).toBeLessThanOrEqual(844 - 60); // clear of the tab bar

  await list.getByRole('link', { name: /Post-training/ }).click();
  await expect(list).toBeHidden();
  await expect(page.getByRole('heading', { name: /ขั้นที่สอง Post-training/ })).toBeInViewport();
  await expect(page.getByRole('button', { name: /5\/6.*Post-training/ })).toBeVisible();
});

for (const level of ['what-is-ai', 'products', 'pro-usage', 'in-practice', 'vibe-coding']) {
  test(`every ${level} lesson has pictures that fit a phone, and a section bar`, async ({ page }) => {
    test.setTimeout(90_000);
    await page.setViewportSize({ width: 390, height: 844 });
    // Ads now and then edit the page before React has taken over, which React reports as an error of ours.
    await page.route(/googlesyndication|doubleclick/, r => r.abort());
    const errors: string[] = [];
    page.on('pageerror', e => errors.push(e.message));
    for (const file of readdirSync(`content/chapters/${level}`)) {
      const path = `/${level}/${file.replace('.mdx', '')}`;
      await page.goto(path);
      await expect(page.locator('[aria-controls="section-nav-list"]'), path).toBeVisible();
      const seen = await page.evaluate(() => ({
        pictures: document.querySelectorAll('.lesson-figure').length,
        wide: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      }));
      expect(seen.pictures, path).toBeGreaterThan(0);
      expect(seen.wide, path).toBe(0);
    }
    expect(errors).toEqual([]);
  });
}

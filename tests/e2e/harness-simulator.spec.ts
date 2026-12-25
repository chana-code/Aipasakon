import { test, expect, type Page } from '@playwright/test';

/** The simulator promised in lesson video 1. Each test starts from a fresh page. */
async function open(page: Page) {
  await page.goto('/lab/harness-simulator');
  const lab = page.frameLocator('iframe');
  await expect(lab.getByTestId('sim-honest')).toContainText('ไม่ได้ต่อ AI จริง');
  return lab;
}
const water = async (lab: Awaited<ReturnType<typeof open>>) =>
  Number(await lab.getByTestId('sim-meter').getAttribute('aria-valuenow'));

for (const [name, steps] of [['hello', 3], ['search', 6], ['file', 6]] as const) {
  test(`${name} example runs to the answer, and back to the first step`, async ({ page }) => {
    const lab = await open(page);
    await lab.getByTestId(`sim-example-${name}`).click();
    await expect(lab.getByTestId('sim-slip-rules')).toBeVisible();
    for (let i = 1; i < steps; i++) {
      await expect(lab.getByTestId('sim-count')).toHaveText(`ขั้นที่ ${i} จาก ${steps}`);
      await lab.getByTestId('sim-next').click();
    }
    await expect(lab.getByTestId('sim-seen')).toBeVisible();
    await expect(lab.getByTestId('sim-unseen')).toBeVisible();
    for (let i = 1; i < steps; i++) await lab.getByTestId('sim-back').click();
    await expect(lab.getByTestId('sim-count')).toHaveText(`ขั้นที่ 1 จาก ${steps}`);
  });
}

test('own text takes the plain path and is shown as text, never as markup', async ({ page }) => {
  const lab = await open(page);
  await lab.getByTestId('sim-input').fill('ลอง <img src=x onerror=alert(1)> ดู');
  await lab.getByTestId('sim-send').click();
  await expect(lab.getByTestId('sim-count')).toHaveText('ขั้นที่ 1 จาก 3');
  await expect(lab.getByTestId('sim-log')).toContainText('<img src=x');
  await expect(lab.locator('img')).toHaveCount(0);
});

test('the bottle fills, warns, and both ways out empty it', async ({ page }) => {
  const lab = await open(page);
  const start = await water(lab);
  await lab.getByTestId('sim-fill').click();
  await lab.getByTestId('sim-fill').click();
  await expect(lab.getByTestId('sim-state')).toContainText('ใกล้เต็ม');
  const near = await water(lab);
  expect(near).toBeGreaterThanOrEqual(70);

  await lab.getByTestId('sim-summarise').click();
  const summary = await water(lab);
  expect(summary).toBeLessThan(near / 2);
  expect(summary).toBeGreaterThan(start);
  await expect(lab.getByTestId('sim-log')).toContainText('แม่แพ้กุ้ง');

  await lab.getByTestId('sim-newchat').click();
  expect(await water(lab)).toBe(start);
});

test('fits a phone: no sideways scrolling, and the frame is as tall as its content', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  const lab = await open(page);
  await lab.getByTestId('sim-example-search').click();
  const frame = page.frames().find(f => f.url().includes('harness-simulator.html'))!;
  await expect.poll(() => frame.evaluate(() => document.documentElement.scrollHeight - innerHeight)).toBeLessThanOrEqual(1);
  expect(await frame.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});

test('opening a slip to read it pauses autoplay', async ({ page }) => {
  const lab = await open(page);
  await lab.getByTestId('sim-example-search').click();
  await lab.getByTestId('sim-play').click();
  await expect(lab.getByTestId('sim-play')).toHaveText('หยุดเล่น');
  await lab.getByTestId('sim-slip-rules').click();
  await expect(lab.getByTestId('sim-play')).toHaveText('เล่นอัตโนมัติ');
  await expect(lab.getByTestId('sim-slip-rules')).toHaveAttribute('aria-expanded', 'true');
});

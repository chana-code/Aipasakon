import { test, expect } from '@playwright/test';

test('use case hub filters by word and by plan, and opens the job', async ({ page }) => {
  await page.goto('/claude');
  await expect(page.locator('h1')).toHaveText('Claude ทำอะไรได้บ้าง');
  const count = page.locator('p[aria-live="polite"]');
  const all = parseInt((await count.textContent())!);
  expect(all).toBeGreaterThan(60);

  await page.getByRole('button', { name: 'เฉพาะที่ใช้ฟรีได้' }).click();
  const free = parseInt((await count.textContent())!);
  expect(free).toBeLessThan(all);
  await expect(page.getByText('ต้องมี Pro', { exact: true })).toHaveCount(0);

  await page.getByLabel('ค้นหางานที่ให้ Claude ทำ').fill('Excel');
  expect(parseInt((await count.textContent())!)).toBeLessThan(free);
  await page.getByRole('link', { name: /ล้างไฟล์ที่กรอกมาคนละแบบ/ }).click();
  await expect(page).toHaveURL(/\/claude\/excel#clean-data$/);
});

test('a job page has a prompt to copy and a link that opens it in Claude', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/claude/excel');
  const box = page.locator('#write-formula');
  await box.getByRole('button', { name: 'คัดลอก' }).click();
  await expect(box.getByText('คัดลอกแล้ว')).toBeVisible();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain('คอลัมน์ A คือวันที่ขาย');
  const href = await box.getByRole('link', { name: 'เปิดใน Claude' }).getAttribute('href');
  expect(new URL(href!).searchParams.get('q')).toBe(copied);
});

test('thai skills download as a zip Claude accepts', async ({ page, request }) => {
  await page.goto('/skills/thai');
  const links = page.locator('a[download]');
  const n = await links.count();
  expect(n).toBeGreaterThanOrEqual(6);
  for (let i = 0; i < n; i++) {
    const res = await request.get((await links.nth(i).getAttribute('href'))!);
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('zip');
    const body = await res.body();
    expect(body.subarray(0, 2).toString()).toBe('PK');
    expect(body.includes('/SKILL.md')).toBe(true);
  }
});

test('skills page leads to starters, the free Thai set and use cases', async ({ page }) => {
  await page.goto('/skills');
  await expect(page.getByRole('heading', { name: 'ไม่รู้จะเริ่มตัวไหน' })).toBeVisible();
  await expect(page.locator('main a[href="/skills/thai"]').first()).toBeVisible();
  await expect(page.locator('main a[href="/claude/excel"]').first()).toBeAttached();
});

test('new pages fit a phone without scrolling sideways', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ['/claude', '/claude/excel', '/skills', '/skills/thai']) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), path).toBeLessThanOrEqual(0);
  }
});

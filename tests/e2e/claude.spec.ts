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

test('skills page asks what you want done, and a tile jumps to that group', async ({ page }) => {
  await page.goto('/skills');
  const tiles = page.locator('#goals a[href^="#"]');
  await expect(tiles).toHaveCount(12);
  await tiles.filter({ hasText: 'ทำวิดีโอ' }).click();
  await expect(page).toHaveURL(/\/skills#video$/);
  const video = page.locator('section#video');
  await expect(video.getByRole('heading', { name: 'ทำวิดีโอ' })).toBeInViewport();
  await expect(video.getByText('เริ่มที่ตัวนี้')).toBeVisible();
  await expect(video.locator('a[href="/guide/ai-video"]')).toBeVisible();
  await expect(page.locator('main a[href="/skills/thai"]').first()).toBeVisible();
  await expect(page.locator('main a[href="/claude/excel"]').first()).toBeAttached();
});

test('skills search understands the job in everyday words', async ({ page }) => {
  await page.goto('/skills');
  const box = page.getByLabel('ค้นหาจากงานที่อยากทำ');
  await box.fill('ai ทำคลิป');
  await expect(page.locator('main a[href="/skills/remotion-skills"]')).toHaveCount(1);
  await expect(page.locator('section#video')).toHaveCount(0);
  await box.fill('ใบเสนอราคา');
  await expect(page.locator('main a[href="/skills/thai#thai-quotation"]')).toHaveCount(1);
  await box.fill('zzzz');
  await expect(page.getByText('ไม่พบตัวที่ตรงกับคำนี้')).toBeVisible();
  await box.fill('');
  await expect(page.locator('section#video')).toHaveCount(1);
});

test('a tool page leads back to the job it is for', async ({ page }) => {
  await page.goto('/skills/remotion-skills');
  await page.locator('nav[aria-label="ตำแหน่งในเว็บ"] a', { hasText: 'ทำวิดีโอ' }).click();
  await expect(page).toHaveURL(/\/skills#video$/);
});

test('new pages fit a phone without scrolling sideways', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ['/claude', '/claude/excel', '/skills', '/skills/thai']) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), path).toBeLessThanOrEqual(0);
  }
});

test('video library: pick a kind, see more, keep only what needs no key', async ({ page }) => {
  await page.goto('/skills');
  await page.locator('#video a[href="/skills/video"]').click();
  await page.locator('main a[href="/skills/video/studio"]').click();
  const pictured = page.locator('section', { has: page.getByRole('heading', { name: 'มีภาพตัวอย่าง', exact: true }) });
  const shown = pictured.locator('li:not([hidden])');
  await expect(shown).toHaveCount(12);
  await pictured.getByRole('button', { name: /^ดูอีก/ }).click();
  await expect(shown).toHaveCount(24);
  const free = page.getByRole('button', { name: /^ไม่ต้องใช้คีย์/ });
  const count = (await free.innerText()).match(/\d+/)![0];
  await free.click();
  await expect(page.locator('p[aria-live="polite"]')).toContainText(`${count} ตัว`);
});

test('video library: YouTube loads only after a tap, and a loop stays still for less motion', async ({ page }) => {
  const youtube: string[] = [];
  page.on('request', r => { if (/youtube/.test(r.url())) youtube.push(r.url()); });
  await page.goto('/skills/video/cartoon');
  const play = page.getByRole('button', { name: /^เล่นคลิปตัวอย่าง/ }).first();
  await play.scrollIntoViewIfNeeded();
  expect(youtube).toEqual([]);
  await play.click();
  await expect(page.locator('iframe[src^="https://www.youtube-nocookie.com/embed/"]')).toBeVisible();

  await page.goto('/skills/mapcast');
  await expect(page.locator('main video')).toHaveCount(1);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/skills/mapcast');
  await expect(page.locator('figure img')).toBeVisible();
  await expect(page.locator('main video')).toHaveCount(0);
});

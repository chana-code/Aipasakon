import { test, expect, type Page } from '@playwright/test';

type Node = { '@type': string | string[]; [k: string]: unknown };
const jsonLd = async (page: Page): Promise<Node[]> =>
  (await page.locator('script[type="application/ld+json"]').allTextContents()).flatMap(t => JSON.parse(t) as Node[]);

test('guide index leads to a guide that answers first', async ({ page }) => {
  await page.goto('/guide');
  await expect(page.locator('h1')).toHaveText('คู่มือ AI ภาษาไทย');
  await page.locator('main a[href="/guide/claude"]').first().click();
  await expect(page).toHaveURL(/\/guide\/claude$/);
  await expect(page.locator('h1')).toHaveCount(1);

  const answer = page.getByRole('region', { name: 'คำตอบสั้น ๆ' });
  await expect(answer).toBeInViewport();
  await expect(page.getByRole('heading', { name: 'แหล่งอ้างอิง' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'ข่าวเรื่อง Claude' })).toBeVisible();
});

test('every entry in a guide table of contents lands on a heading', async ({ page }) => {
  await page.goto('/guide/claude');
  const targets = await page.locator('nav[aria-label="สารบัญ"] a').evaluateAll(as => as.map(a => decodeURIComponent((a as HTMLAnchorElement).hash.slice(1))));
  expect(targets.length).toBeGreaterThan(4);
  for (const id of targets) expect(await page.locator(`[id="${id}"]`).count(), id).toBe(1);
});

test('questions given to search engines are on the page for people too', async ({ page }) => {
  for (const path of ['/', '/guide/claude', '/guide/th-ai-passport', '/skills', '/curriculum', '/what-is-ai/history']) {
    await page.goto(path);
    const faq = (await jsonLd(page)).filter(n => n['@type'] === 'FAQPage');
    const text = await page.locator('main').innerText();
    for (const page of faq) for (const q of page.mainEntity as { name: string }[]) expect(text, `${path}: ${q.name}`).toContain(q.name);
  }
});

test('a guide tells search engines when it was checked and where the facts came from', async ({ page }) => {
  await page.goto('/guide/claude-price');
  const article = (await jsonLd(page)).find(n => n['@type'] === 'Article')!;
  expect(article.dateModified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  expect((article.citation as unknown[]).length).toBeGreaterThanOrEqual(2);
  await expect(page.locator('table').first()).toContainText('Pro');
});

test('prompts copy with one click', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/guide/prompt-gemini-image');
  const block = page.locator('pre').first();
  await page.getByRole('button', { name: 'คัดลอก' }).first().click();
  await expect(page.getByRole('button', { name: 'คัดลอกแล้ว' })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe((await block.textContent())!.trim());
});

test('news stories and lessons point to the guide behind them', async ({ page }) => {
  await page.goto('/blog/claude-one-claude-docs-slides-2026');
  await expect(page.locator('main a[href^="/guide/claude"]').first()).toBeVisible();
  await page.goto('/vibe-coding/git');
  await expect(page.locator('h1')).toHaveText('Git คืออะไร GitHub คืออะไร ต่างกันยังไง');
  await expect(page.locator('#tldr')).toContainText('Git คือโปรแกรมเก็บประวัติการแก้ไขไฟล์');
});

test('sitemaps and feed list live pages only', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  const urls = [...sitemap.matchAll(/<loc>https:\/\/aipasakon\.com([^<]*)<\/loc>/g)].map(m => m[1] || '/');
  expect(urls).toContain('/guide/th-ai-passport');
  expect(urls).toContain('/videos');
  expect(urls).toContain('/videos/Z0iS6Ma3VzI');
  expect(urls, 'Shorts are not indexed').not.toContain('/videos/jRNE3iz0MTc');
  for (const u of urls.filter(u => u.startsWith('/guide'))) expect((await request.get(u)).status(), u).toBe(200);

  const rss = await request.get('/rss.xml');
  expect(rss.headers()['content-type']).toContain('application/rss+xml');
  expect(await rss.text()).toContain('<item>');
  expect((await request.get('/news-sitemap.xml')).status()).toBe(200);
});

test('guides fit a phone without scrolling sideways', async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  for (const path of ['/guide', '/guide/ai-price', '/guide/th-ai-passport', '/guide/prompt-gemini-image', '/guide/chatgpt-vs-gemini', '/skills/superpowers']) {
    await page.goto(path);
    const extra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(extra, path).toBeLessThanOrEqual(0);
  }
  await page.close();
});

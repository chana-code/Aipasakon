import { test, expect } from '@playwright/test';

test('home shows top stories, latest news and the lessons', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toContainText('อ่านรู้เรื่อง');
  for (const name of ['ข่าวล่าสุด', 'เรียน AI จากศูนย์', 'Skill ยอดนิยม', 'AI Lab']) {
    await expect(page.getByRole('heading', { name, exact: true })).toBeVisible();
  }
  await expect(page.locator('main a[href="/what-is-ai"]').first()).toBeVisible();
});

test('home never lists the same story in two sections', async ({ page }) => {
  await page.goto('/');
  // The first block is the carousel, where each story is both a slide and a rail entry.
  const hrefs = await page.locator('main section a[href^="/blog/"]:not([href*="/topic/"])').evaluateAll(as => as.map(a => a.getAttribute('href')));
  expect(hrefs.length).toBeGreaterThan(15);
  expect(new Set(hrefs).size).toBe(hrefs.length);
});

test('carousel dots change the story on stage', async ({ page }) => {
  await page.goto('/');
  const stage = page.locator('main a:not([inert]) h2').first();
  const before = await stage.textContent();
  await page.getByRole('button', { name: /^ข่าวที่ 3/ }).click();
  await expect(stage).not.toHaveText(before ?? '');
});

test('skill star counts on home match the skills page', async ({ page }) => {
  await page.goto('/');
  const ranked = await page.locator('main ol a[href^="/skills/"]').evaluateAll(as =>
    as.map(a => ({ href: a.getAttribute('href')!, stars: a.textContent!.match(/([\d.]+k?)ดาวบน GitHub/)![1] })),
  );
  expect(ranked).toHaveLength(6);
  await page.goto('/skills');
  for (const { href, stars } of ranked) {
    // The card is the nearest ancestor of its link that also carries the star badge.
    const card = page.locator('main div', { has: page.locator(`a[href="${href}"]`) }).filter({ has: page.locator('[title$="stars บน GitHub"]') }).last();
    await expect(card.locator('[title$="stars บน GitHub"]').first(), href).toHaveText(stars!);
  }
});

test('news index pages through every story', async ({ page }) => {
  await page.goto('/blog');
  await expect(page.locator('h1')).toHaveText('ข่าว AI');
  await page.getByRole('link', { name: 'หน้าถัดไป' }).click();
  await expect(page).toHaveURL(/\/blog\/page\/2$/);
  await expect(page.locator('h1')).toHaveText('ข่าว AI หน้า 2');
});

test('topic pages open from the strip and mark themselves current', async ({ page }) => {
  await page.goto('/blog');
  await page.locator('nav[aria-label="หัวข้อข่าว"] a[href="/blog/topic/safety"]').click();
  await expect(page.locator('h1')).toHaveText('ข่าว ความปลอดภัย');
  await expect(page.locator('nav[aria-label="หัวข้อข่าว"] a[aria-current="page"]')).toHaveText('ความปลอดภัย');
});

test('article keeps its address and shows body, highlights and related stories', async ({ page }) => {
  await page.goto('/blog/google-cloud-far-fewer-clicks-ai-search-2026');
  await expect(page.locator('h1')).toContainText('Google Cloud');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('.prose-chapter h2').first()).toBeVisible();
  await expect(page.getByRole('heading', { name: 'ข่าวเด่น' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'เรื่องที่เกี่ยวข้อง' })).toBeVisible();
});

test('chapter shows its title once', async ({ page }) => {
  await page.goto('/what-is-ai/history');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.getByText('TL;DR')).toBeVisible();
});

test('level index links to its chapters', async ({ page }) => {
  await page.goto('/what-is-ai');
  await expect(page.locator('h1')).toHaveText('AI คืออะไร');
  expect(await page.locator('main a[href^="/what-is-ai/"]').count()).toBeGreaterThanOrEqual(6);
});

test('curriculum, glossary, videos, about, 404', async ({ page }) => {
  await page.goto('/curriculum');
  await expect(page.locator('h1')).toHaveText('บทเรียน AI');

  await page.goto('/glossary');
  await expect(page.locator('h1')).toHaveText('คำศัพท์ AI');
  await page.getByPlaceholder(/ค้นหาคำศัพท์/).fill('token');
  await expect(page.locator('dt').filter({ hasText: /^token/i }).first()).toBeVisible();
  await expect(page.locator('dt').filter({ hasText: /^deployment/i })).toHaveCount(0);

  await page.goto('/videos');
  await expect(page.locator('h1')).toHaveText('วิดีโอ');
  expect(await page.locator('main a[href^="/videos/"]').count()).toBeGreaterThanOrEqual(5);
  await page.goto('/videos/KsRVa4ce1Rw');
  await expect(page.locator('iframe[src*="youtube-nocookie.com/embed/KsRVa4ce1Rw"]')).toBeVisible();
  await page.getByRole('button', { name: /เล่นจากนาทีที่ 1:39/ }).click();
  await expect(page.locator('iframe[src*="start=99"]')).toBeVisible();
  await expect(page.locator('main a[href="/blog/openai-eim1-goal-drift-2026"]')).toBeVisible();
  expect((await page.goto('/videos/no-such-clip'))?.status()).toBe(404);

  await page.goto('/about');
  await expect(page.locator('h1')).toContainText('ผมทำให้ AI เข้าใจง่าย');

  const res = await page.goto('/does-not-exist-XYZ');
  expect(res?.status()).toBe(404);
  await expect(page.getByText('ไม่เจอหน้านี้')).toBeVisible();
});

test('header search carries the words to the search page', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('searchbox', { name: 'ค้นหาในเว็บ' }).fill('Gemini');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/search\?q=Gemini$/);
  await expect(page.locator('h1')).toHaveText('ค้นหา');
});

test('search results open real pages', async ({ page, request }) => {
  // The index is a build product; `npm run dev` on a fresh clone does not have one.
  const index = await request.get('/pagefind/pagefind-ui.js');
  test.skip(index.status() !== 200, 'run `npm run build` first to create the search index');
  await page.goto('/search?q=Gemini');
  const links = page.locator('.pagefind-ui__result-link');
  await expect(links.first()).toBeVisible();
  for (const href of await links.evaluateAll(as => as.map(a => a.getAttribute('href')!))) {
    expect((await request.get(href)).status(), href).toBe(200);
  }
  await links.first().click();
  await expect(page.locator('h1')).toContainText('Gemini');
});

test('share card renders for a news cover', async ({ request }) => {
  const res = await request.get(`/og?art=ong-think&color=coral&title=${encodeURIComponent('แชตกับ AI\nกลายเป็นโฆษณา')}`);
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('image/png');
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('tab bar and menu work, and nothing scrolls sideways', async ({ page }) => {
    await page.goto('/');
    const tabs = page.getByRole('navigation', { name: 'เมนูลัด' });
    await expect(tabs).toBeVisible();
    await tabs.getByRole('link', { name: 'ข่าว' }).click();
    await expect(page).toHaveURL(/\/blog$/);

    await page.getByRole('button', { name: 'เปิดเมนู' }).click();
    await page.getByRole('navigation', { name: 'เมนู', exact: true }).getByRole('link', { name: 'คำศัพท์' }).click();
    await expect(page).toHaveURL(/\/glossary$/);
    await expect(page.getByRole('button', { name: 'เปิดเมนู' })).toBeVisible();

    for (const path of ['/', '/blog', '/curriculum', '/skills', '/about', '/what-is-ai/history']) {
      await page.goto(path);
      const extra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(extra, path).toBeLessThanOrEqual(0);
    }
  });
});

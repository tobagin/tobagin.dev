import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const routes = ['/', '/projects/', '/projects/rookery/', '/projects/karere/', '/projects/digger/', '/projects/openpak/', '/about/', '/writing/', '/resume/', '/contact/'];

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`primary pages fit and load at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      expect((await page.goto(route))?.ok()).toBe(true);
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
  });
}

test('keyboard navigation, mobile menu and theme persistence', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 850 });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.getByRole('button', { name: 'Open menu' }).click();
  await expect(page.getByRole('link', { name: 'Projects', exact: true })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();
  await page.getByRole('button', { name: 'Dark theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.getByRole('button', { name: 'Dark theme' })).toHaveAttribute('aria-pressed', 'true');
});

test('filter and reset the project directory', async ({ page }) => {
  await page.goto('/projects/');
  await page.getByRole('searchbox').fill('systemd podman');
  await expect(page.getByRole('status')).toHaveText('1 project');
  await expect(page.getByRole('heading', { name: 'Rookery' })).toBeVisible();
  await page.getByLabel('Category', { exact: true }).selectOption('Networking');
  await expect(page.getByRole('status')).toHaveText('No matching projects');
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(page.getByRole('status')).toHaveText('21 projects');
  await page.getByRole('link', { name: 'Read Karere case study' }).click();
  await expect(page).toHaveURL(/\/projects\/karere\/$/);
});

test('draft writing stays out of the archive and feed', async ({ page, request }) => {
  await page.goto('/writing/');
  await expect(page.getByText('Managing Podman with systemd Quadlets')).toHaveCount(0);
  const feed = await request.get('/rss.xml');
  expect(feed.ok()).toBe(true);
  expect(await feed.text()).not.toContain('Managing Podman with systemd Quadlets');
  expect((await request.get('/writing/quadlets/')).status()).toBe(404);
});

for (const theme of ['dark', 'light']) {
  test(`WCAG automated scan in ${theme} theme`, async ({ page }) => {
    await page.addInitScript((value) => localStorage.setItem('theme', value), theme);
    for (const route of routes) {
      await page.goto(route);
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      expect(results.violations, route).toEqual([]);
    }
  });
}

test('case-study code can be copied', async ({ context, page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Clipboard permission is configured for Chromium.');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/projects/digger/');
  await page.getByRole('button', { name: 'Copy code' }).click();
  await expect(page.getByRole('status')).toHaveText('Copied');
  expect((await page.evaluate(() => navigator.clipboard.readText())).trim()).toBe('dig +dnssec example.org AAAA');
});

test('project links and mobile navigation work without JavaScript', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 390, height: 850 } });
  await page.goto('/');
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Projects' }).click();
  await expect(page.locator('[data-project]')).toHaveCount(21);
  await page.getByRole('link', { name: 'Read Rookery case study' }).click();
  await expect(page.getByRole('heading', { name: 'Rookery', exact: true })).toBeVisible();
  await page.close();
});

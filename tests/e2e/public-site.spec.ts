import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';

import { publicRoutes } from '../../src/config/routes';

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  return errors;
}

test.describe('public pages', () => {
  for (const locale of ['ja', 'en'] as const) {
    for (const r of publicRoutes) {
      const url = `/${locale}${r.path === '/' ? '' : r.path}`;
      test(`${url} renders without errors`, async ({ page }) => {
        const errors = collectErrors(page);
        const res = await page.goto(url);
        expect(res?.status()).toBe(200);
        await expect(page.locator('html')).toHaveAttribute('lang', locale);
        await expect(page.locator('h1')).toHaveCount(1);
        await expect(page).toHaveTitle(/DOG WELLBEING CLUB/);
        // CSP 違反やハイドレーションエラーはコンソールエラーとして検出される
        expect(errors).toEqual([]);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow, 'no horizontal scroll').toBeLessThanOrEqual(0);
      });
    }
  }
});

test('root redirects to a locale', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/(ja|en)$/);
});

test('language switch keeps the current page', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop header switch');
  await page.goto('/ja/services/hotel');
  await page.getByTestId('language-switch').first().click();
  await expect(page).toHaveURL(/\/en\/services\/hotel$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('mobile menu opens, is navigable, and closes', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile only');
  await page.goto('/ja');
  await page.getByTestId('mobile-menu-button').click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await dialog.getByRole('link', { name: '会員プラン比較' }).click();
  await expect(page).toHaveURL(/\/ja\/membership$/);
  await expect(dialog).toBeHidden();
});

test('images are labelled as illustrative', async ({ page }) => {
  await page.goto('/ja/facilities/nagano');
  await expect(page.getByText('イメージ表現（実際の施設写真ではありません）').first()).toBeVisible();
  await expect(page.getByText(/計画段階/).first()).toBeVisible();
});

test('plans page shows provisional notice and unannounced prices', async ({ page }) => {
  await page.goto('/ja/membership');
  await expect(page.getByTestId('plans-provisional')).toBeVisible();
  await expect(page.getByText('料金は正式決定後に掲載').first()).toBeVisible();
  await expect(page.getByRole('heading', { name: 'SIGNATURE' }).first()).toBeVisible();
});

test.describe('accessibility (axe, WCAG 2.2 A/AA rules)', () => {
  for (const url of ['/ja', '/en', '/ja/membership', '/ja/apply', '/ja/login', '/ja/faq', '/ja/legal/privacy', '/ja/prototype/dashboard']) {
    test(`${url} has no serious violations`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(url);
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(serious.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
    });
  }
});

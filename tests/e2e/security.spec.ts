import { expect, test } from '@playwright/test';

test.describe('security headers', () => {
  test('public page sends strict headers and a per-request CSP nonce', async ({ request }) => {
    const a = await request.get('/ja');
    const b = await request.get('/ja');
    const h = a.headers();
    expect(h['content-security-policy']).toMatch(/script-src 'self' 'nonce-[^']+' 'strict-dynamic'/);
    expect(h['content-security-policy']).toContain("frame-ancestors 'none'");
    expect(h['content-security-policy']).not.toMatch(/script-src[^;]*unsafe-inline/);
    expect(h['content-security-policy']).not.toBe(b.headers()['content-security-policy']);
    expect(h['strict-transport-security']).toContain('max-age=');
    expect(h['x-content-type-options']).toBe('nosniff');
    expect(h['x-frame-options']).toBe('DENY');
    expect(h['referrer-policy']).toBe('strict-origin-when-cross-origin');
    expect(h['permissions-policy']).toContain('camera=()');
    expect(h['x-powered-by']).toBeUndefined();
    expect(h['x-robots-tag']).toBeUndefined();
  });

  test('login page is noindex and not cached', async ({ request }) => {
    const res = await request.get('/ja/login');
    expect(res.headers()['x-robots-tag']).toContain('noindex');
    expect(res.headers()['cache-control']).toContain('no-store');
  });
});

test.describe('access control (not authenticated)', () => {
  for (const path of ['/ja/member', '/en/member/bookings', '/ja/ops', '/ja/admin', '/ja/transport', '/ja/member/mfa']) {
    test(`${path} redirects to login with noindex`, async ({ request }) => {
      const res = await request.get(path, { maxRedirects: 0 });
      expect([307, 308]).toContain(res.status());
      expect(res.headers()['location']).toMatch(/\/(ja|en)\/login\?next=/);
      expect(res.headers()['x-robots-tag']).toContain('noindex');
    });
  }

  test('RSC/prefetch requests to member area are also blocked', async ({ request }) => {
    const res = await request.get('/ja/member', { maxRedirects: 0, headers: { RSC: '1', 'Next-Router-Prefetch': '1' } });
    expect([307, 308]).toContain(res.status());
  });

  test('login ignores external "next" targets', async ({ page }) => {
    await page.goto('/ja/login?next=https://evil.example');
    await expect(page.locator('input[name="next"]')).toHaveValue('/ja/member');
  });

  test('login is disabled with a clear notice when auth is not configured', async ({ page }) => {
    await page.goto('/ja/login');
    await expect(page.getByTestId('login-not-configured')).toBeVisible();
    await expect(page.locator('#login-email')).toBeDisabled();
  });
});

test.describe('SEO boundaries', () => {
  test('sitemap lists public pages only', async ({ request }) => {
    const xml = await (await request.get('/sitemap.xml')).text();
    expect(xml).toContain('/ja/membership</loc>');
    expect(xml).toContain('/en/apply</loc>');
    expect(xml).not.toContain('/login');
    expect(xml).not.toContain('/member<');
    expect(xml).not.toContain('/prototype');
  });

  test('non-production robots.txt disallows all crawling', async ({ request }) => {
    const txt = await (await request.get('/robots.txt')).text();
    expect(txt).toMatch(/Disallow: \//);
  });

  test('pages declare canonical and hreflang alternates', async ({ page }) => {
    await page.goto('/ja/services/training');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/ja\/services\/training$/);
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', /\/en\/services\/training$/);
  });
});

test.describe('prototype dashboard', () => {
  test('is clearly labelled as fictional and noindex', async ({ page }) => {
    const res = await page.goto('/ja/prototype/dashboard');
    expect(res?.headers()['x-robots-tag']).toContain('noindex');
    await expect(page.getByTestId('prototype-banner')).toContainText('架空');
    await expect(page.getByTestId('quota-list')).toContainText('1 / 5');
  });
});

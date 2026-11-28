import { describe, expect, it } from 'vitest';

import { matchesPrefix, protectedPrefixes, publicRoutes } from '@/config/routes';
import { safeNextPath } from '@/features/auth/safe-redirect';
import { buildCsp, generateNonce } from '@/lib/security/csp';
import { __resetRateLimitForTest, rateLimit } from '@/lib/security/rate-limit';

describe('safeNextPath (open redirect prevention)', () => {
  it('allows member-area relative paths', () => {
    expect(safeNextPath('/ja/member', 'ja')).toBe('/ja/member');
    expect(safeNextPath('/en/member/bookings?x=1', 'en')).toBe('/en/member/bookings?x=1');
  });
  it.each(['https://evil.example', '//evil.example', '/\\evil.example', '/ja/../admin', '/ja/admin', 'javascript:alert(1)', '/ja/member\n', 42])('rejects %s', (v) => {
    expect(safeNextPath(v, 'ja')).toBe('/ja/member');
  });
});

describe('CSP', () => {
  const csp = buildCsp({ nonce: 'abc123', isDev: false, supabaseUrl: 'https://proj.supabase.co' });
  it('uses nonce + strict-dynamic and no unsafe-inline/eval for scripts in production', () => {
    const script = csp.split('; ').find((d) => d.startsWith('script-src'))!;
    expect(script).toContain("'nonce-abc123'");
    expect(script).toContain("'strict-dynamic'");
    expect(script).not.toContain('unsafe-inline');
    expect(script).not.toContain('unsafe-eval');
  });
  it('blocks framing, objects and foreign form targets', () => {
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain("form-action 'self'");
    expect(csp).toContain('upgrade-insecure-requests');
  });
  it('allows only the configured Supabase origin for connections', () => {
    expect(csp).toMatch(/connect-src 'self' https:\/\/proj\.supabase\.co wss:\/\/proj\.supabase\.co/);
  });
  it('generates unique nonces', () => {
    expect(generateNonce()).not.toBe(generateNonce());
  });
});

describe('rate limit', () => {
  it('blocks after the limit within the window and resets afterwards', () => {
    __resetRateLimitForTest();
    const opts = { limit: 3, windowMs: 1000 };
    const t = 1_000_000;
    expect([1, 2, 3].map(() => rateLimit('k', opts, t).ok)).toEqual([true, true, true]);
    expect(rateLimit('k', opts, t + 10).ok).toBe(false);
    expect(rateLimit('k', opts, t + 1001).ok).toBe(true);
  });
});

describe('routing / indexing', () => {
  it('no protected area is listed as an indexable public route', () => {
    for (const r of publicRoutes) {
      expect(matchesPrefix(r.path, protectedPrefixes)).toBe(false);
    }
    expect(publicRoutes.find((r) => r.path === '/login')?.indexable).toBe(false);
    expect(matchesPrefix('/member/bookings', protectedPrefixes)).toBe(true);
    expect(matchesPrefix('/membership', protectedPrefixes)).toBe(false);
  });
});

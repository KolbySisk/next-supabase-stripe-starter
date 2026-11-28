import { describe, expect, it } from 'vitest';

import { publicRoutes } from '@/config/routes';
import { contentPages } from '@/content';
import { faq } from '@/content/faq';
import { home } from '@/content/home';
import { hasLocale, localeHref, matchLocale, switchLocalePath } from '@/i18n/config';
import { __dictionariesForTest } from '@/i18n/dictionaries';

function keyPaths(obj: unknown, prefix = ''): string[] {
  if (obj === null || typeof obj !== 'object' || Array.isArray(obj)) return [prefix];
  return Object.entries(obj as Record<string, unknown>).flatMap(([k, v]) => keyPaths(v, prefix ? `${prefix}.${k}` : k));
}

const SPECIAL_PAGES = ['/', '/membership', '/apply', '/visit', '/concierge', '/contact', '/faq', '/news', '/login'];

describe('i18n', () => {
  it('ja and en dictionaries have identical keys and no empty strings', () => {
    const { ja, en } = __dictionariesForTest;
    expect(keyPaths(en).sort()).toEqual(keyPaths(ja).sort());
    for (const d of [ja, en]) {
      for (const p of keyPaths(d)) {
        const v = p.split('.').reduce<unknown>((o, k) => (o as Record<string, unknown>)[k], d);
        expect(typeof v === 'string' && v.trim().length > 0, p).toBe(true);
      }
    }
  });

  it('matches Accept-Language', () => {
    expect(matchLocale('en-US,en;q=0.9')).toBe('en');
    expect(matchLocale('fr-FR,ja;q=0.5')).toBe('ja');
    expect(matchLocale('fr-FR')).toBe('ja');
    expect(matchLocale(null)).toBe('ja');
  });

  it('switches locale paths', () => {
    expect(switchLocalePath('/ja/services/hotel', 'en')).toBe('/en/services/hotel');
    expect(switchLocalePath('/en', 'ja')).toBe('/ja');
    expect(localeHref('en', '/')).toBe('/en');
    expect(hasLocale('de')).toBe(false);
  });
});

describe('content', () => {
  it('every public route has a page (special or content) in both languages', () => {
    for (const r of publicRoutes) {
      if (SPECIAL_PAGES.includes(r.path)) continue;
      const page = contentPages[r.path];
      expect(page, r.path).toBeDefined();
      expect(page?.ja.title && page?.en.title, r.path).toBeTruthy();
    }
  });

  it('home and FAQ are localised with matching structure', () => {
    expect(home.en.services.items.length).toBe(home.ja.services.items.length);
    expect(faq.en.length).toBe(faq.ja.length);
  });

  it('legal pages are clearly marked as drafts', () => {
    for (const [path, page] of Object.entries(contentPages)) {
      if (!path.startsWith('/legal/')) continue;
      expect(page.ja.legalDraft && page.en.legalDraft, path).toBe(true);
    }
  });

  it('does not present unconfirmed facilities as completed (Nagano page carries a planning notice)', () => {
    const blocks = contentPages['/facilities/nagano']!.ja.blocks;
    expect(blocks.some((b) => b.type === 'note' && b.tone === 'provisional')).toBe(true);
  });
});

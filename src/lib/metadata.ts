import type { Metadata } from 'next';

import { brand } from '@/config/brand';
import { type Locale, locales } from '@/i18n/config';

/**
 * ページ共通のメタデータ（canonical・hreflang・OGP）。
 * metadataBase は app/[locale]/layout.tsx で設定する。
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  noindex = false,
}: {
  locale: Locale;
  path: string;
  title?: string;
  description?: string;
  noindex?: boolean;
}): Metadata {
  const clean = path === '/' ? '' : path;
  const languages = Object.fromEntries(locales.map((l) => [l === 'ja' ? 'ja-JP' : 'en', `/${l}${clean}`]));
  const fullTitle = title ? `${title} | ${brand.name}` : `${brand.name} — ${brand.tagline[locale]}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: `/${locale}${clean}`, languages: { ...languages, 'x-default': `/ja${clean}` } },
    openGraph: {
      type: 'website',
      siteName: brand.name,
      title: fullTitle,
      description,
      url: `/${locale}${clean}`,
      locale: locale === 'ja' ? 'ja_JP' : 'en_US',
      alternateLocale: locale === 'ja' ? ['en_US'] : ['ja_JP'],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description },
    robots: noindex ? { index: false, follow: false, nocache: true } : { index: true, follow: true },
  };
}

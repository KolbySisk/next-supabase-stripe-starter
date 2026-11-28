export const locales = ['ja', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'ja';

export function hasLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

/** Accept-Language から最適なロケールを選ぶ（外部ライブラリ不要の簡易実装） */
export function matchLocale(acceptLanguage: string | null | undefined): Locale {
  if (!acceptLanguage) return defaultLocale;
  const ranked = acceptLanguage
    .split(',')
    .map((part) => {
      const [tag = '', ...params] = part.trim().split(';');
      const q = params.find((p) => p.trim().startsWith('q='));
      return { tag: tag.toLowerCase(), q: q ? Number(q.trim().slice(2)) || 0 : 1 };
    })
    .filter((x) => x.tag)
    .sort((a, b) => b.q - a.q);
  for (const { tag } of ranked) {
    const base = tag.split('-')[0];
    if (hasLocale(base)) return base;
  }
  return defaultLocale;
}

/** /ja/foo → /en/foo のようにロケールを差し替えたパスを返す */
export function switchLocalePath(pathname: string, to: Locale): string {
  const segments = pathname.split('/');
  if (hasLocale(segments[1])) {
    segments[1] = to;
    return segments.join('/') || `/${to}`;
  }
  return `/${to}${pathname === '/' ? '' : pathname}`;
}

export function localeHref(locale: Locale, path: string): string {
  if (path.startsWith('http') || path.startsWith('#') || path.startsWith('mailto:')) return path;
  const clean = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  return `/${locale}${clean}`;
}

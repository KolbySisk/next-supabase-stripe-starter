import { hasLocale } from '@/i18n/config';

/**
 * ログイン後の戻り先を検証する（オープンリダイレクト防止）。
 * 同一オリジンの相対パスかつ会員領域のみ許可。それ以外は既定の会員ホームへ。
 */
export function safeNextPath(next: unknown, locale: string): string {
  const fallback = `/${hasLocale(locale) ? locale : 'ja'}/member`;
  if (typeof next !== 'string' || next.length > 512) return fallback;
  if (!next.startsWith('/') || next.startsWith('//') || next.includes('\\') || /[\u0000-\u001f]/.test(next)) return fallback;
  try {
    const u = new URL(next, 'http://internal.invalid');
    if (u.origin !== 'http://internal.invalid') return fallback;
    const [, l, area] = u.pathname.split('/');
    if (!hasLocale(l) || area !== 'member') return fallback;
    return u.pathname + u.search;
  } catch {
    return fallback;
  }
}

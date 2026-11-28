/**
 * 日時は UTC で保存し、表示・会員利用期間の計算には Asia/Tokyo を用いる。
 * 日本は夏時間がないため +09:00 固定オフセットで計算できるが、表示は Intl を用いる。
 */
export const BUSINESS_TZ = 'Asia/Tokyo';
const JST_OFFSET_MS = 9 * 60 * 60 * 1000;

export function formatTokyo(date: Date, locale: 'ja' | 'en', opts: Intl.DateTimeFormatOptions = {}): string {
  return new Intl.DateTimeFormat(locale === 'ja' ? 'ja-JP' : 'en-GB', {
    timeZone: BUSINESS_TZ,
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    ...opts,
  }).format(date);
}

/** UTC の Date から、Asia/Tokyo における暦日（YYYY-MM-DD）を返す */
export function tokyoDateKey(date: Date): string {
  return new Date(date.getTime() + JST_OFFSET_MS).toISOString().slice(0, 10);
}

/** Asia/Tokyo の月初 00:00 を UTC の Date で返す（会員利用期間の月次集計に使用） */
export function tokyoMonthStartUtc(date: Date): Date {
  const local = new Date(date.getTime() + JST_OFFSET_MS);
  return new Date(Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), 1) - JST_OFFSET_MS);
}

/** 現在の Asia/Tokyo の暦日（YYYY-MM-DD） */
export function todayInTokyo(): string {
  return tokyoDateKey(new Date());
}

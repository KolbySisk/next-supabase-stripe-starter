/** 金額は日本円の整数で扱う。浮動小数点を使用しない（docs/MEMBERSHIP_RULES.md §6） */
export function assertYen(amount: number): number {
  if (!Number.isSafeInteger(amount)) throw new RangeError(`JPY amount must be a safe integer: ${amount}`);
  return amount;
}

export function formatJpy(amount: number, locale: 'ja' | 'en' = 'ja'): string {
  assertYen(amount);
  return new Intl.NumberFormat(locale === 'ja' ? 'ja-JP' : 'en-JP', {
    style: 'currency',
    currency: 'JPY',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * 税込金額から消費税額を算出（内税・切り捨て）。端数処理方針は経理確認が必要（docs/LEGAL_COMPLIANCE.md）。
 * rateBasisPoints: 10% = 1000
 */
export function taxFromInclusive(inclusiveJpy: number, rateBasisPoints: number): number {
  assertYen(inclusiveJpy);
  assertYen(rateBasisPoints);
  return Math.floor((inclusiveJpy * rateBasisPoints) / (10000 + rateBasisPoints));
}

/** 日割り計算（整数演算・切り捨て）。対象日数 / 月日数 */
export function prorateJpy(monthlyJpy: number, usedDays: number, daysInPeriod: number): number {
  assertYen(monthlyJpy);
  if (!Number.isInteger(usedDays) || !Number.isInteger(daysInPeriod) || daysInPeriod <= 0 || usedDays < 0) {
    throw new RangeError('invalid proration days');
  }
  return Math.floor((monthlyJpy * Math.min(usedDays, daysInPeriod)) / daysInPeriod);
}

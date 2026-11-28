import { describe, expect, it } from 'vitest';

import { tokyoDateKey, tokyoMonthStartUtc } from '@/lib/datetime';
import { assertYen, formatJpy, prorateJpy, taxFromInclusive } from '@/lib/money';

describe('money (integer JPY)', () => {
  it('rejects non-integer amounts', () => {
    expect(() => assertYen(100.5)).toThrow();
    expect(() => formatJpy(0.1 + 0.2)).toThrow();
  });
  it('formats yen', () => {
    expect(formatJpy(12000, 'ja')).toMatch(/12,000/);
  });
  it('computes inclusive consumption tax with integer math', () => {
    expect(taxFromInclusive(11000, 1000)).toBe(1000);
    expect(taxFromInclusive(10800, 800)).toBe(800);
    expect(taxFromInclusive(999, 1000)).toBe(90);
  });
  it('prorates with floor and clamps days', () => {
    expect(prorateJpy(31000, 10, 31)).toBe(10000);
    expect(prorateJpy(30000, 40, 30)).toBe(30000);
    expect(() => prorateJpy(30000, 1, 0)).toThrow();
  });
});

describe('Asia/Tokyo date handling', () => {
  it('UTC 15:00 on the last day of month is next day in Tokyo', () => {
    expect(tokyoDateKey(new Date('2026-11-30T15:00:00Z'))).toBe('2026-12-01');
    expect(tokyoDateKey(new Date('2026-11-30T14:59:59Z'))).toBe('2026-11-30');
  });
  it('month start in Tokyo expressed in UTC', () => {
    expect(tokyoMonthStartUtc(new Date('2026-11-30T15:30:00Z')).toISOString()).toBe('2026-11-30T15:00:00.000Z');
    expect(tokyoMonthStartUtc(new Date('2026-11-15T00:00:00Z')).toISOString()).toBe('2026-10-31T15:00:00.000Z');
  });
});

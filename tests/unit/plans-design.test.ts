import { readFileSync } from 'node:fs';
import path from 'node:path';

import { describe, expect, it } from 'vitest';

import provisional from '@/data/provisional/membership-plans.json';
import { planVersionSchema } from '@/features/membership/types';

describe('provisional plan data', () => {
  const plans = provisional.plans.map((p) => planVersionSchema.parse(p));
  it('defines the three provisional plans', () => {
    expect(plans.map((p) => p.planCode)).toEqual(['ESSENTIAL', 'SIGNATURE', 'PRESTIGE']);
  });
  it('is marked provisional and does not fabricate prices', () => {
    for (const p of plans) {
      expect(p.provisional).toBe(true);
      expect([p.monthlyFeeJpy, p.annualFeeJpy, p.enrollmentFeeJpy]).toEqual([null, null, null]);
    }
  });
  it('LIMITED entitlements carry quantities; others do not', () => {
    for (const e of plans.flatMap((p) => p.entitlements)) {
      if (e.accessType === 'LIMITED') expect(e.quantity).toBeGreaterThan(0);
      else expect(e.quantity).toBeNull();
    }
  });
});

/** WCAG 2.x のコントラスト比 */
function luminance(rgb: number[]) {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a: number[], b: number[]) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (l1 + 0.05) / (l2 + 0.05);
}

describe('design tokens meet WCAG AA contrast', () => {
  const css = readFileSync(path.resolve(__dirname, '../../src/styles/globals.css'), 'utf8');
  const tok = (name: string) => {
    const m = css.match(new RegExp(`--color-${name}:\\s*(\\d+) (\\d+) (\\d+)`));
    if (!m) throw new Error(name);
    return [Number(m[1]), Number(m[2]), Number(m[3])];
  };
  it.each([
    ['charcoal', 'ivory', 4.5],
    ['forest', 'ivory', 4.5],
    ['gold-ink', 'ivory', 4.5],
    ['stone', 'ivory', 4.5],
    ['alert', 'ivory', 4.5],
    ['ivory', 'deep', 4.5],
    ['ivory', 'forest', 4.5],
    ['gold', 'deep', 4.5],
    ['charcoal', 'beige', 4.5],
  ])('%s on %s ≥ %s:1', (fg, bg, min) => {
    expect(contrast(tok(fg), tok(bg))).toBeGreaterThanOrEqual(min);
  });
});

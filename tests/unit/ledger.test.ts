import { describe, expect, it } from 'vitest';

import { computeBalance, decideEntitlement, type LedgerEntry, LedgerError, resolveCancellation } from '@/features/membership/ledger';

const grant = (q: number): LedgerEntry => ({ id: `g${q}`, type: 'GRANT', quantity: q });

describe('entitlement ledger', () => {
  it('holds on booking and consumes on completion', () => {
    const b = computeBalance([grant(4), { id: 'h', type: 'HOLD', quantity: 2, bookingItemId: 'b1' }, { id: 'c', type: 'CONSUME', quantity: 2, bookingItemId: 'b1' }]);
    expect(b).toEqual({ granted: 4, held: 0, consumed: 2, available: 2 });
  });

  it('reduces availability while a hold is open', () => {
    expect(computeBalance([grant(4), { id: 'h', type: 'HOLD', quantity: 3, bookingItemId: 'b1' }]).available).toBe(1);
  });

  it('returns quota when a hold is released (cancellation in time)', () => {
    const b = computeBalance([grant(2), { id: 'h', type: 'HOLD', quantity: 2, bookingItemId: 'b1' }, { id: 'r', type: 'RELEASE', quantity: 2, bookingItemId: 'b1' }]);
    expect(b.available).toBe(2);
  });

  it('refund after consume restores availability', () => {
    const b = computeBalance([grant(1), { id: 'h', type: 'HOLD', quantity: 1, bookingItemId: 'b' }, { id: 'c', type: 'CONSUME', quantity: 1, bookingItemId: 'b' }, { id: 'f', type: 'REFUND', quantity: 1, reason: 'welfare stop' }]);
    expect(b.available).toBe(1);
  });

  it('rejects consuming more than was held, double release, and refunding more than consumed', () => {
    expect(() => computeBalance([grant(4), { id: 'c', type: 'CONSUME', quantity: 1, bookingItemId: 'x' }])).toThrow(LedgerError);
    expect(() =>
      computeBalance([grant(4), { id: 'h', type: 'HOLD', quantity: 1, bookingItemId: 'b' }, { id: 'r1', type: 'RELEASE', quantity: 1, bookingItemId: 'b' }, { id: 'r2', type: 'RELEASE', quantity: 1, bookingItemId: 'b' }])
    ).toThrow(LedgerError);
    expect(() => computeBalance([grant(1), { id: 'f', type: 'REFUND', quantity: 1 }])).toThrow(LedgerError);
  });

  it('requires a reason for manual adjustments and integer quantities', () => {
    expect(() => computeBalance([{ id: 'a', type: 'ADJUST', quantity: 1 }])).toThrow(/reason/);
    expect(computeBalance([{ id: 'a', type: 'ADJUST', quantity: -1, reason: 'correction' }, grant(3)]).available).toBe(2);
    expect(() => computeBalance([{ id: 'g', type: 'GRANT', quantity: 1.5 }])).toThrow(LedgerError);
  });

  it('applies expiry of carried-over quota', () => {
    expect(computeBalance([grant(4), { id: 'co', type: 'CARRYOVER', quantity: 2 }, { id: 'e', type: 'EXPIRE', quantity: 2 }]).available).toBe(4);
  });
});

describe('decideEntitlement', () => {
  const bal = (available: number) => ({ granted: available, held: 0, consumed: 0, available });
  it('UNLIMITED never consumes quota', () => {
    expect(decideEntitlement({ accessType: 'UNLIMITED' }, undefined, 5)).toEqual({ allowed: true, chargeType: 'INCLUDED', consumesQuota: false });
  });
  it('LIMITED consumes quota and blocks when exceeded', () => {
    expect(decideEntitlement({ accessType: 'LIMITED' }, bal(2), 2)).toMatchObject({ allowed: true, consumesQuota: true });
    expect(decideEntitlement({ accessType: 'LIMITED' }, bal(1), 2)).toEqual({ allowed: false, reason: 'QUOTA_EXCEEDED' });
  });
  it('LIMITED may overflow to pay-per-use when allowed', () => {
    expect(decideEntitlement({ accessType: 'LIMITED' }, bal(0), 1, { allowPayPerUseOverflow: true })).toMatchObject({ allowed: true, chargeType: 'PAY_PER_USE' });
  });
  it('PAY_PER_USE and NOT_AVAILABLE', () => {
    expect(decideEntitlement({ accessType: 'PAY_PER_USE' }, undefined, 1)).toMatchObject({ chargeType: 'PAY_PER_USE' });
    expect(decideEntitlement({ accessType: 'NOT_AVAILABLE' }, undefined, 1)).toEqual({ allowed: false, reason: 'NOT_AVAILABLE' });
    expect(decideEntitlement(undefined, undefined, 1)).toEqual({ allowed: false, reason: 'NOT_AVAILABLE' });
  });
  it('rejects non-positive requests', () => {
    expect(() => decideEntitlement({ accessType: 'UNLIMITED' }, undefined, 0)).toThrow();
  });
});

describe('resolveCancellation', () => {
  const rule = { freeCancellationHours: 48 };
  it('releases when cancelled before deadline, consumes after', () => {
    expect(resolveCancellation(rule, 72, 'MEMBER')).toBe('RELEASE');
    expect(resolveCancellation(rule, 47, 'MEMBER')).toBe('CONSUME');
  });
  it('always releases for facility, welfare or weather reasons', () => {
    for (const cause of ['FACILITY', 'WELFARE', 'WEATHER'] as const) expect(resolveCancellation(rule, 1, cause)).toBe('RELEASE');
  });
});

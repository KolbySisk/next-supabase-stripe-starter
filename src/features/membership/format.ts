import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { formatJpy } from '@/lib/money';

import type { Entitlement, UsageUnit } from './types';

export function unitLabel(unit: UsageUnit, d: Dictionary) {
  return { COUNT: d.plans.unitCount, HOUR: d.plans.unitHour, NIGHT: d.plans.unitNight, ONE_WAY: d.plans.unitOneWay, ROUND_TRIP: d.plans.unitRoundTrip }[unit];
}

export function formatEntitlement(e: Entitlement | undefined, d: Dictionary, locale: Locale): { main: string; sub?: string } {
  if (!e || e.accessType === 'NOT_AVAILABLE') return { main: d.plans.notAvailable };
  const scope = e.scope === 'DOG' ? d.plans.perDog : d.plans.perHousehold;
  if (e.accessType === 'UNLIMITED') return { main: d.plans.unlimited, sub: scope };
  if (e.accessType === 'PAY_PER_USE') {
    return { main: d.plans.payPerUse, sub: e.extraFeeJpy != null ? formatJpy(e.extraFeeJpy, locale) : undefined };
  }
  const period = e.period === 'MONTH' ? d.plans.month : e.period === 'YEAR' ? d.plans.year : '';
  const main = locale === 'ja' ? `${period}${e.quantity}${unitLabel(e.unit, d)}` : `${e.quantity} ${unitLabel(e.unit, d)} / ${period}`;
  return { main, sub: scope };
}

export function formatFee(amount: number | null, d: Dictionary, locale: Locale) {
  return amount == null ? d.plans.priceTbd : `${formatJpy(amount, locale)}${d.plans.taxIncluded}`;
}

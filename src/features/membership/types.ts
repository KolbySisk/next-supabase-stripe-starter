import { z } from 'zod';

/** 利用権限の形式（docs/MEMBERSHIP_RULES.md §2） */
export const accessTypes = ['UNLIMITED', 'LIMITED', 'PAY_PER_USE', 'NOT_AVAILABLE'] as const;
export type AccessType = (typeof accessTypes)[number];

/** 利用単位：回数・時間・泊数・片道・往復を区別する */
export const usageUnits = ['COUNT', 'HOUR', 'NIGHT', 'ONE_WAY', 'ROUND_TRIP'] as const;
export type UsageUnit = (typeof usageUnits)[number];

/** 利用上限の適用単位：犬単位 / 世帯単位 */
export const entitlementScopes = ['DOG', 'HOUSEHOLD'] as const;
export type EntitlementScope = (typeof entitlementScopes)[number];

export const entitlementPeriods = ['MONTH', 'YEAR', 'CONTRACT'] as const;
export type EntitlementPeriod = (typeof entitlementPeriods)[number];

export const serviceCodes = [
  'CAFE',
  'DAYCARE',
  'HOTEL',
  'TRAINING_PRIVATE',
  'TRAINING_GROUP',
  'REHAB',
  'GROUNDS',
  'NATURE_WALK',
  'TRANSPORT',
  'CONCIERGE',
] as const;
export type ServiceCode = (typeof serviceCodes)[number];

export const taxCategories = ['STANDARD_10', 'REDUCED_8', 'EXEMPT', 'NON_TAXABLE'] as const;

/** 金額は日本円の整数（円単位）。浮動小数点は使用しない */
const yen = z.number().int().nonnegative().nullable();

export const entitlementSchema = z
  .object({
    serviceCode: z.enum(serviceCodes),
    accessType: z.enum(accessTypes),
    unit: z.enum(usageUnits),
    scope: z.enum(entitlementScopes),
    period: z.enum(entitlementPeriods),
    /** LIMITED の場合の上限。UNLIMITED / PAY_PER_USE / NOT_AVAILABLE では null */
    quantity: z.number().int().positive().nullable(),
    carryoverMax: z.number().int().nonnegative().default(0),
    carryoverExpiryDays: z.number().int().positive().nullable().default(null),
    extraFeeJpy: yen.default(null),
    facilityCode: z.string().nullable().default(null),
  })
  .superRefine((e, ctx) => {
    if (e.accessType === 'LIMITED' && e.quantity == null) {
      ctx.addIssue({ code: 'custom', message: 'LIMITED requires quantity', path: ['quantity'] });
    }
    if (e.accessType !== 'LIMITED' && e.quantity != null) {
      ctx.addIssue({ code: 'custom', message: 'quantity is only allowed for LIMITED', path: ['quantity'] });
    }
    if (e.accessType === 'PAY_PER_USE' && e.extraFeeJpy === undefined) {
      ctx.addIssue({ code: 'custom', message: 'PAY_PER_USE should define extraFeeJpy (nullable = TBD)' });
    }
  });
export type Entitlement = z.infer<typeof entitlementSchema>;

export const planVersionSchema = z.object({
  planCode: z.string().regex(/^[A-Z][A-Z0-9_]{1,31}$/),
  version: z.number().int().positive(),
  name: z.object({ ja: z.string().min(1), en: z.string().min(1) }),
  summary: z.object({ ja: z.string(), en: z.string() }),
  monthlyFeeJpy: yen,
  annualFeeJpy: yen,
  enrollmentFeeJpy: yen,
  taxCategory: z.enum(taxCategories),
  contractMonths: z.number().int().positive().nullable(),
  maxDogs: z.number().int().positive(),
  extraDogFeeJpy: yen,
  priorityBookingDays: z.number().int().nonnegative(),
  maxConcurrentBookings: z.number().int().positive().nullable(),
  conciergeAccess: z.boolean(),
  acceptingApplications: z.boolean(),
  memberCapacity: z.number().int().positive().nullable(),
  sortOrder: z.number().int(),
  provisional: z.boolean(),
  entitlements: z.array(entitlementSchema),
});
export type PlanVersion = z.infer<typeof planVersionSchema>;

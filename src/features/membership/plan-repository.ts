import 'server-only';

import { getAppEnv, isSupabaseConfigured } from '@/config/env';
import provisional from '@/data/provisional/membership-plans.json';
import { createSupabaseServerClient } from '@/lib/supabase/server';

import { type PlanVersion, planVersionSchema } from './types';

export type PlanSource = 'database' | 'provisional';

/**
 * 公開中のプラン（各プランの最新公開バージョン）を取得する。
 * - Supabase 接続時: membership_plan_versions / plan_entitlements（RLS で公開済みのみ参照可）
 * - 未接続かつ非本番: 仮設定データ（src/data/provisional）
 * - 未接続かつ本番: 空配列（仮データを本番で表示しない）
 */
export async function getPublishedPlans(): Promise<{ plans: PlanVersion[]; source: PlanSource }> {
  if (isSupabaseConfigured()) {
    const plans = await fetchFromDatabase();
    if (plans) return { plans, source: 'database' };
  }
  if (getAppEnv() === 'production') return { plans: [], source: 'provisional' };
  const plans = provisional.plans.map((p) => planVersionSchema.parse(p));
  return { plans: plans.sort((a, b) => a.sortOrder - b.sortOrder), source: 'provisional' };
}

async function fetchFromDatabase(): Promise<PlanVersion[] | null> {
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from('published_plan_versions')
      .select('*, plan_entitlements(*)')
      .order('sort_order');
    if (error || !data) {
      console.error('[plans] failed to load published plans', error?.code);
      return null;
    }
    return data.map((row: Record<string, unknown>) => planVersionSchema.parse(mapRow(row)));
  } catch (e) {
    console.error('[plans] unexpected error', e instanceof Error ? e.name : 'unknown');
    return null;
  }
}

/* eslint-disable @typescript-eslint/no-explicit-any */
function mapRow(r: any) {
  return {
    planCode: r.plan_code,
    version: r.version,
    name: { ja: r.name_ja, en: r.name_en },
    summary: { ja: r.summary_ja ?? '', en: r.summary_en ?? '' },
    monthlyFeeJpy: r.monthly_fee_jpy,
    annualFeeJpy: r.annual_fee_jpy,
    enrollmentFeeJpy: r.enrollment_fee_jpy,
    taxCategory: r.tax_category,
    contractMonths: r.contract_months,
    maxDogs: r.max_dogs,
    extraDogFeeJpy: r.extra_dog_fee_jpy,
    priorityBookingDays: r.priority_booking_days,
    maxConcurrentBookings: r.max_concurrent_bookings,
    conciergeAccess: r.concierge_access,
    acceptingApplications: r.accepting_applications,
    memberCapacity: r.member_capacity,
    sortOrder: r.sort_order,
    provisional: r.is_provisional,
    entitlements: (r.plan_entitlements ?? []).map((e: any) => ({
      serviceCode: e.service_code,
      accessType: e.access_type,
      unit: e.unit,
      scope: e.scope,
      period: e.period,
      quantity: e.quantity,
      carryoverMax: e.carryover_max,
      carryoverExpiryDays: e.carryover_expiry_days,
      extraFeeJpy: e.extra_fee_jpy,
      facilityCode: e.facility_code,
    })),
  };
}
/* eslint-enable @typescript-eslint/no-explicit-any */

/**
 * 【架空のデモデータ】プロトタイプ表示専用。実在の人物・犬・予約とは一切関係ありません。
 * 本番環境では ENABLE_PROTOTYPES が無効の限り参照されない。
 */
import type { LedgerEntry } from '@/features/membership/ledger';
import type { ServiceCode } from '@/features/membership/types';

export const demoMember = {
  displayName: { ja: 'デモ 会員', en: 'Demo Member' },
  planCode: 'SIGNATURE',
  contract: { startsAt: '2026-04-01T00:00:00+09:00', endsAt: '2027-03-31T23:59:59+09:00' },
  nextBillingAt: '2026-12-01T00:00:00+09:00',
  pets: [
    {
      id: 'demo-pet-1',
      name: 'Sora（デモ）',
      breed: { ja: 'ミックス（架空）', en: 'Mixed breed (fictional)' },
      status: { ja: '長野複合施設に滞在中', en: 'Staying at the Nagano estate' },
      stayUntil: '2026-11-30T16:00:00+09:00',
    },
  ],
  nextBooking: {
    service: { ja: 'ホテル宿泊 2 泊＋往復送迎', en: '2-night stay + round-trip transfer' },
    startsAt: '2026-12-12T09:00:00+09:00',
  },
  staff: [
    { role: { ja: '担当トレーナー', en: 'Trainer' }, name: { ja: '担当者 A（架空）', en: 'Staff A (fictional)' } },
    { role: { ja: 'コンシェルジュ', en: 'Concierge' }, name: { ja: '担当者 B（架空）', en: 'Staff B (fictional)' } },
  ],
  timeline: [
    { time: '08:00', ja: '朝食（完食）', en: 'Breakfast (finished)' },
    { time: '09:00', ja: '自然散策 40 分', en: 'Nature walk, 40 min' },
    { time: '10:30', ja: 'トレーニング（呼び戻し練習）', en: 'Training (recall practice)' },
    { time: '12:00', ja: '昼食・休息', en: 'Lunch & rest' },
    { time: '14:00', ja: 'グラウンド（予定）', en: 'Grounds (scheduled)' },
  ],
  report: {
    date: '2026-11-27',
    ja: '食欲・飲水ともに良好。散策では落ち着いてにおいを嗅ぐ様子が見られました。午後はよく休息をとっています。',
    en: 'Good appetite and water intake. Calm and engaged sniffing on the walk; rested well in the afternoon.',
  },
  news: [
    { date: '2026-11-20', ja: '年末年始の送迎スケジュールについて（デモ）', en: 'Year-end transfer schedule (demo)' },
  ],
  /** 今月分の台帳（デモ） */
  ledger: {
    HOTEL: [
      { id: 'l1', type: 'GRANT', quantity: 4 },
      { id: 'l2', type: 'CARRYOVER', quantity: 1 },
      { id: 'l3', type: 'HOLD', quantity: 2, bookingItemId: 'bi-1' },
      { id: 'l4', type: 'CONSUME', quantity: 2, bookingItemId: 'bi-1' },
      { id: 'l5', type: 'HOLD', quantity: 2, bookingItemId: 'bi-2' },
    ],
    TRANSPORT: [
      { id: 't1', type: 'GRANT', quantity: 4 },
      { id: 't2', type: 'HOLD', quantity: 1, bookingItemId: 'bi-3' },
      { id: 't3', type: 'CONSUME', quantity: 1, bookingItemId: 'bi-3' },
      { id: 't4', type: 'HOLD', quantity: 1, bookingItemId: 'bi-4' },
    ],
    DAYCARE: [
      { id: 'd1', type: 'GRANT', quantity: 4 },
      { id: 'd2', type: 'HOLD', quantity: 1, bookingItemId: 'bi-5' },
      { id: 'd3', type: 'RELEASE', quantity: 1, bookingItemId: 'bi-5', reason: 'cancelled-in-time' },
    ],
    TRAINING_PRIVATE: [
      { id: 'p1', type: 'GRANT', quantity: 2 },
      { id: 'p2', type: 'HOLD', quantity: 1, bookingItemId: 'bi-6' },
      { id: 'p3', type: 'CONSUME', quantity: 1, bookingItemId: 'bi-6' },
    ],
  } satisfies Partial<Record<ServiceCode, LedgerEntry[]>>,
};

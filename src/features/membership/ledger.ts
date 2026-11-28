/**
 * 利用回数台帳（entitlement_ledger）の純粋ロジック。
 * 残数は上書きせず、追記型の台帳エントリの集計として算出する（docs/BOOKING_RULES.md §4）。
 * DB 側では同等の集計を排他制御付きトランザクション内で行う（Phase 02）。
 */
import type { AccessType, Entitlement } from './types';

export const ledgerEntryTypes = [
  'GRANT', // 期間開始時の付与
  'CARRYOVER', // 前期間からの繰越（有効期限付き）
  'HOLD', // 予約時の仮確保
  'RELEASE', // キャンセル等による仮確保の解除（返還）
  'CONSUME', // 利用完了・規定によるキャンセル消費での確定
  'REFUND', // 確定消費後の返還（施設都合・福祉上の中止等）
  'ADJUST', // 管理者による調整（理由必須・監査ログ対象）
  'EXPIRE', // 期限切れによる失効
] as const;
export type LedgerEntryType = (typeof ledgerEntryTypes)[number];

export type LedgerEntry = {
  id: string;
  type: LedgerEntryType;
  /** 常に正の整数。符号は type により決まる（ADJUST のみ符号付き） */
  quantity: number;
  /** HOLD と RELEASE/CONSUME を結ぶ予約明細 ID */
  bookingItemId?: string;
  reason?: string;
};

export type LedgerBalance = {
  /** 付与＋繰越＋返還＋調整−失効 */
  granted: number;
  /** 仮確保中（未確定） */
  held: number;
  /** 確定消費 */
  consumed: number;
  /** 新規予約に使用可能な数 */
  available: number;
};

export class LedgerError extends Error {}

export function computeBalance(entries: readonly LedgerEntry[]): LedgerBalance {
  let granted = 0;
  let held = 0;
  let consumed = 0;
  const openHolds = new Map<string, number>();

  for (const e of entries) {
    if (!Number.isInteger(e.quantity)) throw new LedgerError(`non-integer quantity in ${e.id}`);
    if (e.type !== 'ADJUST' && e.quantity <= 0) throw new LedgerError(`quantity must be positive in ${e.id}`);
    switch (e.type) {
      case 'GRANT':
      case 'CARRYOVER':
        granted += e.quantity;
        break;
      case 'ADJUST':
        if (!e.reason) throw new LedgerError(`ADJUST requires reason (${e.id})`);
        granted += e.quantity;
        break;
      case 'EXPIRE':
        granted -= e.quantity;
        break;
      case 'HOLD': {
        if (!e.bookingItemId) throw new LedgerError(`HOLD requires bookingItemId (${e.id})`);
        held += e.quantity;
        openHolds.set(e.bookingItemId, (openHolds.get(e.bookingItemId) ?? 0) + e.quantity);
        break;
      }
      case 'RELEASE':
      case 'CONSUME': {
        const key = e.bookingItemId;
        const open = key ? openHolds.get(key) ?? 0 : 0;
        if (!key || open < e.quantity) throw new LedgerError(`${e.type} exceeds open hold (${e.id})`);
        openHolds.set(key, open - e.quantity);
        held -= e.quantity;
        if (e.type === 'CONSUME') consumed += e.quantity;
        break;
      }
      case 'REFUND':
        if (e.quantity > consumed) throw new LedgerError(`REFUND exceeds consumed (${e.id})`);
        consumed -= e.quantity;
        break;
    }
  }
  return { granted, held, consumed, available: granted - held - consumed };
}

export type EntitlementDecision =
  | { allowed: true; chargeType: 'INCLUDED' | 'PAY_PER_USE'; consumesQuota: boolean }
  | { allowed: false; reason: 'NOT_AVAILABLE' | 'QUOTA_EXCEEDED' };

/**
 * プランの利用権限に基づく判定。
 * ※ ここで allowed=true でも、施設収容能力・犬の体調・休息時間・安全基準・スタッフ資格等の
 *   運営上の確認（docs/BOOKING_RULES.md §3）を別途すべて満たす必要がある。
 */
export function decideEntitlement(
  entitlement: Pick<Entitlement, 'accessType'> | undefined,
  balance: LedgerBalance | undefined,
  requested: number,
  { allowPayPerUseOverflow = false }: { allowPayPerUseOverflow?: boolean } = {}
): EntitlementDecision {
  if (!Number.isInteger(requested) || requested <= 0) throw new LedgerError('requested must be a positive integer');
  const access: AccessType = entitlement?.accessType ?? 'NOT_AVAILABLE';
  switch (access) {
    case 'NOT_AVAILABLE':
      return { allowed: false, reason: 'NOT_AVAILABLE' };
    case 'UNLIMITED':
      return { allowed: true, chargeType: 'INCLUDED', consumesQuota: false };
    case 'PAY_PER_USE':
      return { allowed: true, chargeType: 'PAY_PER_USE', consumesQuota: false };
    case 'LIMITED': {
      const available = balance?.available ?? 0;
      if (available >= requested) return { allowed: true, chargeType: 'INCLUDED', consumesQuota: true };
      if (allowPayPerUseOverflow) return { allowed: true, chargeType: 'PAY_PER_USE', consumesQuota: false };
      return { allowed: false, reason: 'QUOTA_EXCEEDED' };
    }
  }
}

export type CancellationRule = {
  /** 開始時刻の何時間前までのキャンセルなら返還するか（契約バージョンに従う） */
  freeCancellationHours: number;
};

export type CancellationCause = 'MEMBER' | 'FACILITY' | 'WELFARE' | 'WEATHER';

/**
 * キャンセル時に仮確保をどう処理するかを決める。
 * 施設都合・福祉上の中止・天候による中止は会員の不利益にしない（常に返還）。
 */
export function resolveCancellation(
  rule: CancellationRule,
  hoursBeforeStart: number,
  cause: CancellationCause
): 'RELEASE' | 'CONSUME' {
  if (cause !== 'MEMBER') return 'RELEASE';
  return hoursBeforeStart >= rule.freeCancellationHours ? 'RELEASE' : 'CONSUME';
}

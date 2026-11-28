import 'server-only';

/**
 * 固定ウィンドウ方式の簡易レート制限（プロセス内メモリ）。
 * 【制限事項】サーバーレス環境ではインスタンス間で共有されないため、本番では
 *  WAF / エッジのレート制限、または DB・KV ベースの制限に置き換える（docs/SECURITY_POLICY.md §6）。
 */
type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();
const MAX_KEYS = 10_000;

export function rateLimit(key: string, { limit, windowMs }: { limit: number; windowMs: number }, now = Date.now()) {
  const b = buckets.get(key);
  if (!b || b.resetAt <= now) {
    if (buckets.size >= MAX_KEYS) {
      for (const [k, v] of buckets) if (v.resetAt <= now) buckets.delete(k);
      if (buckets.size >= MAX_KEYS) buckets.clear();
    }
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, remaining: limit - 1 };
  }
  b.count += 1;
  return { ok: b.count <= limit, remaining: Math.max(0, limit - b.count) };
}

export function __resetRateLimitForTest() {
  buckets.clear();
}

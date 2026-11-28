/**
 * Content Security Policy の組み立て。nonce はリクエストごとに生成する（src/proxy.ts）。
 * - script-src: nonce + strict-dynamic（インラインスクリプトは nonce 付きのみ）
 * - style-src: 'unsafe-inline' を許容（Radix UI 等のインライン style 属性のため。リスク評価は THREAT_MODEL.md）
 * - 外部送信先は Supabase のみ（解析・広告タグは未導入）
 */
export function buildCsp({ nonce, isDev, supabaseUrl }: { nonce: string; isDev: boolean; supabaseUrl?: string }) {
  const connect = ["'self'"];
  if (supabaseUrl) {
    try {
      const u = new URL(supabaseUrl);
      connect.push(u.origin, `wss://${u.host}`);
    } catch {
      // 不正な URL は無視
    }
  }
  if (isDev) connect.push('ws:');

  const directives: Record<string, string[]> = {
    'default-src': ["'self'"],
    'script-src': ["'self'", `'nonce-${nonce}'`, "'strict-dynamic'", ...(isDev ? ["'unsafe-eval'"] : [])],
    'style-src': ["'self'", "'unsafe-inline'"],
    'img-src': ["'self'", 'blob:', 'data:'],
    'font-src': ["'self'"],
    'connect-src': connect,
    'media-src': ["'self'"],
    'object-src': ["'none'"],
    'base-uri': ["'self'"],
    'form-action': ["'self'"],
    'frame-ancestors': ["'none'"],
    'frame-src': ["'none'"],
    'worker-src': ["'self'", 'blob:'],
    'manifest-src': ["'self'"],
  };
  const parts = Object.entries(directives).map(([k, v]) => `${k} ${v.join(' ')}`);
  if (!isDev) parts.push('upgrade-insecure-requests');
  return parts.join('; ');
}

export function generateNonce(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return btoa(String.fromCharCode(...bytes));
}

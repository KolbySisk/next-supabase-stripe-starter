import 'server-only';

import { headers } from 'next/headers';

/**
 * レート制限用のクライアント識別子。IP アドレスそのものは保存・記録しない（SHA-256 でハッシュ化）。
 */
export async function getClientKey(scope: string): Promise<string> {
  const h = await headers();
  const ip = (h.get('x-forwarded-for')?.split(',')[0] ?? h.get('x-real-ip') ?? 'unknown').trim();
  const data = new TextEncoder().encode(`${scope}:${ip}:${process.env.RATE_LIMIT_SALT ?? 'dev-salt'}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest).slice(0, 16), (b) => b.toString(16).padStart(2, '0')).join('');
}

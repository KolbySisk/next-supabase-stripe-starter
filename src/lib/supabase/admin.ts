import 'server-only';

import { createClient } from '@supabase/supabase-js';

/**
 * service_role クライアント（RLS をバイパス）。
 * 用途は「検証済みの公開フォーム送信の保存」等、サーバー内で完結する限定的な処理のみ。
 * 利用者のリクエストに基づくデータ参照には使用しないこと（docs/SECURITY_POLICY.md §4.3）。
 */
export function createSupabaseAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) throw new Error('Supabase admin is not configured');
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

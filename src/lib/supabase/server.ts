import 'server-only';

import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

/**
 * リクエスト単位の Supabase クライアント（利用者の権限＝RLS が適用される）。
 * サーバー専用。ブラウザには anon key 以外を渡さない。
 */
export async function createSupabaseServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) throw new Error('Supabase is not configured');
  const cookieStore = await cookies();

  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, { ...options, httpOnly: true, secure: true, sameSite: 'lax' });
          }
        } catch {
          // Server Component から呼ばれた場合は set できない（proxy がセッションを更新する）
        }
      },
    },
  });
}

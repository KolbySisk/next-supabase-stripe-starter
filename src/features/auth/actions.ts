'use server';

import { redirect } from 'next/navigation';
import { z } from 'zod';

import { isSupabaseConfigured } from '@/config/env';
import { getClientKey } from '@/lib/security/client-key';
import { rateLimit } from '@/lib/security/rate-limit';
import { createSupabaseServerClient } from '@/lib/supabase/server';

import { safeNextPath } from './safe-redirect';

export type LoginState = { status: 'idle' } | { status: 'error'; code: 'invalid' | 'locked' | 'notConfigured' };

const loginSchema = z.object({
  email: z.email().max(254),
  password: z.string().min(1).max(256),
  locale: z.enum(['ja', 'en']),
  next: z.string().max(512).optional(),
});

export async function signIn(_prev: LoginState, formData: FormData): Promise<LoginState> {
  if (!isSupabaseConfigured()) return { status: 'error', code: 'notConfigured' };

  const parsed = loginSchema.safeParse(Object.fromEntries(formData));
  // 入力形式の誤りも認証失敗と同じ応答にする（アカウント存在の推測を防ぐ）
  if (!parsed.success) return { status: 'error', code: 'invalid' };
  const { email, password, locale, next } = parsed.data;

  // IP 単位とアカウント単位の両方で試行回数を制限（ブルートフォース・クレデンシャルスタッフィング対策）
  const ipKey = await getClientKey('login');
  const byIp = rateLimit(`login:ip:${ipKey}`, { limit: 20, windowMs: 15 * 60_000 });
  const byAccount = rateLimit(`login:acct:${email.toLowerCase()}`, { limit: 5, windowMs: 15 * 60_000 });
  if (!byIp.ok || !byAccount.ok) return { status: 'error', code: 'locked' };

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { status: 'error', code: 'invalid' };

  // MFA 登録済みの場合は AAL2 への昇格を要求（MFA 画面は Phase 02 で実装）
  const { data: aal } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  if (aal && aal.nextLevel === 'aal2' && aal.currentLevel !== 'aal2') {
    redirect(`/${locale}/member/mfa`);
  }
  redirect(safeNextPath(next, locale));
}

export async function signOut(formData: FormData) {
  const locale = formData.get('locale') === 'en' ? 'en' : 'ja';
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    await supabase.auth.signOut();
  }
  redirect(`/${locale}/login`);
}

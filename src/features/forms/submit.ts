import 'server-only';

import type { z } from 'zod';

import { getAppEnv, isSupabaseAdminConfigured } from '@/config/env';
import { getClientKey } from '@/lib/security/client-key';
import { rateLimit } from '@/lib/security/rate-limit';
import { createSupabaseAdminClient } from '@/lib/supabase/admin';

import { flattenErrors, formDataToObject, type FormState, generateReference, stringValues } from './fields';

/**
 * 公開フォーム送信の共通処理：
 * 1) レート制限 2) ハニーポット 3) サーバー側バリデーション 4) DB 関数（単一トランザクション）で保存
 * 個人情報はログに出力しない（エラーコードのみ）。
 */
export async function handlePublicSubmission<S extends z.ZodTypeAny>({
  formData,
  schema,
  scope,
  referencePrefix,
  rpc,
  toPayload,
}: {
  formData: FormData;
  schema: S;
  scope: string;
  referencePrefix: string;
  rpc: 'submit_membership_application' | 'submit_inquiry';
  toPayload: (input: z.infer<S>, reference: string) => Record<string, unknown>;
}): Promise<FormState> {
  const raw = formDataToObject(formData);
  const values = stringValues(raw);

  const key = await getClientKey(scope);
  // 既定は 10 分あたり 5 件。E2E テスト等のため FORM_RATE_LIMIT_MAX で上書き可能（本番では設定しない）
  const max = Number(process.env.FORM_RATE_LIMIT_MAX) || 5;
  const limit = rateLimit(`${scope}:${key}`, { limit: max, windowMs: 10 * 60 * 1000 });
  if (!limit.ok) return { status: 'error', fieldErrors: {}, formError: 'rateLimited', values };

  // ハニーポットに入力がある場合は、ボットに判別されないよう成功を装い保存しない
  if (typeof raw.website === 'string' && raw.website.length > 0) {
    return { status: 'success', reference: generateReference(referencePrefix), prototype: !isSupabaseAdminConfigured() };
  }

  const parsed = schema.safeParse(raw);
  if (!parsed.success) return { status: 'error', fieldErrors: flattenErrors(parsed.error), values };

  const reference = generateReference(referencePrefix);

  if (!isSupabaseAdminConfigured()) {
    // 本番で保存先が無い場合は受付を偽装せず失敗させる（fail closed）
    if (getAppEnv() === 'production') {
      console.error(`[${scope}] storage not configured`);
      return { status: 'error', fieldErrors: {}, formError: 'generic', values };
    }
    return { status: 'success', reference, prototype: true };
  }

  try {
    const supabase = createSupabaseAdminClient();
    const { error } = await supabase.rpc(rpc, { payload: toPayload(parsed.data, reference) });
    if (error) {
      console.error(`[${scope}] rpc failed`, error.code);
      return { status: 'error', fieldErrors: {}, formError: 'generic', values };
    }
  } catch (e) {
    console.error(`[${scope}] unexpected`, e instanceof Error ? e.name : 'unknown');
    return { status: 'error', fieldErrors: {}, formError: 'generic', values };
  }
  return { status: 'success', reference, prototype: false };
}

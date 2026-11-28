import { z } from 'zod';

/**
 * フォーム共通のバリデーション部品。エラーは辞書キー（forms.errors.*）で返し、表示時に多言語化する。
 * サーバー側で必ず再検証する（クライアント側の検証は補助）。
 */
export type ErrorCode = 'required' | 'email' | 'phone' | 'tooLong' | 'number' | 'date' | 'consent';

export const requiredText = (max: number) =>
  z
    .string({ error: 'required' })
    .trim()
    .min(1, { error: 'required' })
    .max(max, { error: 'tooLong' });

export const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, { error: 'tooLong' })
    .optional()
    .transform((v) => (v ? v : null));

export const email = z
  .string({ error: 'required' })
  .trim()
  .min(1, { error: 'required' })
  .max(254, { error: 'tooLong' })
  .pipe(z.email({ error: 'email' }))
  .transform((v) => v.toLowerCase());

/** 国内外の電話番号を緩やかに許容（数字 10〜15 桁） */
export const optionalPhone = z
  .string()
  .trim()
  .optional()
  .transform((v) => (v ? v : null))
  .refine((v) => v === null || (/^[+0-9()\-\s]{10,20}$/.test(v) && v.replace(/\D/g, '').length >= 10 && v.replace(/\D/g, '').length <= 15), {
    error: 'phone',
  });

export const checkboxRequired = z.literal('on', { error: 'consent' });
export const checkboxOptional = z
  .string()
  .optional()
  .transform((v) => v === 'on');

/** ボット対策のハニーポット：空でなければ拒否 */
export const honeypot = z.string().max(0).optional();

export const optionalDate = z
  .string()
  .trim()
  .optional()
  .transform((v) => (v ? v : null))
  .refine((v) => v === null || (/^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(`${v}T00:00:00+09:00`))), {
    error: 'date',
  });

export type FormState<V = Record<string, string>> =
  | { status: 'idle' }
  | { status: 'error'; fieldErrors: Partial<Record<string, ErrorCode>>; formError?: 'generic' | 'rateLimited'; values: V }
  | { status: 'success'; reference: string; prototype: boolean };

/** FormData → プレーンオブジェクト（複数値は配列） */
export function formDataToObject(fd: FormData): Record<string, string | string[]> {
  const out: Record<string, string | string[]> = {};
  for (const [k, v] of fd.entries()) {
    if (typeof v !== 'string') continue; // ファイルは Phase 01 では受け付けない
    if (k.startsWith('$ACTION')) continue;
    const prev = out[k];
    if (prev === undefined) out[k] = v;
    else out[k] = Array.isArray(prev) ? [...prev, v] : [prev, v];
  }
  return out;
}

export function flattenErrors(error: z.ZodError): Partial<Record<string, ErrorCode>> {
  const out: Partial<Record<string, ErrorCode>> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? '_');
    if (out[key]) continue;
    const msg = issue.message as ErrorCode;
    out[key] = (['required', 'email', 'phone', 'tooLong', 'number', 'date', 'consent'] as const).includes(msg) ? msg : 'required';
  }
  return out;
}

/** 推測困難な受付番号（連番を使わず列挙攻撃を防ぐ） */
export function generateReference(prefix: string): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(10);
  crypto.getRandomValues(bytes);
  const body = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join('');
  return `${prefix}-${body.slice(0, 5)}-${body.slice(5)}`;
}

export function stringValues(obj: Record<string, string | string[]>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (k === 'website') continue;
    out[k] = Array.isArray(v) ? v.join(',') : v;
  }
  return out;
}

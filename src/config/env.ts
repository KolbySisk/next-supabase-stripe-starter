import 'server-only';

/**
 * サーバー専用の環境設定。
 * NEXT_PUBLIC_ 以外の値はクライアントに露出しない（server-only で保護）。
 */
export type AppEnv = 'development' | 'staging' | 'production';

export function getAppEnv(): AppEnv {
  const v = process.env.APP_ENV;
  if (v === 'production' || v === 'staging' || v === 'development') return v;
  return process.env.NODE_ENV === 'production' ? 'production' : 'development';
}

export function isSupabaseConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}

export function isSupabaseAdminConfigured(): boolean {
  return isSupabaseConfigured() && Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);
}

/**
 * プロトタイプ画面（架空データ）の公開可否。
 * production では明示的に ENABLE_PROTOTYPES=true としない限り無効。
 */
export function arePrototypesEnabled(): boolean {
  if (process.env.ENABLE_PROTOTYPES === 'true') return true;
  if (process.env.ENABLE_PROTOTYPES === 'false') return false;
  return getAppEnv() !== 'production';
}

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  return raw.replace(/\/+$/, '');
}

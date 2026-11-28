/**
 * 同意取得時に記録するポリシーのバージョン。
 * 本番では policy_versions テーブルの公開中バージョンを参照する（DB 関数側で現行版を解決）。
 */
export const CURRENT_POLICY_VERSIONS = {
  PRIVACY_POLICY: '0.1-draft',
  TERMS_OF_USE: '0.1-draft',
} as const;

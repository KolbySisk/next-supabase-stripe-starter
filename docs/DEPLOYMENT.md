# DEPLOYMENT — 環境・デプロイ手順

最終更新: 2026-11-28。**本番環境・有料サービスはまだ作成・契約していない**。本番デプロイ、本番データ削除、有料契約、実顧客への通知はオーナーの明示的承認なしに実行しない（仕様 §33）。

## 1. 環境
| 環境 | APP_ENV | データ | Supabase | robots | プロトタイプ |
|---|---|---|---|---|---|
| Development（ローカル） | development | 架空のみ | 未接続可（プロトタイプモード）/ 開発用プロジェクト | Disallow | 有効 |
| Staging | staging | 架空のみ | ステージング専用プロジェクト | Disallow | 有効（Basic 認証等で保護推奨） |
| Production | production | 実データ | 本番プロジェクト（東京、PITR） | 公開ページのみ Allow | 無効（404） |

本番データを開発・ステージングへコピーしない。本番の秘密情報を他環境へ複製しない。

## 2. 環境変数（`.env.example` 参照）
| 変数 | 公開 | 説明 |
|---|---|---|
| APP_ENV | サーバー | development / staging / production |
| NEXT_PUBLIC_SITE_URL | 公開 | 正規 URL（canonical・sitemap） |
| NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY | 公開 | RLS 前提で公開可能 |
| SUPABASE_SERVICE_ROLE_KEY | **秘密** | 公開フォーム保存専用。絶対に NEXT_PUBLIC を付けない |
| RATE_LIMIT_SALT | **秘密** | IP ハッシュのソルト |
| ENABLE_PROTOTYPES | サーバー | 本番では未設定（無効） |
| FORM_RATE_LIMIT_MAX | サーバー | テスト専用。本番では設定しない |

## 3. CI/CD
- GitHub Actions（`.github/workflows/ci.yml`）: lint → 型検査 → unit → DB テスト（ローカル PostgreSQL）→ build → E2E（Chromium, PC/iPhone）→ npm audit → gitleaks
- ブランチ保護（推奨）: main への直接 push 禁止、PR レビュー必須、CI 成功必須
- 本番デプロイ: main マージ後、Vercel の Production 昇格を **手動承認**（GitHub Environments の required reviewers）

## 4. DB マイグレーション
1. `supabase/migrations/` に追加 → `npm run test:db` でローカル検証
2. ステージングへ `supabase db push`（リンク先を必ず確認）
3. 承認後に本番へ適用。破壊的変更は段階的に
4. ロールバック: 逆マイグレーション SQL を同 PR に用意。データ破損時は PITR

## 5. アプリのロールバック
Vercel の過去デプロイを Promote（即時）。DB 変更を伴う場合は互換性を保つ順序（DB 追加 → アプリ → DB 削除）でリリースする。

## 6. 監視
- 稼働監視: `/api/health` を外形監視（未設定）
- エラー監視: Sentry 等（未選定。導入時は個人情報のマスキング設定と外部送信ページの更新が必要）
- セキュリティ監視: 監査ログの異常検知（Phase 05）、Dependabot、gitleaks

## 7. 鍵のローテーション
service_role キー・RATE_LIMIT_SALT は年 1 回および担当者異動・漏えい疑い時に再発行 → 環境変数更新 → 再デプロイ → 旧キー失効。

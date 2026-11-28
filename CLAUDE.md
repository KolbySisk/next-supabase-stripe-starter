# CLAUDE.md — AI 開発エージェント向けガイド

## プロジェクト
会員制ドッグウェルビーイングクラブ（仮称 DOG WELLBEING CLUB）。仕様の原典は `docs/MASTER_SPECIFICATION.md`。現在 Phase 01 完了、次は Phase 02（docs/ROADMAP.md）。

## 必ず守ること（仕様 §37 より）
1. 変更前に構成を確認する。既存ファイルを無断で削除しない（不要なら `legacy/` へ移動し DECISIONS.md に記録）。
2. 既存仕様を無断で変更しない。重大な仕様変更は事前承認。
3. 未決定事項は「仮設定」と明示。施設名・価格・利用回数・住所を捏造しない（料金は null =「未定」）。
4. 架空のデータのみ使用。本番の顧客情報を AI サービスに入力しない。
5. セキュリティを後回しにしない。見た目だけで機能しないボタンを完成扱いしない（未実装は明示・無効化）。
6. 不要なライブラリを追加しない。有料サービス・本番デプロイ・実顧客への通知は事前承認。
7. 法令適合を保証しない。法務関連文書には一次資料 URL・確認日・未確認事項を記載。
8. 各フェーズ完了時にテストを実行し、作業と設計判断を docs/ に記録（DECISIONS.md, CHANGELOG.md）。

## Next.js 16 の注意
- `node_modules/next/dist/docs/` の公式ドキュメントを参照すること（学習データと API が異なる）。
- `middleware.ts` は `src/proxy.ts`（`export function proxy`）。`params` / `searchParams` / `headers()` / `cookies()` は Promise。
- `next lint` は廃止 → `npm run lint`（ESLint フラット設定 `eslint.config.mjs`）。

## コマンド
- `npm run dev` / `npm run dev:lan`
- `npm run lint` / `npm run typecheck` / `npm test` / `npm run test:db` / `npm run test:e2e`（事前に `APP_ENV=staging npm run build`）

## 実装規約
- ルート（`src/app`）は薄く、ロジックは `src/features/<domain>`。
- 公開ページの追加は `src/config/routes.ts` に登録（ナビ・sitemap・E2E が自動追従）。本文は `src/content/`、UI 文言は `src/i18n/dictionaries.ts`（ja/en のキー一致をテストで検証）。
- ブランド名・タグラインは `src/config/brand.ts`、色は `src/styles/globals.css` の CSS 変数のみで変更。明色背景上のゴールド文字は `text-gold-ink`。
- 金額は円の整数（`src/lib/money.ts`）。日時は UTC 保存・Asia/Tokyo 表示（`src/lib/datetime.ts`）。
- サーバー専用コードは `import 'server-only'`。service_role クライアントは利用者データの参照に使わない。
- 書き込みはサーバー側 zod 検証 → 認可 → DB（RLS / service_role 限定の DB 関数）。
- 新しいテーブルは必ず RLS を有効化し、`supabase/tests/10_rls_and_integrity.sql` に「他会員のデータにアクセスできない」テストを追加。
- 個人情報・トークンをログに出さない（エラーコードのみ）。
- 実写真がない画像は `ImagePlaceholder` を使い「イメージ」と明示。

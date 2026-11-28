# CHANGELOG

## [0.1.0] — 2026-11-28 — Phase 01

### Added
- マスター仕様書の保存（docs/MASTER_SPECIFICATION.md）と設計文書一式（docs/）
- 公式ウェブサイト（日本語・英語）: トップ（13 セクション）、ブランド、ウェルビーイング、施設 2、サービス 6、安全管理、スタッフ、プラン比較、入会案内、入会申請、施設見学予約、コンシェルジュ相談、お知らせ、FAQ、お問い合わせ、採用、会社概要、ログイン、規約・ポリシー 6（草案）
- デザインシステム（CSS 変数のブランドトークン、自己ホストフォント、SVG イメージ表現、動き軽減対応）
- 公開フォーム（サーバー側検証、レート制限、ハニーポット、同意の分離記録）
- 会員ログイン（Supabase Auth、試行回数制限、安全なリダイレクト、MFA 誘導）と会員領域の多層ガード
- 会員ダッシュボードのプロトタイプ（架空データ、本番無効）
- 利用回数台帳・利用権限判定・キャンセル判定ロジック、整数円の金額ユーティリティ、Asia/Tokyo 日付ユーティリティ
- Supabase マイグレーション（ロール、世帯、施設、プラン版管理、申請、問い合わせ、同意、監査ログ（ハッシュチェーン）、RLS）
- テスト: Vitest、DB/RLS テスト、Playwright E2E（PC・iPhone）、axe アクセシビリティ検査
- CI（GitHub Actions）、Dependabot、gitleaks
- セキュリティヘッダー、nonce 付き CSP、noindex 制御、sitemap / robots

### Changed
- Next.js 15 → 16、React 19.0 → 19.3、zod 3 → 4、ESLint フラット設定へ移行
- 依存関係の整理（未使用の Stripe・Resend・react-email・analytics 等を削除。Stripe は Phase 04 で再導入予定）

### Moved
- 元のスターターテンプレート一式を `legacy/starter/` へ移動（削除なし、D-001）

# SECURITY_POLICY — セキュリティ基本設計

最終更新: 2026-11-28。目標水準: OWASP ASVS v4.0.3 / v5 Level 2 相当（高リスク機能は追加対策）。ISO/IEC 27001 を管理体制の参考とする（**認証は未取得であり、取得済みと表示しない**）。

凡例: ✅ 実装済み ／ 🟡 設計済み・未実装（フェーズ） ／ 🔧 運用・インフラ設定

## 1. 認証・セッション
| 要件 | 状態 | 内容 |
|---|---|---|
| マネージド認証 | ✅ | Supabase Auth（@supabase/ssr）。パスワードはアプリ DB に保存しない |
| トークン検証 | ✅ | 認可判断は `auth.getUser()`（サーバー検証）を使用。`getSession()` の値を信用しない |
| Cookie | ✅ | HttpOnly / Secure / SameSite=Lax を強制 |
| ログイン試行制限 | ✅ | IP 単位 20 回／15 分、アカウント単位 5 回／15 分（暫定実装 D-015）。認証失敗と入力不備は同一応答（アカウント列挙防止） |
| MFA | 🟡 Phase 02 | スタッフ・管理者は必須（AAL2 未満は運営ルートを拒否）。会員は任意→推奨。ログイン時に AAL を確認し MFA 画面へ誘導する処理は実装済み |
| Passkey | 🟡 | Supabase の WebAuthn 対応状況を確認のうえ導入 |
| 不審ログイン通知・セッション一覧/解除 | 🟡 Phase 02 | |
| パスワードリセット | 🟡 Phase 02 | Supabase のワンタイムリンク。応答は登録有無を問わず同一 |
| 共有アカウント禁止 | ✅ | role_assignments は個人の auth.users に紐づく。運用規程で禁止 🔧 |

## 2. 認可
| 要件 | 状態 | 内容 |
|---|---|---|
| 多層防御 | ✅ | proxy（ルート）→ Server（レイアウト/アクション）→ RLS（行） |
| RBAC＋データ単位制御 | ✅ | 16 ロール enum、施設スコープ、世帯スコープ、担当割り当て（Phase 03 で担当犬・担当便へ拡張） |
| 権限昇格防止 | ✅ | 自己付与禁止（CHECK＋RLS）、付与者の記録、監査ログ自動記録 |
| IDOR/BOLA | ✅ | RLS で行単位に拒否。受付番号はランダム（列挙不可）。DB テストで会員 A→B のアクセス拒否を検証 |
| 退職・異動 | ✅ | `revoked_at` 設定で即時に全 RLS から除外（テスト済み） |
| 緊急時特別アクセス | 🟡 Phase 03 | 理由必須・`valid_until` による時間制限・監査ログ・事後レビュー記録 |
| 経営者の過剰閲覧防止 | ✅ | EXECUTIVE には申請・健康情報の参照ポリシーを付与していない |

## 3. 通信・暗号化
- HTTPS 必須（HSTS `max-age=63072000; includeSubDomains; preload`、CSP `upgrade-insecure-requests`）✅
- TLS 1.2 以上・1.3 優先: Vercel / Supabase の既定設定 🔧（契約時に確認）
- 保存時暗号化: Supabase（AES-256 のディスク暗号化）🔧。高リスクデータ（緊急連絡先・医療書類等）は Phase 02 で pgsodium/Vault または KMS による列暗号化を検討 🟡
- 鍵管理: 秘密情報はホスティングの環境変数（暗号化保存）。鍵ローテーション手順は DEPLOYMENT.md 🔧

## 4. Web アプリケーション保護
| 対策 | 状態 | 内容 |
|---|---|---|
| SQL インジェクション | ✅ | supabase-js のパラメータ化クエリ／DB 関数。動的 SQL 不使用 |
| XSS | ✅ | React の自動エスケープ。`dangerouslySetInnerHTML` は JSON-LD のみ（`<` をエスケープ） |
| CSP | ✅ | nonce + `strict-dynamic`、`object-src 'none'`、`frame-ancestors 'none'`、`form-action 'self'`、`base-uri 'self'`。リクエストごとに nonce 生成（E2E で検証） |
| CSRF | ✅ | Server Actions は POST＋Origin/Host 検証（Next.js 標準）。Cookie は SameSite=Lax |
| クリックジャッキング | ✅ | X-Frame-Options: DENY＋frame-ancestors |
| その他ヘッダー | ✅ | nosniff、Referrer-Policy、Permissions-Policy、COOP、CORP、X-Powered-By 削除 |
| SSRF | ✅ | 利用者入力の URL へサーバーからアクセスする機能なし。将来追加時は許可リスト方式 |
| CORS | ✅ | API は同一オリジンのみ（CORS ヘッダーを付与しない） |
| 入力検証 | ✅ | zod によるサーバー側検証、文字数上限、列挙値、DB の CHECK 制約で二重化 |
| レート制限 | ✅（暫定） | 公開フォーム 5 件／10 分／クライアント。本番は WAF・エッジ制限へ 🟡 |
| ボット対策 | ✅ | ハニーポット（検出時は成功を装い保存しない）。CAPTCHA は必要に応じて検討 |
| DDoS / WAF | 🔧 | Vercel Firewall（または Cloudflare 等）を本番前に設定 |
| エラー情報 | ✅ | 利用者には汎用メッセージのみ。ログはエラーコードのみで個人情報を出力しない |
| 検索エンジン | ✅ | 非公開領域は noindex＋robots 除外＋認証（noindex はアクセス制御として扱わない）。staging は全体 disallow |

### 4.3 service_role キーの扱い
- `src/lib/supabase/admin.ts`（`server-only`）からのみ生成。用途は検証済みの公開フォーム保存（DB 関数呼び出し）に限定。
- 利用者のリクエストに基づくデータ参照には使用しない（利用者権限のクライアント＋RLS を使用）。

## 5. ファイルアップロード（Phase 02 以降）🟡
許可形式（JPEG/PNG/HEIC/PDF）の拡張子＋MIME＋マジックバイト検証、容量上限、マルウェア検査（外部スキャン or ClamAV）、EXIF（位置情報）除去、非公開バケット、署名付き URL（短期限）、Storage RLS（世帯・担当者単位）。Phase 01 ではファイル受付を一切行わない（FormData のファイルは破棄）。

## 6. 秘密情報・サプライチェーン
- `.env*` は `.gitignore`（`.env.example` のみ追跡）✅
- サーバー専用値は `NEXT_PUBLIC_` を付けず、`server-only` でクライアントバンドル混入をビルド時に防止 ✅
- 本番秘密情報を開発・ステージングへ複製しない 🔧
- CI: 依存関係監査（`npm audit`）、シークレットスキャン（gitleaks）、Dependabot ✅（.github/）
- SBOM 生成は Phase 06 🟡

## 7. 監査ログ
INCIDENT_RESPONSE.md と DATABASE_SCHEMA.md 参照。記録対象（ログイン、権限変更、個人情報の閲覧・変更・エクスポート、決済、返金、緊急アクセス等）は Phase 02〜05 で各機能に組み込む。異常検知（大量閲覧・異常エクスポート・権限変更）は Phase 05 でアラート化 🟡。

## 8. AI 利用
本番の顧客情報を外部 AI サービス（Claude Code 等を含む）に入力しない。開発では架空データのみ使用。AI 生成レポートはスタッフ承認後に公開（Phase 05）。

## 9. 既知の制限（Phase 01 時点）
- レート制限がプロセス内メモリ（D-015）
- MFA 画面・パスワードリセット未実装
- WAF 未設定（インフラ未契約）
- 外部 WORM への監査ログ転送未実装（D-010）

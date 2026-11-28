# ARCHITECTURE — システムアーキテクチャ

最終更新: 2026-11-28（Phase 01）

## 1. 全体構成

```mermaid
flowchart LR
  subgraph Client["利用者端末（iPhone / Android / iPad / PC）"]
    B[ブラウザ]
  end
  subgraph Edge["Vercel（候補）— 東京リージョン hnd1 を優先"]
    P["proxy.ts<br/>ロケール・CSP nonce・認証ガード・noindex"]
    N["Next.js App Router<br/>Server Components / Server Actions"]
  end
  subgraph Supa["Supabase（候補）— 東京リージョン ap-northeast-1"]
    A[Auth<br/>MFA / セッション]
    D[(PostgreSQL<br/>RLS・監査ログ)]
    S[(Storage<br/>非公開バケット・署名URL)]
  end
  ST[Stripe<br/>ホスト型決済 Phase 04]
  M[メール配信<br/>Phase 02 で選定]
  B -->|HTTPS / TLS1.2+| P --> N
  N -->|利用者権限 anon key + JWT| A
  N -->|利用者権限・RLS 適用| D
  N -->|service_role（限定用途）| D
  N -.->|Phase 03+| S
  N -.->|Phase 04| ST
  ST -.->|Webhook 署名検証| N
  N -.->|Phase 02| M
```

### 5 システムの配置（単一コードベース・ルート分離）

| システム | ルート | 認証 | 状態 |
|---|---|---|---|
| PUBLIC WEBSITE | `/{ja,en}/...` | 不要 | **Phase 01 実装済み** |
| MEMBER PORTAL | `/{locale}/member/...` | 会員（MFA 推奨） | ガードのみ実装。機能は Phase 02〜05 |
| OPERATIONS PORTAL | `/{locale}/ops/...` | スタッフ（MFA 必須） | ガードのみ（ルート未作成）。Phase 03 |
| TRANSPORT MANAGEMENT | `/{locale}/transport/...` | 送迎スタッフ（MFA 必須） | ガードのみ。Phase 04 |
| CORPORATE ADMIN | `/{locale}/admin/...` | 管理者（MFA 必須） | ガードのみ。Phase 05〜06 |
| プロトタイプ | `/{locale}/prototype/...` | 不要・本番では 404 | 会員ダッシュボード試作（架空データ） |

単一の Next.js アプリで開始し、共通の認証基盤・DB・権限管理・監査ログを共有する。運営系ポータルを将来別ドメイン／別デプロイに分離できるよう、機能は `src/features/<domain>` に集約し、ルートからは薄く呼び出す構造とした（D-007）。

## 2. 多層防御（アクセス制御）

1. **proxy.ts**（全ページリクエスト、プリフェッチ含む）: 保護領域で未認証ならログインへリダイレクト。`X-Robots-Tag: noindex` と `Cache-Control: no-store` を付与。
2. **Server Component / Server Action**: レイアウト・各処理で `supabase.auth.getUser()`（トークンをサーバー検証）により再確認。
3. **PostgreSQL RLS**: すべての public テーブルで有効（デフォルト拒否）。ロール判定は `private.has_role()`（SECURITY DEFINER・非公開スキーマ）。

noindex はアクセス制御の代替として扱わない。最終的な認可判断は常に 2・3 層目で行う。

## 3. ディレクトリ構成

```
src/
  app/
    [locale]/            公開サイト・会員領域（ルートは薄く保つ）
      [...slug]/         汎用コンテンツページ（src/content から描画）
      apply/ visit/ concierge/ contact/ membership/ faq/ news/ login/
      member/            認証必須（layout でガード）
      prototype/         架空データの試作画面（本番無効）
    api/health/          稼働監視
    robots.ts sitemap.ts icon.svg
  proxy.ts               入口（旧 middleware）
  config/                brand.ts（名称・タグライン一元管理）/ routes.ts（サイトマップ）/ env.ts
  content/               ページ本文（ja/en）
  i18n/                  ロケール設定・UI 辞書
  features/              ドメインロジック（membership, applications, inquiries, auth, forms）
  lib/                   共通（supabase クライアント, security, money, datetime, metadata）
  components/            UI（layout, ui, forms, content）
  data/provisional/      仮設定データ（本番では DB を使用）
  data/fixtures/         架空のデモデータ（プロトタイプ専用）
  styles/globals.css     デザイントークン（CSS 変数）
supabase/
  migrations/            スキーマ（RLS・トリガー含む）
  tests/                 RLS・整合性テスト（ローカル PostgreSQL で実行）
  seed.sql               仮設定のみ
tests/unit/              Vitest
tests/e2e/               Playwright（本番ビルドに対して実行）
legacy/starter/          元のスターターテンプレート（D-001、削除せず退避）
```

## 4. データフロー（Phase 01 の公開フォーム）

```mermaid
sequenceDiagram
  participant U as 利用者
  participant SA as Server Action
  participant RL as レート制限
  participant DB as PostgreSQL
  U->>SA: フォーム送信（Origin 検証済み POST）
  SA->>RL: クライアント識別子（IP の SHA-256）で制限
  SA->>SA: ハニーポット確認 → zod でサーバー側検証
  alt Supabase 未接続（開発・ステージング）
    SA-->>U: 受付番号（保存されない旨を明示）
  else 接続済み
    SA->>DB: rpc submit_*（service_role のみ実行可・単一トランザクション）
    DB->>DB: 申請・愛犬・同意記録・監査ログを保存
    SA-->>U: 受付番号（推測困難なランダム値）
  end
```

- anon / authenticated ロールは申請・問い合わせテーブルへの直接アクセス権を持たない（PostgREST 経由のスパム・漏えいを防ぐ）。
- 本番で保存先が未設定の場合は受付を偽装せずエラーにする（fail closed）。

## 5. 国際化

- サブパス方式 `/ja`, `/en`。`/` は Accept-Language で判定し 308 リダイレクト。
- UI 文言は `src/i18n/dictionaries.ts`、ページ本文は `src/content/*`。キー構造の一致をユニットテストで検証。
- hreflang（ja-JP / en / x-default）と canonical を全ページに出力。

## 6. 拡張性の方針

- 施設追加: `facilities` テーブルと `role_assignments.facility_id` で施設単位の権限を表現。
- プラン追加・改定: `membership_plan_versions` の新バージョン作成（公開後は不変）。
- 外部サービス差し替え: Supabase クライアント生成を `src/lib/supabase/*` に集約。AWS 東京リージョン等への移行時は PostgreSQL＋RLS をそのまま移し、Auth 部分を差し替える想定（D-003）。

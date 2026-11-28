# REQUIREMENTS — 要件定義（Phase 01 確定範囲＋全体要件の整理）

最終更新: 2026-11-28。原典は MASTER_SPECIFICATION.md。本書は実装単位への分解と、確定／仮設定／未確定の区分を示す。

## 1. Phase 01 の機能要件と実装状況

| ID | 要件 | 状態 | 実装 |
|---|---|---|---|
| R-01 | 公式サイト 30 ページ（日英） | ✅ | `src/app/[locale]/*`, `src/content/*` |
| R-02 | トップページ 13 セクション | ✅ | `src/app/[locale]/page.tsx` |
| R-03 | 日英切り替え（同一ページ間） | ✅ | `LanguageSwitcher`, hreflang |
| R-04 | SEO（メタデータ、OGP、構造化データ、サイトマップ、robots） | ✅ | `lib/metadata.ts`, `sitemap.ts`, `robots.ts`, JSON-LD（Organization / FAQPage） |
| R-05 | 非公開領域の noindex＋アクセス制御 | ✅ | `proxy.ts`, member layout, RLS |
| R-06 | 会員プラン比較（DB 管理・仮設定表示） | ✅ | `features/membership/*` |
| R-07 | 入会申請フォーム（承認制・最小限の情報・同意分離） | ✅ | `features/applications/*`, DB 関数 |
| R-08 | 見学予約・コンシェルジュ相談・問い合わせフォーム | ✅（リクエスト受付） | `features/inquiries/*` |
| R-09 | 会員ログイン画面 | ✅（Supabase 接続時に動作） | `features/auth/*` |
| R-10 | 会員ダッシュボードのプロトタイプ | ✅（架空データ） | `/prototype/dashboard` |
| R-11 | デザインシステム | ✅ | DESIGN_SYSTEM.md |
| R-12 | DB 基盤（ロール、世帯、プラン版管理、申請、同意、監査ログ） | ✅ | migration |
| R-13 | 自動テスト（unit / DB / E2E / a11y） | ✅ | TEST_PLAN.md |

## 2. サイトマップ

```
/ (→ /ja or /en)
├─ /about ブランドについて
├─ /wellbeing ウェルビーイング
├─ /facilities
│   ├─ /nagano 長野複合施設
│   └─ /tokyo-cafe 東京ペットカフェ
├─ /services
│   ├─ /hotel ドッグホテル
│   ├─ /training トレーニング
│   ├─ /rehabilitation リハビリ・運動支援
│   ├─ /grounds グラウンド・自然環境
│   ├─ /enrichment エンリッチメント
│   └─ /transport 送迎サービス
├─ /safety 安全管理・衛生管理
├─ /staff スタッフ紹介
├─ /membership 会員プラン比較
│   └─ /guide 入会案内
├─ /apply 入会申請
├─ /visit 施設見学予約
├─ /concierge コンシェルジュ相談予約
├─ /news お知らせ
├─ /faq よくあるご質問
├─ /contact お問い合わせ
├─ /careers 採用情報
├─ /company 会社概要
├─ /login 会員ログイン（noindex）
├─ /legal
│   ├─ /privacy /terms /membership-agreement /cancellation /tokushoho /external-transmission
├─ /member/** 会員ポータル（認証必須・noindex）
├─ /ops/** /transport/** /admin/**（認証必須・noindex・Phase 03〜）
└─ /prototype/dashboard（架空データ・noindex・本番無効）
```
定義元: `src/config/routes.ts`（ナビ・フッター・sitemap・E2E が共通参照）

## 3. 非機能要件
| 区分 | 要件 | Phase 01 の状態 |
|---|---|---|
| 表示 | iPhone / Android / iPad / PC、横スクロールなし | E2E で全公開ページを PC・iPhone で検証 |
| アクセシビリティ | WCAG 2.2 AA 目標 | axe 自動検査（serious/critical 0 件）、コントラストのユニットテスト、スキップリンク、フォーカス表示、動き軽減 |
| 性能 | 静的資産の最小化、フォント自己ホスト | 画像は SVG。実写真導入時に next/image で最適化 |
| セキュリティ | ASVS L2 相当 | SECURITY_POLICY.md |
| 可用性 | RPO 1h / RTO 4h | BACKUP_AND_RECOVERY.md（インフラ契約後に設定） |
| 保守性 | 型安全、lint、テスト、文書化 | ✅ |

## 4. 未確定の事業要件（オーナー判断待ち）
1. 正式な施設名称・ロゴ・ブランドカラー最終版
2. 3 プランの料金（月額・年額・入会金）、税区分、契約期間、自動更新の有無
3. 各サービスの利用回数・単位・犬単位/世帯単位、繰越条件
4. キャンセル期限・キャンセル料率
5. 多頭飼いの上限と追加料金
6. 入会受付人数（定員）と募集停止条件
7. 東京カフェ・長野施設の所在地、規模、収容頭数、営業時間、開業時期
8. 送迎の便数・時刻・車両台数・料金体系（会費内／別料金）
9. 運営会社名・所在地・代表者・連絡先・個人情報保護管理責任者
10. 提携動物病院・獣医師
11. メール配信サービス・問い合わせ受付体制（返信目標時間）
12. 写真・動画の撮影方針と公開範囲
13. 対応言語の範囲（英語の法的文書を正本とするか）

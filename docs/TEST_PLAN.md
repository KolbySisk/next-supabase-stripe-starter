# TEST_PLAN — テスト計画と結果

最終更新: 2026-11-28（Phase 01 完了時）

## 1. テストの種類と実行方法
| 種類 | ツール | コマンド | 対象 |
|---|---|---|---|
| 静的解析 | ESLint（next/core-web-vitals, typescript） | `npm run lint` | src, tests |
| 型検査 | TypeScript strict（noUncheckedIndexedAccess） | `npm run typecheck` | 全体 |
| ユニット | Vitest | `npm test` | 台帳・金額・日時・i18n・コンテンツ・フォーム検証・CSP・リダイレクト・レート制限・プラン・コントラスト |
| DB・権限 | PostgreSQL 16 ＋ Supabase 互換スタブ | `npm run test:db` | マイグレーション、RLS、権限昇格、監査ログ改ざん、プラン版管理 |
| E2E | Playwright（本番ビルド、Chromium: PC 1440px / iPhone 15） | `npm run build && npm run test:e2e` | 全公開ページ（日英）、フォーム、言語切替、モバイルメニュー、セキュリティヘッダー、アクセス制御、SEO 境界 |
| アクセシビリティ | axe-core（WCAG 2.0/2.1/2.2 A・AA タグ） | E2E に含む | 主要 8 ページ × 2 端末 |

## 2. Phase 01 結果（2026-11-28）
| 種類 | 結果 |
|---|---|
| ESLint | エラー 0 |
| TypeScript | エラー 0 |
| Vitest | 6 ファイル / 65 テスト 合格 |
| DB テスト | 41 チェック 合格 |
| Playwright | 184 合格 / 2 スキップ（端末限定テストの対象外端末） / 失敗 0 |
| axe | serious / critical 違反 0 |
| next build | 成功 |

## 3. 仕様 §34 の検証項目と対応状況
| 項目 | Phase 01 | 予定 |
|---|---|---|
| 入会申請 | ✅ E2E（検証エラー・成功・値保持）、DB（原子性・同意必須） | |
| 会員登録・ログイン | ✅ 未接続時の安全な無効化、オープンリダイレクト防止 | Phase 02: 実認証 E2E（ローカル Supabase） |
| 多要素認証 | — | Phase 02 |
| 管理者承認 | ✅ DB（コンシェルジュの審査・自己承認不可） | Phase 02 UI |
| プラン加入・変更・利用回数制限・無制限利用 | ✅ 台帳ロジック・判定（unit）、プラン版不変（DB） | Phase 02 |
| 予約確定・キャンセル・回数返還 | ✅ 台帳ロジック（unit） | Phase 02（DB 関数） |
| 同時予約・二重予約・定員超過・送迎定員・ホテル空室・スタッフ割当 | — | Phase 02〜04（並列実行テスト） |
| 決済成功・失敗・Webhook 重複・返金・退会 | — | Phase 04（Stripe テストモード） |
| アクセス権限制御・他会員データへのアクセス拒否 | ✅ DB（会員 A→B 申請・愛犬情報、経理→健康情報、IDOR）、E2E（未認証の保護領域・プリフェッチ） | 予約・写真・請求書・メッセージは各フェーズで追加 |
| 不正な API 呼び出し | ✅ anon/authenticated による RPC・直接 INSERT 拒否 | |
| ファイルアクセス制御 | — | Phase 03（署名 URL） |
| 監査ログ | ✅ 追記専用・改ざん検知・権限変更の記録 | |
| バックアップ復元 | — | インフラ契約後（Phase 06） |
| モバイル表示 | ✅ iPhone 15 エミュレーションで全ページ・横スクロールなし | 実機確認（Safari/Android）は手動 |
| 日本語・英語切り替え | ✅ | |
| 緊急停止 | — | Phase 05 |
| 情報漏えい対応フロー | — | Phase 03（期限管理） |

## 4. 制限事項
- E2E は Chromium のみ（iPhone は Chromium によるエミュレーション）。WebKit（Safari 実エンジン）・実機での確認は手動で実施すること。
- DB テストは Supabase 本体ではなく互換スタブ上で実行（auth.uid() 等を模擬）。Phase 02 で Supabase CLI のローカルスタックでの検証を追加。

# DATA_RETENTION — データ保持方針・データ管理台帳（初版）

最終更新: 2026-11-28。**保持期間はすべて提案値**。法令・契約・事業上の必要性を専門家と確認のうえ確定し、`data_retention_policies` テーブル（Phase 03）で設定可能にする。

## 1. 原則
- 利用目的の達成に必要な期間のみ保持し、不要になったものは遅滞なく削除または匿名化する。
- バックアップを無期限に保存しない（BACKUP_AND_RECOVERY.md）。
- 削除・匿名化はジョブで実行し、実行記録を監査ログに残す（削除対象の個人情報自体はログに書かない）。

## 2. データ管理台帳
| データ | 目的 | 保存先 | 委託先 | アクセス権限 | 保持期間（提案） | 状態 |
|---|---|---|---|---|---|---|
| 入会申請（申請者・愛犬） | 入会審査 | membership_applications / application_pets | Supabase | CONCIERGE, CUSTOMER_SUPPORT(閲覧), FACILITY_MANAGER, 本人 | 不承認・取下げ: 最終更新から 1 年。承認後は会員情報へ移行し申請は 1 年 | ✅ テーブル |
| 審査記録 | 審査の経緯 | application_reviews | Supabase | CONCIERGE, FACILITY_MANAGER | 申請と同じ | ✅ |
| 問い合わせ | 回答・見学調整 | inquiries | Supabase | CONCIERGE, CUSTOMER_SUPPORT | 完了から 1 年 | ✅ |
| 同意記録 | 同意の証跡 | consent_records | Supabase | 本人, CUSTOMER_SUPPORT, SECURITY_ADMIN, AUDITOR | 関連契約終了から 5 年（要確認） | ✅ |
| 監査ログ | 不正検知・説明責任 | audit_logs（＋外部 WORM 予定） | Supabase | SECURITY_ADMIN, AUDITOR | 3 年（要確認） | ✅ |
| 会員・家族情報 | 契約履行 | user_profiles, households | Supabase | 本人, サポート | 退会から 3 年（請求・紛争対応） | 一部✅ |
| 愛犬の健康・行動記録 | ケア・安全 | pets 系 | Supabase | 担当スタッフ, 本人 | 退会から 3 年 | 🟡 |
| ウェルビーイング記録・レポート | ケア品質・報告 | wellbeing_* | Supabase | 担当スタッフ, 本人 | 退会から 3 年 | 🟡 |
| 写真・動画 | 会員への共有 | Storage（非公開） | Supabase | 本人, 担当スタッフ | 撮影から 2 年 or 退会から 90 日 | 🟡 |
| 送迎記録 | 安全管理 | transport_* | Supabase | 送迎担当, 管理者 | 3 年 | 🟡 |
| 請求・決済記録 | 会計・税務 | invoices, payments | Supabase / Stripe | FINANCE_STAFF | 法定保存期間（法人税法等で原則 7 年、要確認） | 🟡 |
| 動物取扱業の帳簿 | 法令上の記録 | 施設運営テーブル | Supabase | FACILITY_MANAGER | 法令の定める期間（要確認） | 🟡 |
| アプリケーションログ | 障害解析 | Vercel ログ | Vercel | 開発・運用 | 30 日以内（個人情報を記録しない） | 🔧 |
| レート制限キー | 濫用防止 | メモリ | — | — | 最大 10 分（IP はハッシュ化） | ✅ |

## 3. 削除の再適用（バックアップ復旧時）
削除・匿名化の対象 ID と実行日時を `deletion_log`（個人情報を含まない ID のみ）に記録し、バックアップから復旧した場合は復旧後・公開前に削除ジョブを再実行する（BACKUP_AND_RECOVERY §5）。

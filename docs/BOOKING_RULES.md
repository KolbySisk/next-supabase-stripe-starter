# BOOKING_RULES — 統合予約ルール（Phase 02 実装予定）

最終更新: 2026-11-28。Phase 01 では利用回数台帳の純粋ロジック（`src/features/membership/ledger.ts`）を実装・テスト済み。

## 1. 対象サービス
ペットカフェ、施設見学、日帰り、ホテル宿泊、個別／グループトレーニング、リハビリ・運動支援、グラウンド、自然散策、専用送迎、コンシェルジュ相談。複数サービスの一括予約は `bookings`（親）＋`booking_items`（明細）で表現し、全明細を単一トランザクションで確定する（一部のみ確定しない）。

## 2. ステータス
DRAFT → PENDING → CONFIRMED → CHECKED_IN → IN_PROGRESS → COMPLETED。分岐: WAITLISTED, CANCELLED, NO_SHOW。

## 3. 確定前の自動確認（すべて満たす場合のみ CONFIRMED）
| # | 確認項目 | データ源 |
|---|---|---|
| 1 | 会員資格・契約状態（ACTIVE） | memberships / contracts |
| 2 | 支払い状況（新規予約のみ制限。滞在中のケアは継続） | subscriptions / payments |
| 3 | プラン利用権限（`decideEntitlement`） | plan_entitlements（契約時の版） |
| 4 | 残り利用回数（台帳集計） | entitlement_ledger |
| 5 | ホテル空室・施設収容頭数 | resource_allocations（排他制約） |
| 6 | スタッフ勤務・担当者資格 | staff_shifts / staff_qualifications |
| 7 | 送迎車両・クレートの空き | transport_trips / passengers |
| 8 | 犬の健康状態・必要書類の有効期限 | pet_health_records / vaccination_records |
| 9 | 他サービスとの時間重複・必要な休息時間 | booking_items（犬単位の時間帯） |
| 10 | 犬同士の相性 | behaviour_profiles |
| 11 | 天候による利用制限・緊急停止フラグ | service_schedules / system_settings |
| 12 | 優先予約期間・同時予約上限 | plan_version |

いずれかの不適合時は理由コードを返し、可能なら WAITLISTED を提案する。判定理由は会員に分かる言葉で表示し、他会員の情報（誰が予約しているか等）は表示しない。

## 4. 利用回数台帳
- 予約時: `HOLD`（仮確保）
- 利用完了時: `CONSUME`（確定消費）
- キャンセル: 契約版の条件に従い `RELEASE`（返還）または `CONSUME`。施設都合・福祉上の中止・天候による中止は常に `RELEASE`（`resolveCancellation`）
- 確定後の返還: `REFUND`、管理者調整: `ADJUST`（理由必須・監査ログ）、期限切れ: `EXPIRE`、繰越: `CARRYOVER`
- 残数は台帳の集計値であり、上書き保存しない。整合性違反（開いていない HOLD の消費、二重解除、消費以上の返還）は例外とする（ユニットテスト済み）

## 5. 排他制御（二重予約・定員超過の防止）
- 時間帯リソース: `EXCLUDE USING gist (resource_id WITH =, during WITH &&)`
- 定員型リソース（グラウンド等）: 単一 DB 関数内で `pg_advisory_xact_lock(resource_id)` → 現在数を集計 → 挿入
- 台帳 HOLD も同一トランザクション内で残数を再集計してから追記（`SELECT ... FOR UPDATE` で membership 行をロック）
- 同時実行テスト（並列リクエストで定員 +1 を試行）を Phase 02 の DB テストに追加

## 6. 福祉優先ルール
犬の不調が確認された場合、予約・プランにかかわらず活動を中止し休息を優先する。この中止は会員の不利益にしない（回数返還・キャンセル料なし）。中止件数は経営 KPI「福祉上の活動中止件数」に集計。

# MEMBERSHIP_RULES — 会員制度ルール

最終更新: 2026-11-28。**すべての料金・回数は仮設定**（`src/data/provisional/membership-plans.json`、本番は DB）。

## 1. プラン（仮称）
ESSENTIAL / SIGNATURE / PRESTIGE。料金・上限はソースコードに固定せず、`membership_plan_versions` と `plan_entitlements` で管理する。管理画面（Phase 05）から以下を設定する: 名称、月額・年額・入会金、税区分、契約期間、登録頭数、多頭追加料金、施設別利用権限、期間別回数、泊数、利用時間、送迎回数、無制限、繰越上限・有効期限、優先予約日数、同時予約上限、追加料金、キャンセル条件、コンシェルジュ権限、受付人数、募集停止、休会・退会条件。

## 2. 利用権限
| access_type | 意味 | quantity | 台帳消費 |
|---|---|---|---|
| UNLIMITED | 回数無制限 | null | しない（ただし運営上の制約は適用） |
| LIMITED | 回数制限 | 必須（正の整数） | HOLD→CONSUME |
| PAY_PER_USE | 都度課金 | null | しない（請求明細を作成） |
| NOT_AVAILABLE | 対象外 | null | 予約不可 |

単位（unit）: COUNT（回）/ HOUR（時間）/ NIGHT（泊）/ ONE_WAY（片道）/ ROUND_TRIP（往復）。適用範囲（scope）: DOG（犬ごと）/ HOUSEHOLD（世帯合算）。期間（period）: MONTH / YEAR / CONTRACT（月次は Asia/Tokyo の暦月）。

**フェアユース原則**: 無制限を含むすべてのプランで、施設収容能力・犬の体調・休息時間・安全基準が利用権限に優先する。

## 3. バージョン管理（既存契約の保護）
- DRAFT は自由に編集可。PUBLISHED にすると内容（料金・権限）は DB トリガーにより変更不可。可能な遷移は RETIRED のみ。
- 改定は新しい version を作成して公開。新規契約は最新公開版を参照し、既存契約（`membership_contracts.plan_version_id`）は契約時の版を維持。
- 既存会員を新版へ移行する場合は、会員の明示的な同意（同意記録）を得て新しい契約レコードを作成する。

## 4. 入会審査
ステータス: APPLIED → UNDER_REVIEW → (CONSULTATION_REQUIRED / TRIAL_REQUIRED / WAITLISTED) → APPROVED / REJECTED → ACTIVE → (SUSPENDED / CANCELLED)

| 遷移 | 実行者 | 記録 |
|---|---|---|
| 申請 | 申請者（公開フォーム） | 申請・愛犬・同意・監査ログ |
| 審査系の遷移 | CONCIERGE / FACILITY_MANAGER | `application_reviews`（reason_code 必須、note は 1000 字以内） |
| ACTIVE 化 | システム（初回決済成功後、Phase 04） | 監査ログ |

**審査記録の運用ルール**: 理由は定型コード（例: `CAPACITY_FULL`, `HEALTH_DOCS_PENDING`, `BEHAVIOUR_ASSESSMENT_NEEDED`）を基本とし、自由記述に不要な個人情報（家族構成・職業・資産・健康状態の詳細等）を書かない。審査記録は申請者に公開しない（RLS で隔離）。

**収集しない情報**: 所得証明、資産情報、本人確認書類、勤務先（ユニットテストで項目名を検査）。

## 5. 家族アカウント
`household_members` に個別の user_id で登録（パスワード共有禁止）。`permissions`（予約可否・請求閲覧可否等）を個別設定。Phase 05。

## 6. 料金計算
- 金額は円の整数。`src/lib/money.ts`（`assertYen`, `taxFromInclusive`, `prorateJpy`）
- 日割り: 月額 × 利用日数 ÷ 当月日数（切り捨て）。端数処理方針は経理・税理士確認待ち
- 消費税区分: STANDARD_10 / REDUCED_8 / EXEMPT / NON_TAXABLE（プラン版ごと）
- 決済失敗時も滞在中の犬のケアは停止しない（Phase 04 で督促フローを分離）

## 7. 休会・退会
条件はプラン版の `suspension_terms` / `termination_terms`（JSON）に保持。退会は会員ポータルから手続き可能とし、不要な引き留め画面等の障壁を設けない（Phase 04）。

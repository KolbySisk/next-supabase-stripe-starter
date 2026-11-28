# DATABASE_SCHEMA — データベース設計

最終更新: 2026-11-28（Phase 01）。実装済みのスキーマは `supabase/migrations/20261128000000_phase01_foundation.sql`。

## 1. 共通方針

| 項目 | 方針 |
|---|---|
| 主キー | `uuid`（`gen_random_uuid()`）。監査ログのみ `bigint identity`（順序保証） |
| 日時 | `timestamptz`（UTC 保存）。表示と会員利用期間（月次枠等）の計算は Asia/Tokyo |
| 金額 | 円単位の `integer`。浮動小数点・`numeric` を金額に使わない |
| 削除 | 個人情報は保持期間経過後に物理削除または匿名化（DATA_RETENTION.md）。監査・同意記録は追記専用 |
| アクセス制御 | 全テーブルで RLS 有効（デフォルト拒否）。世帯単位は `household_members`、施設単位は `role_assignments.facility_id` |
| 権限関数 | `private` スキーマ（PostgREST 非公開）に `SECURITY DEFINER` + `search_path = ''` で配置 |
| 列挙値 | PostgreSQL enum（ロール、申請ステータス、予約ステータス等） |
| 外部送信 | DB から外部への自動送信は行わない（通知はアプリ層で、本文に詳細な個人情報を含めない） |

凡例: ✅ Phase 01 で実装済み ／ 🟡 設計のみ（実装予定フェーズ）

## 2. ER 図（Phase 01〜02 中核）

```mermaid
erDiagram
  AUTH_USERS ||--|| USER_PROFILES : has
  AUTH_USERS ||--o{ ROLE_ASSIGNMENTS : "granted"
  FACILITIES ||--o{ ROLE_ASSIGNMENTS : "scopes"
  HOUSEHOLDS ||--o{ HOUSEHOLD_MEMBERS : has
  AUTH_USERS ||--o{ HOUSEHOLD_MEMBERS : "belongs"
  HOUSEHOLDS ||--o{ PETS : owns
  HOUSEHOLDS ||--o{ MEMBERSHIPS : holds
  MEMBERSHIP_PLANS ||--o{ MEMBERSHIP_PLAN_VERSIONS : versions
  MEMBERSHIP_PLAN_VERSIONS ||--o{ PLAN_ENTITLEMENTS : defines
  MEMBERSHIPS ||--o{ MEMBERSHIP_CONTRACTS : "signed as"
  MEMBERSHIP_CONTRACTS }o--|| MEMBERSHIP_PLAN_VERSIONS : "fixed version"
  MEMBERSHIPS ||--o{ ENTITLEMENT_LEDGER : "quota history"
  PETS ||--o{ ENTITLEMENT_LEDGER : "dog-scoped"
  MEMBERSHIP_APPLICATIONS ||--o{ APPLICATION_PETS : includes
  MEMBERSHIP_APPLICATIONS ||--o{ APPLICATION_REVIEWS : "internal review"
  MEMBERSHIP_APPLICATIONS ||--o{ CONSENT_RECORDS : consents
  INQUIRIES ||--o{ CONSENT_RECORDS : consents
  POLICY_VERSIONS ||--o{ CONSENT_RECORDS : "version agreed"
  HOUSEHOLDS ||--o{ BOOKINGS : makes
  BOOKINGS ||--o{ BOOKING_ITEMS : contains
  BOOKING_ITEMS ||--o{ RESOURCE_ALLOCATIONS : reserves
  BOOKING_ITEMS ||--o{ ENTITLEMENT_LEDGER : "hold/consume"
  FACILITIES ||--o{ FACILITY_RESOURCES : has
  FACILITY_RESOURCES ||--o{ RESOURCE_ALLOCATIONS : allocated
  PETS ||--o{ STAYS : stays
  STAYS ||--o{ WELLBEING_OBSERVATIONS : observed
  TRANSPORT_TRIPS ||--o{ TRANSPORT_PASSENGERS : carries
  PETS ||--o{ TRANSPORT_PASSENGERS : rides
  AUDIT_LOGS }o--o| AUTH_USERS : actor
```

```mermaid
erDiagram
  MEMBERSHIP_APPLICATIONS {
    uuid id PK
    text reference UK "APP-XXXXX-XXXXX (random)"
    application_status status
    uuid applicant_user_id FK "nullable"
    text applicant_name
    text email
    text phone "nullable"
    text area "city level only"
    text_arr interests
    timestamptz submitted_at
  }
  APPLICATION_PETS {
    uuid id PK
    uuid application_id FK
    text name
    text breed
    date birth_month
    numeric weight_kg
    text vaccination_status
    text notes "<=1000"
  }
  MEMBERSHIP_PLAN_VERSIONS {
    uuid id PK
    uuid plan_id FK
    int version "UK(plan_id, version)"
    plan_version_status status "DRAFT|PUBLISHED|RETIRED"
    int monthly_fee_jpy "nullable = TBD"
    int annual_fee_jpy
    int enrollment_fee_jpy
    tax_category tax_category
    int max_dogs
    int priority_booking_days
    bool accepting_applications
    timestamptz published_at
  }
  PLAN_ENTITLEMENTS {
    uuid id PK
    uuid plan_version_id FK
    text service_code
    access_type access_type
    usage_unit unit
    entitlement_scope scope "DOG|HOUSEHOLD"
    entitlement_period period
    int quantity "LIMITED only"
    int carryover_max
    int carryover_expiry_days
    int extra_fee_jpy
  }
  AUDIT_LOGS {
    bigint id PK
    timestamptz occurred_at
    uuid actor_user_id
    text action
    text target_table
    text target_id
    text result
    jsonb metadata "no secrets / minimal PII"
    text prev_hash
    text row_hash "sha256 chain"
  }
```

## 3. テーブル一覧と実装状況

### 3.1 認証・権限・世帯
| テーブル | 状態 | 主な制約・RLS |
|---|---|---|
| users | Supabase `auth.users` を使用 | パスワードは Supabase Auth が管理（アプリ DB に保存しない） |
| user_profiles | ✅ | 本人のみ参照・更新。サポート系ロールは参照のみ |
| roles / permissions | ✅（enum `app_role` で表現） | 権限の細分化が必要になった時点で `permissions` テーブル化（Phase 03） |
| role_assignments | ✅ | 自己付与禁止（CHECK＋RLS）。付与は SECURITY_ADMIN のみ。`revoked_at` で即時停止。付与・変更は監査ログに自動記録。有効期限 `valid_until` で緊急アクセスの時間制限にも使用 |
| households / household_members | ✅ | 所属メンバーのみ参照。家族アカウントは個別 user_id ＋ `permissions` JSON |

### 3.2 会員制度
| テーブル | 状態 | 備考 |
|---|---|---|
| membership_plans | ✅ | コードのみ。内容はバージョン側 |
| membership_plan_versions | ✅ | 公開後は不変（トリガー）。RETIRED への遷移のみ許可 |
| plan_entitlements | ✅ | LIMITED のみ quantity 必須。公開版は変更不可 |
| published_plan_versions（view） | ✅ | security_invoker。公開サイトが参照 |
| memberships | 🟡 Phase 02 | household_id, status（ACTIVE/SUSPENDED/CANCELLED）, current_contract_id |
| membership_contracts | 🟡 Phase 02 | plan_version_id を固定参照、期間、自動更新条件、同意記録 ID |
| entitlement_ledger | 🟡 Phase 02 | 追記専用。type: GRANT/CARRYOVER/HOLD/RELEASE/CONSUME/REFUND/ADJUST/EXPIRE。ロジックは `src/features/membership/ledger.ts` で実装・テスト済み |
| membership_applications / application_pets / application_reviews | ✅ | 審査記録は申請者に非公開 |

### 3.3 愛犬・健康
pets, pet_health_records, vaccination_records, medical_documents, emergency_contacts, behaviour_profiles, wellbeing_plans — 🟡 Phase 02〜03。`household_id` で世帯単位 RLS。健康記録は担当スタッフ（担当犬の割り当て）に限定し、FINANCE_STAFF / EXECUTIVE には付与しない。訂正は履歴テーブルに旧値を保存。

### 3.4 施設・予約
facilities ✅、facility_resources / hotel_rooms / services / service_schedules / staff_profiles / staff_qualifications / staff_shifts / bookings / booking_items / resource_allocations / waitlists — 🟡 Phase 02〜03。

二重予約防止の設計（Phase 02）:
- `resource_allocations` に `tstzrange` と **排他制約**（`EXCLUDE USING gist (resource_id WITH =, during WITH &&)`）。
- 定員管理は `SELECT ... FOR UPDATE` で容量行をロック（または `pg_advisory_xact_lock(resource_id)`）してから集計・挿入する単一トランザクションの DB 関数 `confirm_booking()`。
- 台帳の HOLD も同一トランザクションで追記。

### 3.5 滞在・送迎・記録
stays, check_in_records, handover_records, transport_vehicles, transport_routes, transport_trips, transport_passengers, transport_checklists, activity_logs, feeding_logs, medication_logs（二重確認列 `verified_by` 必須）, training_records, wellbeing_observations（Five Domains 別の観察項目）, wellbeing_reports（AI 下書き時は `approved_by` 必須で公開）, media_assets（同意区分・映り込み確認フラグ） — 🟡 Phase 03〜05。
送迎の引き渡しコード: `handover_records` に **ハッシュのみ** 保存、有効期限付き、PII を含まないランダムトークン。

### 3.6 コミュニケーション・決済
conversations, messages, notifications — 🟡 Phase 05。subscriptions, payments, invoices, refunds — 🟡 Phase 04（Stripe ID と金額のみ。カード番号・CVC は保持しない。Webhook イベント ID の一意制約で重複処理を防止）。

### 3.7 プライバシー・セキュリティ・運用
| テーブル | 状態 |
|---|---|
| consent_records | ✅ 追記専用。撤回は granted=false の新レコード |
| policy_versions | ✅ |
| inquiries | ✅（仕様外の追加 D-016） |
| audit_logs | ✅ 追記専用＋ハッシュチェーン |
| system_settings | ✅ SYSTEM_ADMIN のみ |
| incident_reports / security_incidents / privacy_requests / data_retention_policies | 🟡 Phase 03〜06（INCIDENT_RESPONSE.md・DATA_RETENTION.md の項目に準拠） |

## 4. 主要インデックス
- `membership_applications (status, submitted_at desc)`、`lower(email)`
- `role_assignments (user_id) where revoked_at is null`、有効ロールの一意制約
- `audit_logs (actor_user_id, occurred_at desc)`、`(target_table, target_id)`、`(action, occurred_at desc)`
- `consent_records (subject_user_id, purpose, recorded_at desc)`

## 5. マイグレーション運用
- `supabase/migrations/` にタイムスタンプ付き SQL。適用前に `npm run test:db` でローカル PostgreSQL 検証。
- 本番適用はステージング検証・承認後（DEPLOYMENT.md）。破壊的変更は「追加 → 移行 → 削除」の 3 段階で行う。

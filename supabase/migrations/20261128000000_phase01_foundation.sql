-- =====================================================================
-- DOG WELLBEING CLUB — Phase 01 foundation schema
-- 設計書: docs/DATABASE_SCHEMA.md
-- 方針:
--   * すべてのテーブルで RLS を有効化（デフォルト拒否）
--   * 日時は timestamptz（UTC 保存）。表示・期間計算は Asia/Tokyo
--   * 金額は円単位の integer（浮動小数点を使用しない）
--   * 監査ログ・同意記録は追記専用（UPDATE/DELETE をトリガーで拒否）
--   * 権限判定関数は公開されない private スキーマに置く
-- =====================================================================

create extension if not exists pgcrypto with schema extensions;

create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated, service_role;

-- ---------------------------------------------------------------------
-- 列挙型
-- ---------------------------------------------------------------------
create type public.app_role as enum (
  'MEMBER', 'FAMILY_MEMBER', 'CONCIERGE', 'CAFE_RECEPTION', 'TRANSPORT_STAFF', 'HOTEL_STAFF',
  'DOG_TRAINER', 'REHABILITATION_STAFF', 'VETERINARY_PARTNER', 'FACILITY_MANAGER', 'FINANCE_STAFF',
  'CUSTOMER_SUPPORT', 'SECURITY_ADMIN', 'SYSTEM_ADMIN', 'EXECUTIVE', 'AUDITOR'
);

create type public.application_status as enum (
  'APPLIED', 'UNDER_REVIEW', 'CONSULTATION_REQUIRED', 'TRIAL_REQUIRED', 'WAITLISTED',
  'APPROVED', 'REJECTED', 'ACTIVE', 'SUSPENDED', 'CANCELLED'
);

create type public.access_type as enum ('UNLIMITED', 'LIMITED', 'PAY_PER_USE', 'NOT_AVAILABLE');
create type public.usage_unit as enum ('COUNT', 'HOUR', 'NIGHT', 'ONE_WAY', 'ROUND_TRIP');
create type public.entitlement_scope as enum ('DOG', 'HOUSEHOLD');
create type public.entitlement_period as enum ('MONTH', 'YEAR', 'CONTRACT');
create type public.tax_category as enum ('STANDARD_10', 'REDUCED_8', 'EXEMPT', 'NON_TAXABLE');
create type public.plan_version_status as enum ('DRAFT', 'PUBLISHED', 'RETIRED');
create type public.inquiry_type as enum ('VISIT', 'CONCIERGE', 'CONTACT');
create type public.inquiry_status as enum ('NEW', 'IN_PROGRESS', 'SCHEDULED', 'CLOSED', 'SPAM');
create type public.consent_purpose as enum ('PRIVACY_POLICY', 'TERMS_OF_USE', 'MEMBERSHIP_AGREEMENT', 'MARKETING_EMAIL', 'PHOTO_MEMBER_SHARING', 'PHOTO_ADVERTISING');
create type public.policy_doc_type as enum ('PRIVACY_POLICY', 'TERMS_OF_USE', 'MEMBERSHIP_AGREEMENT', 'CANCELLATION_POLICY', 'EXTERNAL_TRANSMISSION');

-- ---------------------------------------------------------------------
-- 汎用トリガー
-- ---------------------------------------------------------------------
create or replace function private.set_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

create or replace function private.reject_mutation() returns trigger
language plpgsql set search_path = '' as $$
begin
  raise exception 'table % is append-only', tg_table_name using errcode = '42501';
end $$;

-- ---------------------------------------------------------------------
-- 施設
-- ---------------------------------------------------------------------
create table public.facilities (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code ~ '^[A-Z][A-Z0-9_]{1,31}$'),
  kind text not null check (kind in ('CAFE', 'ESTATE')),
  name_ja text not null,
  name_en text not null,
  timezone text not null default 'Asia/Tokyo',
  is_active boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger facilities_updated before update on public.facilities for each row execute function private.set_updated_at();

-- ---------------------------------------------------------------------
-- 利用者・ロール
-- ---------------------------------------------------------------------
create table public.user_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text check (char_length(display_name) <= 80),
  preferred_locale text not null default 'ja' check (preferred_locale in ('ja', 'en')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger user_profiles_updated before update on public.user_profiles for each row execute function private.set_updated_at();

-- ロール付与。共有アカウント禁止のため必ず個人の auth.users に紐づく。
-- facility_id が NULL の場合は全施設、指定時はその施設に限定（データ単位のアクセス制御）
create table public.role_assignments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  role public.app_role not null,
  facility_id uuid references public.facilities (id),
  granted_by uuid references auth.users (id),
  reason text not null check (char_length(reason) between 1 and 500),
  valid_from timestamptz not null default now(),
  valid_until timestamptz,
  revoked_at timestamptz,
  revoked_by uuid references auth.users (id),
  created_at timestamptz not null default now(),
  check (valid_until is null or valid_until > valid_from),
  check (granted_by is null or granted_by <> user_id) -- 自己付与の禁止
);
create index role_assignments_user_idx on public.role_assignments (user_id) where revoked_at is null;
create unique index role_assignments_active_uniq on public.role_assignments (user_id, role, coalesce(facility_id, '00000000-0000-0000-0000-000000000000'::uuid)) where revoked_at is null;

-- 現在有効なロールを保持しているか（RLS から利用。SECURITY DEFINER で role_assignments の RLS を回避）
create or replace function private.has_role(required public.app_role[]) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.role_assignments ra
    where ra.user_id = (select auth.uid())
      and ra.role = any (required)
      and ra.revoked_at is null
      and ra.valid_from <= now()
      and (ra.valid_until is null or ra.valid_until > now())
  );
$$;
revoke all on function private.has_role(public.app_role[]) from public;
grant execute on function private.has_role(public.app_role[]) to authenticated, service_role;

-- ---------------------------------------------------------------------
-- 世帯
-- ---------------------------------------------------------------------
create table public.households (
  id uuid primary key default gen_random_uuid(),
  display_name text not null check (char_length(display_name) <= 80),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger households_updated before update on public.households for each row execute function private.set_updated_at();

create table public.household_members (
  household_id uuid not null references public.households (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  member_role text not null check (member_role in ('OWNER', 'FAMILY')),
  -- 家族アカウントの権限（例: {"book": true, "billing": false}）
  permissions jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  primary key (household_id, user_id)
);
create index household_members_user_idx on public.household_members (user_id);

create or replace function private.is_household_member(hid uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.household_members hm where hm.household_id = hid and hm.user_id = (select auth.uid()));
$$;
revoke all on function private.is_household_member(uuid) from public;
grant execute on function private.is_household_member(uuid) to authenticated, service_role;

-- ---------------------------------------------------------------------
-- 会員プラン（バージョン管理）
-- ---------------------------------------------------------------------
create table public.membership_plans (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code ~ '^[A-Z][A-Z0-9_]{1,31}$'),
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 公開済みバージョンは内容を変更できない。改定は新バージョンを作成する。
-- 契約（membership_contracts, Phase 02）は plan_version_id を参照し、契約条件が無断で変わらないことを保証する。
create table public.membership_plan_versions (
  id uuid primary key default gen_random_uuid(),
  plan_id uuid not null references public.membership_plans (id),
  version integer not null check (version > 0),
  status public.plan_version_status not null default 'DRAFT',
  name_ja text not null,
  name_en text not null,
  summary_ja text,
  summary_en text,
  monthly_fee_jpy integer check (monthly_fee_jpy >= 0),
  annual_fee_jpy integer check (annual_fee_jpy >= 0),
  enrollment_fee_jpy integer check (enrollment_fee_jpy >= 0),
  tax_category public.tax_category not null default 'STANDARD_10',
  contract_months integer check (contract_months > 0),
  max_dogs integer not null default 1 check (max_dogs > 0),
  extra_dog_fee_jpy integer check (extra_dog_fee_jpy >= 0),
  priority_booking_days integer not null default 0 check (priority_booking_days >= 0),
  max_concurrent_bookings integer check (max_concurrent_bookings > 0),
  concierge_access boolean not null default false,
  accepting_applications boolean not null default false,
  member_capacity integer check (member_capacity > 0),
  cancellation_terms jsonb not null default '{}'::jsonb,
  suspension_terms jsonb not null default '{}'::jsonb,
  termination_terms jsonb not null default '{}'::jsonb,
  is_provisional boolean not null default true,
  effective_from timestamptz,
  published_at timestamptz,
  published_by uuid references auth.users (id),
  created_at timestamptz not null default now(),
  unique (plan_id, version),
  check (status <> 'PUBLISHED' or published_at is not null)
);

create table public.plan_entitlements (
  id uuid primary key default gen_random_uuid(),
  plan_version_id uuid not null references public.membership_plan_versions (id) on delete cascade,
  service_code text not null check (service_code ~ '^[A-Z][A-Z_]{1,31}$'),
  facility_code text,
  access_type public.access_type not null,
  unit public.usage_unit not null,
  scope public.entitlement_scope not null,
  period public.entitlement_period not null,
  quantity integer,
  carryover_max integer not null default 0 check (carryover_max >= 0),
  carryover_expiry_days integer check (carryover_expiry_days > 0),
  extra_fee_jpy integer check (extra_fee_jpy >= 0),
  unique (plan_version_id, service_code, facility_code),
  check ((access_type = 'LIMITED' and quantity > 0) or (access_type <> 'LIMITED' and quantity is null))
);

-- 公開済みバージョンとその利用権限の改変を禁止する
create or replace function private.guard_published_plan_version() returns trigger
language plpgsql set search_path = '' as $$
begin
  if tg_op = 'DELETE' then
    if old.status <> 'DRAFT' then raise exception 'published plan versions cannot be deleted' using errcode = '42501'; end if;
    return old;
  end if;
  if old.status = 'DRAFT' then return new; end if;
  -- 公開後に許可される変更は status の PUBLISHED → RETIRED のみ
  if old.status = 'PUBLISHED' and new.status = 'RETIRED'
     and (to_jsonb(new) - 'status') = (to_jsonb(old) - 'status') then
    return new;
  end if;
  raise exception 'published plan version % is immutable; create a new version', old.id using errcode = '42501';
end $$;
create trigger membership_plan_versions_guard before update or delete on public.membership_plan_versions
  for each row execute function private.guard_published_plan_version();

create or replace function private.guard_published_entitlement() returns trigger
language plpgsql set search_path = '' as $$
declare v_status public.plan_version_status;
begin
  if tg_op = 'DELETE' then
    select status into v_status from public.membership_plan_versions where id = old.plan_version_id;
  else
    select status into v_status from public.membership_plan_versions where id = new.plan_version_id;
  end if;
  if v_status is distinct from 'DRAFT' then
    raise exception 'entitlements of a published plan version are immutable' using errcode = '42501';
  end if;
  if tg_op = 'UPDATE' and old.plan_version_id <> new.plan_version_id then
    raise exception 'cannot move entitlements between versions' using errcode = '42501';
  end if;
  return case when tg_op = 'DELETE' then old else new end;
end $$;
create trigger plan_entitlements_guard before insert or update or delete on public.plan_entitlements
  for each row execute function private.guard_published_entitlement();

-- 各プランの最新公開バージョン（公開サイト用）
create view public.published_plan_versions with (security_invoker = true) as
select distinct on (v.plan_id)
  v.id, p.code as plan_code, v.version, v.name_ja, v.name_en, v.summary_ja, v.summary_en,
  v.monthly_fee_jpy, v.annual_fee_jpy, v.enrollment_fee_jpy, v.tax_category, v.contract_months,
  v.max_dogs, v.extra_dog_fee_jpy, v.priority_booking_days, v.max_concurrent_bookings,
  v.concierge_access, v.accepting_applications, v.member_capacity, v.is_provisional, p.sort_order
from public.membership_plan_versions v
join public.membership_plans p on p.id = v.plan_id
where v.status = 'PUBLISHED' and p.is_active and (v.effective_from is null or v.effective_from <= now())
order by v.plan_id, v.version desc;

-- ---------------------------------------------------------------------
-- ポリシー版管理・同意記録
-- ---------------------------------------------------------------------
create table public.policy_versions (
  id uuid primary key default gen_random_uuid(),
  doc_type public.policy_doc_type not null,
  version text not null,
  locale text not null check (locale in ('ja', 'en')),
  content_sha256 text check (content_sha256 ~ '^[0-9a-f]{64}$'),
  is_draft boolean not null default true,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  unique (doc_type, version, locale)
);

create table public.membership_applications (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique check (reference ~ '^APP-[A-Z0-9]{5}-[A-Z0-9]{5}$'),
  status public.application_status not null default 'APPLIED',
  locale text not null check (locale in ('ja', 'en')),
  applicant_user_id uuid references auth.users (id),
  applicant_name text not null check (char_length(applicant_name) between 1 and 80),
  applicant_name_kana text check (char_length(applicant_name_kana) <= 80),
  email text not null check (char_length(email) <= 254 and email ~ '^[^@\s]+@[^@\s]+$'),
  phone text check (char_length(phone) <= 20),
  preferred_contact text not null check (preferred_contact in ('email', 'phone')),
  area text not null check (char_length(area) between 1 and 60),
  interests text[] not null default '{}',
  preferred_plan text check (preferred_plan in ('ESSENTIAL', 'SIGNATURE', 'PRESTIGE', 'UNDECIDED')),
  heard_from text check (char_length(heard_from) <= 200),
  submitted_at timestamptz not null default now(),
  status_changed_at timestamptz not null default now(),
  -- 審査担当（スタッフ）
  assigned_to uuid references auth.users (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index membership_applications_status_idx on public.membership_applications (status, submitted_at desc);
create index membership_applications_email_idx on public.membership_applications (lower(email));
create trigger membership_applications_updated before update on public.membership_applications for each row execute function private.set_updated_at();

create table public.application_pets (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.membership_applications (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 40),
  breed text not null check (char_length(breed) between 1 and 60),
  birth_month date not null,
  sex text not null check (sex in ('male', 'female', 'unknown')),
  neutered text not null check (neutered in ('yes', 'no', 'unknown')),
  weight_kg numeric(5, 2) check (weight_kg > 0 and weight_kg <= 120),
  vaccination_status text not null check (vaccination_status in ('up_to_date', 'partial', 'none')),
  notes text check (char_length(notes) <= 1000),
  created_at timestamptz not null default now()
);
create index application_pets_application_idx on public.application_pets (application_id);

-- 審査記録（内部記録。申請者には公開しない。不要な個人情報を書かない運用ルールは docs/MEMBERSHIP_RULES.md）
create table public.application_reviews (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.membership_applications (id) on delete cascade,
  from_status public.application_status not null,
  to_status public.application_status not null,
  reason_code text not null check (reason_code ~ '^[A-Z_]{2,40}$'),
  note text check (char_length(note) <= 1000),
  reviewed_by uuid not null references auth.users (id),
  created_at timestamptz not null default now()
);
create index application_reviews_application_idx on public.application_reviews (application_id, created_at);

create table public.consent_records (
  id uuid primary key default gen_random_uuid(),
  subject_user_id uuid references auth.users (id),
  application_id uuid references public.membership_applications (id),
  inquiry_id uuid,
  purpose public.consent_purpose not null,
  granted boolean not null,
  policy_version text not null,
  source text not null check (source in ('APPLICATION_FORM', 'INQUIRY_FORM', 'MEMBER_PORTAL', 'STAFF')),
  recorded_at timestamptz not null default now(),
  -- 撤回は新しいレコード（granted=false）として追記する
  supersedes uuid references public.consent_records (id),
  check (num_nonnulls(subject_user_id, application_id, inquiry_id) >= 1)
);
create index consent_records_subject_idx on public.consent_records (subject_user_id, purpose, recorded_at desc);
create index consent_records_application_idx on public.consent_records (application_id);
create trigger consent_records_append_only before update or delete on public.consent_records
  for each row execute function private.reject_mutation();

-- ---------------------------------------------------------------------
-- 問い合わせ（施設見学・コンシェルジュ相談・お問い合わせ）
-- ---------------------------------------------------------------------
create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique check (reference ~ '^INQ-[A-Z0-9]{5}-[A-Z0-9]{5}$'),
  type public.inquiry_type not null,
  status public.inquiry_status not null default 'NEW',
  locale text not null check (locale in ('ja', 'en')),
  name text not null check (char_length(name) between 1 and 80),
  email text not null check (char_length(email) <= 254),
  phone text check (char_length(phone) <= 20),
  preferred_contact text not null check (preferred_contact in ('email', 'phone')),
  details jsonb not null default '{}'::jsonb check (pg_column_size(details) <= 8192),
  assigned_to uuid references auth.users (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index inquiries_status_idx on public.inquiries (type, status, created_at desc);
create trigger inquiries_updated before update on public.inquiries for each row execute function private.set_updated_at();
alter table public.consent_records add constraint consent_records_inquiry_fk foreign key (inquiry_id) references public.inquiries (id);

-- ---------------------------------------------------------------------
-- 監査ログ（追記専用・ハッシュチェーンによる改ざん検知）
-- ---------------------------------------------------------------------
create table public.audit_logs (
  id bigint generated always as identity primary key,
  occurred_at timestamptz not null default now(),
  actor_user_id uuid,
  actor_type text not null check (actor_type in ('USER', 'STAFF', 'SYSTEM', 'ANONYMOUS')),
  action text not null check (action ~ '^[a-z][a-z0-9_.]{2,80}$'),
  target_table text,
  target_id text,
  result text not null check (result in ('SUCCESS', 'DENIED', 'FAILURE')),
  reason text check (char_length(reason) <= 1000),
  -- パスワード・トークン・カード情報・不要な個人情報は記録しない（変更項目名のみ等）
  metadata jsonb not null default '{}'::jsonb check (pg_column_size(metadata) <= 4096),
  prev_hash text,
  row_hash text not null
);
create index audit_logs_actor_idx on public.audit_logs (actor_user_id, occurred_at desc);
create index audit_logs_target_idx on public.audit_logs (target_table, target_id);
create index audit_logs_action_idx on public.audit_logs (action, occurred_at desc);

create or replace function private.audit_logs_chain() returns trigger
language plpgsql set search_path = '' as $$
declare v_prev text;
begin
  -- 同時書き込み時もチェーンが分岐しないよう直列化
  perform pg_advisory_xact_lock(hashtext('audit_logs_chain'));
  select row_hash into v_prev from public.audit_logs order by id desc limit 1;
  new.prev_hash := v_prev;
  new.row_hash := encode(extensions.digest(
    coalesce(v_prev, '') || '|' || new.id::text || '|' || extract(epoch from new.occurred_at)::text || '|' ||
    coalesce(new.actor_user_id::text, '') || '|' || new.actor_type || '|' || new.action || '|' ||
    coalesce(new.target_table, '') || '|' || coalesce(new.target_id, '') || '|' || new.result || '|' ||
    coalesce(new.reason, '') || '|' || new.metadata::text, 'sha256'), 'hex');
  return new;
end $$;
create trigger audit_logs_chain before insert on public.audit_logs for each row execute function private.audit_logs_chain();
create trigger audit_logs_append_only before update or delete on public.audit_logs for each row execute function private.reject_mutation();
create trigger audit_logs_no_truncate before truncate on public.audit_logs for each statement execute function private.reject_mutation();

create or replace function private.write_audit(p_action text, p_target_table text, p_target_id text, p_result text, p_reason text default null, p_metadata jsonb default '{}'::jsonb)
returns void language plpgsql security definer set search_path = '' as $$
begin
  insert into public.audit_logs (actor_user_id, actor_type, action, target_table, target_id, result, reason, metadata, row_hash)
  values ((select auth.uid()), case when (select auth.uid()) is null then 'SYSTEM' else 'USER' end,
          p_action, p_target_table, p_target_id, p_result, p_reason, coalesce(p_metadata, '{}'::jsonb), '');
end $$;
revoke all on function private.write_audit(text, text, text, text, text, jsonb) from public;
grant execute on function private.write_audit(text, text, text, text, text, jsonb) to authenticated, service_role;

-- チェーン検証（改ざん検知）
create or replace function private.verify_audit_chain() returns table (broken_at bigint)
language plpgsql stable set search_path = '' as $$
declare r record; v_prev text := null; v_expected text;
begin
  for r in select * from public.audit_logs order by id loop
    v_expected := encode(extensions.digest(
      coalesce(v_prev, '') || '|' || r.id::text || '|' || extract(epoch from r.occurred_at)::text || '|' ||
      coalesce(r.actor_user_id::text, '') || '|' || r.actor_type || '|' || r.action || '|' ||
      coalesce(r.target_table, '') || '|' || coalesce(r.target_id, '') || '|' || r.result || '|' ||
      coalesce(r.reason, '') || '|' || r.metadata::text, 'sha256'), 'hex');
    if r.prev_hash is distinct from v_prev or r.row_hash <> v_expected then
      broken_at := r.id; return next; return;
    end if;
    v_prev := r.row_hash;
  end loop;
end $$;
revoke all on function private.verify_audit_chain() from public;
grant execute on function private.verify_audit_chain() to service_role;

-- ロール付与・剥奪は自動で監査ログへ
create or replace function private.audit_role_assignments() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  perform private.write_audit(
    case when tg_op = 'INSERT' then 'role.grant' else 'role.update' end,
    'role_assignments', new.id::text, 'SUCCESS', new.reason,
    jsonb_build_object('user_id', new.user_id, 'role', new.role, 'facility_id', new.facility_id, 'revoked', new.revoked_at is not null));
  return new;
end $$;
create trigger role_assignments_audit after insert or update on public.role_assignments for each row execute function private.audit_role_assignments();

-- ---------------------------------------------------------------------
-- システム設定（個人情報を置かない）
-- ---------------------------------------------------------------------
create table public.system_settings (
  key text primary key check (key ~ '^[a-z][a-z0-9_.]{2,80}$'),
  value jsonb not null,
  description text,
  updated_by uuid references auth.users (id),
  updated_at timestamptz not null default now()
);
create trigger system_settings_updated before update on public.system_settings for each row execute function private.set_updated_at();

-- =====================================================================
-- 公開フォーム送信用関数（service_role のみ実行可。単一トランザクションで保存）
-- =====================================================================
create or replace function public.submit_membership_application(payload jsonb) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_id uuid; c jsonb;
begin
  insert into public.membership_applications (
    reference, locale, applicant_name, applicant_name_kana, email, phone, preferred_contact, area,
    interests, preferred_plan, heard_from)
  values (
    payload->>'reference', payload->>'locale',
    payload#>>'{applicant,name}', payload#>>'{applicant,name_kana}', payload#>>'{applicant,email}',
    payload#>>'{applicant,phone}', payload#>>'{applicant,preferred_contact}', payload#>>'{applicant,area}',
    coalesce(array(select jsonb_array_elements_text(payload#>'{preferences,interests}')), '{}'),
    payload#>>'{preferences,plan}', payload#>>'{preferences,heard_from}')
  returning id into v_id;

  insert into public.application_pets (application_id, name, breed, birth_month, sex, neutered, weight_kg, vaccination_status, notes)
  values (v_id, payload#>>'{pet,name}', payload#>>'{pet,breed}', ((payload#>>'{pet,birth_month}') || '-01')::date,
          payload#>>'{pet,sex}', payload#>>'{pet,neutered}', (payload#>>'{pet,weight_kg}')::numeric,
          payload#>>'{pet,vaccination_status}', payload#>>'{pet,notes}');

  for c in select * from jsonb_array_elements(coalesce(payload->'consents', '[]'::jsonb)) loop
    insert into public.consent_records (application_id, purpose, granted, policy_version, source)
    values (v_id, (c->>'purpose')::public.consent_purpose, (c->>'granted')::boolean, c->>'version', 'APPLICATION_FORM');
  end loop;

  if not exists (select 1 from public.consent_records where application_id = v_id and purpose = 'PRIVACY_POLICY' and granted) then
    raise exception 'privacy policy consent is required' using errcode = '23514';
  end if;

  perform private.write_audit('application.submit', 'membership_applications', v_id::text, 'SUCCESS', null, '{}'::jsonb);
  return v_id;
end $$;
revoke all on function public.submit_membership_application(jsonb) from public, anon, authenticated;
grant execute on function public.submit_membership_application(jsonb) to service_role;

create or replace function public.submit_inquiry(payload jsonb) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_id uuid; c jsonb;
begin
  insert into public.inquiries (reference, type, locale, name, email, phone, preferred_contact, details)
  values (payload->>'reference', (payload->>'type')::public.inquiry_type, payload->>'locale',
          payload#>>'{contact,name}', payload#>>'{contact,email}', payload#>>'{contact,phone}',
          payload#>>'{contact,preferred_contact}', coalesce(payload->'details', '{}'::jsonb))
  returning id into v_id;
  for c in select * from jsonb_array_elements(coalesce(payload->'consents', '[]'::jsonb)) loop
    insert into public.consent_records (inquiry_id, purpose, granted, policy_version, source)
    values (v_id, (c->>'purpose')::public.consent_purpose, (c->>'granted')::boolean, c->>'version', 'INQUIRY_FORM');
  end loop;
  perform private.write_audit('inquiry.submit', 'inquiries', v_id::text, 'SUCCESS', null, jsonb_build_object('type', payload->>'type'));
  return v_id;
end $$;
revoke all on function public.submit_inquiry(jsonb) from public, anon, authenticated;
grant execute on function public.submit_inquiry(jsonb) to service_role;

-- =====================================================================
-- Row Level Security（デフォルト拒否。ポリシーが無い操作はすべて拒否される）
-- =====================================================================
alter table public.facilities enable row level security;
alter table public.user_profiles enable row level security;
alter table public.role_assignments enable row level security;
alter table public.households enable row level security;
alter table public.household_members enable row level security;
alter table public.membership_plans enable row level security;
alter table public.membership_plan_versions enable row level security;
alter table public.plan_entitlements enable row level security;
alter table public.policy_versions enable row level security;
alter table public.membership_applications enable row level security;
alter table public.application_pets enable row level security;
alter table public.application_reviews enable row level security;
alter table public.consent_records enable row level security;
alter table public.inquiries enable row level security;
alter table public.audit_logs enable row level security;
alter table public.system_settings enable row level security;

-- 公開情報：有効な施設、公開済みプラン、公開済みポリシー
create policy facilities_public_read on public.facilities for select to anon, authenticated using (is_active);
create policy facilities_admin_all on public.facilities for all to authenticated
  using (private.has_role(array['SYSTEM_ADMIN', 'FACILITY_MANAGER']::public.app_role[]))
  with check (private.has_role(array['SYSTEM_ADMIN', 'FACILITY_MANAGER']::public.app_role[]));

create policy plans_public_read on public.membership_plans for select to anon, authenticated using (is_active);
create policy plan_versions_public_read on public.membership_plan_versions for select to anon, authenticated using (status = 'PUBLISHED');
create policy plan_entitlements_public_read on public.plan_entitlements for select to anon, authenticated
  using (exists (select 1 from public.membership_plan_versions v where v.id = plan_version_id and v.status = 'PUBLISHED'));
-- プラン管理（下書き作成・公開）は SYSTEM_ADMIN / EXECUTIVE。公開後の改変はトリガーで禁止
create policy plans_admin_all on public.membership_plans for all to authenticated
  using (private.has_role(array['SYSTEM_ADMIN', 'EXECUTIVE']::public.app_role[]))
  with check (private.has_role(array['SYSTEM_ADMIN', 'EXECUTIVE']::public.app_role[]));
create policy plan_versions_admin_all on public.membership_plan_versions for all to authenticated
  using (private.has_role(array['SYSTEM_ADMIN', 'EXECUTIVE']::public.app_role[]))
  with check (private.has_role(array['SYSTEM_ADMIN', 'EXECUTIVE']::public.app_role[]));
create policy plan_entitlements_admin_all on public.plan_entitlements for all to authenticated
  using (private.has_role(array['SYSTEM_ADMIN', 'EXECUTIVE']::public.app_role[]))
  with check (private.has_role(array['SYSTEM_ADMIN', 'EXECUTIVE']::public.app_role[]));

create policy policy_versions_public_read on public.policy_versions for select to anon, authenticated using (published_at is not null);

-- 本人情報
create policy user_profiles_self_read on public.user_profiles for select to authenticated using (id = (select auth.uid()));
create policy user_profiles_self_update on public.user_profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy user_profiles_support_read on public.user_profiles for select to authenticated
  using (private.has_role(array['CONCIERGE', 'CUSTOMER_SUPPORT', 'SECURITY_ADMIN']::public.app_role[]));

-- ロール：本人は自分のロールのみ閲覧。付与・剥奪は SECURITY_ADMIN のみ（自己付与は CHECK 制約で禁止）
create policy role_assignments_self_read on public.role_assignments for select to authenticated using (user_id = (select auth.uid()));
create policy role_assignments_security_read on public.role_assignments for select to authenticated
  using (private.has_role(array['SECURITY_ADMIN', 'AUDITOR']::public.app_role[]));
create policy role_assignments_security_insert on public.role_assignments for insert to authenticated
  with check (private.has_role(array['SECURITY_ADMIN']::public.app_role[]) and granted_by = (select auth.uid()) and user_id <> (select auth.uid()));
create policy role_assignments_security_revoke on public.role_assignments for update to authenticated
  using (private.has_role(array['SECURITY_ADMIN']::public.app_role[]) and user_id <> (select auth.uid()))
  with check (private.has_role(array['SECURITY_ADMIN']::public.app_role[]) and user_id <> (select auth.uid()));

-- 世帯：所属メンバーのみ
create policy households_member_read on public.households for select to authenticated using (private.is_household_member(id));
create policy household_members_member_read on public.household_members for select to authenticated using (private.is_household_member(household_id));

-- 入会申請：申請者本人（ログイン後に紐付けられた場合）と、審査担当ロールのみ
create policy applications_applicant_read on public.membership_applications for select to authenticated
  using (applicant_user_id = (select auth.uid()));
create policy applications_staff_read on public.membership_applications for select to authenticated
  using (private.has_role(array['CONCIERGE', 'CUSTOMER_SUPPORT', 'FACILITY_MANAGER']::public.app_role[]));
create policy applications_staff_update on public.membership_applications for update to authenticated
  using (private.has_role(array['CONCIERGE', 'FACILITY_MANAGER']::public.app_role[]))
  with check (private.has_role(array['CONCIERGE', 'FACILITY_MANAGER']::public.app_role[]));
create policy application_pets_read on public.application_pets for select to authenticated
  using (exists (select 1 from public.membership_applications a where a.id = application_id
                 and (a.applicant_user_id = (select auth.uid())
                      or private.has_role(array['CONCIERGE', 'CUSTOMER_SUPPORT', 'FACILITY_MANAGER']::public.app_role[]))));
-- 審査記録はスタッフのみ（申請者には非公開）
create policy application_reviews_staff_read on public.application_reviews for select to authenticated
  using (private.has_role(array['CONCIERGE', 'FACILITY_MANAGER']::public.app_role[]));
create policy application_reviews_staff_insert on public.application_reviews for insert to authenticated
  with check (private.has_role(array['CONCIERGE', 'FACILITY_MANAGER']::public.app_role[]) and reviewed_by = (select auth.uid()));

-- 同意記録：本人と、プライバシー対応担当
create policy consent_self_read on public.consent_records for select to authenticated using (subject_user_id = (select auth.uid()));
create policy consent_staff_read on public.consent_records for select to authenticated
  using (private.has_role(array['CUSTOMER_SUPPORT', 'SECURITY_ADMIN', 'AUDITOR']::public.app_role[]));

-- 問い合わせ：対応ロールのみ
create policy inquiries_staff_read on public.inquiries for select to authenticated
  using (private.has_role(array['CONCIERGE', 'CUSTOMER_SUPPORT']::public.app_role[]));
create policy inquiries_staff_update on public.inquiries for update to authenticated
  using (private.has_role(array['CONCIERGE', 'CUSTOMER_SUPPORT']::public.app_role[]))
  with check (private.has_role(array['CONCIERGE', 'CUSTOMER_SUPPORT']::public.app_role[]));

-- 監査ログ：閲覧は SECURITY_ADMIN / AUDITOR のみ。書き込みは private.write_audit 経由のみ（INSERT ポリシー無し）
create policy audit_logs_read on public.audit_logs for select to authenticated
  using (private.has_role(array['SECURITY_ADMIN', 'AUDITOR']::public.app_role[]));

-- システム設定：SYSTEM_ADMIN のみ
create policy system_settings_admin on public.system_settings for all to authenticated
  using (private.has_role(array['SYSTEM_ADMIN']::public.app_role[]))
  with check (private.has_role(array['SYSTEM_ADMIN']::public.app_role[]));

-- anon には公開ビュー以外のテーブル権限を与えない（RLS と二重の防御）
revoke all on all tables in schema public from anon;
grant select on public.facilities, public.membership_plans, public.membership_plan_versions, public.plan_entitlements,
  public.policy_versions, public.published_plan_versions to anon;
revoke truncate, references, trigger on all tables in schema public from authenticated;
revoke update, delete on public.audit_logs, public.consent_records from authenticated;

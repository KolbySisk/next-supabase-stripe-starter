-- RLS・整合性テスト。失敗時は例外で停止する（scripts/test-db.sh から実行）
\set ON_ERROR_STOP on
set client_min_messages = notice;

-- テスト用ヘルパー
create or replace function pg_temp.expect_error(sql text, label text) returns void language plpgsql as $$
begin
  execute sql;
  raise exception 'EXPECTED ERROR BUT SUCCEEDED: %', label;
exception when others then
  if sqlerrm like 'EXPECTED ERROR%' then raise; end if;
  raise notice 'ok (denied): % [%]', label, sqlerrm;
end $$;
create or replace function pg_temp.assert(cond boolean, label text) returns void language plpgsql as $$
begin
  if not coalesce(cond, false) then raise exception 'ASSERTION FAILED: %', label; end if;
  raise notice 'ok: %', label;
end $$;
grant execute on all functions in schema pg_temp to anon, authenticated, service_role;

-- 架空のテストユーザー
insert into auth.users values
  ('00000000-0000-0000-0000-00000000000a', 'member-a@example.test'),
  ('00000000-0000-0000-0000-00000000000b', 'member-b@example.test'),
  ('00000000-0000-0000-0000-0000000000c1', 'concierge@example.test'),
  ('00000000-0000-0000-0000-0000000000f1', 'finance@example.test'),
  ('00000000-0000-0000-0000-0000000000e1', 'security@example.test'),
  ('00000000-0000-0000-0000-0000000000e2', 'security2@example.test');

-- 初期ロール（ブートストラップは DB 管理者が実施する想定。granted_by は NULL）
insert into public.role_assignments (user_id, role, reason) values
  ('00000000-0000-0000-0000-0000000000c1', 'CONCIERGE', 'test'),
  ('00000000-0000-0000-0000-0000000000f1', 'FINANCE_STAFF', 'test'),
  ('00000000-0000-0000-0000-0000000000e1', 'SECURITY_ADMIN', 'test');

-- ===== 1. 公開フォーム関数：service_role のみ実行可 =====
set role anon;
select pg_temp.expect_error($$select public.submit_membership_application('{}'::jsonb)$$, 'anon cannot call submit_membership_application');
select pg_temp.expect_error($$select * from public.membership_applications$$, 'anon cannot read applications');
select pg_temp.expect_error($$insert into public.inquiries (reference,type,locale,name,email,preferred_contact) values ('INQ-AAAAA-AAAAA','CONTACT','ja','x','x@x.x','email')$$, 'anon cannot insert inquiries directly');
reset role;

set role authenticated;
set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000a';
select pg_temp.expect_error($$select public.submit_inquiry('{}'::jsonb)$$, 'authenticated cannot call submit_inquiry');
reset role;

set role service_role;
select public.submit_membership_application($j${
  "reference":"APP-AAAAA-AAAAA","locale":"ja",
  "applicant":{"name":"テスト 太郎（架空）","email":"member-a@example.test","phone":null,"preferred_contact":"email","area":"東京都港区"},
  "pet":{"name":"ポチ","breed":"ミックス","birth_month":"2022-04","sex":"male","neutered":"yes","weight_kg":8.5,"vaccination_status":"up_to_date","notes":null},
  "preferences":{"interests":["HOTEL","TRAINING_PRIVATE"],"plan":"SIGNATURE","heard_from":null},
  "consents":[{"purpose":"PRIVACY_POLICY","granted":true,"version":"0.1-draft"},{"purpose":"TERMS_OF_USE","granted":true,"version":"0.1-draft"},{"purpose":"MARKETING_EMAIL","granted":false,"version":"0.1-draft"}]
}$j$::jsonb);
select public.submit_membership_application($j${
  "reference":"APP-BBBBB-BBBBB","locale":"en",
  "applicant":{"name":"Test B (fictional)","email":"member-b@example.test","phone":"090-0000-0000","preferred_contact":"phone","area":"Shibuya"},
  "pet":{"name":"Rex","breed":"Mixed","birth_month":"2020-01","sex":"female","neutered":"no","weight_kg":null,"vaccination_status":"partial","notes":"shy"},
  "preferences":{"interests":[],"plan":"UNDECIDED","heard_from":null},
  "consents":[{"purpose":"PRIVACY_POLICY","granted":true,"version":"0.1-draft"},{"purpose":"TERMS_OF_USE","granted":true,"version":"0.1-draft"}]
}$j$::jsonb);
select pg_temp.expect_error($q$select public.submit_membership_application('{"reference":"APP-CCCCC-CCCCC","locale":"ja","applicant":{"name":"x","email":"x@x.x","preferred_contact":"email","area":"x"},"pet":{"name":"x","breed":"x","birth_month":"2022-01","sex":"male","neutered":"yes","vaccination_status":"none"},"preferences":{},"consents":[]}'::jsonb)$q$, 'application without privacy consent is rejected');
select pg_temp.assert((select count(*) from public.membership_applications) = 2, 'failed submission rolled back atomically');
select pg_temp.assert((select count(*) from public.application_pets) = 2, 'pets stored');
select pg_temp.assert((select count(*) from public.consent_records) = 5, 'consents stored separately (incl. optional marketing=false)');
reset role;

-- 申請 A を会員 A のアカウントに紐付け（審査後の想定）
update public.membership_applications set applicant_user_id = '00000000-0000-0000-0000-00000000000a' where reference = 'APP-AAAAA-AAAAA';
update public.membership_applications set applicant_user_id = '00000000-0000-0000-0000-00000000000b' where reference = 'APP-BBBBB-BBBBB';

-- ===== 2. 会員間のデータ分離（会員 A は会員 B の申請・愛犬情報を見られない）=====
set role authenticated;
set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000a';
select pg_temp.assert((select count(*) from public.membership_applications) = 1, 'member A sees only own application');
select pg_temp.assert((select reference from public.membership_applications) = 'APP-AAAAA-AAAAA', 'member A sees correct application');
select pg_temp.assert((select count(*) from public.application_pets) = 1, 'member A sees only own pet');
select pg_temp.assert((select count(*) from public.membership_applications where reference = 'APP-BBBBB-BBBBB') = 0, 'member A cannot fetch B by reference (IDOR)');
select pg_temp.assert((select count(*) from public.application_reviews) = 0, 'applicant cannot read internal reviews');
select pg_temp.assert((select count(*) from public.audit_logs) = 0, 'member cannot read audit logs');
select pg_temp.assert((select count(*) from public.inquiries) = 0, 'member cannot read inquiries');
-- 更新は 0 行（RLS で不可視）
update public.membership_applications set status = 'APPROVED';
reset role;
select pg_temp.assert((select count(*) from public.membership_applications where status = 'APPROVED') = 0, 'member cannot self-approve');

-- ===== 3. 最小権限：経理担当は申請・健康情報を見られない =====
set role authenticated;
set request.jwt.claim.sub = '00000000-0000-0000-0000-0000000000f1';
select pg_temp.assert((select count(*) from public.membership_applications) = 0, 'finance cannot read applications');
select pg_temp.assert((select count(*) from public.application_pets) = 0, 'finance cannot read pet health info');
reset role;

-- ===== 4. コンシェルジュは審査可能、審査記録を追記 =====
set role authenticated;
set request.jwt.claim.sub = '00000000-0000-0000-0000-0000000000c1';
select pg_temp.assert((select count(*) from public.membership_applications) = 2, 'concierge reads all applications');
update public.membership_applications set status = 'UNDER_REVIEW' where reference = 'APP-AAAAA-AAAAA';
insert into public.application_reviews (application_id, from_status, to_status, reason_code, reviewed_by)
  select id, 'APPLIED', 'UNDER_REVIEW', 'INITIAL_REVIEW', '00000000-0000-0000-0000-0000000000c1' from public.membership_applications where reference = 'APP-AAAAA-AAAAA';
select pg_temp.expect_error($$insert into public.application_reviews (application_id, from_status, to_status, reason_code, reviewed_by) select id, 'APPLIED', 'APPROVED', 'X_X', '00000000-0000-0000-0000-0000000000e1' from public.membership_applications limit 1$$, 'cannot record review as another staff');
select pg_temp.assert((select count(*) from public.audit_logs) = 0, 'concierge cannot read audit logs');
reset role;

-- ===== 5. 権限昇格防止 =====
set role authenticated;
set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000a';
select pg_temp.expect_error($$insert into public.role_assignments (user_id, role, reason, granted_by) values ('00000000-0000-0000-0000-00000000000a','SYSTEM_ADMIN','x','00000000-0000-0000-0000-00000000000b')$$, 'member cannot grant self a role');
set request.jwt.claim.sub = '00000000-0000-0000-0000-0000000000e1';
select pg_temp.expect_error($$insert into public.role_assignments (user_id, role, reason, granted_by) values ('00000000-0000-0000-0000-0000000000e1','SYSTEM_ADMIN','x','00000000-0000-0000-0000-0000000000e1')$$, 'security admin cannot self-grant');
insert into public.role_assignments (user_id, role, reason, granted_by) values ('00000000-0000-0000-0000-0000000000e2','AUDITOR','new auditor','00000000-0000-0000-0000-0000000000e1');
select pg_temp.assert((select count(*) from public.audit_logs where action = 'role.grant') >= 1, 'role grant is audit-logged and visible to security admin');
-- 退職・異動時の即時停止
update public.role_assignments set revoked_at = now(), revoked_by = '00000000-0000-0000-0000-0000000000e1' where user_id = '00000000-0000-0000-0000-0000000000e2';
set request.jwt.claim.sub = '00000000-0000-0000-0000-0000000000e2';
select pg_temp.assert((select count(*) from public.audit_logs) = 0, 'revoked role loses access immediately');
reset role;

-- ===== 6. 監査ログは追記専用・改ざん検知 =====
set role service_role;
select pg_temp.expect_error($$update public.audit_logs set reason = 'tampered'$$, 'service_role cannot update audit logs');
select pg_temp.expect_error($$delete from public.audit_logs$$, 'service_role cannot delete audit logs');
select pg_temp.expect_error($$truncate public.audit_logs$$, 'cannot truncate audit logs');
select pg_temp.expect_error($$update public.consent_records set granted = true$$, 'consent records are append-only');
select pg_temp.assert(not exists (select 1 from private.verify_audit_chain()), 'audit hash chain verifies');
reset role;
-- スーパーユーザーがトリガーを無効化して改ざんした場合も検知できる
alter table public.audit_logs disable trigger audit_logs_append_only;
update public.audit_logs set reason = 'tampered' where id = (select min(id) from public.audit_logs);
alter table public.audit_logs enable trigger audit_logs_append_only;
select pg_temp.assert(exists (select 1 from private.verify_audit_chain()), 'tampering is detected by hash chain');

-- ===== 7. プランのバージョン管理 =====
insert into public.membership_plans (id, code, sort_order) values ('10000000-0000-0000-0000-000000000001', 'SIGNATURE', 20);
insert into public.membership_plan_versions (id, plan_id, version, name_ja, name_en, monthly_fee_jpy)
  values ('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', 1, 'SIGNATURE', 'SIGNATURE', null);
insert into public.plan_entitlements (plan_version_id, service_code, access_type, unit, scope, period, quantity)
  values ('20000000-0000-0000-0000-000000000001', 'HOTEL', 'LIMITED', 'NIGHT', 'DOG', 'MONTH', 4);
select pg_temp.expect_error($$insert into public.plan_entitlements (plan_version_id, service_code, access_type, unit, scope, period, quantity) values ('20000000-0000-0000-0000-000000000001','CAFE','UNLIMITED','COUNT','HOUSEHOLD','MONTH',3)$$, 'UNLIMITED entitlement cannot carry quantity');
select pg_temp.expect_error($$insert into public.membership_plan_versions (plan_id, version, name_ja, name_en, monthly_fee_jpy) values ('10000000-0000-0000-0000-000000000001', 2, 'x', 'x', -1)$$, 'negative fee rejected');

set role anon;
select pg_temp.assert((select count(*) from public.published_plan_versions) = 0, 'draft plan is not public');
reset role;
update public.membership_plan_versions set status = 'PUBLISHED', published_at = now() where id = '20000000-0000-0000-0000-000000000001';
set role anon;
select pg_temp.assert((select count(*) from public.published_plan_versions) = 1, 'published plan is public');
select pg_temp.assert((select count(*) from public.plan_entitlements) = 1, 'published entitlements are public');
reset role;
select pg_temp.expect_error($$update public.membership_plan_versions set monthly_fee_jpy = 99999 where id = '20000000-0000-0000-0000-000000000001'$$, 'published version is immutable');
select pg_temp.expect_error($$update public.plan_entitlements set quantity = 10$$, 'published entitlements are immutable');
select pg_temp.expect_error($$delete from public.membership_plan_versions where id = '20000000-0000-0000-0000-000000000001'$$, 'published version cannot be deleted');
update public.membership_plan_versions set status = 'RETIRED' where id = '20000000-0000-0000-0000-000000000001';
select pg_temp.assert((select status from public.membership_plan_versions where id = '20000000-0000-0000-0000-000000000001') = 'RETIRED', 'published version can be retired');

-- ===== 8. 全テーブルで RLS が有効 =====
select pg_temp.assert(not exists (
  select 1 from pg_class c join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'public' and c.relkind = 'r' and not c.relrowsecurity
), 'RLS enabled on every public table');

\echo 'ALL DATABASE TESTS PASSED'

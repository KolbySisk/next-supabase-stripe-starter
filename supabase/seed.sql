-- 開発・ステージング用シード。架空・仮設定のデータのみ（本番データ・実在の個人情報を含めない）。
insert into public.system_settings (key, value, description) values
  ('brand.name', '"DOG WELLBEING CLUB"', '施設名称（仮称）'),
  ('booking.global_freeze', 'false', '緊急事態時の全予約停止フラグ（Phase 02 で利用）'),
  ('privacy.officer_user_id', 'null', '個人情報保護管理責任者（未選任）')
on conflict (key) do nothing;

insert into public.policy_versions (doc_type, version, locale, is_draft) values
  ('PRIVACY_POLICY', '0.1-draft', 'ja', true), ('PRIVACY_POLICY', '0.1-draft', 'en', true),
  ('TERMS_OF_USE', '0.1-draft', 'ja', true), ('TERMS_OF_USE', '0.1-draft', 'en', true)
on conflict do nothing;

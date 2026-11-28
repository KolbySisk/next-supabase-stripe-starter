# API_SPECIFICATION — API 仕様

最終更新: 2026-11-28。Phase 01 では公開 REST API を設けず、Next.js Server Actions と DB 関数を使用する。

## 1. 共通方針
- すべての書き込みはサーバー側で入力検証（zod）→ 認可 → DB（RLS / SECURITY DEFINER 関数）。
- エラー応答は汎用メッセージ／エラーコードのみ。スタックトレース・SQL エラーを返さない。
- 受付番号・ID は推測困難な値を使用（連番を公開しない）。
- Server Actions: POST のみ、Next.js による Origin/Host 検証（CSRF 対策）。

## 2. HTTP エンドポイント
| メソッド | パス | 認証 | 説明 |
|---|---|---|---|
| GET | `/api/health` | 不要 | `{"status":"ok"}`。内部情報を返さない。`Cache-Control: no-store` |
| GET | `/sitemap.xml` | 不要 | 公開ページのみ（日英、hreflang 付き） |
| GET | `/robots.txt` | 不要 | production 以外は全体 Disallow |

## 3. Server Actions（Phase 01）
### submitApplication(prevState, FormData) → FormState
`src/features/applications/actions.ts`
| フィールド | 型・制約 |
|---|---|
| locale | `ja` \| `en` |
| name | 1–80 字（必須） / nameKana 0–80 |
| email | RFC 形式、≤254、小文字化 |
| phone | 任意、数字 10–15 桁 |
| preferredContact | `email` \| `phone` |
| area | 1–60（市区町村まで） |
| dogName 1–40 / dogBreed 1–60 / dogBirth `YYYY-MM`（0〜30 年前） | 必須 |
| dogSex `male\|female\|unknown` / dogNeutered `yes\|no\|unknown` / dogVaccination `up_to_date\|partial\|none` | 必須 |
| dogWeightKg | 任意、0 < x ≤ 120、小数 2 桁 |
| dogNotes | 任意 ≤1000 |
| interests[] | サービスコードの列挙のみ |
| plan | `ESSENTIAL\|SIGNATURE\|PRESTIGE\|UNDECIDED` |
| consentPrivacy, consentTerms | `on` 必須 |
| consentMarketing | 任意（別同意） |
| website | ハニーポット（空であること） |

応答: `{status:'success', reference:'APP-XXXXX-XXXXX', prototype:boolean}` ／ `{status:'error', fieldErrors:{field: code}, formError?:'generic'|'rateLimited', values}`
エラーコード: `required | email | phone | tooLong | number | date | consent`
レート制限: 5 件／10 分／クライアント（`FORM_RATE_LIMIT_MAX` で変更可、本番では設定しない）

### submitInquiry(prevState, FormData) → FormState
`type`: `VISIT`（location tokyo|nagano|undecided、preferredDate1/2 は本日以降、preferredTime）／`CONCIERGE`（location tokyo|online|undecided、topic）／`CONTACT`（message 必須）。受付番号 `INQ-XXXXX-XXXXX`。

### signIn(prevState, FormData) / signOut(FormData)
`src/features/auth/actions.ts`。email/password、`next` は会員領域の相対パスのみ（`safeNextPath`）。MFA 登録済みの場合は AAL2 画面へ。

## 4. DB 関数（RPC）
| 関数 | 実行可能ロール | 説明 |
|---|---|---|
| `public.submit_membership_application(payload jsonb) → uuid` | service_role のみ | 申請・愛犬・同意・監査ログを単一トランザクションで保存。プライバシー同意が無ければ例外 |
| `public.submit_inquiry(payload jsonb) → uuid` | service_role のみ | 問い合わせ・同意・監査ログ |
| `private.has_role(app_role[])` | RLS 内部 | 有効なロール保有判定 |
| `private.write_audit(...)` | 内部 | 監査ログ追記 |
| `private.verify_audit_chain()` | service_role | 改ざん検知 |

## 5. Phase 02 以降の予定
- 予約: `confirm_booking(payload)`（排他制御・台帳 HOLD を含む単一関数）、`cancel_booking(id, cause)`
- Stripe Webhook: `POST /api/webhooks/stripe` — 生ボディで署名検証、`event.id` の一意制約で重複排除、処理結果の照合ジョブ
- 署名付き URL 発行（メディア・書類）: サーバー側で RLS 相当の認可後、短期限 URL を返す

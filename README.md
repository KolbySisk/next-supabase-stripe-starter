# DOG WELLBEING CLUB（仮称）

東京と長野をつなぐ会員制ドッグウェルビーイングクラブの公式ウェブサイト・会員ポータル・施設統合管理プラットフォーム。

> **現在のステータス: Phase 01（設計・公式ウェブサイト）完了 / 開業準備中**
> 施設名称・料金・利用回数・所在地はすべて未確定（仮設定）です。掲載画像はイメージ表現です。

- マスター仕様書: [docs/MASTER_SPECIFICATION.md](docs/MASTER_SPECIFICATION.md)
- 設計判断: [docs/DECISIONS.md](docs/DECISIONS.md) ／ ロードマップ: [docs/ROADMAP.md](docs/ROADMAP.md)

## 技術スタック
Next.js 16（App Router）/ React 19 / TypeScript 5（strict）/ Tailwind CSS 3 / Radix UI / zod 4 / Supabase（PostgreSQL・Auth・RLS）/ Vitest / Playwright / axe-core

## ローカルでの起動

必要環境: Node.js 20.9 以上（推奨 22）

```bash
npm install
```

```bash
cp .env.example .env.local
```

```bash
npm run dev
```

ブラウザで http://localhost:3000 を開きます（自動で `/ja` へ移動）。

Supabase を設定しなくても起動できます（**プロトタイプモード**: フォームは検証のみ行い保存しません。ログインは無効化され、その旨が表示されます）。

主な URL:
| URL | 内容 |
|---|---|
| `/ja`, `/en` | トップページ |
| `/ja/membership` | 会員プラン比較（仮設定） |
| `/ja/apply` | 入会申請 |
| `/ja/login` | 会員ログイン |
| `/ja/prototype/dashboard` | 会員ダッシュボードのプロトタイプ（架空データ） |

## iPhone で確認する

1. PC と iPhone を同じ Wi‑Fi に接続
2. LAN 公開で起動:
   ```bash
   npm run dev:lan
   ```
3. PC の IP アドレスを確認（macOS: `ipconfig getifaddr en0`）
4. iPhone の Safari で `http://<PCのIP>:3000/ja` を開く

※ 開発サーバーは HTTP のため、本番相当の HTTPS 挙動の確認はステージング環境で行ってください。社内ネットワーク以外（公衆 Wi‑Fi 等）で LAN 公開しないでください。

## テスト

```bash
npm run lint && npm run typecheck && npm test
```

```bash
npm run test:db
```
（ローカルの PostgreSQL 16 で一時 DB を作成し、マイグレーションと RLS を検証。架空データのみ）

```bash
APP_ENV=staging npm run build && npm run test:e2e
```
（本番ビルドに対して PC・iPhone 表示、フォーム、セキュリティヘッダー、アクセス制御、アクセシビリティを検証）

## Supabase に接続する場合（開発・ステージング用プロジェクトのみ）
1. Supabase で **東京リージョン** のプロジェクトを作成（有料プラン契約前にオーナー承認が必要）
2. `.env.local` に URL・anon key・service role key を設定
3. `supabase/migrations/` を適用（`supabase db push`）、必要なら `supabase/seed.sql`

## ディレクトリ
[docs/ARCHITECTURE.md §3](docs/ARCHITECTURE.md) を参照。元のスターターテンプレートは `legacy/starter/` に退避しています（ビルド対象外）。

## 守るべきルール（抜粋）
- 実在の顧客情報・本番データを開発環境や外部 AI サービスに入力しない
- 料金・施設名・住所を確定情報として掲載しない（仮設定を明示）
- 本番デプロイ・有料契約・実顧客への通知は事前承認
- 詳細は [CLAUDE.md](CLAUDE.md) と [docs/SECURITY_POLICY.md](docs/SECURITY_POLICY.md)

## ライセンス
元テンプレートは MIT License（[LICENSE](LICENSE)）。本プロジェクト固有部分の権利・ライセンスは事業者が決定します。

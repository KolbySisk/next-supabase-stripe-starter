# DESIGN_SYSTEM — デザインシステム

最終更新: 2026-11-28。方向性: 高級リゾートホテル／プライベートメンバーズクラブ。過度にかわいらしい表現（肉球アイコン、丸文字、原色）は使用しない。

## 1. カラートークン
定義: `src/styles/globals.css`（`:root` の CSS 変数、Tailwind から `bg-forest` 等で参照）。ブランドカラー変更時はここだけを編集し、`tests/unit/plans-design.test.ts` のコントラスト検査を通すこと。

| トークン | 値 | 用途 |
|---|---|---|
| forest | #263D32 | 主要ボタン、見出しアクセント、濃色セクション |
| deep | #172B22 | フッター、ヒーロー、告知バー |
| ivory | #F7F5EF | 基本背景、濃色上の文字 |
| gold | #B6A17B | **装飾と濃色背景上の文字のみ**（細線、番号、アイブロウ） |
| gold-ink | #705D3A | 明色背景上のゴールド調テキスト（AA 適合のため追加） |
| beige | #DDD6C7 | 交互セクション背景（45% 透過で使用） |
| charcoal | #252525 | 本文 |
| stone | #5C5C56 | 補助テキスト（追加） |
| alert | #9B2C2C | エラー（追加） |

### コントラスト（WCAG 2.x、自動テスト済み）
| 組み合わせ | 比 | 判定 |
|---|---|---|
| charcoal / ivory | 14.1 | AA/AAA |
| forest / ivory | 10.7 | AA/AAA |
| gold-ink / ivory | 5.8 | AA |
| stone / ivory | 6.2 | AA |
| ivory / deep | 13.7 | AA/AAA |
| gold / deep | 6.0 | AA |
| gold / ivory | 2.3 | **不可** → 文字には gold-ink を使う |

## 2. タイポグラフィ
| 役割 | フォント | 設定 |
|---|---|---|
| 見出し（和） | Noto Serif JP 400/500 | `display` クラス：字間 0.06em、行間 1.5 |
| 見出し（欧文・アイブロウ） | Cormorant Garamond | `eyebrow`：大文字、字間 0.24em、12px |
| 本文 | Noto Sans JP 300–500 | 15–16px、行間 1.9、字間 0.02em、`palt` |
すべて next/font で自己ホスト（外部送信なし）。入力欄は 16px 以上（iOS の自動ズーム防止）。

## 3. レイアウト・余白
- コンテナ最大幅 1320px、左右余白 20px（SP）/ 40px（MD）/ 48px（XL）
- セクション上下 80px（SP）/ 128px（MD 以上）
- グリッド: 12 カラム（lg）。カード群は 1px のヘアライン区切り（`gap-px bg-deep/10`）
- ブレークポイント: sm 640 / md 768 / lg 1024 / xl 1280（デスクトップナビ表示）/ 2xl 1536

## 4. コンポーネント
| コンポーネント | ファイル | 備考 |
|---|---|---|
| ButtonLink / Button | `components/ui/button-link.tsx` | primary / outline / ghost / light / outline-light。最小高さ 48px |
| Section / SectionHeading | `components/ui/section.tsx` | tone: ivory / beige / forest / deep |
| ImagePlaceholder | `components/ui/image-placeholder.tsx` | SVG のイメージ表現。必ず「イメージ」表記を付ける（D-006） |
| Notice | `components/ui/notice.tsx` | info / provisional / warning |
| PageHero / ContentBlocks / CtaBand / FormPage | `components/content/*` | コンテンツ駆動ページ |
| フォーム部品 | `components/forms/fields.tsx` | ラベル・必須/任意表示・ヒント・エラーを aria-describedby で関連付け、エラー要約へフォーカス |
| SiteHeader / MobileMenu / SiteFooter / LanguageSwitcher / Logo | `components/layout/*` | モバイルメニューは Radix Dialog（フォーカストラップ・Esc） |

## 5. モーション
- 控えめなフェードアップ（900ms〜1s, cubic-bezier(0.2,0.6,0.2,1)）
- `prefers-reduced-motion: reduce` で全アニメーションを無効化。JS 無効時もコンテンツは常に表示
- 動画の自動再生は行わない（導入時も既定は停止、操作で再生）

## 6. 写真・イメージの規約
- 実際の施設写真がない間は SVG イメージ表現を使用し、キャプションで「イメージ表現（実際の施設写真ではありません）」と明示
- 実写真・CG 導入時: CG は「CG イメージ」、他施設写真の流用禁止、映り込み人物・他会員の犬は同意確認

## 7. アクセシビリティ チェックリスト
スキップリンク ✅／見出し階層（各ページ h1 は 1 つ、E2E 検証）✅／フォーカス可視 ✅／ランドマーク（header/nav/main/footer）✅／フォームのラベル関連付け・エラー通知（role=alert）✅／タップ領域 44px 以上 ✅／言語属性 `lang` ✅／axe 自動検査 ✅／スクリーンリーダー実機確認（VoiceOver / TalkBack）⬜ Phase 06

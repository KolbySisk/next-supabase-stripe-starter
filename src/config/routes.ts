/**
 * サイトマップ（公開ページ）の単一の定義元。
 * ナビゲーション・フッター・sitemap.xml・E2E テストがこの定義を参照する。
 */
export type RouteGroup = 'brand' | 'facility' | 'service' | 'membership' | 'support' | 'company' | 'legal';

export type PublicRoute = {
  path: string;
  label: { ja: string; en: string };
  group: RouteGroup;
  /** 検索エンジン登録対象か（会員・運営系は含めない） */
  indexable: boolean;
};

export const publicRoutes: PublicRoute[] = [
  { path: '/', label: { ja: 'トップ', en: 'Home' }, group: 'brand', indexable: true },
  { path: '/about', label: { ja: 'ブランドについて', en: 'Our Philosophy' }, group: 'brand', indexable: true },
  { path: '/wellbeing', label: { ja: 'ウェルビーイング', en: 'Wellbeing' }, group: 'brand', indexable: true },
  { path: '/facilities/nagano', label: { ja: '長野複合施設', en: 'Nagano Estate' }, group: 'facility', indexable: true },
  { path: '/facilities/tokyo-cafe', label: { ja: '東京ペットカフェ', en: 'Tokyo Lounge & Café' }, group: 'facility', indexable: true },
  { path: '/services/hotel', label: { ja: 'ドッグホテル', en: 'Dog Hotel' }, group: 'service', indexable: true },
  { path: '/services/training', label: { ja: 'トレーニング', en: 'Training' }, group: 'service', indexable: true },
  { path: '/services/rehabilitation', label: { ja: 'リハビリ・運動支援', en: 'Rehabilitation & Movement' }, group: 'service', indexable: true },
  { path: '/services/grounds', label: { ja: 'グラウンド・自然環境', en: 'Grounds & Nature' }, group: 'service', indexable: true },
  { path: '/services/enrichment', label: { ja: 'エンリッチメント', en: 'Enrichment' }, group: 'service', indexable: true },
  { path: '/services/transport', label: { ja: '送迎サービス', en: 'Private Transfer' }, group: 'service', indexable: true },
  { path: '/safety', label: { ja: '安全管理・衛生管理', en: 'Safety & Hygiene' }, group: 'service', indexable: true },
  { path: '/staff', label: { ja: 'スタッフ紹介', en: 'Our Team' }, group: 'company', indexable: true },
  { path: '/membership', label: { ja: '会員プラン比較', en: 'Membership Plans' }, group: 'membership', indexable: true },
  { path: '/membership/guide', label: { ja: '入会案内', en: 'How to Join' }, group: 'membership', indexable: true },
  { path: '/apply', label: { ja: '入会申請', en: 'Apply for Membership' }, group: 'membership', indexable: true },
  { path: '/visit', label: { ja: '施設見学予約', en: 'Book a Visit' }, group: 'membership', indexable: true },
  { path: '/concierge', label: { ja: 'コンシェルジュ相談予約', en: 'Concierge Consultation' }, group: 'membership', indexable: true },
  { path: '/news', label: { ja: 'お知らせ', en: 'News' }, group: 'support', indexable: true },
  { path: '/faq', label: { ja: 'よくあるご質問', en: 'FAQ' }, group: 'support', indexable: true },
  { path: '/contact', label: { ja: 'お問い合わせ', en: 'Contact' }, group: 'support', indexable: true },
  { path: '/careers', label: { ja: '採用情報', en: 'Careers' }, group: 'company', indexable: true },
  { path: '/company', label: { ja: '会社概要', en: 'Company' }, group: 'company', indexable: true },
  { path: '/login', label: { ja: '会員ログイン', en: 'Member Login' }, group: 'support', indexable: false },
  { path: '/legal/privacy', label: { ja: 'プライバシーポリシー', en: 'Privacy Policy' }, group: 'legal', indexable: true },
  { path: '/legal/terms', label: { ja: '利用規約', en: 'Terms of Use' }, group: 'legal', indexable: true },
  { path: '/legal/membership-agreement', label: { ja: '会員契約規約', en: 'Membership Agreement' }, group: 'legal', indexable: true },
  { path: '/legal/cancellation', label: { ja: 'キャンセルポリシー', en: 'Cancellation Policy' }, group: 'legal', indexable: true },
  { path: '/legal/tokushoho', label: { ja: '特定商取引法に基づく表記', en: 'Specified Commercial Transactions Act' }, group: 'legal', indexable: true },
  { path: '/legal/external-transmission', label: { ja: 'Cookie・外部送信について', en: 'Cookies & External Transmission' }, group: 'legal', indexable: true },
];

/** 検索エンジンに登録させない（かつ認証必須の）領域。noindex はアクセス制御の代替ではない */
export const protectedPrefixes = ['/member', '/ops', '/transport', '/admin'] as const;
/** noindex を付与する領域（認証の有無にかかわらず） */
export const noindexPrefixes = [...protectedPrefixes, '/login', '/prototype'] as const;

export const primaryNav = ['/about', '/wellbeing', '/facilities/nagano', '/services/hotel', '/membership', '/faq'];

/** セグメント単位で前方一致を判定する（/membership は /member に一致しない） */
export function matchesPrefix(path: string, prefixes: readonly string[]): boolean {
  return prefixes.some((p) => path === p || path.startsWith(`${p}/`));
}

import type { Locale } from '@/i18n/config';

export type NewsItem = { date: string; title: string; body: string };

/** お知らせ（Phase 03 以降で CMS / DB 管理に移行予定） */
export const news: Record<Locale, NewsItem[]> = {
  ja: [
    {
      date: '2026-11-28',
      title: '公式ウェブサイト（プレビュー版）を公開準備中です',
      body: '開業に向けた準備の一環として、公式ウェブサイトのプレビュー版を制作しています。掲載内容は計画段階のものであり、今後変更される場合があります。',
    },
  ],
  en: [
    {
      date: '2026-11-28',
      title: 'Preview of our official website in preparation',
      body: 'As part of our pre-opening preparations, we are building a preview of our official website. All content reflects current plans and may change.',
    },
  ],
};

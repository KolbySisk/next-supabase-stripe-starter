import type { SceneVariant } from '@/components/ui/image-placeholder';
import type { Locale } from '@/i18n/config';

export type Block =
  | { type: 'text'; heading?: string; paragraphs: string[] }
  | { type: 'list'; heading?: string; intro?: string; items: string[] }
  | { type: 'cards'; heading?: string; intro?: string; items: { title: string; body: string }[] }
  | { type: 'steps'; heading?: string; items: { title: string; body: string }[] }
  | { type: 'image'; variant: SceneVariant; caption?: string }
  | { type: 'note'; tone: 'info' | 'provisional' | 'warning'; text: string }
  | { type: 'table'; heading?: string; rows: [string, string][] }
  | { type: 'schedule'; heading?: string; items: { time: string; label: string }[] };

export type ContentPage = {
  eyebrow: string;
  title: string;
  lead: string;
  /** meta description */
  description: string;
  hero?: SceneVariant;
  blocks: Block[];
  /** 法務確認前のドラフト文書 */
  legalDraft?: boolean;
  /** 最終更新（YYYY-MM-DD） */
  updated?: string;
};

export type LocalizedPage = Record<Locale, ContentPage>;

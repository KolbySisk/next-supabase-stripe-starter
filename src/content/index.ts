import { brandPages } from './pages-brand';
import { legalPages } from './pages-legal';
import { servicePages } from './pages-services';
import type { LocalizedPage } from './types';

/** 汎用コンテンツページ（catch-all ルートで描画）。専用ページは src/app/[locale]/ 配下に個別実装 */
export const contentPages: Record<string, LocalizedPage> = { ...brandPages, ...servicePages, ...legalPages };

export function getContentPage(path: string): LocalizedPage | undefined {
  return Object.prototype.hasOwnProperty.call(contentPages, path) ? contentPages[path] : undefined;
}

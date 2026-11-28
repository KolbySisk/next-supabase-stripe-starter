import type { MetadataRoute } from 'next';

import { getAppEnv, getSiteUrl } from '@/config/env';
import { noindexPrefixes } from '@/config/routes';
import { locales } from '@/i18n/config';

/**
 * robots.txt。非公開領域はクロール対象外とする（※アクセス制御は認証・RLS で別途実施）。
 * production 以外（staging 等）は全体をクロール禁止にする。
 */
export default function robots(): MetadataRoute.Robots {
  const site = getSiteUrl();
  if (getAppEnv() !== 'production') {
    return { rules: [{ userAgent: '*', disallow: '/' }] };
  }
  const disallow = locales.flatMap((l) => noindexPrefixes.map((p) => `/${l}${p}`)).concat(['/api/']);
  return { rules: [{ userAgent: '*', allow: '/', disallow }], sitemap: `${site}/sitemap.xml` };
}

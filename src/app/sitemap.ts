import type { MetadataRoute } from 'next';

import { getSiteUrl } from '@/config/env';
import { publicRoutes } from '@/config/routes';
import { locales } from '@/i18n/config';

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSiteUrl();
  return publicRoutes
    .filter((r) => r.indexable)
    .flatMap((r) =>
      locales.map((l) => {
        const clean = r.path === '/' ? '' : r.path;
        return {
          url: `${site}/${l}${clean}`,
          changeFrequency: 'monthly' as const,
          priority: r.path === '/' ? 1 : 0.6,
          alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${site}/${x}${clean}`])) },
        };
      })
    );
}

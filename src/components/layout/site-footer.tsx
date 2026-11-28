import Link from 'next/link';

import { brand } from '@/config/brand';
import { publicRoutes, type RouteGroup } from '@/config/routes';
import type { Locale } from '@/i18n/config';
import { localeHref } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';

import { Logo } from './logo';

const order: RouteGroup[] = ['brand', 'facility', 'service', 'membership', 'support', 'company', 'legal'];

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className='on-dark bg-deep text-ivory'>
      <div className='container py-20'>
        <div className='flex flex-col gap-10 border-b border-ivory/10 pb-14 md:flex-row md:items-end md:justify-between'>
          <div>
            <Logo locale={locale} tone='light' />
            <p className='mt-8 max-w-md font-serif text-lg leading-relaxed tracking-[0.08em]'>{brand.tagline[locale]}</p>
          </div>
          <div className='flex flex-col gap-3 sm:flex-row'>
            <Link href={localeHref(locale, '/apply')} className='bg-ivory px-7 py-4 text-center text-xs tracking-[0.18em] text-deep hover:bg-beige'>
              {dict.common.apply}
            </Link>
            <Link href={localeHref(locale, '/visit')} className='border border-ivory/50 px-7 py-4 text-center text-xs tracking-[0.18em] hover:bg-ivory hover:text-deep'>
              {dict.common.visit}
            </Link>
          </div>
        </div>
        <div className='grid grid-cols-2 gap-x-8 gap-y-12 pt-14 md:grid-cols-4 xl:grid-cols-7'>
          {order.map((g) => {
            const items = publicRoutes.filter((r) => r.group === g && r.path !== '/');
            return (
              <div key={g}>
                <h2 className='eyebrow mb-5'>{dict.footer.groups[g]}</h2>
                <ul className='space-y-3 text-[13px] leading-relaxed text-ivory/80'>
                  {items.map((r) => (
                    <li key={r.path}>
                      <Link href={localeHref(locale, r.path)} className='hover:text-ivory'>
                        {r.label[locale]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <div className='mt-16 flex flex-col gap-2 border-t border-ivory/10 pt-8 text-[11px] tracking-wider text-ivory/60 md:flex-row md:justify-between'>
          <p>
            {dict.footer.provisionalName} {brand.operator[locale]}
          </p>
          <p>
            © {new Date().getFullYear()} {brand.name}. {dict.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}

import Link from 'next/link';

import { primaryNav, publicRoutes } from '@/config/routes';
import type { Locale } from '@/i18n/config';
import { localeHref } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';

import { LanguageSwitcher } from './language-switcher';
import { Logo } from './logo';
import { MobileMenu } from './mobile-menu';

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const nav = primaryNav.map((path) => {
    const r = publicRoutes.find((x) => x.path === path)!;
    return { href: localeHref(locale, path), label: r.label[locale] };
  });
  const mobileItems = [
    ...nav,
    ...['/services/training', '/services/transport', '/facilities/tokyo-cafe', '/safety', '/contact'].map((path) => {
      const r = publicRoutes.find((x) => x.path === path)!;
      return { href: localeHref(locale, path), label: r.label[locale] };
    }),
  ];

  return (
    <header className='sticky top-0 z-40 border-b border-deep/5 bg-ivory/95 backdrop-blur supports-[backdrop-filter]:bg-ivory/80'>
      <p className='bg-deep px-4 py-1.5 text-center text-[11px] tracking-wider text-ivory/85'>{dict.header.preOpening}</p>
      <div className='container flex h-[72px] items-center justify-between gap-6'>
        <Logo locale={locale} />
        <nav aria-label={locale === 'ja' ? 'メインナビゲーション' : 'Main navigation'} className='hidden xl:block'>
          <ul className='flex items-center gap-5 whitespace-nowrap text-[13px] tracking-[0.1em]'>
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className='py-2 transition-colors hover:text-forest'>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className='flex items-center gap-5'>
          <LanguageSwitcher locale={locale} className='hidden whitespace-nowrap sm:flex' />
          <Link href={localeHref(locale, '/login')} className='hidden whitespace-nowrap text-[13px] tracking-[0.12em] 2xl:inline'>
            {dict.common.login}
          </Link>
          <Link
            href={localeHref(locale, '/apply')}
            className='hidden whitespace-nowrap bg-forest px-5 py-3 text-[12px] tracking-[0.16em] text-ivory transition-colors hover:bg-deep md:inline-flex'
          >
            {dict.common.applyShort}
          </Link>
          <MobileMenu
            locale={locale}
            items={mobileItems}
            labels={{
              menu: dict.common.menu,
              close: dict.common.close,
              apply: dict.common.apply,
              visit: dict.common.visit,
              login: dict.common.login,
            }}
          />
        </div>
      </div>
    </header>
  );
}

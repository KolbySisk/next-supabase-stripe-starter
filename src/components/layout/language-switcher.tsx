'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { type Locale, switchLocalePath } from '@/i18n/config';
import { cn } from '@/lib/cn';

export function LanguageSwitcher({ locale, className }: { locale: Locale; className?: string }) {
  const pathname = usePathname() || `/${locale}`;
  const target: Locale = locale === 'ja' ? 'en' : 'ja';
  return (
    <nav aria-label={locale === 'ja' ? '言語切り替え' : 'Language'} className={cn('flex items-center gap-2 text-xs', className)}>
      <span aria-current='true' className='font-medium tracking-widest'>
        {locale.toUpperCase()}
      </span>
      <span aria-hidden className='opacity-40'>
        /
      </span>
      <Link
        href={switchLocalePath(pathname, target)}
        hrefLang={target}
        lang={target}
        className='tracking-widest opacity-70 transition-opacity hover:opacity-100'
        data-testid='language-switch'
      >
        {target === 'ja' ? '日本語' : 'English'}
      </Link>
    </nav>
  );
}

import Link from 'next/link';

import { brand } from '@/config/brand';
import type { Locale } from '@/i18n/config';
import { cn } from '@/lib/cn';

/** ロゴ（仮）。正式ロゴ決定時はこのコンポーネントのみ差し替える */
export function Logo({ locale, tone = 'dark', className }: { locale: Locale; tone?: 'dark' | 'light'; className?: string }) {
  return (
    <Link
      href={`/${locale}`}
      className={cn('group inline-flex shrink-0 items-center gap-3 whitespace-nowrap', tone === 'light' ? 'text-ivory' : 'text-deep', className)}
    >
      <svg viewBox='0 0 40 40' className='h-9 w-9 shrink-0' aria-hidden>
        <circle cx='20' cy='20' r='19' fill='none' stroke='currentColor' strokeWidth='0.8' />
        <path d='M9 26 L16 16 L21 22 L25 17 L31 26 Z' fill='none' stroke='rgb(var(--color-gold))' strokeWidth='1' />
        <circle cx='27' cy='12' r='2' fill='rgb(var(--color-gold))' />
      </svg>
      <span className='flex flex-col leading-none'>
        <span className='font-serif text-[13px] tracking-[0.28em] md:text-sm'>{brand.name}</span>
        <span className='mt-1.5 text-[9px] tracking-[0.3em] opacity-70'>
          {locale === 'ja' ? 'TOKYO · NAGANO（仮称）' : 'TOKYO · NAGANO (working name)'}
        </span>
        <span className='sr-only'>{locale === 'ja' ? '（トップページへ）' : '(home)'}</span>
      </span>
    </Link>
  );
}

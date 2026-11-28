import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { LoginForm } from '@/components/forms/login-form';
import { arePrototypesEnabled, isSupabaseConfigured } from '@/config/env';
import { safeNextPath } from '@/features/auth/safe-redirect';
import { hasLocale, localeHref } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { pageMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ next?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  return pageMetadata({ locale, path: '/login', title: getDictionary(locale).login.title, noindex: true });
}

export default async function LoginPage({ params, searchParams }: Props) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const { next } = await searchParams;
  const dict = getDictionary(locale);
  const l = dict.login;
  const safeNext = next ? safeNextPath(next, locale) : undefined;

  return (
    <div className='container grid min-h-[70vh] gap-16 py-16 md:py-24 lg:grid-cols-12'>
      <div className='lg:col-span-5'>
        <p className='eyebrow mb-6'>Members</p>
        <h1 className='display text-2xl md:text-4xl'>{l.title}</h1>
        <div className='hairline mt-8' aria-hidden />
        <p className='mt-8 text-sm leading-loose'>{l.lead}</p>
        <ul className='mt-8 space-y-3 text-xs leading-relaxed text-stone'>
          <li>※ {l.mfaNote}</li>
          <li>※ {l.passkeyNote}</li>
        </ul>
      </div>
      <div className='lg:col-span-6 lg:col-start-7'>
        <LoginForm locale={locale} dict={dict} next={safeNext} configured={isSupabaseConfigured()} />
        <div className='mt-10 space-y-3 border-t border-deep/10 pt-8 text-sm'>
          <p className='text-stone'>
            {l.forgot}：{locale === 'ja' ? 'パスワード再設定機能は Phase 02 で実装予定です。' : 'password reset will be implemented in Phase 02.'}
          </p>
          <p>
            <Link href={localeHref(locale, '/apply')} className='link-underline'>
              {l.notMember}
            </Link>
          </p>
          {arePrototypesEnabled() && (
            <p>
              <Link href={localeHref(locale, '/prototype/dashboard')} className='link-underline' data-testid='prototype-link'>
                {l.prototypeLink}
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

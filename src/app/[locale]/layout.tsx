import '@/styles/globals.css';

import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Noto_Sans_JP, Noto_Serif_JP } from 'next/font/google';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';

import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { RevealObserver } from '@/components/ui/reveal';
import { getSiteUrl } from '@/config/env';
import { hasLocale, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { cn } from '@/lib/cn';

// next/font はビルド時にフォントを取得し自己ホストする（閲覧時に Google へ外部送信しない）
const serifJp = Noto_Serif_JP({ variable: '--font-serif-jp', weight: ['400', '500'], subsets: ['latin'], display: 'swap', preload: false });
const sansJp = Noto_Sans_JP({ variable: '--font-sans-jp', weight: ['300', '400', '500'], subsets: ['latin'], display: 'swap', preload: false });
const serifLatin = Cormorant_Garamond({ variable: '--font-serif-latin', weight: ['400', '500'], subsets: ['latin'], display: 'swap' });

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#172B22',
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    metadataBase: new URL(getSiteUrl()),
    description: dict.meta.defaultDescription,
    formatDetection: { telephone: false, address: false, email: false },
    icons: { icon: '/icon.svg' },
  };
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  // nonce を利用するため動的レンダリング（Next.js は CSP ヘッダーの nonce を自動でスクリプトに付与する）
  await headers();
  const dict = getDictionary(locale);

  return (
    <html lang={locale} className={cn(serifJp.variable, sansJp.variable, serifLatin.variable)}>
      <body>
        <a href='#main' className='skip-link'>
          {dict.common.skipToContent}
        </a>
        <SiteHeader locale={locale} dict={dict} />
        <main id='main' tabIndex={-1} className='focus:outline-none'>
          {children}
        </main>
        <SiteFooter locale={locale} dict={dict} />
        <RevealObserver />
      </body>
    </html>
  );
}

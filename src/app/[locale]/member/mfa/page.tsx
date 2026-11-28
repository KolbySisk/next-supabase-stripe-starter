import { notFound } from 'next/navigation';

import { Notice } from '@/components/ui/notice';
import { hasLocale } from '@/i18n/config';

/** MFA（TOTP）チャレンジ画面。Phase 02 で Supabase Auth MFA API を用いて実装する */
export default async function MfaPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  return (
    <div className='container py-20'>
      <h1 className='display text-2xl'>{locale === 'ja' ? '多要素認証' : 'Multi-factor authentication'}</h1>
      <Notice className='mt-8 max-w-2xl'>
        {locale === 'ja' ? 'MFA 確認画面は Phase 02 で実装予定です（未実装）。' : 'The MFA challenge screen will be implemented in Phase 02 (not yet implemented).'}
      </Notice>
    </div>
  );
}

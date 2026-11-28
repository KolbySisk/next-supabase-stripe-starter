import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { FormPage } from '@/components/content/form-page';
import { ApplicationForm } from '@/components/forms/application-form';
import { isSupabaseAdminConfigured } from '@/config/env';
import { serviceOptions } from '@/features/membership/labels';
import { hasLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { pageMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ locale: string }> };

const copy = {
  ja: { title: '入会申請', lead: '当クラブは承認制です。申請内容を確認のうえ、コンシェルジュより初回カウンセリングのご案内をお送りします。申請は契約の申込みではなく、料金は発生しません。' },
  en: { title: 'Apply for membership', lead: 'Membership is by approval. After reviewing your application, our concierge will contact you to arrange an initial consultation. Applying is not a contract and incurs no charge.' },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  return pageMetadata({ locale, path: '/apply', title: copy[locale].title, description: copy[locale].lead });
}

export default async function ApplyPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const steps = locale === 'ja'
    ? ['入会申請（このページ）', '初回カウンセリング', '健康・行動状態の確認', '体験利用（必要に応じて）', '審査', 'ご契約・初回決済', '会員アカウント有効化']
    : ['Application (this page)', 'Initial consultation', 'Health & behaviour review', 'Trial visit (if needed)', 'Review', 'Contract & first payment', 'Account activation'];

  return (
    <FormPage
      eyebrow='Application'
      title={copy[locale].title}
      lead={copy[locale].lead}
      imageNote={dict.common.imageNote}
      aside={
        <div className='sticky top-32 bg-beige/40 p-8'>
          <h2 className='font-serif text-lg tracking-[0.06em]'>{dict.apply.stepsTitle}</h2>
          <ol className='mt-6 space-y-4 text-sm'>
            {steps.map((s, i) => (
              <li key={s} className='flex gap-4'>
                <span className='font-serif text-gold-ink'>{String(i + 1).padStart(2, '0')}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </div>
      }
    >
      <ApplicationForm locale={locale} dict={dict} serviceOptions={serviceOptions(locale)} showPrototypeNotice={!isSupabaseAdminConfigured()} />
    </FormPage>
  );
}

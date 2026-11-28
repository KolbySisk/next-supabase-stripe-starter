import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { FormPage } from '@/components/content/form-page';
import { InquiryForm } from '@/components/forms/inquiry-form';
import { isSupabaseAdminConfigured } from '@/config/env';
import { hasLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { todayInTokyo } from '@/lib/datetime';
import { pageMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ locale: string }> };

const copy = {
  ja: { eyebrow: 'Contact', title: 'お問い合わせ', lead: 'クラブへのご質問・ご意見はこちらからお送りください。個人情報の開示等のご請求もこちらで承ります。' },
  en: { eyebrow: 'Contact', title: 'Contact', lead: 'Send us your questions or comments. Requests regarding your personal information can also be made here.' },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  return pageMetadata({ locale, path: '/contact', title: copy[locale].title, description: copy[locale].lead });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <FormPage eyebrow={copy[locale].eyebrow} title={copy[locale].title} lead={copy[locale].lead} imageNote={dict.common.imageNote}
      aside={
        <div className='bg-beige/40 p-8 text-sm leading-relaxed'>
          <h2 className='font-serif text-lg tracking-[0.06em]'>{locale === 'ja' ? '緊急のご連絡について' : 'Urgent matters'}</h2>
          <p className='mt-4'>
            {locale === 'ja'
              ? '滞在中の愛犬に関する緊急のご連絡は、フォームではなく会員向けにご案内する緊急連絡先へお電話ください（開業時にご案内します）。'
              : 'For urgent matters concerning a dog in our care, please call the emergency number provided to members rather than using this form (to be provided at opening).'}
          </p>
        </div>
      }>
      <InquiryForm type='CONTACT' locale={locale} dict={dict} showPrototypeNotice={!isSupabaseAdminConfigured()} today={todayInTokyo()} />
    </FormPage>
  );
}

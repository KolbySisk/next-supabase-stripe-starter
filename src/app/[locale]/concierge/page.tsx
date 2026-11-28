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
  ja: { eyebrow: 'Concierge', title: 'コンシェルジュ相談予約', lead: '入会、トレーニング、宿泊、送迎など、どのようなことでもご相談ください。対面またはオンラインで承ります。' },
  en: { eyebrow: 'Concierge', title: 'Concierge consultation', lead: 'Membership, training, stays or transfers — whatever you would like to discuss. In person or online.' },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  return pageMetadata({ locale, path: '/concierge', title: copy[locale].title, description: copy[locale].lead });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const topicOptions =
    locale === 'ja'
      ? [
          { value: 'membership', label: '入会・プランについて' },
          { value: 'training', label: 'トレーニングについて' },
          { value: 'hotel', label: '宿泊について' },
          { value: 'transport', label: '送迎について' },
          { value: 'other', label: 'その他' },
        ]
      : [
          { value: 'membership', label: 'Membership & plans' },
          { value: 'training', label: 'Training' },
          { value: 'hotel', label: 'Stays' },
          { value: 'transport', label: 'Transfers' },
          { value: 'other', label: 'Other' },
        ];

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
      <InquiryForm type='CONCIERGE' locale={locale} dict={dict} showPrototypeNotice={!isSupabaseAdminConfigured()} today={todayInTokyo()} topicOptions={topicOptions} />
    </FormPage>
  );
}

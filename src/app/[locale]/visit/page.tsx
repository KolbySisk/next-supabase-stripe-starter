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
  ja: { eyebrow: 'Private Visit', title: '施設見学予約', lead: '開業準備中のため、見学のご希望を先行して承っています。日程は担当者よりご連絡のうえ確定します（予約はまだ確定していません）。' },
  en: { eyebrow: 'Private Visit', title: 'Book a private visit', lead: 'While we prepare for opening, we are accepting early requests for visits. Our team will contact you to confirm a date (your booking is not yet confirmed).' },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  return pageMetadata({ locale, path: '/visit', title: copy[locale].title, description: copy[locale].lead });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <FormPage eyebrow={copy[locale].eyebrow} title={copy[locale].title} lead={copy[locale].lead} imageNote={dict.common.imageNote}>
      <InquiryForm type='VISIT' locale={locale} dict={dict} showPrototypeNotice={!isSupabaseAdminConfigured()} today={todayInTokyo()} />
    </FormPage>
  );
}

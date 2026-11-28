import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { PageHero } from '@/components/content/page-hero';
import { news } from '@/content/news';
import { hasLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { formatTokyo } from '@/lib/datetime';
import { pageMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ locale: string }> };
const copy = {
  ja: { title: 'お知らせ', lead: '開業準備の進捗や、クラブからのお知らせを掲載します。' },
  en: { title: 'News', lead: 'Updates on our preparations and announcements from the club.' },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  return pageMetadata({ locale, path: '/news', title: copy[locale].title, description: copy[locale].lead });
}

export default async function NewsPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = getDictionary(locale);
  return (
    <>
      <PageHero eyebrow='News' title={copy[locale].title} lead={copy[locale].lead} imageNote={dict.common.imageNote} />
      <div className='container py-16 md:py-24'>
        <ul className='divide-y divide-deep/10 border-y border-deep/10'>
          {news[locale].map((n) => (
            <li key={n.date + n.title} className='grid gap-3 py-8 md:grid-cols-12'>
              <time dateTime={n.date} className='font-serif text-sm tracking-wider text-gold-ink md:col-span-3'>
                {formatTokyo(new Date(`${n.date}T00:00:00+09:00`), locale)}
              </time>
              <div className='md:col-span-9'>
                <h2 className='font-serif text-lg tracking-[0.04em]'>{n.title}</h2>
                <p className='mt-3 max-w-prose text-sm leading-loose'>{n.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ContentBlocks } from '@/components/content/blocks';
import { CtaBand } from '@/components/content/cta-band';
import { PageHero } from '@/components/content/page-hero';
import { contentPages, getContentPage } from '@/content';
import { hasLocale, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { formatTokyo } from '@/lib/datetime';
import { pageMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ locale: string; slug: string[] }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => Object.keys(contentPages).map((p) => ({ locale, slug: p.slice(1).split('/') })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(locale)) return {};
  const path = `/${slug.join('/')}`;
  const page = getContentPage(path)?.[locale];
  if (!page) return {};
  return pageMetadata({ locale, path, title: page.title, description: page.description });
}

export default async function ContentPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!hasLocale(locale)) notFound();
  const path = `/${slug.join('/')}`;
  const page = getContentPage(path)?.[locale];
  if (!page) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} lead={page.lead} scene={page.hero} imageNote={dict.common.imageNote} />
      <div className='container py-20 md:py-28'>
        <ContentBlocks blocks={page.blocks} />
        {page.updated && (
          <p className='mt-20 text-xs text-stone'>
            {locale === 'ja' ? '最終更新：' : 'Last updated: '}
            <time dateTime={page.updated}>{formatTokyo(new Date(`${page.updated}T00:00:00+09:00`), locale)}</time>
          </p>
        )}
      </div>
      {!path.startsWith('/legal') && <CtaBand locale={locale} dict={dict} />}
    </>
  );
}

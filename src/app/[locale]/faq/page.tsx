import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { CtaBand } from '@/components/content/cta-band';
import { PageHero } from '@/components/content/page-hero';
import { faq } from '@/content/faq';
import { hasLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { pageMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ locale: string }> };
const copy = {
  ja: { title: 'よくあるご質問', lead: '入会・サービス・料金・プライバシーについて、よくいただくご質問をまとめました。' },
  en: { title: 'Frequently asked questions', lead: 'Answers to common questions about membership, services, fees and privacy.' },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  return pageMetadata({ locale, path: '/faq', title: copy[locale].title, description: copy[locale].lead });
}

export default async function FaqPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const categories = faq[locale];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: categories.flatMap((c) => c.items).map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
  };
  return (
    <>
      <script
        type='application/ld+json'
        // eslint-disable-next-line react/no-danger -- JSON-LD（< をエスケープ済み）
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <PageHero eyebrow='FAQ' title={copy[locale].title} lead={copy[locale].lead} imageNote={dict.common.imageNote} />
      <div className='container space-y-20 py-16 md:py-24'>
        {categories.map((cat) => (
          <section key={cat.title} aria-labelledby={`faq-${cat.title}`}>
            <h2 id={`faq-${cat.title}`} className='display mb-8 text-xl md:text-2xl'>
              {cat.title}
            </h2>
            <div className='divide-y divide-deep/10 border-y border-deep/10'>
              {cat.items.map((f) => (
                <details key={f.q} className='group py-6'>
                  <summary className='flex cursor-pointer list-none items-start justify-between gap-6 font-serif text-base tracking-[0.04em] md:text-lg [&::-webkit-details-marker]:hidden'>
                    {f.q}
                    <span aria-hidden className='mt-1 text-gold-ink transition-transform group-open:rotate-45'>
                      +
                    </span>
                  </summary>
                  <p className='mt-4 max-w-prose text-sm leading-loose'>{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
      <CtaBand locale={locale} dict={dict} />
    </>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { ButtonLink } from '@/components/ui/button-link';
import { ImagePlaceholder } from '@/components/ui/image-placeholder';
import { Section, SectionHeading } from '@/components/ui/section';
import { brand } from '@/config/brand';
import { getSiteUrl } from '@/config/env';
import { faq } from '@/content/faq';
import { home } from '@/content/home';
import { hasLocale, localeHref } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { pageMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  return pageMetadata({ locale, path: '/', description: getDictionary(locale).meta.defaultDescription });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const c = home[locale];
  const href = (p: string) => localeHref(locale, p);
  const faqPreview = faq[locale].flatMap((cat) => cat.items).slice(0, 4);

  // 構造化データ：住所・電話番号は未確定のため含めない（架空情報を掲載しない）
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: brand.name,
    url: `${getSiteUrl()}/${locale}`,
    description: dict.meta.defaultDescription,
    slogan: brand.tagline[locale],
  };

  return (
    <>
      <script
        type='application/ld+json'
        // eslint-disable-next-line react/no-danger -- JSON-LD（< をエスケープ済み）
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      {/* 1. Hero */}
      <section className='on-dark relative isolate overflow-hidden bg-deep text-ivory' aria-labelledby='hero-title'>
        <ImagePlaceholder variant='forest' label={dict.common.imageNote} decorative ratio='' className='absolute inset-0 -z-10 opacity-90' />
        <div className='absolute inset-0 -z-10 bg-gradient-to-b from-deep/30 via-deep/40 to-deep/90' aria-hidden />
        <div className='container flex min-h-[calc(100svh-110px)] flex-col justify-end pb-16 pt-32 md:min-h-[78vh] md:pb-24'>
          <p className='eyebrow mb-8 animate-fade-up'>{c.hero.eyebrow}</p>
          <h1 id='hero-title' className='display max-w-4xl animate-fade-up whitespace-pre-line text-[28px] leading-[1.6] sm:text-4xl md:text-5xl md:leading-[1.5]'>
            {brand.tagline[locale].replace('。', '。\n')}
          </h1>
          <p className='mt-4 font-serif text-lg italic tracking-[0.12em] text-gold md:text-xl'>{brand.tagline.en === brand.tagline[locale] ? '' : brand.tagline.en}</p>
          <p className='mt-8 max-w-xl text-sm leading-loose text-ivory/85 md:text-[15px]'>{c.hero.sub}</p>
          <div className='mt-12 flex flex-col gap-3 sm:flex-row'>
            <ButtonLink href={href('/apply')} variant='light'>
              {dict.common.apply}
            </ButtonLink>
            <ButtonLink href={href('/visit')} variant='outline-light'>
              {dict.common.visit}
            </ButtonLink>
          </div>
          <p className='mt-12 text-[11px] tracking-wider text-ivory/60'>※ {dict.common.imageNote}</p>
        </div>
      </section>

      {/* 2. Brand message */}
      <Section labelledBy='message-title'>
        <div className='grid gap-12 lg:grid-cols-12'>
          <div className='lg:col-span-5'>
            <p className='eyebrow mb-6'>{c.message.eyebrow}</p>
            <h2 id='message-title' className='display whitespace-pre-line text-2xl md:text-[34px]' data-reveal>
              {c.message.title}
            </h2>
          </div>
          <div className='space-y-6 text-[15px] leading-[2.1] md:text-base lg:col-span-6 lg:col-start-7' data-reveal>
            {c.message.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <Link href={href('/about')} className='link-underline inline-block pt-4 text-sm tracking-[0.12em]'>
              {dict.common.learnMore}
            </Link>
          </div>
        </div>
      </Section>

      {/* 3. Concept */}
      <Section tone='beige' labelledBy='concept-title'>
        <SectionHeading eyebrow={c.concept.eyebrow} title={c.concept.title} id='concept-title' />
        <ol className='grid gap-12 md:grid-cols-3'>
          {c.concept.items.map((it, i) => (
            <li key={it.title} data-reveal>
              <span className='font-serif text-4xl text-gold-ink'>{String(i + 1).padStart(2, '0')}</span>
              <h3 className='mt-4 font-serif text-xl tracking-[0.06em]'>{it.title}</h3>
              <p className='mt-4 text-sm leading-loose'>{it.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 4. Tokyo → Nagano flow */}
      <Section tone='deep' labelledBy='flow-title'>
        <SectionHeading eyebrow={c.flow.eyebrow} title={c.flow.title} lead={c.flow.lead} id='flow-title' />
        <ol className='grid gap-px bg-ivory/10 md:grid-cols-4'>
          {c.flow.steps.map((s, i) => (
            <li key={i} className='bg-deep p-8' data-reveal>
              <p className='font-serif text-xs tracking-luxe text-gold'>{s.place}</p>
              <h3 className='mt-4 font-serif text-lg tracking-[0.06em]'>{s.title}</h3>
              <p className='mt-3 text-sm leading-loose text-ivory/80'>{s.body}</p>
            </li>
          ))}
        </ol>
        <div className='mt-10'>
          <Link href={href('/services/transport')} className='text-sm tracking-[0.12em] text-ivory underline decoration-gold underline-offset-8'>
            {dict.common.learnMore}
          </Link>
        </div>
      </Section>

      {/* 5. Services */}
      <Section labelledBy='services-title'>
        <SectionHeading eyebrow={c.services.eyebrow} title={c.services.title} id='services-title' />
        <ul className='grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3'>
          {c.services.items.map((s) => (
            <li key={s.href} data-reveal>
              <Link href={href(s.href)} className='group block'>
                <ImagePlaceholder variant={s.scene} label={dict.common.imageNote} ratio='aspect-[4/3]' className='transition-opacity duration-500 group-hover:opacity-90' />
                <h3 className='mt-6 font-serif text-lg tracking-[0.06em] group-hover:text-forest'>{s.title}</h3>
                <p className='mt-2 text-sm leading-relaxed text-charcoal/85'>{s.body}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* 6. Facilities */}
      <Section tone='beige' labelledBy='facilities-title'>
        <SectionHeading eyebrow={c.facilities.eyebrow} title={c.facilities.title} id='facilities-title' />
        <div className='grid gap-16 lg:grid-cols-2'>
          {c.facilities.items.map((f) => (
            <article key={f.href} data-reveal>
              <ImagePlaceholder variant={f.scene} label={dict.common.imageNote} ratio='aspect-[16/10]' />
              <h3 className='mt-8 font-serif text-2xl tracking-[0.06em]'>{f.title}</h3>
              <p className='mt-4 max-w-prose text-sm leading-loose'>{f.body}</p>
              <Link href={href(f.href)} className='link-underline mt-6 inline-block text-sm tracking-[0.12em]'>
                {dict.common.learnMore}
              </Link>
            </article>
          ))}
        </div>
      </Section>

      {/* 7. Membership */}
      <Section tone='forest' labelledBy='membership-title'>
        <div className='grid gap-12 lg:grid-cols-12 lg:items-end'>
          <div className='lg:col-span-7'>
            <SectionHeading eyebrow={c.membership.eyebrow} title={c.membership.title} lead={c.membership.body} id='membership-title' />
            <p className='-mt-6 text-xs text-ivory/70'>※ {dict.plans.provisionalBanner}</p>
          </div>
          <div className='flex flex-wrap gap-6 font-serif text-xl tracking-[0.3em] text-gold lg:col-span-5 lg:justify-end'>
            <span>ESSENTIAL</span>
            <span>SIGNATURE</span>
            <span>PRESTIGE</span>
          </div>
        </div>
        <ButtonLink href={href('/membership')} variant='light' className='mt-10'>
          {c.membership.cta}
        </ButtonLink>
      </Section>

      {/* 8. Safety & expertise */}
      <Section labelledBy='safety-title'>
        <div className='grid gap-12 lg:grid-cols-12'>
          <div className='lg:col-span-5'>
            <SectionHeading eyebrow={c.safety.eyebrow} title={c.safety.title} id='safety-title' />
            <ButtonLink href={href('/safety')} variant='outline'>
              {c.safety.cta}
            </ButtonLink>
          </div>
          <ul className='grid gap-px self-start bg-deep/10 sm:grid-cols-2 lg:col-span-7'>
            {c.safety.items.map((it) => (
              <li key={it} className='bg-ivory p-6 text-sm leading-relaxed' data-reveal>
                {it}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 9. A day */}
      <Section tone='beige' labelledBy='day-title'>
        <SectionHeading eyebrow={c.day.eyebrow} title={c.day.title} lead={c.day.note} id='day-title' />
        <ol className='grid grid-cols-2 gap-px bg-deep/10 sm:grid-cols-4'>
          {c.day.items.map((d) => (
            <li key={d.time} className='bg-ivory p-6' data-reveal>
              <time className='font-serif text-2xl tracking-wider text-gold-ink'>{d.time}</time>
              <p className='mt-2 text-sm'>{d.label}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 10. Join steps */}
      <Section labelledBy='join-title'>
        <SectionHeading eyebrow={c.join.eyebrow} title={c.join.title} id='join-title' />
        <ol className='flex flex-col gap-0 md:flex-row md:flex-wrap'>
          {c.join.steps.map((s, i) => (
            <li key={s} className='flex items-center gap-4 border-b border-deep/10 py-4 md:w-1/4 md:border-b-0 md:border-l md:px-6 md:py-6' data-reveal>
              <span className='font-serif text-sm tracking-luxe text-gold-ink'>{String(i + 1).padStart(2, '0')}</span>
              <span className='text-sm'>{s}</span>
            </li>
          ))}
        </ol>
        <ButtonLink href={href('/membership/guide')} variant='ghost' className='mt-10'>
          {c.join.cta}
        </ButtonLink>
      </Section>

      {/* 11. FAQ */}
      <Section tone='beige' labelledBy='faq-title'>
        <SectionHeading eyebrow={c.faq.eyebrow} title={c.faq.title} id='faq-title' />
        <div className='divide-y divide-deep/10 border-y border-deep/10'>
          {faqPreview.map((f) => (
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
        <Link href={href('/faq')} className='link-underline mt-10 inline-block text-sm tracking-[0.12em]'>
          {c.faq.cta}
        </Link>
      </Section>

      {/* 12. Closing CTA */}
      <section className='on-dark relative isolate overflow-hidden bg-forest py-24 text-ivory md:py-36' aria-labelledby='closing-title'>
        <ImagePlaceholder variant='mountain' label='' decorative ratio='' className='absolute inset-0 -z-10 opacity-25' />
        <div className='container text-center'>
          <h2 id='closing-title' className='display text-2xl md:text-4xl'>
            {c.closing.title}
          </h2>
          <p className='mx-auto mt-8 max-w-xl text-sm leading-loose text-ivory/85'>{c.closing.body}</p>
          <div className='mt-12 flex flex-col justify-center gap-3 sm:flex-row'>
            <ButtonLink href={href('/visit')} variant='light'>
              {dict.common.visit}
            </ButtonLink>
            <ButtonLink href={href('/apply')} variant='outline-light'>
              {dict.common.apply}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

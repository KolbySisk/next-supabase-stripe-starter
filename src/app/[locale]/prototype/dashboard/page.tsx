import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';

import { ImagePlaceholder } from '@/components/ui/image-placeholder';
import { Notice } from '@/components/ui/notice';
import { arePrototypesEnabled } from '@/config/env';
import { demoMember as m } from '@/data/fixtures/demo-member';
import { serviceLabels } from '@/features/membership/labels';
import { computeBalance } from '@/features/membership/ledger';
import { getPublishedPlans } from '@/features/membership/plan-repository';
import type { ServiceCode } from '@/features/membership/types';
import { hasLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { formatTokyo } from '@/lib/datetime';

export const metadata: Metadata = { title: 'Prototype', robots: { index: false, follow: false, nocache: true } };

/**
 * 会員ダッシュボードのプロトタイプ（架空データ）。
 * 本番では ENABLE_PROTOTYPES=true でない限り 404。実データを表示する会員ポータルは /member（認証必須）。
 */
export default async function DashboardPrototype({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(locale) || !arePrototypesEnabled()) notFound();
  const d = getDictionary(locale);
  const t = d.dashboard;
  const { plans } = await getPublishedPlans();
  const plan = plans.find((p) => p.planCode === m.planCode);
  const fmt = (iso: string, opts?: Intl.DateTimeFormatOptions) => formatTokyo(new Date(iso), locale, opts);

  const quotaServices: ServiceCode[] = ['HOTEL', 'TRANSPORT', 'DAYCARE', 'TRAINING_PRIVATE', 'TRAINING_GROUP', 'CAFE', 'REHAB'];
  const quotas = quotaServices.map((code) => {
    const ent = plan?.entitlements.find((e) => e.serviceCode === code);
    const entries = m.ledger[code as keyof typeof m.ledger];
    const balance = entries ? computeBalance(entries) : undefined;
    let value: string;
    if (!ent || ent.accessType === 'NOT_AVAILABLE') value = t.notIncluded;
    else if (ent.accessType === 'UNLIMITED') value = t.unlimited;
    else if (ent.accessType === 'PAY_PER_USE') value = t.payPerUse;
    else value = balance ? `${balance.available} / ${balance.granted}` : `— / ${ent.quantity}`;
    return { code, value, held: balance?.held ?? 0 };
  });

  const navKeys = Object.keys(t.nav) as (keyof typeof t.nav)[];

  return (
    <div className='bg-beige/30'>
      <p role='note' className='bg-gold/25 px-4 py-2 text-center text-xs font-medium tracking-wider text-charcoal' data-testid='prototype-banner'>
        {t.prototypeBanner}
      </p>
      <div className='container grid gap-10 py-10 lg:grid-cols-12 lg:py-14'>
        {/* メニュー */}
        <nav aria-label={d.member.title} className='lg:col-span-3'>
          <ul className='flex flex-wrap gap-1 text-xs lg:flex-col lg:gap-0 lg:text-sm'>
            {navKeys.map((k, i) => (
              <li key={k} className='shrink-0'>
                <span
                  aria-current={i === 0 ? 'page' : undefined}
                  aria-disabled={i === 0 ? undefined : true}
                  title={i === 0 ? undefined : t.unimplemented}
                  className={
                    i === 0
                      ? 'block bg-forest px-3 py-2 text-ivory lg:px-4 lg:py-3'
                      : 'block cursor-not-allowed border border-deep/10 px-3 py-2 text-stone lg:border-0 lg:border-b lg:px-4 lg:py-3'
                  }
                >
                  {t.nav[k]}
                </span>
              </li>
            ))}
          </ul>
          <p className='mt-3 hidden text-xs text-stone lg:block'>※ {t.unimplemented}</p>
        </nav>

        <div className='space-y-8 lg:col-span-9'>
          <header>
            <p className='eyebrow'>Members’ Portal — Prototype</p>
            <h1 className='display mt-3 text-2xl md:text-3xl'>
              {t.greeting}、{m.displayName[locale]}
              {locale === 'ja' ? ' さま' : ''}
            </h1>
          </header>

          {/* 愛犬と滞在状況 */}
          <section className='grid gap-px bg-deep/10 md:grid-cols-2' aria-label={t.currentStatus}>
            {m.pets.map((p) => (
              <div key={p.id} className='flex gap-6 bg-ivory p-6 md:col-span-2'>
                <ImagePlaceholder variant='meadow' label={d.common.imageNote} decorative ratio='aspect-square' className='w-24 shrink-0 rounded-full md:w-28' />
                <div>
                  <p className='eyebrow'>{t.currentStatus}</p>
                  <p className='mt-2 font-serif text-xl'>{p.name}</p>
                  <p className='text-xs text-stone'>{p.breed[locale]}</p>
                  <p className='mt-3 text-sm'>
                    <span className='mr-2 inline-block h-2 w-2 rounded-full bg-forest align-middle' aria-hidden />
                    {p.status[locale]}（{fmt(p.stayUntil, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    {locale === 'ja' ? ' まで' : ' until'}）
                  </p>
                </div>
              </div>
            ))}
            <Card title={t.plan}>
              <p className='font-serif text-xl tracking-[0.2em] text-forest'>{plan?.name[locale] ?? m.planCode}</p>
              {plan?.provisional && <p className='mt-1 text-xs text-stone'>{d.common.provisional}</p>}
              <dl className='mt-4 space-y-1 text-sm'>
                <div className='flex justify-between'>
                  <dt className='text-stone'>{t.contractPeriod}</dt>
                  <dd>
                    {fmt(m.contract.startsAt, { year: 'numeric', month: 'short', day: 'numeric' })} – {fmt(m.contract.endsAt, { year: 'numeric', month: 'short', day: 'numeric' })}
                  </dd>
                </div>
                <div className='flex justify-between'>
                  <dt className='text-stone'>{t.nextBilling}</dt>
                  <dd>{fmt(m.nextBillingAt)}</dd>
                </div>
              </dl>
            </Card>
            <Card title={t.nextBooking}>
              <p className='text-sm'>{m.nextBooking.service[locale]}</p>
              <p className='mt-2 font-serif text-lg'>{fmt(m.nextBooking.startsAt, { month: 'long', day: 'numeric', weekday: 'short', hour: '2-digit', minute: '2-digit' })}</p>
            </Card>
          </section>

          {/* 残り利用枠 */}
          <section aria-labelledby='quota-title' className='bg-ivory p-6'>
            <h2 id='quota-title' className='eyebrow'>
              {t.remaining}
            </h2>
            <ul className='mt-5 grid grid-cols-2 gap-px bg-deep/10 sm:grid-cols-3 lg:grid-cols-4' data-testid='quota-list'>
              {quotas.map((q) => (
                <li key={q.code} className='bg-ivory p-4'>
                  <p className='text-xs text-stone'>{serviceLabels[q.code][locale]}</p>
                  <p className='mt-1 font-serif text-xl'>{q.value}</p>
                  {q.held > 0 && <p className='text-[11px] text-stone'>{locale === 'ja' ? `うち仮確保 ${q.held}` : `${q.held} reserved`}</p>}
                </li>
              ))}
            </ul>
            <p className='mt-4 text-xs leading-relaxed text-stone'>※ {t.capacityNote}</p>
          </section>

          <div className='grid gap-8 md:grid-cols-2'>
            <Card title={t.timeline}>
              <ol className='space-y-2 text-sm'>
                {m.timeline.map((e) => (
                  <li key={e.time} className='flex gap-4'>
                    <time className='w-12 font-serif text-gold-ink'>{e.time}</time>
                    <span>{e[locale]}</span>
                  </li>
                ))}
              </ol>
            </Card>
            <Card title={t.latestReport}>
              <p className='text-xs text-stone'>{fmt(`${m.report.date}T00:00:00+09:00`)}</p>
              <p className='mt-2 text-sm leading-relaxed'>{m.report[locale]}</p>
              <p className='mt-3 text-[11px] text-stone'>※ {t.observationNote}</p>
            </Card>
            <Card title={t.latestMedia}>
              <div className='grid grid-cols-3 gap-2'>
                {(['meadow', 'path', 'forest'] as const).map((v) => (
                  <ImagePlaceholder key={v} variant={v} decorative label='' ratio='aspect-square' />
                ))}
              </div>
              <p className='mt-2 text-[11px] text-stone'>{d.common.imageNote}</p>
            </Card>
            <Card title={t.assignedStaff}>
              <ul className='space-y-2 text-sm'>
                {m.staff.map((s) => (
                  <li key={s.role.en} className='flex justify-between'>
                    <span className='text-stone'>{s.role[locale]}</span>
                    <span>{s.name[locale]}</span>
                  </li>
                ))}
              </ul>
              <button type='button' disabled className='mt-5 w-full cursor-not-allowed border border-forest/40 px-4 py-3 text-sm text-forest/70' title={t.unimplemented}>
                {t.concierge}
              </button>
              <p className='mt-2 text-[11px] text-stone'>
                {t.unimplemented} {t.conciergeNote}
              </p>
            </Card>
          </div>

          <Card title={t.news}>
            <ul className='text-sm'>
              {m.news.map((n) => (
                <li key={n.date} className='flex gap-4'>
                  <time className='text-stone'>{fmt(`${n.date}T00:00:00+09:00`, { month: 'short', day: 'numeric' })}</time>
                  <span>{n[locale]}</span>
                </li>
              ))}
            </ul>
          </Card>
          <Notice tone='provisional'>{t.prototypeBanner}</Notice>
        </div>
      </div>
    </div>
  );
}

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className='bg-ivory p-6'>
      <h2 className='eyebrow mb-4'>{title}</h2>
      {children}
    </section>
  );
}

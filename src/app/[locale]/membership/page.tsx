import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { CtaBand } from '@/components/content/cta-band';
import { PageHero } from '@/components/content/page-hero';
import { ButtonLink } from '@/components/ui/button-link';
import { Notice } from '@/components/ui/notice';
import { formatEntitlement, formatFee } from '@/features/membership/format';
import { serviceLabels } from '@/features/membership/labels';
import { getPublishedPlans } from '@/features/membership/plan-repository';
import { serviceCodes } from '@/features/membership/types';
import { hasLocale, localeHref } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { pageMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ locale: string }> };

const copy = {
  ja: { title: '会員プラン比較', lead: '施設・サービスごとの利用権限、優先予約、コンシェルジュなどの特典を比較いただけます。' },
  en: { title: 'Membership plans', lead: 'Compare entitlements by facility and service, along with priority booking and concierge benefits.' },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  return pageMetadata({ locale, path: '/membership', title: copy[locale].title, description: copy[locale].lead });
}

export default async function MembershipPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const d = getDictionary(locale);
  const { plans, source } = await getPublishedPlans();
  const anyProvisional = source === 'provisional' || plans.some((p) => p.provisional);

  return (
    <>
      <PageHero eyebrow='Membership' title={copy[locale].title} lead={copy[locale].lead} imageNote={d.common.imageNote} />
      <div className='container py-16 md:py-24'>
        {anyProvisional && (
          <Notice tone='provisional' className='mb-14 max-w-3xl' >
            <span data-testid='plans-provisional'>{d.plans.provisionalBanner}</span>
          </Notice>
        )}
        {plans.length === 0 ? (
          <p className='text-sm'>{d.plans.priceTbd}</p>
        ) : (
          <>
            {/* プランカード */}
            <ul className='grid gap-px bg-deep/10 md:grid-cols-3' data-testid='plan-cards'>
              {plans.map((p) => (
                <li key={p.planCode} className='flex flex-col bg-ivory p-8 md:p-10'>
                  <p className='eyebrow'>{p.provisional ? d.common.provisional : 'Plan'}</p>
                  <h2 className='mt-4 font-serif text-2xl tracking-[0.24em] text-forest'>{p.name[locale]}</h2>
                  <p className='mt-6 text-sm leading-loose'>{p.summary[locale]}</p>
                  <dl className='mt-8 space-y-3 border-t border-deep/10 pt-6 text-sm'>
                    <Row k={d.plans.monthly} v={formatFee(p.monthlyFeeJpy, d, locale)} />
                    <Row k={d.plans.annual} v={formatFee(p.annualFeeJpy, d, locale)} />
                    <Row k={d.plans.enrollment} v={formatFee(p.enrollmentFeeJpy, d, locale)} />
                    <Row k={d.plans.maxDogs} v={locale === 'ja' ? `${p.maxDogs}${d.plans.dogsUnit}` : `${d.plans.dogsUnit} ${p.maxDogs}`} />
                    <Row k={d.plans.priority} v={locale === 'ja' ? `${p.priorityBookingDays}${d.plans.priorityDays}` : `${p.priorityBookingDays} ${d.plans.priorityDays}`} />
                    <Row k={d.plans.concierge} v={p.conciergeAccess ? d.plans.included : d.plans.notAvailable} />
                  </dl>
                  <div className='mt-auto pt-10'>
                    <p className='mb-4 text-xs tracking-wider text-stone'>{p.acceptingApplications ? d.plans.accepting : d.plans.paused}</p>
                    <ButtonLink href={localeHref(locale, '/apply')} variant={p.acceptingApplications ? 'primary' : 'outline'} className='w-full'>
                      {p.acceptingApplications ? d.common.apply : d.plans.waitlist}
                    </ButtonLink>
                  </div>
                </li>
              ))}
            </ul>

            {/* 比較表 */}
            <section className='mt-24' aria-labelledby='compare-title'>
              <h2 id='compare-title' className='display mb-10 text-xl md:text-2xl'>
                {d.plans.compare}
              </h2>
              {/* モバイル：プランごとの一覧 */}
              <div className='space-y-12 md:hidden'>
                {plans.map((p) => (
                  <div key={p.planCode}>
                    <h3 className='font-serif text-lg tracking-[0.2em] text-forest'>{p.name[locale]}</h3>
                    <dl className='mt-4 divide-y divide-deep/10 border-y border-deep/10'>
                      {serviceCodes.map((code) => {
                        const f = formatEntitlement(p.entitlements.find((e) => e.serviceCode === code), d, locale);
                        return (
                          <div key={code} className='flex justify-between gap-4 py-3 text-sm'>
                            <dt>{serviceLabels[code][locale]}</dt>
                            <dd className='text-right'>
                              {f.main}
                              {f.sub && <span className='block text-xs text-stone'>{f.sub}</span>}
                            </dd>
                          </div>
                        );
                      })}
                    </dl>
                  </div>
                ))}
              </div>
              {/* タブレット以上：比較表 */}
              <div className='hidden md:block'>
                <table className='w-full border-collapse text-sm' data-testid='plan-table'>
                  <caption className='sr-only'>{d.plans.compare}</caption>
                  <thead>
                    <tr className='border-b border-forest'>
                      <th scope='col' className='py-4 pr-6 text-left font-normal text-stone'>
                        {d.plans.service}
                      </th>
                      {plans.map((p) => (
                        <th key={p.planCode} scope='col' className='px-4 py-4 text-left font-serif text-base font-normal tracking-[0.2em] text-forest'>
                          {p.name[locale]}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {serviceCodes.map((code) => (
                      <tr key={code} className='border-b border-deep/10'>
                        <th scope='row' className='py-4 pr-6 text-left font-normal'>
                          {serviceLabels[code][locale]}
                        </th>
                        {plans.map((p) => {
                          const f = formatEntitlement(p.entitlements.find((e) => e.serviceCode === code), d, locale);
                          return (
                            <td key={p.planCode} className='px-4 py-4 align-top'>
                              {f.main}
                              {f.sub && <span className='block text-xs text-stone'>{f.sub}</span>}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className='mt-12 max-w-3xl space-y-4 text-xs leading-relaxed text-stone'>
                <p>※ {d.plans.fairUse}</p>
                <p>※ {d.plans.versioning}</p>
              </div>
            </section>
          </>
        )}
      </div>
      <CtaBand locale={locale} dict={d} />
    </>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className='flex justify-between gap-4'>
      <dt className='text-stone'>{k}</dt>
      <dd className='text-right'>{v}</dd>
    </div>
  );
}

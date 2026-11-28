import { ButtonLink } from '@/components/ui/button-link';
import type { Locale } from '@/i18n/config';
import { localeHref } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';

export function CtaBand({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section className='on-dark bg-forest py-20 text-ivory md:py-28'>
      <div className='container flex flex-col items-start gap-10 md:flex-row md:items-center md:justify-between'>
        <div>
          <p className='eyebrow mb-4'>Membership</p>
          <p className='display max-w-2xl text-xl md:text-2xl'>
            {locale === 'ja' ? 'まずは、施設見学またはコンシェルジュへのご相談から。' : 'Begin with a private visit or a conversation with our concierge.'}
          </p>
        </div>
        <div className='flex w-full flex-col gap-3 sm:w-auto sm:flex-row'>
          <ButtonLink href={localeHref(locale, '/apply')} variant='light'>
            {dict.common.apply}
          </ButtonLink>
          <ButtonLink href={localeHref(locale, '/concierge')} variant='outline-light'>
            {locale === 'ja' ? 'コンシェルジュに相談する' : 'Talk to our concierge'}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

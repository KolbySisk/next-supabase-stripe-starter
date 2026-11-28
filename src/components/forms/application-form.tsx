'use client';

import Link from 'next/link';
import { useActionState } from 'react';

import { submitApplication } from '@/features/applications/actions';
import type { FormState } from '@/features/forms/fields';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';

import {
  CheckboxGroup,
  ConsentCheckbox,
  ErrorSummary,
  FormSection,
  Honeypot,
  RadioGroup,
  SelectField,
  SubmitButton,
  SuccessPanel,
  TextArea,
  TextField,
} from './fields';

export function ApplicationForm({
  locale,
  dict,
  serviceOptions,
  showPrototypeNotice,
}: {
  locale: Locale;
  dict: Dictionary;
  serviceOptions: { value: string; label: string }[];
  showPrototypeNotice: boolean;
}) {
  const [state, action] = useActionState<FormState, FormData>(submitApplication, { status: 'idle' });
  const f = dict.forms.fields;
  const o = dict.forms.options;
  const h = dict.forms.hints;

  if (state.status === 'success') {
    return (
      <SuccessPanel
        title={dict.forms.successTitle}
        body={dict.forms.successBody}
        referenceLabel={dict.forms.receiptLabel}
        reference={state.reference}
        prototypeNotice={state.prototype ? dict.forms.prototypeNotice : undefined}
      />
    );
  }

  const err = state.status === 'error' ? state.fieldErrors : {};
  const v = state.status === 'error' ? state.values : {};
  const formError =
    state.status === 'error'
      ? state.formError === 'rateLimited'
        ? dict.forms.rateLimited
        : state.formError === 'generic'
          ? dict.forms.genericError
          : dict.forms.errorSummary
      : '';

  return (
    <form action={action} noValidate className='relative space-y-14' data-testid='application-form'>
      <ErrorSummary show={state.status === 'error'} message={formError} />
      {showPrototypeNotice && (
        <p className='border-l-2 border-gold-ink/50 bg-gold/10 px-5 py-4 text-xs leading-relaxed'>{dict.forms.prototypeNotice}</p>
      )}
      <p className='text-sm leading-relaxed text-stone'>{h.minimization}</p>
      <input type='hidden' name='locale' value={locale} />
      <Honeypot label={f.website} />

      <FormSection title={dict.apply.ownerSection}>
        <TextField name='name' label={f.name} required autoComplete='name' maxLength={80} defaultValue={v.name} error={err.name} dict={dict} />
        {locale === 'ja' && (
          <TextField name='nameKana' label={f.nameKana} maxLength={80} defaultValue={v.nameKana} error={err.nameKana} dict={dict} />
        )}
        <TextField name='email' type='email' label={f.email} required autoComplete='email' inputMode='email' hint={h.email} defaultValue={v.email} error={err.email} dict={dict} />
        <TextField name='phone' type='tel' label={f.phone} autoComplete='tel' inputMode='tel' hint={h.phone} defaultValue={v.phone} error={err.phone} dict={dict} />
        <RadioGroup
          name='preferredContact'
          label={f.preferredContact}
          required
          defaultValue={v.preferredContact ?? 'email'}
          options={[
            { value: 'email', label: o.contactEmail },
            { value: 'phone', label: o.contactPhone },
          ]}
          error={err.preferredContact}
          dict={dict}
        />
        <TextField name='area' label={f.area} required autoComplete='address-level2' maxLength={60} hint={h.area} defaultValue={v.area} error={err.area} dict={dict} />
      </FormSection>

      <FormSection title={dict.apply.dogSection}>
        <TextField name='dogName' label={f.dogName} required maxLength={40} defaultValue={v.dogName} error={err.dogName} dict={dict} />
        <TextField name='dogBreed' label={f.dogBreed} required maxLength={60} defaultValue={v.dogBreed} error={err.dogBreed} dict={dict} />
        <TextField name='dogBirth' type='month' label={f.dogBirth} required defaultValue={v.dogBirth} error={err.dogBirth} dict={dict} />
        <TextField name='dogWeightKg' label={f.dogWeight} inputMode='decimal' maxLength={6} defaultValue={v.dogWeightKg} error={err.dogWeightKg} dict={dict} />
        <RadioGroup
          name='dogSex'
          label={f.dogSex}
          required
          defaultValue={v.dogSex}
          options={[
            { value: 'male', label: o.sexMale },
            { value: 'female', label: o.sexFemale },
            { value: 'unknown', label: o.unknown },
          ]}
          error={err.dogSex}
          dict={dict}
        />
        <RadioGroup
          name='dogNeutered'
          label={f.dogNeutered}
          required
          defaultValue={v.dogNeutered}
          options={[
            { value: 'yes', label: o.yes },
            { value: 'no', label: o.no },
            { value: 'unknown', label: o.unknown },
          ]}
          error={err.dogNeutered}
          dict={dict}
        />
        <div className='md:col-span-2'>
          <SelectField
            name='dogVaccination'
            label={f.dogVaccinated}
            required
            defaultValue={v.dogVaccination}
            options={[
              { value: 'up_to_date', label: o.vaccinatedUpToDate },
              { value: 'partial', label: o.vaccinatedPartial },
              { value: 'none', label: o.vaccinatedNone },
            ]}
            error={err.dogVaccination}
            dict={dict}
          />
        </div>
        <div className='md:col-span-2'>
          <TextArea name='dogNotes' label={f.dogNotes} maxLength={1000} hint={h.dogNotes} defaultValue={v.dogNotes} error={err.dogNotes} dict={dict} />
          <p className='mt-3 text-xs text-stone'>{dict.apply.addDogNote}</p>
        </div>
      </FormSection>

      <FormSection title={dict.apply.preferenceSection}>
        <div className='md:col-span-2'>
          <CheckboxGroup name='interests' label={f.interests} options={serviceOptions} defaultValue={v.interests} error={err.interests} dict={dict} />
        </div>
        <SelectField
          name='plan'
          label={f.plan}
          required
          defaultValue={v.plan ?? 'UNDECIDED'}
          options={[
            { value: 'ESSENTIAL', label: 'ESSENTIAL' },
            { value: 'SIGNATURE', label: 'SIGNATURE' },
            { value: 'PRESTIGE', label: 'PRESTIGE' },
            { value: 'UNDECIDED', label: o.undecided },
          ]}
          error={err.plan}
          dict={dict}
        />
        <TextField name='heardFrom' label={f.heardFrom} maxLength={200} defaultValue={v.heardFrom} error={err.heardFrom} dict={dict} />
      </FormSection>

      <fieldset className='space-y-5 border-t border-deep/10 pt-10'>
        <legend className='mb-8 font-serif text-lg tracking-[0.06em] text-forest'>{dict.apply.consentSection}</legend>
        <ConsentCheckbox name='consentPrivacy' label={f.consentPrivacy} required defaultChecked={v.consentPrivacy === 'on'} error={err.consentPrivacy} dict={dict}>
          {' '}
          <Link href={`/${locale}/legal/privacy`} target='_blank' className='link-underline text-xs'>
            ({locale === 'ja' ? '内容を確認' : 'read'})
          </Link>
        </ConsentCheckbox>
        <ConsentCheckbox name='consentTerms' label={f.consentTerms} required defaultChecked={v.consentTerms === 'on'} error={err.consentTerms} dict={dict}>
          {' '}
          <Link href={`/${locale}/legal/terms`} target='_blank' className='link-underline text-xs'>
            ({locale === 'ja' ? '内容を確認' : 'read'})
          </Link>
        </ConsentCheckbox>
        <ConsentCheckbox
          name='consentMarketing'
          label={f.consentMarketing}
          hint={h.marketingSeparate}
          defaultChecked={v.consentMarketing === 'on'}
          dict={dict}
        />
      </fieldset>

      <SubmitButton label={dict.forms.submit} pendingLabel={dict.forms.submitting} />
    </form>
  );
}

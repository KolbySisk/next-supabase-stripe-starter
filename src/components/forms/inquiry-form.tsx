'use client';

import Link from 'next/link';
import { useActionState } from 'react';

import type { FormState } from '@/features/forms/fields';
import { submitInquiry } from '@/features/inquiries/actions';
import type { InquiryType } from '@/features/inquiries/schema';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';

import { ConsentCheckbox, ErrorSummary, FormSection, Honeypot, RadioGroup, SelectField, SubmitButton, SuccessPanel, TextArea, TextField } from './fields';

export function InquiryForm({
  type,
  locale,
  dict,
  showPrototypeNotice,
  topicOptions,
  today,
}: {
  type: InquiryType;
  locale: Locale;
  dict: Dictionary;
  showPrototypeNotice: boolean;
  topicOptions?: { value: string; label: string }[];
  /** Asia/Tokyo の本日（YYYY-MM-DD）。過去日の選択を防ぐ */
  today: string;
}) {
  const [state, action] = useActionState<FormState, FormData>(submitInquiry, { status: 'idle' });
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
  const timeOptions = [
    { value: 'morning', label: o.morning },
    { value: 'afternoon', label: o.afternoon },
    { value: 'either', label: o.either },
  ];

  return (
    <form action={action} noValidate className='relative space-y-14' data-testid={`inquiry-form-${type.toLowerCase()}`}>
      <ErrorSummary show={state.status === 'error'} message={formError} />
      {showPrototypeNotice && <p className='border-l-2 border-gold-ink/50 bg-gold/10 px-5 py-4 text-xs leading-relaxed'>{dict.forms.prototypeNotice}</p>}
      <input type='hidden' name='locale' value={locale} />
      <input type='hidden' name='type' value={type} />
      <Honeypot label={f.website} />

      <FormSection title={dict.apply.ownerSection}>
        <TextField name='name' label={f.name} required autoComplete='name' maxLength={80} defaultValue={v.name} error={err.name} dict={dict} />
        <TextField name='email' type='email' label={f.email} required autoComplete='email' inputMode='email' hint={h.email} defaultValue={v.email} error={err.email} dict={dict} />
        <TextField name='phone' type='tel' label={f.phone} autoComplete='tel' inputMode='tel' defaultValue={v.phone} error={err.phone} dict={dict} />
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
      </FormSection>

      {type !== 'CONTACT' && (
        <FormSection title={dict.apply.preferenceSection}>
          <SelectField
            name='location'
            label={f.location}
            required
            defaultValue={v.location}
            options={
              type === 'VISIT'
                ? [
                    { value: 'tokyo', label: o.tokyo },
                    { value: 'nagano', label: o.nagano },
                    { value: 'undecided', label: o.undecided },
                  ]
                : [
                    { value: 'tokyo', label: o.tokyo },
                    { value: 'online', label: o.online },
                    { value: 'undecided', label: o.undecided },
                  ]
            }
            error={err.location}
            dict={dict}
          />
          {type === 'CONCIERGE' && topicOptions && (
            <SelectField name='topic' label={f.topic} required defaultValue={v.topic} options={topicOptions} error={err.topic} dict={dict} />
          )}
          <TextField name='preferredDate1' type='date' label={f.preferredDate1} min={today} hint={h.dateFormat} defaultValue={v.preferredDate1} error={err.preferredDate1} dict={dict} />
          {type === 'VISIT' && (
            <TextField name='preferredDate2' type='date' label={f.preferredDate2} min={today} defaultValue={v.preferredDate2} error={err.preferredDate2} dict={dict} />
          )}
          <RadioGroup name='preferredTime' label={f.preferredTime} required defaultValue={v.preferredTime ?? 'either'} options={timeOptions} error={err.preferredTime} dict={dict} />
        </FormSection>
      )}

      <div className='border-t border-deep/10 pt-10'>
        <TextArea name='message' label={f.message} required={type === 'CONTACT'} maxLength={2000} rows={6} defaultValue={v.message} error={err.message} dict={dict} />
      </div>

      <div className='border-t border-deep/10 pt-10'>
        <ConsentCheckbox name='consentPrivacy' label={f.consentPrivacy} required defaultChecked={v.consentPrivacy === 'on'} error={err.consentPrivacy} dict={dict}>
          {' '}
          <Link href={`/${locale}/legal/privacy`} target='_blank' className='link-underline text-xs'>
            ({locale === 'ja' ? '内容を確認' : 'read'})
          </Link>
        </ConsentCheckbox>
      </div>

      <SubmitButton label={dict.forms.submit} pendingLabel={dict.forms.submitting} />
    </form>
  );
}

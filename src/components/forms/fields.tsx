'use client';

import { type ReactNode, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';

import type { ErrorCode } from '@/features/forms/fields';
import type { Dictionary } from '@/i18n/dictionaries';
import { cn } from '@/lib/cn';

type Common = {
  name: string;
  label: string;
  hint?: string;
  required?: boolean;
  error?: ErrorCode;
  dict: Dictionary;
};

const inputCls =
  'mt-2 block w-full min-h-12 border border-deep/25 bg-white/70 px-4 py-3 text-[16px] text-charcoal placeholder:text-stone/70 transition-colors focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest aria-[invalid=true]:border-alert';

function Label({ htmlFor, label, required, dict }: { htmlFor?: string; label: string; required?: boolean; dict: Dictionary }) {
  const badge = (
    <span className={cn('ml-3 text-[11px] tracking-wider', required ? 'text-alert' : 'text-stone')}>
      {required ? dict.common.required : dict.common.optional}
    </span>
  );
  return htmlFor ? (
    <label htmlFor={htmlFor} className='text-sm font-medium tracking-[0.04em]'>
      {label}
      {badge}
    </label>
  ) : (
    <span className='text-sm font-medium tracking-[0.04em]'>
      {label}
      {badge}
    </span>
  );
}

function Help({ id, hint, error, dict }: { id: string; hint?: string; error?: ErrorCode; dict: Dictionary }) {
  return (
    <>
      {hint && (
        <p id={`${id}-hint`} className='mt-2 text-xs leading-relaxed text-stone'>
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className='mt-2 text-xs font-medium text-alert'>
          {dict.forms.errors[error]}
        </p>
      )}
    </>
  );
}

function describedBy(id: string, hint?: string, error?: string) {
  return [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
}

export function TextField({
  type = 'text',
  defaultValue,
  autoComplete,
  inputMode,
  maxLength,
  min,
  ...c
}: Common & {
  type?: 'text' | 'email' | 'tel' | 'date' | 'month' | 'password';
  defaultValue?: string;
  autoComplete?: string;
  inputMode?: 'text' | 'email' | 'tel' | 'decimal' | 'numeric';
  maxLength?: number;
  min?: string;
}) {
  const id = `f-${c.name}`;
  return (
    <div>
      <Label htmlFor={id} label={c.label} required={c.required} dict={c.dict} />
      <input
        id={id}
        name={c.name}
        type={type}
        defaultValue={defaultValue}
        autoComplete={autoComplete}
        inputMode={inputMode}
        maxLength={maxLength}
        min={min}
        required={c.required}
        aria-invalid={c.error ? true : undefined}
        aria-describedby={describedBy(id, c.hint, c.error)}
        className={inputCls}
      />
      <Help id={id} hint={c.hint} error={c.error} dict={c.dict} />
    </div>
  );
}

export function TextArea({ defaultValue, maxLength, rows = 5, ...c }: Common & { defaultValue?: string; maxLength?: number; rows?: number }) {
  const id = `f-${c.name}`;
  return (
    <div>
      <Label htmlFor={id} label={c.label} required={c.required} dict={c.dict} />
      <textarea
        id={id}
        name={c.name}
        rows={rows}
        defaultValue={defaultValue}
        maxLength={maxLength}
        required={c.required}
        aria-invalid={c.error ? true : undefined}
        aria-describedby={describedBy(id, c.hint, c.error)}
        className={cn(inputCls, 'leading-relaxed')}
      />
      <Help id={id} hint={c.hint} error={c.error} dict={c.dict} />
    </div>
  );
}

export function SelectField({ options, defaultValue, ...c }: Common & { options: { value: string; label: string }[]; defaultValue?: string }) {
  const id = `f-${c.name}`;
  return (
    <div>
      <Label htmlFor={id} label={c.label} required={c.required} dict={c.dict} />
      <select
        id={id}
        name={c.name}
        defaultValue={defaultValue ?? ''}
        required={c.required}
        aria-invalid={c.error ? true : undefined}
        aria-describedby={describedBy(id, c.hint, c.error)}
        className={cn(inputCls, 'appearance-none bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10')}
      >
        <option value='' disabled>
          —
        </option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <Help id={id} hint={c.hint} error={c.error} dict={c.dict} />
    </div>
  );
}

export function RadioGroup({ options, defaultValue, ...c }: Common & { options: { value: string; label: string }[]; defaultValue?: string }) {
  const id = `f-${c.name}`;
  return (
    <fieldset aria-describedby={describedBy(id, c.hint, c.error)} aria-invalid={c.error ? true : undefined} id={id}>
      <legend>
        <Label label={c.label} required={c.required} dict={c.dict} />
      </legend>
      <div className='mt-3 flex flex-wrap gap-x-6 gap-y-3'>
        {options.map((o) => (
          <label key={o.value} className='inline-flex min-h-11 cursor-pointer items-center gap-3 text-sm'>
            <input type='radio' name={c.name} value={o.value} defaultChecked={defaultValue === o.value} required={c.required} className='h-5 w-5 accent-forest' />
            {o.label}
          </label>
        ))}
      </div>
      <Help id={id} hint={c.hint} error={c.error} dict={c.dict} />
    </fieldset>
  );
}

export function CheckboxGroup({ options, defaultValue, ...c }: Common & { options: { value: string; label: string }[]; defaultValue?: string }) {
  const id = `f-${c.name}`;
  const selected = new Set((defaultValue ?? '').split(',').filter(Boolean));
  return (
    <fieldset aria-describedby={describedBy(id, c.hint, c.error)} id={id}>
      <legend>
        <Label label={c.label} required={c.required} dict={c.dict} />
      </legend>
      <div className='mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2'>
        {options.map((o) => (
          <label key={o.value} className='inline-flex min-h-11 cursor-pointer items-center gap-3 text-sm'>
            <input type='checkbox' name={c.name} value={o.value} defaultChecked={selected.has(o.value)} className='h-5 w-5 accent-forest' />
            {o.label}
          </label>
        ))}
      </div>
      <Help id={id} hint={c.hint} error={c.error} dict={c.dict} />
    </fieldset>
  );
}

export function ConsentCheckbox({ defaultChecked, children, ...c }: Common & { defaultChecked?: boolean; children?: ReactNode }) {
  const id = `f-${c.name}`;
  return (
    <div>
      <label htmlFor={id} className='flex min-h-11 cursor-pointer items-start gap-3 text-sm leading-relaxed'>
        <input
          id={id}
          type='checkbox'
          name={c.name}
          defaultChecked={defaultChecked}
          required={c.required}
          aria-invalid={c.error ? true : undefined}
          aria-describedby={describedBy(id, c.hint, c.error)}
          className='mt-0.5 h-5 w-5 shrink-0 accent-forest'
        />
        <span>
          {c.label}
          <span className={cn('ml-3 text-[11px] tracking-wider', c.required ? 'text-alert' : 'text-stone')}>
            {c.required ? c.dict.common.required : c.dict.common.optional}
          </span>
          {children}
        </span>
      </label>
      <Help id={id} hint={c.hint} error={c.error} dict={c.dict} />
    </div>
  );
}

/** ボット対策のハニーポット（支援技術・利用者からは隠す） */
export function Honeypot({ label }: { label: string }) {
  return (
    <div aria-hidden className='absolute -left-[10000px] top-auto h-px w-px overflow-hidden'>
      <label>
        {label}
        <input type='text' name='website' tabIndex={-1} autoComplete='off' defaultValue='' />
      </label>
    </div>
  );
}

export function SubmitButton({ label, pendingLabel }: { label: string; pendingLabel: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type='submit'
      disabled={pending}
      aria-disabled={pending}
      className='inline-flex min-h-14 w-full items-center justify-center bg-forest px-10 py-4 text-sm tracking-[0.18em] text-ivory transition-colors hover:bg-deep disabled:opacity-60 sm:w-auto'
      data-testid='form-submit'
    >
      {pending ? pendingLabel : label}
    </button>
  );
}

export function ErrorSummary({ message, show }: { message: string; show: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (show) ref.current?.focus();
  }, [show]);
  if (!show) return null;
  return (
    <div ref={ref} tabIndex={-1} role='alert' className='mb-10 border-l-2 border-alert bg-alert/5 px-5 py-4 text-sm text-alert focus:outline-none' data-testid='form-error'>
      {message}
    </div>
  );
}

export function SuccessPanel({
  title,
  body,
  referenceLabel,
  reference,
  prototypeNotice,
}: {
  title: string;
  body: string;
  referenceLabel: string;
  reference: string;
  prototypeNotice?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <div ref={ref} tabIndex={-1} role='status' className='border border-forest/20 bg-white/60 p-8 focus:outline-none md:p-12' data-testid='form-success'>
      <p className='eyebrow mb-4'>Thank you</p>
      <h2 className='display text-xl md:text-2xl'>{title}</h2>
      <p className='mt-6 max-w-prose text-sm leading-loose'>{body}</p>
      <p className='mt-6 text-sm'>
        {referenceLabel}: <span className='font-mono tracking-wider'>{reference}</span>
      </p>
      {prototypeNotice && <p className='mt-6 border-l-2 border-gold-ink/50 bg-gold/10 px-4 py-3 text-xs leading-relaxed'>{prototypeNotice}</p>}
    </div>
  );
}

export function FormSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className='border-t border-deep/10 pt-10'>
      <legend className='float-left mb-8 w-full font-serif text-lg tracking-[0.06em] text-forest'>{title}</legend>
      <div className='clear-both grid gap-8 md:grid-cols-2'>{children}</div>
    </fieldset>
  );
}

'use client';

import { useActionState } from 'react';

import { type LoginState, signIn } from '@/features/auth/actions';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';

import { SubmitButton } from './fields';

export function LoginForm({ locale, dict, next, configured }: { locale: Locale; dict: Dictionary; next?: string; configured: boolean }) {
  const [state, action] = useActionState<LoginState, FormData>(signIn, { status: 'idle' });
  const l = dict.login;
  const message = state.status === 'error' ? { invalid: l.invalid, locked: l.locked, notConfigured: l.notConfigured }[state.code] : null;
  const inputCls = 'mt-2 block w-full min-h-12 border border-deep/25 bg-white/70 px-4 py-3 text-[16px] focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest';

  return (
    <form action={action} className='space-y-8' data-testid='login-form'>
      {!configured && (
        <p role='note' className='border-l-2 border-gold-ink/50 bg-gold/10 px-4 py-3 text-xs leading-relaxed' data-testid='login-not-configured'>
          {l.notConfigured}
        </p>
      )}
      {message && (
        <p role='alert' className='border-l-2 border-alert bg-alert/5 px-4 py-3 text-sm text-alert'>
          {message}
        </p>
      )}
      <input type='hidden' name='locale' value={locale} />
      {next && <input type='hidden' name='next' value={next} />}
      <div>
        <label htmlFor='login-email' className='text-sm font-medium'>
          {l.email}
        </label>
        <input id='login-email' name='email' type='email' autoComplete='username' inputMode='email' required maxLength={254} className={inputCls} disabled={!configured} />
      </div>
      <div>
        <label htmlFor='login-password' className='text-sm font-medium'>
          {l.password}
        </label>
        <input id='login-password' name='password' type='password' autoComplete='current-password' required maxLength={256} className={inputCls} disabled={!configured} />
      </div>
      <SubmitButton label={l.submit} pendingLabel={dict.forms.submitting} />
    </form>
  );
}

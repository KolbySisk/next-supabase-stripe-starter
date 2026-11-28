'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

import type { Locale } from '@/i18n/config';

import { LanguageSwitcher } from './language-switcher';

type Item = { href: string; label: string };

export function MobileMenu({
  locale,
  items,
  labels,
}: {
  locale: Locale;
  items: Item[];
  labels: { menu: string; close: string; apply: string; visit: string; login: string };
}) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        className='inline-flex h-11 w-11 items-center justify-center text-deep xl:hidden'
        aria-label={labels.menu}
        data-testid='mobile-menu-button'
      >
        <Menu className='h-6 w-6' strokeWidth={1.2} aria-hidden />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className='fixed inset-0 z-50 bg-deep/40' />
        <Dialog.Content className='on-dark fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col overflow-y-auto bg-deep px-8 pb-10 pt-6 text-ivory focus:outline-none'>
          <div className='flex items-center justify-between'>
            <Dialog.Title className='eyebrow'>{labels.menu}</Dialog.Title>
            <Dialog.Close className='inline-flex h-11 w-11 items-center justify-center' aria-label={labels.close}>
              <X className='h-6 w-6' strokeWidth={1.2} aria-hidden />
            </Dialog.Close>
          </div>
          <Dialog.Description className='sr-only'>{labels.menu}</Dialog.Description>
          <nav className='mt-10 flex flex-col' aria-label={labels.menu}>
            {items.map((it) => (
              <Link
                key={it.href}
                href={it.href}
                onClick={() => setOpen(false)}
                className='border-b border-ivory/10 py-4 font-serif text-base tracking-[0.12em]'
              >
                {it.label}
              </Link>
            ))}
          </nav>
          <div className='mt-10 flex flex-col gap-3'>
            <Link href={`/${locale}/apply`} onClick={() => setOpen(false)} className='bg-ivory px-6 py-4 text-center text-sm tracking-[0.16em] text-deep'>
              {labels.apply}
            </Link>
            <Link href={`/${locale}/visit`} onClick={() => setOpen(false)} className='border border-ivory/60 px-6 py-4 text-center text-sm tracking-[0.16em]'>
              {labels.visit}
            </Link>
            <Link href={`/${locale}/login`} onClick={() => setOpen(false)} className='py-3 text-center text-sm tracking-[0.16em] opacity-80'>
              {labels.login}
            </Link>
          </div>
          <LanguageSwitcher locale={locale} className='mt-8 justify-center' />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

import { notFound } from 'next/navigation';

import { Notice } from '@/components/ui/notice';
import { signOut } from '@/features/auth/actions';
import { hasLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

export default async function MemberHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const d = getDictionary(locale);
  return (
    <div className='container py-20'>
      <p className='eyebrow mb-6'>Members</p>
      <h1 className='display text-2xl md:text-3xl'>{d.member.title}</h1>
      <Notice className='mt-10 max-w-2xl'>{d.member.phaseNotice}</Notice>
      <form action={signOut} className='mt-10'>
        <input type='hidden' name='locale' value={locale} />
        <button type='submit' className='link-underline text-sm'>
          {d.member.signOut}
        </button>
      </form>
    </div>
  );
}

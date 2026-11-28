import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import type { ReactNode } from 'react';

import { isSupabaseConfigured } from '@/config/env';
import { hasLocale } from '@/i18n/config';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export const metadata: Metadata = { robots: { index: false, follow: false, nocache: true } };

/**
 * 会員領域の認証ガード（多層防御の 2 層目。1 層目は proxy、3 層目は DB の RLS）。
 */
export default async function MemberLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  if (!isSupabaseConfigured()) redirect(`/${locale}/login`);
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect(`/${locale}/login?next=/${locale}/member`);
  return <>{children}</>;
}

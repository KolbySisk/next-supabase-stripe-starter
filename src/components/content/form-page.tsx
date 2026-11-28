import type { ReactNode } from 'react';

import { PageHero } from './page-hero';

export function FormPage({
  eyebrow,
  title,
  lead,
  imageNote,
  aside,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  imageNote: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} lead={lead} imageNote={imageNote} />
      <div className='container grid gap-16 py-16 md:py-24 lg:grid-cols-12'>
        <div className='lg:col-span-8'>{children}</div>
        {aside && <aside className='lg:col-span-4'>{aside}</aside>}
      </div>
    </>
  );
}

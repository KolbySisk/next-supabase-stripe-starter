import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

export function Section({
  children,
  className,
  tone = 'ivory',
  id,
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  tone?: 'ivory' | 'beige' | 'forest' | 'deep';
  id?: string;
  labelledBy?: string;
}) {
  const tones = {
    ivory: 'bg-ivory text-charcoal',
    beige: 'bg-beige/45 text-charcoal',
    forest: 'on-dark bg-forest text-ivory',
    deep: 'on-dark bg-deep text-ivory',
  } as const;
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn('py-20 md:py-32', tones[tone], className)}>
      <div className='container'>{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  id,
  align = 'left',
  as: Tag = 'h2',
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  id?: string;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2' | 'h3';
}) {
  return (
    <div className={cn('mb-12 md:mb-16', align === 'center' && 'mx-auto max-w-3xl text-center')} data-reveal>
      {eyebrow && <p className='eyebrow mb-5'>{eyebrow}</p>}
      <Tag id={id} className='display text-2xl md:text-4xl'>
        {title}
      </Tag>
      <div className={cn('hairline mt-8', align === 'center' && 'mx-auto')} aria-hidden />
      {lead && <p className='mt-8 max-w-prose text-[15px] leading-loose opacity-90 md:text-base'>{lead}</p>}
    </div>
  );
}

import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

export function Notice({
  children,
  tone = 'info',
  className,
}: {
  children: ReactNode;
  tone?: 'info' | 'provisional' | 'warning';
  className?: string;
}) {
  const tones = {
    info: 'border-forest/30 bg-forest/5 text-forest',
    provisional: 'border-gold-ink/40 bg-gold/10 text-charcoal',
    warning: 'border-alert/40 bg-alert/5 text-alert',
  } as const;
  return (
    <div role='note' className={cn('border-l-2 px-5 py-4 text-sm leading-relaxed', tones[tone], className)}>
      {children}
    </div>
  );
}

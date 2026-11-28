import Link from 'next/link';
import type { ComponentProps } from 'react';

import { cn } from '@/lib/cn';

type Variant = 'primary' | 'outline' | 'ghost' | 'light' | 'outline-light';

const base =
  'inline-flex min-h-12 items-center justify-center gap-3 px-8 py-3 text-sm tracking-[0.16em] transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50';

export const buttonVariants: Record<Variant, string> = {
  primary: 'bg-forest text-ivory hover:bg-deep',
  outline: 'border border-forest text-forest hover:bg-forest hover:text-ivory',
  ghost: 'text-forest underline decoration-gold underline-offset-8 hover:text-deep px-0',
  light: 'bg-ivory text-deep hover:bg-beige',
  'outline-light': 'border border-ivory/70 text-ivory hover:bg-ivory hover:text-deep',
};

export function ButtonLink({
  variant = 'primary',
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={cn(base, buttonVariants[variant], className)} {...props} />;
}

export function Button({
  variant = 'primary',
  className,
  ...props
}: ComponentProps<'button'> & { variant?: Variant }) {
  return <button className={cn(base, buttonVariants[variant], className)} {...props} />;
}

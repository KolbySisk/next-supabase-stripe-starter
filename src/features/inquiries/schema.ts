import { z } from 'zod';

import { checkboxRequired, email, honeypot, optionalDate, optionalPhone, optionalText, requiredText } from '@/features/forms/fields';
import { todayInTokyo } from '@/lib/datetime';

export const inquiryTypes = ['VISIT', 'CONCIERGE', 'CONTACT'] as const;
export type InquiryType = (typeof inquiryTypes)[number];

const base = {
  locale: z.enum(['ja', 'en']),
  name: requiredText(80),
  email,
  phone: optionalPhone,
  preferredContact: z.enum(['email', 'phone'], { error: 'required' }),
  consentPrivacy: checkboxRequired,
  website: honeypot,
};

const notPast = (v: string | null) => {
  if (v === null) return true;
  return v >= todayInTokyo();
};

export const visitSchema = z.object({
  ...base,
  type: z.literal('VISIT'),
  location: z.enum(['tokyo', 'nagano', 'undecided'], { error: 'required' }),
  preferredDate1: optionalDate.refine(notPast, { error: 'date' }),
  preferredDate2: optionalDate.refine(notPast, { error: 'date' }),
  preferredTime: z.enum(['morning', 'afternoon', 'either'], { error: 'required' }),
  message: optionalText(2000),
});

export const conciergeSchema = z.object({
  ...base,
  type: z.literal('CONCIERGE'),
  location: z.enum(['tokyo', 'online', 'undecided'], { error: 'required' }),
  topic: z.enum(['membership', 'training', 'hotel', 'transport', 'other'], { error: 'required' }),
  preferredDate1: optionalDate.refine(notPast, { error: 'date' }),
  preferredTime: z.enum(['morning', 'afternoon', 'either'], { error: 'required' }),
  message: optionalText(2000),
});

export const contactSchema = z.object({
  ...base,
  type: z.literal('CONTACT'),
  message: requiredText(2000),
});

export const inquirySchema = z.discriminatedUnion('type', [visitSchema, conciergeSchema, contactSchema]);
export type InquiryInput = z.infer<typeof inquirySchema>;

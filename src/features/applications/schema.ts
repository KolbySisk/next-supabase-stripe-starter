import { z } from 'zod';

import {
  checkboxOptional,
  checkboxRequired,
  email,
  honeypot,
  optionalPhone,
  optionalText,
  requiredText,
} from '@/features/forms/fields';
import { serviceCodes } from '@/features/membership/types';

/**
 * 入会申請フォーム。データ最小化の原則により、審査に不要な情報（所得・資産・本人確認書類等）は項目に含めない。
 */
export const applicationSchema = z.object({
  locale: z.enum(['ja', 'en']),
  name: requiredText(80),
  nameKana: optionalText(80),
  email,
  phone: optionalPhone,
  preferredContact: z.enum(['email', 'phone'], { error: 'required' }),
  area: requiredText(60),
  dogName: requiredText(40),
  dogBreed: requiredText(60),
  dogBirth: z
    .string({ error: 'required' })
    .trim()
    .regex(/^\d{4}-(0[1-9]|1[0-2])$/, { error: 'date' })
    .refine((v) => {
      const [y, m] = v.split('-').map(Number) as [number, number];
      const now = new Date();
      const months = (now.getUTCFullYear() - y) * 12 + (now.getUTCMonth() + 1 - m);
      return months >= 0 && months <= 12 * 30;
    }, { error: 'date' }),
  dogSex: z.enum(['male', 'female', 'unknown'], { error: 'required' }),
  dogNeutered: z.enum(['yes', 'no', 'unknown'], { error: 'required' }),
  dogWeightKg: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v ? v : null))
    .refine((v) => v === null || /^\d{1,3}(\.\d{1,2})?$/.test(v), { error: 'number' })
    .transform((v) => (v === null ? null : Number(v)))
    .refine((v) => v === null || (v > 0 && v <= 120), { error: 'number' }),
  dogVaccination: z.enum(['up_to_date', 'partial', 'none'], { error: 'required' }),
  dogNotes: optionalText(1000),
  interests: z
    .union([z.string(), z.array(z.string())])
    .optional()
    .transform((v) => (v === undefined ? [] : Array.isArray(v) ? v : [v]))
    .pipe(z.array(z.enum(serviceCodes)).max(serviceCodes.length)),
  plan: z.enum(['ESSENTIAL', 'SIGNATURE', 'PRESTIGE', 'UNDECIDED'], { error: 'required' }),
  heardFrom: optionalText(200),
  consentPrivacy: checkboxRequired,
  consentTerms: checkboxRequired,
  consentMarketing: checkboxOptional,
  website: honeypot,
});

export type ApplicationInput = z.infer<typeof applicationSchema>;

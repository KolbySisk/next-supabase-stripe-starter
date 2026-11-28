import { describe, expect, it } from 'vitest';

import { applicationSchema } from '@/features/applications/schema';
import { flattenErrors, generateReference } from '@/features/forms/fields';
import { inquirySchema } from '@/features/inquiries/schema';

const validApplication = {
  locale: 'ja',
  name: '架空 花子',
  email: 'Test@Example.test',
  preferredContact: 'email',
  area: '東京都港区',
  dogName: 'ハナ',
  dogBreed: '柴犬',
  dogBirth: '2021-05',
  dogSex: 'female',
  dogNeutered: 'yes',
  dogVaccination: 'up_to_date',
  plan: 'UNDECIDED',
  consentPrivacy: 'on',
  consentTerms: 'on',
  website: '',
};

describe('application schema', () => {
  it('accepts a minimal valid application and normalises email', () => {
    const r = applicationSchema.parse(validApplication);
    expect(r.email).toBe('test@example.test');
    expect(r.consentMarketing).toBe(false);
    expect(r.interests).toEqual([]);
  });

  it('requires consents to privacy policy and terms', () => {
    const r = applicationSchema.safeParse({ ...validApplication, consentPrivacy: undefined, consentTerms: undefined });
    expect(r.success).toBe(false);
    const errs = flattenErrors(r.error!);
    expect(errs.consentPrivacy).toBe('consent');
    expect(errs.consentTerms).toBe('consent');
  });

  it('marketing consent is optional and separate', () => {
    expect(applicationSchema.parse({ ...validApplication, consentMarketing: 'on' }).consentMarketing).toBe(true);
  });

  it('rejects invalid email, phone, weight, birth month and unknown services', () => {
    const r = applicationSchema.safeParse({ ...validApplication, email: 'nope', phone: '12', dogWeightKg: '-3', dogBirth: '2021-13', interests: ['HOTEL', 'HACK'] });
    const errs = flattenErrors(r.error!);
    expect(errs.email).toBe('email');
    expect(errs.phone).toBe('phone');
    expect(errs.dogWeightKg).toBe('number');
    expect(errs.dogBirth).toBe('date');
    expect(errs.interests).toBeDefined();
  });

  it('enforces length limits', () => {
    const errs = flattenErrors(applicationSchema.safeParse({ ...validApplication, dogNotes: 'x'.repeat(1001) }).error!);
    expect(errs.dogNotes).toBe('tooLong');
  });

  it('rejects filled honeypot', () => {
    expect(applicationSchema.safeParse({ ...validApplication, website: 'http://spam' }).success).toBe(false);
  });

  it('does not contain fields for income, assets or ID documents (data minimisation)', () => {
    const keys = Object.keys(applicationSchema.shape).join(' ').toLowerCase();
    for (const banned of ['income', 'asset', 'passport', 'license', 'mynumber', 'salary']) expect(keys).not.toContain(banned);
  });
});

describe('inquiry schema', () => {
  const base = { locale: 'en', name: 'Fictional', email: 'a@example.test', preferredContact: 'email', consentPrivacy: 'on' };
  it('contact requires a message', () => {
    expect(inquirySchema.safeParse({ ...base, type: 'CONTACT' }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...base, type: 'CONTACT', message: 'Hello' }).success).toBe(true);
  });
  it('visit rejects past dates', () => {
    const r = inquirySchema.safeParse({ ...base, type: 'VISIT', location: 'tokyo', preferredTime: 'either', preferredDate1: '2000-01-01' });
    expect(r.success).toBe(false);
  });
  it('rejects unknown inquiry type', () => {
    expect(inquirySchema.safeParse({ ...base, type: 'ADMIN' }).success).toBe(false);
  });
});

describe('reference codes', () => {
  it('are random and match the DB constraint format', () => {
    const a = generateReference('APP');
    expect(a).toMatch(/^APP-[A-Z0-9]{5}-[A-Z0-9]{5}$/);
    expect(new Set(Array.from({ length: 200 }, () => generateReference('INQ'))).size).toBe(200);
  });
});

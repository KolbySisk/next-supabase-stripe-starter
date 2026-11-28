'use server';

import { type FormState } from '@/features/forms/fields';
import { CURRENT_POLICY_VERSIONS } from '@/features/forms/policy';
import { handlePublicSubmission } from '@/features/forms/submit';

import { inquirySchema } from './schema';

export async function submitInquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  return handlePublicSubmission({
    formData,
    schema: inquirySchema,
    scope: 'inquiry',
    referencePrefix: 'INQ',
    rpc: 'submit_inquiry',
    toPayload: (d, reference) => {
      const { name, email, phone, preferredContact, locale, type, consentPrivacy: _c, website: _w, ...details } = d;
      void _c;
      void _w;
      return {
        reference,
        type,
        locale,
        contact: { name, email, phone, preferred_contact: preferredContact },
        details,
        consents: [{ purpose: 'PRIVACY_POLICY', granted: true, version: CURRENT_POLICY_VERSIONS.PRIVACY_POLICY }],
      };
    },
  });
}

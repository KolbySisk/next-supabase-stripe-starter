'use server';

import { type FormState } from '@/features/forms/fields';
import { CURRENT_POLICY_VERSIONS } from '@/features/forms/policy';
import { handlePublicSubmission } from '@/features/forms/submit';

import { applicationSchema } from './schema';

export async function submitApplication(_prev: FormState, formData: FormData): Promise<FormState> {
  return handlePublicSubmission({
    formData,
    schema: applicationSchema,
    scope: 'application',
    referencePrefix: 'APP',
    rpc: 'submit_membership_application',
    toPayload: (d, reference) => ({
      reference,
      locale: d.locale,
      applicant: {
        name: d.name,
        name_kana: d.nameKana,
        email: d.email,
        phone: d.phone,
        preferred_contact: d.preferredContact,
        area: d.area,
      },
      pet: {
        name: d.dogName,
        breed: d.dogBreed,
        birth_month: d.dogBirth,
        sex: d.dogSex,
        neutered: d.dogNeutered,
        weight_kg: d.dogWeightKg,
        vaccination_status: d.dogVaccination,
        notes: d.dogNotes,
      },
      preferences: { interests: d.interests, plan: d.plan, heard_from: d.heardFrom },
      consents: [
        { purpose: 'PRIVACY_POLICY', granted: true, version: CURRENT_POLICY_VERSIONS.PRIVACY_POLICY },
        { purpose: 'TERMS_OF_USE', granted: true, version: CURRENT_POLICY_VERSIONS.TERMS_OF_USE },
        { purpose: 'MARKETING_EMAIL', granted: d.consentMarketing, version: CURRENT_POLICY_VERSIONS.PRIVACY_POLICY },
      ],
    }),
  });
}

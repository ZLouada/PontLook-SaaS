'use server';

import { z } from 'zod';
import { workEmailSchema } from '../lib/workEmail';
import { submitWeb3Form } from '../lib/web3forms';

const field = z.string().max(5000);
const common = {
  email: workEmailSchema,
  full_name: z.string().trim().min(1).max(200),
  company_name: field,
  website: field,
  specialties: field,
  phone: field,
  _gotcha: z.literal(''),
};

const intake = z.discriminatedUnion('form_type', [
  z.strictObject({
    ...common,
    form_type: z.literal('Training Provider Partnership Application'),
    role: field, years_in_business: field, delivery_modes: field, markets: field,
    cohort_scale: field, differentiators: field, referral_source: field,
    reference_code: z.string().regex(/^PL PRV [A-Z0-9]+$/),
  }),
  z.strictObject({
    ...common,
    form_type: z.literal('Corporate Training Request'),
    job_title: field, country: field, delivery_mode: field, city: field,
    language: field, customization: field, cohort_size: field, timeline: field,
    budget: field, message: field,
  }),
]);

export async function submitIntake(input: unknown) {
  const parsed = intake.safeParse(input);
  if (!parsed.success) return { success: false };
  const data = parsed.data;
  const organization = (data.company_name === 'N/A' ? data.full_name : data.company_name)
    .replace(/[\r\n]/g, ' ').slice(0, 200);
  const details = data.form_type === 'Corporate Training Request' ? {
    from_name: 'PontLook Lead Engine',
    subject: `New Training Request from PontLook (${organization})`,
    name: data.full_name, organization: data.company_name, phone_number: data.phone,
    training_domains: data.specialties, headcount_tier: data.cohort_size,
    headcount: data.cohort_size, budget_tier: data.budget, challenges: data.message,
    challenge_notes: data.message, description: data.message,
  } : {
    from_name: 'PontLook Provider Qualification Desk',
    subject: `New Provider Application: ${organization} (${data.full_name.replace(/[\r\n]/g, ' ')}) · ${data.reference_code}`,
  };
  const result = await submitWeb3Form({
    ...data, ...details, _replyto: data.email, business_email: data.email,
    submitted_at: new Date().toISOString(),
  });
  return { success: result.ok && result.success };
}

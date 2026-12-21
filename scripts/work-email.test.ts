import assert from 'node:assert/strict';
import test from 'node:test';
import { workEmailSchema } from '../src/lib/workEmail';
import { submitIntake } from '../src/actions/submitIntake';

test('reject malformed, personal, regional and temporary addresses', () => {
  for (const email of ['', 'bad', 'a@@company.com', 'a@-company.com', 'a@company.com.',
    ' user+tag@GMAIL.COM ', 'a@googlemail.com', 'a@outlook.fr', 'a@yahoo.co.uk',
    'a@sub.mailinator.com', 'a@icloud.com', 'a@proton.me', 'a@temp-mail.org']) {
    assert.equal(workEmailSchema.safeParse(email).success, false, email);
  }
});

test('accept organization addresses, subdomains and aliases', () => {
  for (const email of ['info@academy.ae', 'hr+training@dept.company.sa', 'sales@mygmail.com']) {
    assert.equal(workEmailSchema.parse(` ${email} `), email);
  }
});

test('validate both intake types before forwarding and protect reply addresses', async t => {
  const sent: FormData[] = [];
  t.mock.method(globalThis, 'fetch', async (_url: string, options: RequestInit) => {
    sent.push(options.body as FormData);
    return Response.json({ success: true });
  });
  const common = {
    full_name: 'Test User', company_name: 'PontLook', website: '', specialties: 'Leadership',
    phone: '', _gotcha: '', email: 'team@pontlook.com',
  };
  for (const data of [
    { ...common, form_type: 'Corporate Training Request', job_title: '', country: 'Qatar',
      delivery_mode: '', city: '', language: '', customization: '', cohort_size: '',
      timeline: '', budget: '', message: '' },
    { ...common, form_type: 'Training Provider Partnership Application', role: '', years_in_business: '',
      delivery_modes: '', markets: '', cohort_scale: '', differentiators: '', referral_source: '',
      reference_code: 'PL PRV ABC' },
  ]) {
    const count = sent.length;
    for (const overrides of [{ email: 'person@gmail.com' }, { _replyto: 'person@gmail.com' }, { _gotcha: 'spam' }]) {
      assert.equal((await submitIntake({ ...data, ...overrides })).success, false);
    }
    assert.equal(sent.length, count);
    assert.equal((await submitIntake(data)).success, true);
    for (const field of ['email', 'business_email', '_replyto']) {
      assert.equal(sent[count].get(field), data.email);
    }
  }
});

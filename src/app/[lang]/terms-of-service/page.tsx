import type { Metadata } from 'next';
import Reveal from '@/components/shared/Reveal';
import Link from 'next/link';

import { Locale, i18n, isArabicLocale } from '@/i18n/config';

import { constructAlternates } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);

  const title = isAr
    ? 'شروط الخدمة | PontLook للتدريب المؤسسي'
    : 'Terms of Service | PontLook B2B Matchmaking';
  const description = isAr
    ? 'شروط الخدمة الرسمية لـPontLook: اتفاقية الاستخدام، أهلية المطابقة، معايير قبول طلبات التدريب، والضوابط القانونية المعتمدة.'
    : 'PontLook Terms of Service covering service agreements, matchmaking eligibility, verified lead acceptance, payments, and legal governing laws.';

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: constructAlternates(lang, 'terms-of-service'),
    openGraph: {
      title,
      description,
      url: `https://pontlook.com/${lang}/terms-of-service`,
      siteName: 'PontLook',
      locale: isAr ? 'ar_SA' : 'en_US',
      type: 'website',
      images: [
        {
          url: 'https://pontlook.com/images/brand/og-main.png',
          secureUrl: 'https://pontlook.com/images/brand/og-main.png',
          width: 1200,
          height: 630,
          type: 'image/png',
          alt: title,
        },
      ],
    },
  };
}

export async function generateStaticParams() {
  return i18n.locales.map((lang) => ({ lang }));
}

export default async function TermsOfServicePage({ params }: { params: Promise<{ lang: string }> }) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);

  return (
    <>
      <section className="bg-black pt-36 pb-16 relative overflow-hidden border-b border-[#26282D]">
        <div className="container-site max-w-4xl relative z-10 text-center mx-auto px-4 sm:px-6">
          <Reveal>
            <span className="chip mx-auto">{isAr ? 'الشروط والأحكام' : 'Legal & Terms'}</span>
            <h1 className="mt-6 font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-white">
              {isAr ? (
                <>
                  شروط <span className="text-white">الخدمة والتعاقد</span>
                </>
              ) : (
                <>
                  Terms of <span className="text-white">Service</span>
                </>
              )}
            </h1>
            <p className="mt-4 font-sans text-base sm:text-lg font-normal leading-relaxed text-slate-400 max-w-2xl mx-auto">
              {isAr
                ? 'تاريخ السريان: 3 أغسطس 2026 | تعمل تحت إدارة Firstnestcare, LLC'
                : 'Effective Date: August 3, 2026 | Operates under Firstnestcare, LLC'}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-black py-20">
        <div className="container-site max-w-4xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="prose prose-invert max-w-none space-y-12 text-neutral-300 leading-relaxed font-sans">
              <div className="bg-[#0F1013] p-5 xs:p-7 sm:p-8 rounded-2xl sm:rounded-3xl border border-[#26282D]">
                <h2 className="font-heading text-xl sm:text-2xl font-semibold tracking-tight leading-[1.3] text-white mb-4">
                  1. Service Overview & Agreement
                </h2>
                <p className="mb-4">
                  These Terms of Service (&quot;Terms&quot;) govern your access to and use of the website, services, applications, and tools offered by PontLook (&quot;PontLook,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), operated under <strong>Firstnestcare, LLC</strong>.
                </p>
                <p>
                  PontLook is a B2B corporate training matchmaking platform designed to identify enterprise organizations with active workforce challenges and connect them with qualified corporate training providers. By accessing or using our platform, you agree to be bound by these Terms and our <Link href={`/${lang}/privacy-policy`} className="text-white hover:underline underline-offset-4">Privacy Policy</Link>.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-xl sm:text-2xl font-semibold tracking-tight leading-[1.3] text-white mb-4">
                  2. Eligibility (Age 13+)
                </h2>
                <p className="mb-4">
                  You must be at least 13 years of age (or the legal minimum age in your jurisdiction) to access or use the PontLook service. If you are using our services on behalf of a company, organization, or legal entity, you represent and warrant that:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-neutral-400">
                  <li>You have full legal authority to bind that entity to these Terms.</li>
                  <li>Your registration and use of the services comply with all applicable local, state, national, and international laws and regulations.</li>
                  <li>All information you provide to PontLook is accurate, current, and complete.</li>
                </ul>
              </div>

              <div>
                <h2 className="font-heading text-xl sm:text-2xl font-semibold tracking-tight leading-[1.3] text-white mb-4">
                  3. Account Registration & Responsibilities
                </h2>
                <p className="mb-4">
                  To access certain features of our matchmaking services or client dashboards, you may be required to register for an account. You agree to:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-neutral-400">
                  <li>Maintain confidential login credentials and prevent unauthorized access to your account.</li>
                  <li>Promptly notify us at <a href="mailto:contact@pontlook.com" className="text-white underline underline-offset-4 hover:text-neutral-300">contact@pontlook.com</a> if you suspect any security breach or unauthorized use.</li>
                  <li>Accept full responsibility for all activities conducted under your account credentials.</li>
                </ul>
              </div>

              <div className="bg-[#0F1013] p-8 rounded-2xl sm:rounded-3xl border border-[#26282D]">
                <h2 className="font-heading text-xl sm:text-2xl font-semibold tracking-tight leading-[1.3] text-white mb-4">
                  4. Payment Authorization & Financial Terms
                </h2>
                <p className="mb-4">
                  PontLook operates a success-based commercial model for training provider partnerships: there are no upfront fees, no monthly retainers, and no charges for introductions. Providers pay only after a deal with an introduced company is closed. By placing an order or authorizing a provider agreement:
                </p>
                <ul className="list-disc pl-6 space-y-3 text-neutral-400">
                  <li>
                    <strong className="text-white">Payment Methods:</strong> You authorize PontLook and its designated payment processors (including Fourthwall, credit card networks, and PayPal) to charge your selected payment method for all agreed fees and applicable taxes.
                  </li>
                  <li>
                    <strong className="text-white">Fee Schedule:</strong> Success-based fees are specified at the time of order confirmation or in your executed provider agreement.
                  </li>
                  <li>
                    <strong className="text-white">No Retainers:</strong> Services are billed strictly on a success basis after a deal is closed; no ongoing monthly setup fees apply unless explicitly agreed in writing.
                  </li>
                  <li>
                    <strong className="text-white">Late Payments:</strong> Unpaid invoices may incur late interest at the rate of 1.5% per month or the maximum rate permitted by applicable law.
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="font-heading text-xl sm:text-2xl font-semibold tracking-tight leading-[1.3] text-white mb-4">
                  5. Limited License & Intellectual Property
                </h2>
                <p className="mb-4">
                  Subject to your compliance with these Terms, PontLook grants you a limited, non exclusive, non transferable, non sublicensable, revocable license to access and use the platform for internal business operations.
                </p>
                <p className="mb-4 font-semibold text-white">
                  Intellectual Property Ownership:
                </p>
                <p className="text-neutral-400">
                  All software, platform code, design elements, graphics, text, branding, logos, trademarks, and match qualification algorithms are the sole property of Firstnestcare, LLC / PontLook or its licensors. You may not copy, modify, distribute, reverse engineer, or create derivative works without prior written authorization.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-xl sm:text-2xl font-semibold tracking-tight leading-[1.3] text-white mb-4">
                  6. Prohibited Conduct
                </h2>
                <p className="mb-4">
                  When using PontLook, you agree that you will not:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-neutral-400">
                  <li>Scrape, mine, or harvest data from the platform using automated tools, bots, or scripts.</li>
                  <li>Impersonate any person or entity, or misrepresent your affiliation with a corporate training provider or buyer.</li>
                  <li>Resell, redistribute, or publish lead intelligence data provided by PontLook to unauthorized third parties.</li>
                  <li>Attempt to bypass security measures or disrupt platform infrastructure.</li>
                </ul>
              </div>

              <div>
                <h2 className="font-heading text-xl sm:text-2xl font-semibold tracking-tight leading-[1.3] text-white mb-4">
                  7. Disclaimers & Limitation of Liability
                </h2>
                <p className="mb-4">
                  THE PLATFORM AND SERVICES ARE PROVIDED ON AN &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; BASIS WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON INFRINGEMENT.
                </p>
                <p className="mb-4">
                  WHILE PONTLCOK QUALIFIES DECISION MAKERS AND MATCHES CORPORATE TRAINING NEEDS, WE DO NOT GUARANTEE THAT EVERY MATCH WILL RESULT IN A CLOSED COMMERCIAL TRANSACTION.
                </p>
                <p className="text-neutral-400">
                  TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL FIRSTNESTCARE, LLC, PONTLCOK, ITS DIRECTORS, EMPLOYEES, OR PARTNERS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, CONSEQUENTIAL, SPECIAL, OR PUNITIVE DAMAGES ARISING OUT OF OR IN CONNECTION WITH YOUR USE OF THE PLATFORM.
                </p>
              </div>

              <div className="bg-[#0F1013] p-8 rounded-2xl sm:rounded-3xl border border-[#26282D]">
                <h2 className="font-heading text-xl sm:text-2xl font-semibold tracking-tight leading-[1.3] text-white mb-4">
                  8. Governing Law & Jurisdiction (San Francisco, CA / Delaware)
                </h2>
                <p className="mb-4">
                  These Terms shall be governed by, construed, and enforced in accordance with the laws of the <strong>State of Delaware</strong> and the <strong>State of California (San Francisco)</strong>, United States, without giving effect to conflict of law principles.
                </p>
                <p className="text-neutral-400">
                  Any legal suit, action, or proceeding arising out of or related to these Terms or the PontLook service shall be instituted exclusively in the state or federal courts located in San Francisco, California or New Castle County, Delaware, and each party irrevocably submits to the jurisdiction of such courts.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

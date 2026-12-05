import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/shared/Reveal';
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
  const title = isAr ? 'سياسة الخصوصية | PontLook' : 'Privacy Policy | PontLook';
  const description = isAr
    ? 'سياسة الخصوصية المحدثة لـPontlook وشركة Firstnestcare, LLC، سارية اعتباراً من 5 ديسمبر 2026.'
    : 'Updated Privacy Policy for pontlook.com and Firstnestcare, LLC, effective December 5, 2026.';

  return {
    title: { absolute: title },
    description,
    alternates: constructAlternates(lang, 'privacy-policy'),
    openGraph: {
      title,
      description,
      url: `https://pontlook.com/${lang}/privacy-policy`,
      siteName: 'PontLook',
      locale: isAr ? 'ar_SA' : 'en_US',
      type: 'website',
      images: [{
        url: 'https://pontlook.com/images/brand/og-main.png',
        secureUrl: 'https://pontlook.com/images/brand/og-main.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: title,
      }],
    },
  };
}

export async function generateStaticParams() {
  return i18n.locales.map((lang) => ({ lang }));
}

const sections = [
  {
    title: '1. Introduction',
    paragraphs: [
      'Welcome to Pontlook (pontlook.com), a website owned and operated by Firstnestcare, LLC, a limited liability company registered in the State of Delaware, United States.',
      'Throughout this Privacy Policy, "Pontlook," "we," "our," and "us" refer to the Pontlook website and its legal operator, Firstnestcare, LLC. Firstnestcare, LLC is responsible for the collection and processing of personal information described in this Privacy Policy.',
    ],
  },
  {
    title: '2. Information We Collect',
    paragraphs: ['We may collect the following categories of information:'],
    subsections: [
      {
        title: '2.1 Personal Information',
        paragraphs: ['When you use our Website, we may collect personal information that you voluntarily provide, including:'],
        bullets: ['Full name', 'Email address', 'Username and account information', 'Login credentials (stored securely)', 'Information submitted through contact forms', 'Information provided when subscribing to our newsletter', 'Other information you voluntarily provide to us'],
      },
      {
        title: '2.2 Automatically Collected Information',
        paragraphs: ['When you visit our Website, certain information may be collected automatically, including:'],
        bullets: ['IP address', 'Browser type and version', 'Device information', 'Operating system', 'Pages visited', 'Date and time of visits', 'Referring website addresses', 'Website usage and interaction data'],
      },
      {
        title: '2.3 Cookies and Tracking Technologies',
        paragraphs: ['We use cookies and similar tracking technologies to improve your browsing experience, understand website traffic, and support advertising activities. These technologies may include essential, analytics, advertising and marketing, and functional cookies.'],
        after: 'You can manage cookies through your browser settings and, where available, our cookie consent tool. Some cookies may be provided by third-party services.',
      },
    ],
  },
  {
    title: '3. How We Use Your Information',
    paragraphs: ['We may use the information we collect for the following purposes:'],
    bullets: [
      'To operate and maintain our Website.',
      'To create and manage user accounts.',
      'To provide customer support and respond to inquiries.',
      'To send newsletters and promotional communications when you subscribe.',
      'To improve our Website, services, and user experience.',
      'To analyze website traffic and visitor behavior.',
      'To measure advertising performance.',
      'To personalize content and advertising.',
      'To prevent fraud, unauthorized access, and security threats.',
      'To comply with applicable legal obligations.',
    ],
  },
  {
    title: '4. Google Analytics',
    paragraphs: [
      'We may use Google Analytics to understand how visitors interact with our Website. Google Analytics may collect pages visited, time spent on pages, browser and device information, approximate geographic information, and website interaction data. This information helps us analyze website performance and improve our services.',
    ],
    after: 'Google may process information in accordance with its own privacy policies.',
  },
  {
    title: '5. Facebook Pixel and Advertising',
    paragraphs: [
      'We may use Meta Pixel (Facebook Pixel) and related advertising technologies to measure advertising effectiveness, understand visitor interactions, create advertising audiences, deliver relevant advertisements, and measure conversions and campaign performance.',
      'These technologies may collect information about your interactions with our Website. Meta may process certain information according to its own privacy policies.',
    ],
    after: 'Where required by applicable law, we will obtain consent before activating non-essential advertising tracking technologies.',
  },
  {
    title: '6. Email Newsletters and Marketing Communications',
    paragraphs: ['If you subscribe to our newsletter, we may use your email address to send company updates, newsletters, product or service announcements, promotional offers, and other relevant communications.'],
    after: 'You may unsubscribe from marketing emails at any time by using the unsubscribe link in our emails or by contacting contact@pontlook.com. We will continue to send essential service-related communications when necessary.',
  },
  {
    title: '7. User Accounts and Registration',
    paragraphs: [
      'Our Website may allow users to create and manage personal accounts. When you register, we may collect your name, email address, username, and password. We use this information to create and maintain your account, authenticate your identity, provide access to account features, maintain account security, and communicate important account-related information.',
      'You are responsible for maintaining the confidentiality of your account credentials. Please contact us if you believe your account has been accessed without authorization.',
    ],
  },
  {
    title: '8. Contact Forms',
    paragraphs: [
      'When you contact us through our Website, we may collect the information you provide, including your name, email address, and message. We use this information to respond to inquiries, provide assistance, handle customer support requests, and maintain records of communications when necessary.',
      'We do not use contact form information for unrelated marketing purposes without an appropriate legal basis or consent where required.',
    ],
  },
  {
    title: '9. How We Share Your Information',
    paragraphs: ['We do not sell your personal information for monetary consideration. However, we may share certain information with trusted third parties when necessary to operate our Website and provide our services. These parties may include:'],
    bullets: [
      'Website hosting and infrastructure providers.',
      'Website analytics providers, including Google Analytics.',
      'Advertising providers, including Meta.',
      'Email newsletter and communication providers.',
      'Website security and technical service providers.',
      'Professional advisers and legal authorities where required.',
    ],
    after: 'Third-party providers may process information according to their own privacy policies and contractual obligations. We do not authorize service providers to use personal information for purposes unrelated to the services they provide to us.',
  },
  {
    title: '10. Data Retention',
    paragraphs: [
      'We retain personal information only for as long as reasonably necessary to fulfill the purposes described in this Privacy Policy, including legal, accounting, security, and operational requirements. Retention periods may vary depending on the type of information.',
      'Account information may be retained while your account remains active. Newsletter information may be retained until you unsubscribe. Contact form information may be retained as necessary to respond to and manage inquiries. Analytics information may be retained according to applicable analytics settings and provider retention policies.',
    ],
    after: 'When information is no longer needed, we will take reasonable steps to delete or anonymize it, subject to applicable legal requirements.',
  },
  {
    title: '11. Data Security',
    paragraphs: [
      'We take reasonable technical and organizational measures to protect personal information against unauthorized access, alteration, disclosure, loss, or destruction.',
      'However, no internet transmission or electronic storage system can be guaranteed to be completely secure. We cannot guarantee absolute security of information transmitted through our Website.',
    ],
  },
  {
    title: '12. Your Privacy Rights',
    paragraphs: ['Depending on your location and applicable privacy laws, you may have certain rights regarding your personal information, including:'],
    bullets: [
      'The right to request access to personal information.',
      'The right to request correction of inaccurate information.',
      'The right to request deletion of personal information.',
      'The right to request restrictions on certain processing activities.',
      'The right to object to certain processing.',
      'The right to withdraw consent where processing is based on consent.',
      'The right to receive a copy of certain personal information.',
      'The right to opt out of certain targeted advertising or data-sharing activities where applicable.',
    ],
    after: 'To exercise your privacy rights, contact contact@pontlook.com. We may need to verify your identity before processing certain requests.',
  },
  {
    title: '13. GDPR and International Privacy Rights',
    paragraphs: [
      'If you are located in the European Economic Area (EEA), the United Kingdom, or another jurisdiction with applicable data protection laws, you may have additional rights under those laws. Personal information may be processed on the basis of your consent, performance of a contract, compliance with legal obligations, or legitimate interests where those interests do not override your rights and freedoms.',
      'Where required, you may withdraw your consent at any time. You may also have the right to lodge a complaint with your relevant data protection authority. International data transfers may occur when we or our service providers process information outside your country of residence. Where required, appropriate safeguards will be implemented.',
    ],
  },
  {
    title: '14. California Privacy Rights (CCPA/CPRA)',
    paragraphs: [
      'If you are a California resident covered by the California Consumer Privacy Act, as amended by the California Privacy Rights Act, you may have the right to know what categories of personal information we collect, request access, request deletion or correction, opt out of the sale or sharing of personal information where applicable, limit certain uses of sensitive personal information where applicable, and not be discriminated against for exercising your privacy rights.',
    ],
    after: 'We do not sell personal information for monetary consideration. Certain advertising technologies, including Meta Pixel, may constitute sharing or targeted advertising under applicable privacy laws. Where applicable, you may opt out. To submit a privacy request, contact contact@pontlook.com.',
  },
  {
    title: "15. Children's Privacy",
    paragraphs: [
      'Our Website is not intended for children under the age of 13, and we do not knowingly collect personal information from children under 13. If we become aware that we have collected personal information from a child under 13 without the required parental consent, we will take reasonable steps to delete that information.',
    ],
    after: 'Parents or legal guardians who believe their child has provided personal information may contact us at contact@pontlook.com.',
  },
  {
    title: '16. Third-Party Websites',
    paragraphs: ['Our Website may contain links to third-party websites, services, or platforms. We are not responsible for the privacy practices, security, or content of third-party websites. We encourage visitors to review the privacy policies of any external websites they visit.'],
  },
  {
    title: '17. Do Not Track Signals',
    paragraphs: ['Some browsers offer a Do Not Track (DNT) setting. Because there is currently no universally accepted standard for responding to all DNT signals, our Website may not respond to every such signal.'],
    after: 'Where required by applicable law, we will honor recognized opt-out preference signals, including Global Privacy Control (GPC).',
  },
  {
    title: '18. Changes to This Privacy Policy',
    paragraphs: ['We reserve the right to update or modify this Privacy Policy at any time. Any changes will be published on this page with an updated "Last Updated" date.'],
    after: 'We encourage visitors to review this page periodically to stay informed about our privacy practices.',
  },
  {
    title: '19. Contact Us',
    paragraphs: ['If you have questions, concerns, or requests regarding this Privacy Policy or our handling of personal information, please contact us:'],
  },
];

export default async function PrivacyPolicyPage({ params }: { params: Promise<{ lang: string }> }) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);

  return (
    <>
      <section className="bg-black pt-36 pb-16 relative overflow-hidden border-b border-[#26282D]">
        <div className="container-site max-w-4xl relative z-10 text-center mx-auto px-4 sm:px-6">
          <Reveal>
            <span className="chip mx-auto">{isAr ? 'الامتثال والخصوصية' : 'Legal & Compliance'}</span>
            <h1 className="mt-6 font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-white">
              {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
            </h1>
            <p className="mt-4 font-sans text-base sm:text-lg font-normal leading-relaxed text-slate-400 max-w-2xl mx-auto">
              {isAr
                ? 'تاريخ السريان: 5 ديسمبر 2026 | آخر تحديث: 5 ديسمبر 2026'
                : 'Effective Date: December 5, 2026 | Last Updated: December 5, 2026'}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-black py-20">
        <div className="container-site max-w-4xl mx-auto px-4 sm:px-6" dir={isAr ? 'rtl' : 'ltr'}>
          <Reveal>
            <div className="prose prose-invert max-w-none space-y-10 text-neutral-300 leading-relaxed font-sans">
              {sections.map((section, index) => (
                <div
                  key={section.title}
                  className={index % 4 === 0 ? 'bg-[#0F1013] p-5 xs:p-7 sm:p-8 rounded-2xl sm:rounded-3xl border border-[#26282D]' : ''}
                >
                  <h2 className="font-heading text-xl sm:text-2xl font-semibold tracking-tight leading-[1.3] text-white mb-4">
                    {isAr ? `${index + 1}. ${[
                      'المقدمة', 'المعلومات التي نجمعها', 'كيف نستخدم معلوماتك', 'Google Analytics', 'Facebook Pixel والإعلانات',
                      'النشرات البريدية والتواصل التسويقي', 'حسابات المستخدمين والتسجيل', 'نماذج الاتصال', 'كيف نشارك معلوماتك',
                      'الاحتفاظ بالبيانات', 'أمن البيانات', 'حقوق الخصوصية', 'حقوق الاتحاد الأوروبي والخصوصية الدولية',
                      'حقوق الخصوصية في كاليفورنيا', 'خصوصية الأطفال', 'مواقع الطرف الثالث', 'إشارات عدم التعقب',
                      'تغييرات سياسة الخصوصية', 'اتصل بنا',
                    ][index]}` : section.title}
                  </h2>

                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph} className="mb-4">{paragraph}</p>
                  ))}

                  {section.subsections?.map((subsection) => (
                    <div key={subsection.title} className="mt-5">
                      <h3 className="font-heading text-lg font-semibold text-white mb-2">
                        {subsection.title}
                      </h3>
                      {subsection.paragraphs?.map((paragraph) => (
                        <p key={paragraph} className="mb-3">{paragraph}</p>
                      ))}
                      {subsection.bullets && (
                        <ul className="list-disc ps-6 space-y-2 text-neutral-400">
                          {subsection.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                        </ul>
                      )}
                      {subsection.after && <p className="mt-3 text-neutral-400">{subsection.after}</p>}
                    </div>
                  ))}

                  {section.bullets && (
                    <ul className="list-disc ps-6 space-y-2 text-neutral-400">
                      {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                    </ul>
                  )}
                  {section.after && <p className="mt-4 text-neutral-400">{section.after}</p>}
                </div>
              ))}

              <div className="bg-[#0F1013] p-5 xs:p-7 sm:p-8 rounded-2xl sm:rounded-3xl border border-[#26282D] text-neutral-400">
                <p className="mb-1"><strong className="text-white">Company Name:</strong> Firstnestcare, LLC</p>
                <p className="mb-1"><strong className="text-white">Website:</strong> <Link href={`/${lang}`} className="text-white underline underline-offset-4">pontlook.com</Link></p>
                <p className="mb-1"><strong className="text-white">Email:</strong> <a href="mailto:contact@pontlook.com" className="text-white underline underline-offset-4">contact@pontlook.com</a></p>
                <p className="mb-1"><strong className="text-white">Business Registration:</strong> Delaware, United States</p>
                <p className="mb-1"><strong className="text-white">Delaware File Number:</strong> 10259557</p>
                <p><strong className="text-white">Registered Business Address:</strong> 131 Continental Dr, Suite 305, Newark, Delaware 19713</p>
              </div>

              <p className="text-center text-sm text-neutral-500">© 2026 Firstnestcare, LLC. All rights reserved.</p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

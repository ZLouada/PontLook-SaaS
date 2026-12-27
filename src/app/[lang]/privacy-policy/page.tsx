import type { Metadata } from 'next';
import LegalPage from '../_legal/LegalPage';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { constructAlternates } from '@/lib/seo';
import { getSeoCopy, getPageRobots } from '@/lib/seo/pages';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);
  const seo = getSeoCopy('privacy-policy', lang);
  const title = seo.title;
  const description = seo.description;

  const alternates = constructAlternates(lang, 'privacy-policy');
  return {
    title: { absolute: title },
    description,
    alternates,
    robots: getPageRobots('privacy-policy'),
    openGraph: {
      title,
      description,
      url: alternates.canonical,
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
    arabicTitle: 'المقدمة',
    paragraphs: [
      'Welcome to Pontlook (pontlook.com), a website owned and operated by Firstnestcare, LLC, a limited liability company registered in the State of Delaware, United States.',
      'Throughout this Privacy Policy, "Pontlook," "we," "our," and "us" refer to the Pontlook website and its legal operator, Firstnestcare, LLC. Firstnestcare, LLC is responsible for the collection and processing of personal information described in this Privacy Policy.',
    ],
  },
  {
    title: '2. Information We Collect',
    arabicTitle: 'المعلومات التي نجمعها',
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
    arabicTitle: 'كيف نستخدم معلوماتك',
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
    arabicTitle: 'Google Analytics',
    paragraphs: [
      'We may use Google Analytics to understand how visitors interact with our Website. Google Analytics may collect pages visited, time spent on pages, browser and device information, approximate geographic information, and website interaction data. This information helps us analyze website performance and improve our services.',
    ],
    after: 'Google may process information in accordance with its own privacy policies.',
  },
  {
    title: '5. Facebook Pixel and Advertising',
    arabicTitle: 'Facebook Pixel والإعلانات',
    paragraphs: [
      'We may use Meta Pixel (Facebook Pixel) and related advertising technologies to measure advertising effectiveness, understand visitor interactions, create advertising audiences, deliver relevant advertisements, and measure conversions and campaign performance.',
      'These technologies may collect information about your interactions with our Website. Meta may process certain information according to its own privacy policies.',
    ],
    after: 'Where required by applicable law, we will obtain consent before activating non-essential advertising tracking technologies.',
  },
  {
    title: '6. Email Newsletters and Marketing Communications',
    arabicTitle: 'النشرات البريدية والتواصل التسويقي',
    paragraphs: ['If you subscribe to our newsletter, we may use your email address to send company updates, newsletters, product or service announcements, promotional offers, and other relevant communications.'],
    after: 'You may unsubscribe from marketing emails at any time by using the unsubscribe link in our emails or by contacting contact@pontlook.com. We will continue to send essential service-related communications when necessary.',
  },
  {
    title: '7. User Accounts and Registration',
    arabicTitle: 'حسابات المستخدمين والتسجيل',
    paragraphs: [
      'Our Website may allow users to create and manage personal accounts. When you register, we may collect your name, email address, username, and password. We use this information to create and maintain your account, authenticate your identity, provide access to account features, maintain account security, and communicate important account-related information.',
      'You are responsible for maintaining the confidentiality of your account credentials. Please contact us if you believe your account has been accessed without authorization.',
    ],
  },
  {
    title: '8. Contact Forms',
    arabicTitle: 'نماذج الاتصال',
    paragraphs: [
      'When you contact us through our Website, we may collect the information you provide, including your name, email address, and message. We use this information to respond to inquiries, provide assistance, handle customer support requests, and maintain records of communications when necessary.',
      'We do not use contact form information for unrelated marketing purposes without an appropriate legal basis or consent where required.',
    ],
  },
  {
    title: '9. How We Share Your Information',
    arabicTitle: 'كيف نشارك معلوماتك',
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
    arabicTitle: 'الاحتفاظ بالبيانات',
    paragraphs: [
      'We retain personal information only for as long as reasonably necessary to fulfill the purposes described in this Privacy Policy, including legal, accounting, security, and operational requirements. Retention periods may vary depending on the type of information.',
      'Account information may be retained while your account remains active. Newsletter information may be retained until you unsubscribe. Contact form information may be retained as necessary to respond to and manage inquiries. Analytics information may be retained according to applicable analytics settings and provider retention policies.',
    ],
    after: 'When information is no longer needed, we will take reasonable steps to delete or anonymize it, subject to applicable legal requirements.',
  },
  {
    title: '11. Data Security',
    arabicTitle: 'أمن البيانات',
    paragraphs: [
      'We take reasonable technical and organizational measures to protect personal information against unauthorized access, alteration, disclosure, loss, or destruction.',
      'However, no internet transmission or electronic storage system can be guaranteed to be completely secure. We cannot guarantee absolute security of information transmitted through our Website.',
    ],
  },
  {
    title: '12. Your Privacy Rights',
    arabicTitle: 'حقوق الخصوصية',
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
    arabicTitle: 'حقوق الاتحاد الأوروبي والخصوصية الدولية',
    paragraphs: [
      'If you are located in the European Economic Area (EEA), the United Kingdom, or another jurisdiction with applicable data protection laws, you may have additional rights under those laws. Personal information may be processed on the basis of your consent, performance of a contract, compliance with legal obligations, or legitimate interests where those interests do not override your rights and freedoms.',
      'Where required, you may withdraw your consent at any time. You may also have the right to lodge a complaint with your relevant data protection authority. International data transfers may occur when we or our service providers process information outside your country of residence. Where required, appropriate safeguards will be implemented.',
    ],
  },
  {
    title: '14. California Privacy Rights (CCPA/CPRA)',
    arabicTitle: 'حقوق الخصوصية في كاليفورنيا',
    paragraphs: [
      'If you are a California resident covered by the California Consumer Privacy Act, as amended by the California Privacy Rights Act, you may have the right to know what categories of personal information we collect, request access, request deletion or correction, opt out of the sale or sharing of personal information where applicable, limit certain uses of sensitive personal information where applicable, and not be discriminated against for exercising your privacy rights.',
    ],
    after: 'We do not sell personal information for monetary consideration. Certain advertising technologies, including Meta Pixel, may constitute sharing or targeted advertising under applicable privacy laws. Where applicable, you may opt out. To submit a privacy request, contact contact@pontlook.com.',
  },
  {
    title: "15. Children's Privacy",
    arabicTitle: 'خصوصية الأطفال',
    paragraphs: [
      'Our Website is not intended for children under the age of 13, and we do not knowingly collect personal information from children under 13. If we become aware that we have collected personal information from a child under 13 without the required parental consent, we will take reasonable steps to delete that information.',
    ],
    after: 'Parents or legal guardians who believe their child has provided personal information may contact us at contact@pontlook.com.',
  },
  {
    title: '16. Third-Party Websites',
    arabicTitle: 'مواقع الطرف الثالث',
    paragraphs: ['Our Website may contain links to third-party websites, services, or platforms. We are not responsible for the privacy practices, security, or content of third-party websites. We encourage visitors to review the privacy policies of any external websites they visit.'],
  },
  {
    title: '17. Do Not Track Signals',
    arabicTitle: 'إشارات عدم التعقب',
    paragraphs: ['Some browsers offer a Do Not Track (DNT) setting. Because there is currently no universally accepted standard for responding to all DNT signals, our Website may not respond to every such signal.'],
    after: 'Where required by applicable law, we will honor recognized opt-out preference signals, including Global Privacy Control (GPC).',
  },
  {
    title: '18. Changes to This Privacy Policy',
    arabicTitle: 'تغييرات سياسة الخصوصية',
    paragraphs: ['We reserve the right to update or modify this Privacy Policy at any time. Any changes will be published on this page with an updated "Last Updated" date.'],
    after: 'We encourage visitors to review this page periodically to stay informed about our privacy practices.',
  },
  {
    title: '19. Contact Us',
    arabicTitle: 'اتصل بنا',
    paragraphs: ['If you have questions, concerns, or requests regarding this Privacy Policy or our handling of personal information, please contact us:'],
  },
];

export default async function PrivacyPolicyPage({ params }: { params: Promise<{ lang: string }> }) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  return <LegalPage lang={lang} page="privacy-policy" sections={sections} />;
}

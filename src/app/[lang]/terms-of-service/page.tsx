import type { Metadata } from 'next';
import Link from 'next/link';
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
  const seo = getSeoCopy('terms-of-service', lang);
  const title = seo.title;
  const description = seo.description;

  const alternates = constructAlternates(lang, 'terms-of-service');
  return {
    title: { absolute: title },
    description,
    alternates,
    robots: getPageRobots('terms-of-service'),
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

export default async function TermsOfServicePage({ params }: { params: Promise<{ lang: string }> }) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const sections = [
    {
      title: '1. Introduction',
      arabicTitle: 'المقدمة',
      paragraphs: [
        'Welcome to Pontlook (pontlook.com).',
        'These Terms and Conditions ("Terms") govern your access to and use of the Pontlook website, operated by Firstnestcare, LLC ("Company," "we," "our," or "us"), a limited liability company registered in the State of Delaware, United States.',
        'By accessing or using our Website, you agree to be bound by these Terms and Conditions. If you do not agree with these Terms, please discontinue using our Website.',
      ],
    },
    {
      title: '2. About Pontlook',
      arabicTitle: 'نبذة عن Pontlook',
      paragraphs: [
        'Pontlook is the public website and brand operated by Firstnestcare, LLC. Throughout these Terms, references to "Pontlook," "we," "our," and "us" refer to the website and its legal operator, Firstnestcare, LLC.',
        'We reserve the right to modify, suspend, or discontinue any part of the Website at any time without prior notice, subject to applicable law.',
      ],
    },
    {
      title: '3. Eligibility',
      arabicTitle: 'الأهلية',
      paragraphs: ['By using our Website, you confirm that:'],
      bullets: [
        'You are legally capable of entering into a binding agreement.',
        'You are at least 18 years old, or the age of legal majority in your jurisdiction.',
        'You will use the Website in accordance with these Terms and applicable laws.',
        'The information you provide is accurate and complete.',
      ],
      after: 'If you do not meet these requirements, you must not use our Website.',
    },
    {
      title: '4. User Accounts and Registration',
      arabicTitle: 'الحسابات والتسجيل',
      paragraphs: ['Certain features of Pontlook may require you to create a user account. When registering, you agree to:'],
      bullets: [
        'Provide accurate and up-to-date information.',
        'Maintain the confidentiality of your login credentials.',
        'Not share your account with unauthorized individuals.',
        'Notify us promptly of any unauthorized account access.',
        'Accept responsibility for activities conducted through your account, to the extent permitted by law.',
      ],
      after: 'We reserve the right to suspend or terminate accounts that violate these Terms or applicable laws.',
    },
    {
      title: '5. Acceptable Use',
      arabicTitle: 'الاستخدام المقبول',
      paragraphs: ['You agree not to use Pontlook for any unlawful, harmful, fraudulent, or unauthorized purpose. You must not:'],
      bullets: [
        'Violate any applicable local, national, or international laws.',
        'Attempt to gain unauthorized access to our Website or systems.',
        'Distribute viruses, malware, or other harmful software.',
        'Interferes with the security or operation of the Website.',
        'Attempt to collect personal information from other users without authorization.',
        'Use automated systems to scrape or extract Website content without permission.',
        'Impersonate another person or misrepresent your identity.',
        'Publish unlawful, abusive, defamatory, or misleading content.',
        'Use our Website in a way that could damage our reputation or services.',
      ],
      after: 'We reserve the right to take appropriate action against users who violate these requirements.',
    },
    {
      title: '6. Intellectual Property Rights',
      arabicTitle: 'حقوق الملكية الفكرية',
      paragraphs: [
        'Unless otherwise stated, all content and materials available on Pontlook, including Website design and layout, text, graphics, images, logos, branding, functionality, software, code, and other original materials, are owned by or licensed to Firstnestcare, LLC and are protected by applicable intellectual property laws.',
        'You may access and use Website content for personal and lawful purposes. You may not reproduce, distribute, modify, copy, republish, or commercially exploit our content without prior written permission, except where permitted by applicable law.',
      ],
    },
    {
      title: '7. User-Generated Content',
      arabicTitle: 'المحتوى الذي ينشئه المستخدم',
      paragraphs: ['If our Website allows you to submit, upload, or publish content, you remain responsible for the content you provide. By submitting content, you confirm that:'],
      bullets: [
        'You own the content or have permission to submit it.',
        'Your content does not violate third-party rights.',
        'Your content does not violate applicable laws.',
        'Your content is not fraudulent, harmful, or misleading.',
      ],
      after: 'Where necessary to operate and display the Website, you grant us a non-exclusive, worldwide, royalty-free license to host, store, reproduce, and display your submitted content. This license is limited to operating, maintaining, and improving the relevant Website features. We reserve the right to remove content that violates these Terms or applicable law.',
    },
    {
      title: '8. Third-Party Services and Links',
      arabicTitle: 'خدمات وروابط الطرف الثالث',
      paragraphs: [
        'Pontlook may use or provide access to third-party services, platforms, and websites, including analytics, advertising, and email communication providers. These services may include Google Analytics, Meta advertising technologies, email newsletter providers, website hosting services, and other third-party tools and integrations.',
        'Third-party services operate under their own terms, conditions, and privacy policies. We are not responsible for the availability, content, security, or practices of third-party websites and services. We encourage you to review their respective terms and privacy policies before using them.',
      ],
    },
    {
      title: '9. Newsletters and Communications',
      arabicTitle: 'النشرات والاتصالات',
      paragraphs: ['By subscribing to our newsletter, you agree to receive communications from Pontlook. These communications may include news, updates, announcements, promotional information, new features or services, and other relevant information.'],
      after: 'You may unsubscribe from marketing communications at any time using the unsubscribe link provided in our emails. We may still send essential administrative or account-related communications where necessary.',
    },
    {
      title: '10. Privacy and Data Protection',
      arabicTitle: 'الخصوصية وحماية البيانات',
      paragraphs: [
        isArabicLocale(lang) ? (
          <span lang="ar" dir="rtl" style={{display:'block'}}>يخضع استخدامك لـPontlook أيضاً <Link href={`/${lang}/privacy-policy`}>لسياسة الخصوصية</Link>. توضح سياسة الخصوصية كيف نجمع معلوماتك الشخصية ونستخدمها ونحفظها ونحميها.</span>
        ) : 'Your use of Pontlook is also governed by our Privacy Policy. Our Privacy Policy explains how we collect, use, store, and protect personal information.',
      ],
      after: 'By using our Website, you acknowledge that you have had the opportunity to review our Privacy Policy. Where required by applicable law, we will obtain your consent before processing personal information for purposes that require consent.',
    },
    {
      title: '11. Website Availability',
      arabicTitle: 'توفر الموقع',
      paragraphs: ['We aim to keep Pontlook available and operating properly. However, we do not guarantee that:'],
      bullets: [
        'The Website will always be available.',
        'The Website will operate without interruptions.',
        'All features will remain available at all times.',
        'The Website will always be free from errors or technical issues.',
      ],
      after: 'We may temporarily suspend access for maintenance, updates, security reasons, or other operational requirements.',
    },
    {
      title: '12. Disclaimer of Warranties',
      arabicTitle: 'إخلاء المسؤولية عن الضمانات',
      paragraphs: [
        'To the maximum extent permitted by applicable law, Pontlook is provided on an "AS IS" and "AS AVAILABLE" basis. We make no warranties or representations, express or implied, regarding the accuracy or completeness of Website content, uninterrupted availability, absence of technical errors, suitability for a particular purpose, or the reliability of third-party services.',
        'Nothing in these Terms excludes warranties or rights that cannot legally be excluded under applicable law.',
      ],
    },
    {
      title: '13. Limitation of Liability',
      arabicTitle: 'تحديد المسؤولية',
      paragraphs: [
        'To the maximum extent permitted by applicable law, Firstnestcare, LLC and its owners, members, employees, affiliates, and service providers shall not be liable for indirect, incidental, special, consequential, or punitive damages arising from your use of or inability to use the Website.',
        'This may include loss of data, loss of profits, business interruption, or other economic losses. Nothing in these Terms limits liability where such limitation is prohibited by applicable law, including liability that cannot legally be excluded.',
      ],
    },
    {
      title: '14. Indemnification',
      arabicTitle: 'تعويض الطرف الآخر',
      paragraphs: ['To the extent permitted by applicable law, you agree to indemnify and hold harmless Firstnestcare, LLC and its affiliates, officers, members, employees, and representatives from claims, liabilities, damages, losses, and reasonable expenses arising from:'],
      bullets: [
        'Your violation of these Terms.',
        'Your unlawful use of the Website.',
        'Your infringement of third-party rights.',
        'Content you submit through the Website.',
        'Your fraudulent or unauthorized activities.',
      ],
      after: 'This provision does not apply to the extent a claim results from our own unlawful conduct or where prohibited by applicable law.',
    },
    {
      title: '15. Termination and Suspension',
      arabicTitle: 'إنهاء الوصول وتعليقه',
      paragraphs: ['We reserve the right to suspend, restrict, or terminate your access to Pontlook if:'],
      bullets: [
        'You violate these Terms.',
        'You engage in fraudulent or unlawful activities.',
        'Your use creates security risks.',
        'Your activities interfere with the Website or other users.',
      ],
      after: 'Where appropriate and legally required, we may provide notice before taking such action. You may stop using the Website at any time.',
    },
    {
      title: '16. Governing Law and Jurisdiction',
      arabicTitle: 'القانون والاختصاص القضائي',
      paragraphs: [
        'These Terms and Conditions are governed by the laws of the State of Delaware, United States, without regard to its conflict-of-law principles, subject to mandatory consumer protection and other applicable laws.',
        'Any disputes arising from these Terms shall be handled by courts of competent jurisdiction, subject to applicable mandatory legal requirements. Nothing in this section removes any rights you may have under mandatory laws in your country or place of residence.',
      ],
    },
    {
      title: '17. Changes to These Terms',
      arabicTitle: 'تغييرات هذه الشروط',
      paragraphs: [
        'We reserve the right to update or modify these Terms and Conditions at any time. When changes are made, we will publish the updated version on this page and revise the "Last Updated" date.',
        'Your continued use of Pontlook after changes become effective constitutes acceptance of the revised Terms, where permitted by applicable law. We encourage you to review this page periodically.',
      ],
    },
    {
      title: '18. Severability',
      arabicTitle: 'قابلية الفصل',
      paragraphs: ['If any provision of these Terms is found to be invalid, unlawful, or unenforceable, the remaining provisions will continue in effect to the extent permitted by law.'],
    },
    {
      title: '19. Entire Agreement',
      arabicTitle: 'الاتفاق الكامل',
      paragraphs: ['These Terms, together with our Privacy Policy and any other applicable legal notices published on Pontlook, constitute the agreement governing your use of the Website.'],
    },
    {
      title: '20. Contact Information',
      arabicTitle: 'معلومات الاتصال',
      paragraphs: [
        'If you have questions or concerns about these Terms and Conditions, please contact us:',
      ],
    },
  ];

  return <LegalPage lang={lang} page="terms-of-service" sections={sections} />;
}

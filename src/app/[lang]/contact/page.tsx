import type { Metadata } from 'next';
import Reveal from '@/components/shared/Reveal';
import TextReveal from '@/components/shared/TextReveal';
import ContactForm from '@/components/contact/ContactForm';
import Signal from '@/components/shared/Signal';
import { Mail, MapPin } from '@/components/icons';
import { getDictionary } from '@/i18n';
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
    ? 'تواصل مع PontLook | وكالة مطابقة التدريب المؤسسي'
    : 'Contact PontLook | Corporate Training Matchmaking Agency';
  const description = isAr
    ? 'تواصل مع فريق PontLook بخصوص احتياج تدريبي لشركتك، أو تسجيل مزود تدريب، أو أي سؤال حول خدمة المطابقة.'
    : 'Contact PontLook about a training need for your company, registering as a training provider, or any question about the matching service.';

  const alternates = constructAlternates(lang, 'contact');
  return {
    title: {
      absolute: title,
    },
    description,
    alternates,
    openGraph: {
      title,
      description,
      url: alternates.canonical,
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

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  let dict: any = {};

  try {
    dict = await getDictionary(lang);
  } catch (err) {
    console.error('Error loading dictionary:', err);
  }

  const contactData = dict?.contact || {
    chip: 'Contact',
    title: 'Let’s talk',
    subtitle: 'Whether you deliver training or need it, tell us what you are trying to achieve and we will point you in the right direction.',
    emailLabel: 'contact@pontlook.com',
    location: 'Supporting companies and training providers',
    hours: '',
  };

  return (
    <div className="bg-black">
      <section className="container-site grid gap-8 sm:gap-14 pt-24 sm:pt-36 pb-16 sm:pb-24 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <span className="chip gap-2">
            <Signal size={14} />
            {contactData.chip}
          </span>
          <TextReveal
            as="h1"
            onScroll={false}
            text={contactData.title}
            className="mt-4 sm:mt-5 text-3xl sm:text-4xl lg:text-5xl font-heading font-bold tracking-tight leading-[1.1] text-white"
          />
          <p className="mt-4 font-sans text-base sm:text-lg font-normal leading-relaxed text-slate-400">
            {contactData.subtitle}
          </p>
          <ul className="mt-8 space-y-4 font-sans text-sm text-neutral-300">
            <li className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16171B] border border-[#26282D] text-white">
                <Mail size={18} />
              </span>
              <a href="mailto:contact@pontlook.com" className="font-sans font-medium text-neutral-300 hover:text-white transition-colors">
                {contactData.emailLabel}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16171B] border border-[#26282D] text-white">
                <MapPin size={18} />
              </span>
              <span>{contactData.location}</span>
            </li>

          </ul>
        </Reveal>
        <Reveal className="lg:col-span-3" delay={0.1}>
          <ContactForm />
        </Reveal>
      </section>
    </div>
  );
}

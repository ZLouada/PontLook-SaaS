import type { Metadata } from 'next';
import Link from 'next/link';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n';
import { constructAlternates } from '@/lib/seo';
import SignalVisual from '@/components/who-we-are/SignalVisual';
import PinnedStandards from '@/components/who-we-are/PinnedStandards';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);

  const title = isAr
    ? 'من نحن | PontLook وكالة مطابقة التدريب المؤسسي في الخليج'
    : 'Who We Are | PontLook Corporate Training Matchmaking Agency';
  const description = isAr
    ? 'تعرف على PontLook، وكالة متخصصة في ربط التدريب المؤسسي تربط الشركات في السعودية والإمارات ودول الخليج بمزودي تدريب موثوقين. المطابقة مجانية للشركات، ويدفع المزودون فقط بعد إغلاق الصفقة.'
    : 'Learn who PontLook is: a corporate training matchmaking agency connecting companies in KSA, the UAE, and the GCC with verified training providers. Free for companies; providers pay only after a deal is closed.';

  return {
    title: { absolute: title },
    description,
    alternates: constructAlternates(lang, 'who-we-are'),
    openGraph: {
      title,
      description,
      url: `https://pontlook.com/${lang}/who-we-are`,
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

export default async function WhoWeArePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = (resolvedParams?.lang as Locale) || 'en';
  const isAr = isArabicLocale(lang);
  const dict = await getDictionary(lang);
  const copy = dict.pages.whoWeAre;

  const steps = isAr
    ? [
        {
          title: 'فهم الاحتياج',
          body: 'نوضح هدف التدريب والجمهور والأسلوب والموقع والجدول الزمني وشخصيات صناع القرار قبل البحث عن مزودين.',
          detail: 'هدف التدريب · الجمهور والأسلوب · الجدول الزمني وصناع القرار',
        },
        {
          title: 'البحث والاختيار المبدئي',
          body: 'نبحث في شبكة مزودينا ونختار الشركات ذات الاعتماد والخبرة التنفيذية المناسبة للاحتياج.',
          detail: 'اعتماد ذو صلة · خبرة قطاعية · قدرة على التنفيذ',
        },
        {
          title: 'تقييم الملاءمة',
          body: 'نقيّم مؤهلات المدربين والقدرة والتوافق مع احتياجك قبل تقديم أي مزود.',
          detail: 'مؤهلات المدربين · توافق النطاق · ملاءمة الجدول',
        },
        {
          title: 'الربط والتعاقد',
          body: 'نرتّب تقديمات مباشرة. تتعاقد الشركة مع المزود المختار وتدفع له مباشرة مقابل تنفيذ التدريب.',
          detail: 'تقديم عبر البريد أو واتساب · عروض مباشرة · تعاقد مباشر',
        },
      ]
    : [
        {
          title: 'Understand the Need',
          body: 'We clarify the training objective, audience, format, location, timeline, and who is involved in the decision before searching for providers.',
          detail: 'Training objective · Audience and format · Timeline and decision-makers',
        },
        {
          title: 'Search & Shortlist',
          body: 'We search our provider network and shortlist firms with relevant accreditation and delivery experience.',
          detail: 'Relevant accreditation · Sector experience · Delivery capacity',
        },
        {
          title: 'Evaluate Fit',
          body: 'We assess trainer credentials, capacity, and alignment with your requirement before introducing anyone.',
          detail: 'Trainer credentials · Scope alignment · Timeline fit',
        },
        {
          title: 'Connect & Contract',
          body: 'We arrange warm introductions. You contract and pay the chosen provider directly for training delivery.',
          detail: 'Email or WhatsApp introduction · Direct proposals · Direct contract',
        },
      ];

  const countries = isAr
    ? [
        { name: 'المملكة العربية السعودية', filled: true },
        { name: 'الإمارات العربية المتحدة', filled: true },
        { name: 'قطر', filled: false },
        { name: 'الكويت', filled: false },
        { name: 'البحرين', filled: false },
        { name: 'عُمان', filled: false },
      ]
    : [
        { name: 'Saudi Arabia', filled: true },
        { name: 'United Arab Emirates', filled: true },
        { name: 'Qatar', filled: false },
        { name: 'Kuwait', filled: false },
        { name: 'Bahrain', filled: false },
        { name: 'Oman', filled: false },
      ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-black text-[#A8A8B3] selection:bg-white selection:text-black">
      {/* 1. HERO */}
      <section className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-8 sm:pb-24 sm:pt-36 lg:px-12 lg:pb-20 lg:pt-40">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="text-sm text-neutral-400">
              {copy.eyebrow}
            </p>
            <h1 className="mt-5 max-w-[12em] font-heading text-[clamp(36px,4.8vw,62px)] font-bold leading-[1.1] tracking-[-0.04em] text-white">
              {copy.h1}
            </h1>
            <p className="mt-6 max-w-[31em] text-base leading-relaxed text-neutral-300 sm:text-lg">
              {copy.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/${lang}/find-training`}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white bg-white px-7 py-3.5 text-sm font-semibold text-black transition-colors duration-200 hover:bg-[#D8D8DC]"
              >
                {isAr ? 'ابحث عن شريك تدريب' : 'Find a training partner'}
              </Link>
              <Link
                href={`/${lang}/contact`}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/[0.12] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:border-white"
              >
                {isAr ? 'تحدث مع فريقنا' : 'Talk to our team'}
              </Link>
            </div>
          </div>
          <SignalVisual isAr={isAr} />
        </div>
      </section>

      {/* 2. ROLE */}
      <section className="px-5 py-28 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm text-neutral-400">{isAr ? 'دورنا' : 'Our role'}</p>
          <h2 className="mt-4 max-w-4xl font-heading text-[clamp(30px,4vw,48px)] font-semibold leading-[1.1] tracking-[-0.025em] text-white">
            {copy.isNot.title}
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {copy.isNot.rows.map((row, index) => (
              <article
                key={row.label}
                className="flex min-h-[280px] flex-col rounded-[28px] border border-white/[0.12] bg-[#0B0B0D] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-white/40"
              >
                <i className="font-heading text-sm not-italic text-white">0{index + 1}</i>
                <h3 className="mt-5 font-heading text-2xl font-semibold leading-[1.1] tracking-tight text-white">
                  {row.label}
                </h3>
                <p className="mt-4 leading-relaxed text-neutral-300">{row.is}</p>
                <div className="mt-auto border-t border-dashed border-white/[0.12] pt-5 text-sm leading-relaxed">
                  <span className="me-2 rounded-full border border-white/[0.12] px-2.5 py-1 text-xs text-white">
                    {isAr ? 'ليس' : 'Not'}
                  </span>
                  {row.isNot}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. VERIFICATION INTRO */}
      <section className="px-5 pb-0 pt-0 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm text-neutral-400">
            {isAr ? 'كيف نتحقق ومعاييرنا' : 'How we verify & our standards'}
          </p>
          <h2 className="mt-4 max-w-4xl font-heading text-[clamp(30px,4vw,48px)] font-semibold leading-[1.1] tracking-[-0.025em] text-white">
            {isAr ? 'ماذا يعني «مزود موثوق» في PontLook؟' : 'What “verified provider” means at PontLook'}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-400">
            {isAr
              ? 'نراجع المزودين وفق معايير تشغيل واضحة قبل إدراجهم في قائمة مختارة. التحقق عملية فحص وليس تزكية أو ضماناً للنتائج.'
              : 'We review providers against clear operating standards before including them in a shortlist. Verification is a screening process, not an endorsement or a guarantee of outcomes.'}
          </p>
        </div>
      </section>

      {/* 4. PINNED STANDARDS */}
      <PinnedStandards isAr={isAr} />

      <div className="px-5 pb-0 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl rounded-[20px] border border-dashed border-white/[0.25] px-7 py-6 text-white">
          {isAr
            ? 'لا تقدم PontLook دورات تدريبية بنفسها. نشخّص الاحتياجات، ونبحث عن مزودين مناسبين، ونقيّم الملاءمة، ونيسّر التقديمات.'
            : 'PontLook does not deliver training courses itself. We diagnose requirements, search for suitable providers, evaluate fit, and facilitate introductions.'}
        </div>
      </div>

      {/* 5. FOUR STEPS */}
      <section className="px-5 py-28 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-sm text-neutral-400">
              {isAr ? 'كيف تعمل خدمة المطابقة' : 'How the matching service works'}
            </p>
            <h2 className="mt-4 max-w-[14em] font-heading text-[clamp(30px,4vw,48px)] font-semibold leading-[1.1] tracking-[-0.025em] text-white">
              {isAr
                ? 'أربع خطوات من احتياج التدريب إلى المزود المناسب'
                : 'Four steps from training need to the right provider'}
            </h2>
            <p className="mt-4 max-w-[36em] text-base leading-relaxed text-neutral-400">
              {isAr
                ? 'عملية منظمة تقلل التخمين على الشركات والتنقيب المهدر على مزودي التدريب.'
                : 'A structured process designed to reduce guesswork for companies and wasted prospecting for providers.'}
            </p>
          </div>

          <div>
            {steps.map((step, index) => (
              <article
                key={step.title}
                className="grid grid-cols-[64px_1fr] border-t border-white/[0.12] py-8 last:border-b"
              >
                <span className="font-heading text-sm text-white">0{index + 1}</span>
                <div>
                  <h3 className="font-heading text-2xl font-semibold tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-neutral-300">{step.body}</p>
                  <small className="mt-3 block text-xs text-neutral-500">{step.detail}</small>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FOOTPRINT */}
      <section className="px-5 pb-28 pt-0 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
          <div>
            <p className="text-sm text-neutral-400">
              {isAr ? 'النطاق الإقليمي' : 'Regional footprint'}
            </p>
            <h2 className="mt-4 font-heading text-[clamp(30px,4vw,48px)] font-semibold leading-[1.1] tracking-[-0.025em] text-white">
              {copy.footprint.title}
            </h2>
            <div className="mt-7 flex flex-wrap gap-2.5">
              {countries.map((country) => (
                <span
                  key={country.name}
                  className={`rounded-full border px-5 py-2.5 text-sm font-medium ${
                    country.filled
                      ? 'border-white bg-white font-heading text-black'
                      : 'border-white/[0.12] text-white'
                  }`}
                >
                  {country.name}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="mt-0 text-base leading-relaxed text-neutral-300 sm:text-lg">
              {copy.footprint.body}
            </p>
            <ul className="mt-7">
              {copy.footprint.points.map((point) => (
                <li key={point} className="border-t border-white/[0.12] py-4 text-neutral-300 last:border-b">
                  <b className="text-white">{point.split(':')[0]}</b>
                  {point.includes(':') ? `: ${point.split(':').slice(1).join(':').trim()}` : ''}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. READY TO BEGIN */}
      <section className="border-t border-white/[0.12] px-5 py-24 text-center sm:px-8 sm:py-28 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm text-neutral-400">{isAr ? 'الخطوة التالية' : 'Next step'}</p>
          <h2 className="mt-4 font-heading text-[clamp(34px,5vw,60px)] font-semibold leading-[1.1] tracking-[-0.025em] text-white">
            {isAr ? 'جاهز للبدء؟' : 'Ready to begin?'}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-neutral-400">
            {isAr
              ? 'سواء كنت شركة تبحث عن تدريب أو مزوداً يبحث عن فرص ذات صلة، ابدأ بمحادثة قصيرة.'
              : 'Whether you are a company seeking training or a provider looking for relevant opportunities, start with a short conversation.'}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href={`/${lang}/find-training`}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white bg-white px-7 py-3.5 text-sm font-semibold text-black transition-colors duration-200 hover:bg-[#D8D8DC]"
            >
              {isAr ? 'ابحث عن شريك تدريب' : 'Find a Training Partner'}
            </Link>
            <Link
              href={`/${lang}/for-providers`}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/[0.12] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:border-white"
            >
              {isAr ? 'انضم إلى شبكة المزودين' : 'Join the Provider Network'}
            </Link>
          </div>
          <p className="mt-6 text-sm text-neutral-500">{copy.operatedBy}</p>
        </div>
      </section>

      {/* 8. WORDMARK CTA */}
      <section className="relative overflow-hidden px-5 pb-24 pt-0 text-center sm:px-8 lg:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 whitespace-nowrap bg-gradient-to-b from-white/55 via-white/30 to-white/0 bg-clip-text font-heading text-[clamp(80px,19vw,280px)] font-extrabold leading-[0.9] tracking-[-0.05em] text-transparent"
        >
          PontLook
        </div>
        <div className="relative mx-auto mt-16 max-w-[620px] rounded-[28px] border border-white/[0.12] bg-[#0A0A0B]/90 px-7 py-12 backdrop-blur-md sm:px-9">
          <h2 className="font-heading text-[clamp(26px,3.4vw,36px)] font-semibold leading-[1.1] tracking-tight text-white">
            {isAr ? 'جاهز لمناقشة أهداف تدريبك؟' : 'Ready to discuss your training objectives?'}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-400">
            {isAr
              ? 'تحدث مع فريق PontLook لاستكشاف مطابقة المزودين لمنشأتك أو مناقشة الانضمام إلى شبكة المزودين.'
              : 'Speak with the PontLook team to explore provider matching for your organisation or discuss joining the provider network.'}
          </p>
          <Link
            href={`/${lang}/contact`}
            className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full border border-white bg-white px-7 py-3.5 text-sm font-semibold text-black transition-colors duration-200 hover:bg-[#D8D8DC]"
          >
            {isAr ? 'احجز محادثة' : 'Book a conversation'}
          </Link>
        </div>
      </section>
    </div>
  );
}

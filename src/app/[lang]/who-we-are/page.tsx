import type { Metadata } from 'next';
import Link from 'next/link';
import { Locale, i18n, isArabicLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n';
import { constructAlternates } from '@/lib/seo';
import SignalVisual from '@/components/who-we-are/SignalVisual';
import PinnedStandards from '@/components/who-we-are/PinnedStandards';
import RevealObserver from '@/components/who-we-are/RevealObserver';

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

  const footprintPoints = isAr
    ? [
        { label: 'التركيز الأساسي', detail: 'المملكة العربية السعودية والإمارات العربية المتحدة' },
        { label: 'الخليج الأوسع', detail: 'مراجعة الطلبات وفق توافر مزودين موثوقين' },
        { label: 'الأدلة قبل المبالغة', detail: 'لا إحصاءات أداء غير موثوقة ولا نتائج مضمونة' },
        { label: 'شروط تجارية واضحة', detail: 'مجانية للشركات؛ ويدفع المزودون فقط بعد إغلاق الصفقة' },
      ]
    : [
        { label: 'Primary focus', detail: 'Saudi Arabia (KSA) and the United Arab Emirates (UAE)' },
        { label: 'Wider GCC', detail: 'requests reviewed based on verified provider availability' },
        { label: 'Evidence over hype', detail: 'no unverified performance statistics or guaranteed outcomes' },
        { label: 'Clear commercial terms', detail: 'free for companies; providers pay only after a deal is closed' },
      ];

  return (
    <div className="who-we-are-page min-h-screen bg-black text-[#A8A8B3] selection:bg-white selection:text-black">
      <RevealObserver />
      {/* 1. HERO */}
      <section className="relative overflow-hidden pb-20 pt-[150px]">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-2 items-center gap-10 px-6 max-[940px]:grid-cols-1">
          <div>
            <p className="mb-[22px] text-sm text-white/70">{copy.eyebrow}</p>
            <h1 className="max-w-[12em] font-heading text-[clamp(36px,4.8vw,62px)] font-bold leading-[1.1] tracking-[-0.04em] text-white">
              {copy.h1}
            </h1>
            <p className="mt-[22px] max-w-[31em] text-lg leading-[1.7] text-[#A8A8B3]">
              {copy.intro}
            </p>
            <div className="mt-[34px] flex flex-wrap gap-3">
              <Link
                href={`/${lang}/find-training`}
                className="inline-flex items-center gap-2 rounded-full border border-white bg-white px-[26px] py-[14px] text-[15px] font-semibold text-black transition-colors hover:bg-[#D8D8DC]"
              >
                {isAr ? 'ابحث عن شريك تدريب' : 'Find a training partner'}
              </Link>
              <Link
                href={`/${lang}/contact`}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] px-[26px] py-[14px] text-[15px] font-semibold text-white transition-colors hover:border-white"
              >
                {isAr ? 'تحدث مع فريقنا' : 'Talk to our team'}
              </Link>
            </div>
          </div>
          <SignalVisual isAr={isAr} />
        </div>
      </section>

      {/* 2. ROLE */}
      <section className="pb-[110px] pt-10">
        <div className="mx-auto w-full max-w-[1120px] px-6">
          <div className="rv">
            <div className="mb-[22px] text-sm text-white/70">{isAr ? 'دورنا' : 'Our role'}</div>
            <h2 className="max-w-[14em] font-heading text-[clamp(30px,4vw,48px)] font-semibold leading-[1.1] tracking-[-0.025em] text-white">
              {copy.isNot.title}
            </h2>
          </div>
          <div className="mt-[52px] grid grid-cols-3 gap-[18px] max-[860px]:grid-cols-1">
            {copy.isNot.rows.map((row, index) => (
              <article
                key={row.label}
                className="rv flex flex-col gap-[14px] rounded-[28px] border border-white/[0.12] bg-[#0B0B0D] p-[34px] transition-all duration-300 hover:-translate-y-1 hover:border-white/40"
              >
                <i className="font-heading text-sm not-italic text-white">0{index + 1}</i>
                <h3 className="font-heading text-[25px] font-semibold leading-[1.1] text-white">
                  {row.label}
                </h3>
                <p className="m-0 leading-[1.7]">{row.is}</p>
                <div className="mt-auto border-t border-dashed border-white/[0.12] pt-5 text-sm leading-[1.7]">
                  <span className="me-2 inline-block rounded-full border border-white/[0.12] px-[10px] py-0.5 text-xs text-white">
                    {isAr ? 'ليس' : 'Not'}
                  </span>
                  {row.isNot.replace(/^(?:we are not|we do not)\s+/i, '').replace(/^(?:نحن لسنا|نحن لا)\s*/, '')}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. VERIFICATION INTRO */}
      <section className="pb-10 pt-[110px]">
        <div className="rv mx-auto w-full max-w-[1120px] px-6">
          <div className="mb-[22px] text-sm text-white/70">
            {isAr ? 'كيف نتحقق ومعاييرنا' : 'How we verify and our standards'}
          </div>
          <h2 className="max-w-[14em] font-heading text-[clamp(30px,4vw,48px)] font-semibold leading-[1.1] tracking-[-0.025em] text-white">
            {isAr ? 'ماذا يعني «مزود موثوق» في PontLook؟' : 'What “verified provider” means at PontLook'}
          </h2>
          <p className="mt-4 max-w-[36em] text-[17px] leading-[1.7]">
            {isAr
              ? 'نراجع المزودين وفق معايير تشغيل واضحة قبل إدراجهم في قائمة مختارة. التحقق عملية فحص وليس تزكية أو ضماناً للنتائج.'
              : 'We review providers against clear operating standards before including them in a shortlist. Verification is a screening process, not an endorsement or a guarantee of outcomes.'}
          </p>
        </div>
      </section>

      {/* 4. PINNED STANDARDS */}
      <PinnedStandards isAr={isAr} />

      <div className="mx-auto w-full max-w-[1120px] px-6">
        <div className="rv mt-5 rounded-[20px] border border-dashed border-white/[0.25] px-7 py-6 text-white">
          {isAr
            ? 'لا تقدم PontLook دورات تدريبية بنفسها. نشخّص الاحتياجات، ونبحث عن مزودين مناسبين، ونقيّم الملاءمة، ونيسّر التقديمات.'
            : 'PontLook does not deliver training courses itself. We diagnose requirements, search for suitable providers, evaluate fit, and facilitate introductions.'}
        </div>
      </div>

      {/* 5. FOUR STEPS */}
      <section className="py-[110px]">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-[0.8fr_1.2fr] items-start gap-16 px-6 max-[860px]:grid-cols-1 max-[860px]:gap-9">
          <div className="rv sticky top-[120px] max-[860px]:static">
            <div className="mb-[22px] text-sm text-white/70">
              {isAr ? 'كيف تعمل خدمة المطابقة' : 'How the matching service works'}
            </div>
            <h2 className="max-w-[14em] font-heading text-[clamp(30px,4vw,48px)] font-semibold leading-[1.1] tracking-[-0.025em] text-white">
              {isAr
                ? 'أربع خطوات من احتياج التدريب إلى المزود المناسب'
                : 'Four steps from training need to the right provider'}
            </h2>
            <p className="mt-4 max-w-[36em] text-[17px] leading-[1.7]">
              {isAr
                ? 'عملية منظمة تقلل التخمين على الشركات والتنقيب المهدر على مزودي التدريب.'
                : 'A structured process designed to reduce guesswork for companies and wasted prospecting for providers.'}
            </p>
          </div>

          <div className="rv">
            {steps.map((step, index) => (
              <article
                key={step.title}
                className="grid grid-cols-[64px_1fr] border-t border-white/[0.12] py-8 last:border-b"
              >
                <span className="font-heading text-[15px] font-medium text-white">0{index + 1}</span>
                <div>
                  <h3 className="mb-2 font-heading text-2xl font-semibold tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="m-0 leading-[1.7] text-neutral-300">{step.body}</p>
                  <small className="mt-3 block text-[13px] text-white/60">{step.detail}</small>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. REGIONAL FOOTPRINT */}
      <section className="pt-0 pb-[110px]">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-2 items-center gap-14 px-6 max-[860px]:grid-cols-1">
          <div className="rv">
            <div className="mb-[22px] text-sm text-white/70">
              {isAr ? 'النطاق الإقليمي' : 'Regional footprint'}
            </div>
            <h2 className="font-heading text-[clamp(30px,4vw,48px)] font-semibold leading-[1.1] tracking-[-0.025em] text-white">
              {copy.footprint.title}
            </h2>
            <div className="mt-[26px] flex flex-wrap gap-[10px]">
              {(isAr
                ? ['السعودية', 'الإمارات العربية المتحدة', 'قطر', 'الكويت', 'البحرين', 'عُمان']
                : ['Saudi Arabia', 'United Arab Emirates', 'Qatar', 'Kuwait', 'Bahrain', 'Oman']
              ).map((country, index) => (
                <span
                  key={country}
                  className={`rounded-full border border-white/[0.12] px-5 py-[10px] text-[15px] font-medium ${index < 2 ? 'bg-white text-black font-heading text-[19px] font-semibold px-7 py-[14px]' : 'text-white'}`}
                >
                  {country}
                </span>
              ))}
            </div>
          </div>
          <div className="rv">
            <p className="m-0 text-[17px] leading-[1.7]">{copy.footprint.body}</p>
            <ul className="mt-7 grid list-none gap-0 p-0">
              {footprintPoints.map((point) => (
                <li key={point.label} className="border-t border-white/[0.12] py-4 leading-[1.7] last:border-b">
                  <b className="font-semibold text-white">{point.label}: </b>
                  {point.detail}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. READY TO BEGIN */}
      <section className="border-t border-white/[0.12] py-[100px] text-center">
        <div className="rv mx-auto w-full max-w-[1120px] px-6">
          <div className="mb-[22px] text-sm text-white/70">{isAr ? 'الخطوة التالية' : 'Next step'}</div>
          <h2 className="mb-4 font-heading text-[clamp(34px,5vw,60px)] font-semibold leading-[1.1] tracking-[-0.025em] text-white">
            {isAr ? 'جاهز للبدء؟' : 'Ready to begin?'}
          </h2>
          <p className="mx-auto max-w-[34em] text-base leading-[1.7]">
            {isAr
              ? 'سواء كنت شركة تبحث عن تدريب أو مزوداً يبحث عن فرص ذات صلة، ابدأ بمحادثة قصيرة.'
              : 'Whether you are a company seeking training or a provider looking for relevant opportunities, start with a short conversation.'}
          </p>
          <div className="mt-[34px] flex flex-wrap justify-center gap-3">
            <Link
              href={`/${lang}/find-training`}
              className="inline-flex items-center gap-2 rounded-full border border-white bg-white px-[26px] py-[14px] text-[15px] font-semibold text-black transition-colors hover:bg-[#D8D8DC]"
            >
              {isAr ? 'ابحث عن شريك تدريب' : 'Find a Training Partner'}
            </Link>
            <Link
              href={`/${lang}/for-providers`}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] px-[26px] py-[14px] text-[15px] font-semibold text-white transition-colors hover:border-white"
            >
              {isAr ? 'انضم إلى شبكة المزودين' : 'Join the Provider Network'}
            </Link>
          </div>
          <p className="mt-[22px] text-sm">{copy.operatedBy}</p>
        </div>
      </section>

      {/* 8. WORDMARK CTA */}
      <section className="relative overflow-hidden pb-[100px] pt-[130px] text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 whitespace-nowrap bg-gradient-to-b from-white/[0.55] to-white/0 bg-clip-text font-heading text-[clamp(80px,19vw,280px)] font-extrabold leading-[0.9] tracking-[-0.05em] text-transparent"
        >
          PontLook
        </div>
        <div className="relative mx-auto mt-[60px] w-full max-w-[620px] px-6">
          <div className="rv rounded-[28px] border border-white/[0.12] bg-[rgba(10,10,11,0.88)] px-9 py-12 backdrop-blur-2xl">
            <h2 className="mb-[14px] font-heading text-[clamp(26px,3.4vw,36px)] font-semibold leading-[1.1] text-white">
              {isAr ? 'جاهز لمناقشة أهداف تدريبك؟' : 'Ready to discuss your training objectives?'}
            </h2>
            <p className="mb-[26px] leading-[1.7]">
              {isAr
                ? 'تحدث مع فريق PontLook لاستكشاف مطابقة المزودين لمنشأتك أو مناقشة الانضمام إلى شبكة المزودين.'
                : 'Speak with the PontLook team to explore provider matching for your organisation or discuss joining the provider network.'}
            </p>
            <Link
              href={`/${lang}/contact`}
              className="inline-flex items-center gap-2 rounded-full border border-white bg-white px-[26px] py-[14px] text-[15px] font-semibold text-black transition-colors hover:bg-[#D8D8DC]"
            >
              {isAr ? 'احجز محادثة' : 'Book a conversation'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

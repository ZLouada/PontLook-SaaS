import type { Locale } from './config';

export type MarketId = 'gcc' | 'sa' | 'ae';

export type MarketFaqItem = {
  q: string;
  a: string;
};

export type MarketPoint = {
  title: string;
  desc: string;
};

export type MarketContent = {
  id: MarketId;
  ogLocale: string;
  /** Real date this market copy was last changed. Used by the sitemap. */
  updatedAt: string;
  title: string;
  description: string;
  hero: {
    headline: string;
    subtitle: string;
    providerHeadline: string;
    providerSubtitle: string;
  };
  proof: {
    eyebrow: string;
    heading: string;
    body: string;
    niche: string;
    regulators: string[];
    points: MarketPoint[];
    note: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: MarketFaqItem[];
    moreLabel: string;
  };
  footerLocation: string;
  areaServed: string[];
  contact: {
    email: string | null;
    linkedin: string | null;
  };
};

const CONTACT = {
  email: 'contact@pontlook.com',
  linkedin: 'https://www.linkedin.com/company/pontlook',
};

export const markets = {
  en: {
    id: 'gcc',
    ogLocale: 'en_US',
    updatedAt: '2026-12-16',
    title: 'Corporate Training Providers & Matchmaking in the GCC | PontLook',
    description:
      'Connect with verified corporate training providers across the GCC. PontLook helps companies find suitable training partners free of charge and helps providers reach companies actively seeking training.',
    hero: {
      headline: 'Find corporate training providers suited to your organisation.',
      subtitle:
        'Share your corporate training requirement once. We diagnose the need, evaluate suitable providers, and arrange curated introductions at no cost to your organisation.',
      providerHeadline: 'Meet companies with a real corporate training need.',
      providerSubtitle:
        'Skip cold outreach. We introduce you to organisations with a verified training requirement. No upfront or monthly fees: you pay only after a deal is closed.',
    },
    proof: {
      eyebrow: 'GCC market context',
      heading: 'One matching process, reviewed against each market’s rules.',
      body:
        'Requests from Saudi Arabia and the UAE are reviewed against the accreditation and localisation rules that apply in each country, including TVTC and HRDF in Saudi Arabia and KHDA and ACTVET in the UAE.',
      niche: 'Built for 50 to 500 staff EPC, MEP and energy contractors across the GCC.',
      regulators: ['TVTC', 'HRDF', 'KHDA', 'ACTVET'],
      points: [
        {
          title: 'Accreditation by market.',
          desc: 'We check the regulator that applies to the brief instead of treating all GCC accreditation as equal.',
        },
        {
          title: 'Localisation targets.',
          desc: 'Saudization and Nitaqat in Saudi Arabia, Emiratization in the UAE, reflected in how the training need is framed.',
        },
        {
          title: 'EPC and MEP teams.',
          desc: 'Technical, HSE and project controls training for contractors in Riyadh, Jeddah, Dammam, Dubai, Abu Dhabi and Sharjah.',
        },
      ],
      note: 'Accreditation is checked, never assumed.',
    },
    faq: {
      eyebrow: 'Common questions',
      heading: 'Questions companies ask before they start.',
      intro: 'Short answers on cost, coverage and how the matching process works.',
      items: [
        {
          q: 'Is PontLook free for companies in the GCC?',
          a: 'Yes. Matching is free for companies. The training provider pays a success fee only after a deal is closed.',
        },
        {
          q: 'Which markets do you cover?',
          a: 'Saudi Arabia and the UAE are the primary markets. Wider GCC requests are reviewed based on verified provider availability.',
        },
        {
          q: 'Do you deliver training yourselves?',
          a: 'No. We diagnose the need, review providers and arrange introductions. The provider proposes and delivers the training, and you contract with them directly.',
        },
      ],
      moreLabel: 'Read all frequently asked questions',
    },
    footerLocation: 'Serving companies across the GCC',
    areaServed: ['Saudi Arabia', 'United Arab Emirates', 'Qatar', 'Kuwait', 'Bahrain', 'Oman'],
    contact: CONTACT,
  },
  ar: {
    id: 'gcc',
    ogLocale: 'ar_SA',
    updatedAt: '2026-12-16',
    title: 'مزودو التدريب المؤسسي والمطابقة في الخليج | PontLook',
    description:
      'تواصل مع مزودي تدريب مؤسسي موثوقين في دول الخليج. تساعد PontLook الشركات على إيجاد شركاء تدريب مناسبين مجاناً وتساعد المزودين على الوصول إلى شركات تبحث فعلاً عن التدريب.',
    hero: {
      headline: 'اعثر على مزودي تدريب مؤسسي مناسبين لمنشأتك.',
      subtitle:
        'تشارك احتياجك التدريبي مرة واحدة. نشخّص الاحتياج، ونقيّم المزودين المناسبين، ونرتّب تقديمات مركزة دون أي تكلفة على منشأتك.',
      providerHeadline: 'التقِ بشركات لديها احتياج تدريب مؤسسي حقيقي.',
      providerSubtitle:
        'تجاوز التواصل البارد. نعرّفك بمنشآت لديها احتياج تدريبي موثّق. بدون رسوم مسبقة أو شهرية: تدفع فقط بعد إغلاق الصفقة.',
    },
    proof: {
      eyebrow: 'سياق السوق الخليجي',
      heading: 'عملية مطابقة واحدة، تُراجع وفق قواعد كل سوق.',
      body:
        'تُراجع الطلبات القادمة من السعودية والإمارات وفق قواعد الاعتماد والتوطين المعمول بها في كل دولة، بما في ذلك TVTC وHRDF في السعودية وKHDA وACTVET في الإمارات.',
      niche: 'مصممة لمقاولي المقاولات والهندسة والطاقة بمقر يضم 50 إلى 500 موظف في دول الخليج.',
      regulators: ['TVTC', 'HRDF', 'KHDA', 'ACTVET'],
      points: [
        {
          title: 'الاعتماد حسب السوق.',
          desc: 'نتحقق من الجهة التنظيمية المنطبقة على الموجز بدلاً من التعامل مع كل اعتماد خليجي على أنه متساوٍ.',
        },
        {
          title: 'أهداف التوطين.',
          desc: 'التوطين ونطاقات في السعودية، والتوطين الإماراتي في الإمارات، تنعكس في طريقة صياغة الاحتياج التدريبي.',
        },
        {
          title: 'فرق المقاولات والهندسة.',
          desc: 'تدريب فني وسلامة وضبط مشاريع لمقاولي الرياض وجدة والدمام ودبي وأبوظبي والشارقة.',
        },
      ],
      note: 'نتحقق من الاعتماد، ولا نفترضه.',
    },
    faq: {
      eyebrow: 'أسئلة متكررة',
      heading: 'أسئلة تطرحها الشركات قبل البدء.',
      intro: 'إجابات قصيرة عن التكلفة والتغطية وطريقة عمل المطابقة.',
      items: [
        {
          q: 'هل خدمة PontLook مجانية للشركات في الخليج؟',
          a: 'نعم. المطابقة مجانية للشركات. يدفع مزود التدريب رسوم نجاح فقط بعد إغلاق الصفقة.',
        },
        {
          q: 'ما الأسواق التي تغطونها؟',
          a: 'السعودية والإمارات هما السوقان الرئيسيان. تُراجع طلبات دول الخليج الأوسع وفق توافر مزودين موثوقين.',
        },
        {
          q: 'هل تقدمون التدريب بأنفسكم؟',
          a: 'لا. نشخّص الاحتياج ونراجع المزودين ونرتّب التقديمات. يقدم المزود العرض وينفذ التدريب، وتتعاقد أنت معه مباشرة.',
        },
      ],
      moreLabel: 'اقرأ جميع الأسئلة الشائعة',
    },
    footerLocation: 'نخدم الشركات في دول الخليج',
    areaServed: ['Saudi Arabia', 'United Arab Emirates', 'Qatar', 'Kuwait', 'Bahrain', 'Oman'],
    contact: CONTACT,
  },
  'en-sa': {
    id: 'sa',
    ogLocale: 'en_SA',
    updatedAt: '2026-12-16',
    title: 'Corporate Training Providers in Saudi Arabia | PontLook',
    description:
      'Find verified corporate training providers in Saudi Arabia. PontLook matches 50 to 500 staff EPC and engineering firms in Riyadh, Jeddah and Dammam. Free for companies; providers pay only after a deal is closed.',
    hero: {
      headline: 'Find corporate training providers in Saudi Arabia, from Riyadh to Jeddah and Dammam.',
      subtitle:
        'Share your training requirement once. We review providers against TVTC and HRDF accreditation, Saudization and Nitaqat targets, and your delivery timeline. Free for your organisation.',
      providerHeadline: 'Meet companies in Saudi Arabia with a real corporate training need.',
      providerSubtitle:
        'We introduce you to 50 to 500 staff EPC and engineering firms in Riyadh, Jeddah and Dammam with a verified training requirement. No upfront or monthly fees: you pay only after a deal is closed.',
    },
    proof: {
      eyebrow: 'Saudi market context',
      heading: 'Training that stands up to Saudi accreditation and Saudization rules.',
      body:
        'Most Saudi requests come from 50 to 500 staff contractors in solar, wind and grid EPC. Their training briefs sit inside Nitaqat bands and Saudization targets, so provider choice has to fit both the technical need and the localisation plan.',
      niche: 'Built for 50 to 500 staff EPC and MEP contractors in Riyadh, Jeddah and Dammam.',
      regulators: ['TVTC', 'HRDF'],
      points: [
        {
          title: 'TVTC and HRDF checks.',
          desc: 'We look for the technical and vocational accreditation that applies to the brief, including TVTC and HRDF where relevant.',
        },
        {
          title: 'Saudization and Nitaqat.',
          desc: 'Programmes are framed around the engineering roles you need to localise and the Nitaqat band you are working towards.',
        },
        {
          title: 'Saudi delivery.',
          desc: 'Providers are reviewed for delivery capacity in Riyadh, Jeddah and Dammam, in Arabic or English.',
        },
      ],
      note: 'Accreditation is checked, never assumed.',
    },
    faq: {
      eyebrow: 'Saudi questions',
      heading: 'What Saudi companies ask before they start.',
      intro: 'Answers on cost, accreditation and localisation for teams in Riyadh, Jeddah and Dammam.',
      items: [
        {
          q: 'Is PontLook free for companies in Saudi Arabia?',
          a: 'Yes. Matching is free for companies. The training provider pays a success fee only after a deal is closed.',
        },
        {
          q: 'Do you check TVTC and HRDF accreditation?',
          a: 'We review claimed accreditation, including TVTC and HRDF where it applies, alongside commercial registration, trainer credentials and delivery capacity. Verification is a screening process, not a guarantee of outcomes.',
        },
        {
          q: 'Can training be aligned with Saudization and Nitaqat?',
          a: 'Yes. We frame the brief around the engineering roles you need to localise and the Nitaqat band you are working towards.',
        },
      ],
      moreLabel: 'Read all frequently asked questions',
    },
    footerLocation: 'Serving companies across Saudi Arabia',
    areaServed: ['Saudi Arabia'],
    contact: CONTACT,
  },
  'ar-sa': {
    id: 'sa',
    ogLocale: 'ar_SA',
    updatedAt: '2026-12-16',
    title: 'مزودو التدريب المؤسسي في المملكة العربية السعودية | PontLook',
    description:
      'اعثر على مزودي تدريب مؤسسي موثوقين في المملكة العربية السعودية. تطابق PontLook شركات المقاولات والهندسة بمقر يضم 50 إلى 500 موظف في الرياض وجدة والدمام. مجانية للشركات، ويدفع المزودون فقط بعد إغلاق الصفقة.',
    hero: {
      headline: 'اعثر على مزودي تدريب مؤسسي في المملكة العربية السعودية، من الرياض إلى جدة والدمام.',
      subtitle:
        'شارك احتياجك التدريبي مرة واحدة. نراجع المزودين وفق اعتماد TVTC وHRDF وأهداف التوطين ونطاقات والجدول الزمني للتنفيذ. مجانية لمنشأتك.',
      providerHeadline: 'التقِ بشركات في المملكة العربية السعودية لديها احتياج تدريب مؤسسي حقيقي.',
      providerSubtitle:
        'نعرّفك بشركات مقاولات وهندسة بمقر يضم 50 إلى 500 موظف في الرياض وجدة والدمام ولديها احتياج تدريبي موثّق. بدون رسوم مسبقة أو شهرية: تدفع فقط بعد إغلاق الصفقة.',
    },
    proof: {
      eyebrow: 'سياق السوق السعودي',
      heading: 'تدريب يصمد أمام قواعد الاعتماد والتوطين في السعودية.',
      body:
        'معظم الطلبات السعودية تأتي من مقاولين في قطاع الطاقة الشمسية وطاقة الرياح وشبكات الكهرباء بمقر يضم 50 إلى 500 موظف. تقع موجزاتهم التدريبية داخل نطاقات التوطين، لذلك يجب أن يناسب اختيار المزود الاحتياج الفني وخطة التوطين معاً.',
      niche: 'مصممة لمقاولي المقاولات والهندسة بمقر يضم 50 إلى 500 موظف في الرياض وجدة والدمام.',
      regulators: ['TVTC', 'HRDF'],
      points: [
        {
          title: 'التحقق من TVTC وHRDF.',
          desc: 'نبحث عن الاعتماد الفني والمهني المنطبق على الموجز، بما في ذلك TVTC وHRDF حيث ينطبق.',
        },
        {
          title: 'التوطين ونطاقات.',
          desc: 'تُصاغ البرامج حول الأدوار الهندسية التي تحتاج إلى توطينها ونطاق نطاقات الذي تستهدفه.',
        },
        {
          title: 'التنفيذ في السعودية.',
          desc: 'تُراجع قدرة المزودين على التنفيذ في الرياض وجدة والدمام، بالعربية أو الإنجليزية.',
        },
      ],
      note: 'نتحقق من الاعتماد، ولا نفترضه.',
    },
    faq: {
      eyebrow: 'أسئلة من السعودية',
      heading: 'ما تسأله الشركات السعودية قبل البدء.',
      intro: 'إجابات عن التكلفة والاعتماد والتوطين لفرق الرياض وجدة والدمام.',
      items: [
        {
          q: 'هل خدمة PontLook مجانية للشركات في السعودية؟',
          a: 'نعم. المطابقة مجانية للشركات. يدفع مزود التدريب رسوم نجاح فقط بعد إغلاق الصفقة.',
        },
        {
          q: 'هل تتحققون من اعتماد TVTC وHRDF؟',
          a: 'نراجع الاعتماد المعلن، بما في ذلك TVTC وHRDF حيث ينطبق، إضافة إلى السجل التجاري ومؤهلات المدربين والقدرة على التنفيذ. التحقق عملية فحص وليس ضماناً للنتائج.',
        },
        {
          q: 'هل يمكن ربط التدريب بالتوطين ونطاقات؟',
          a: 'نعم. نصوغ الموجز حول الأدوار الهندسية التي تحتاج إلى توطينها ونطاق نطاقات الذي تستهدفه.',
        },
      ],
      moreLabel: 'اقرأ جميع الأسئلة الشائعة',
    },
    footerLocation: 'نخدم الشركات في جميع أنحاء المملكة العربية السعودية',
    areaServed: ['Saudi Arabia'],
    contact: CONTACT,
  },
  'en-ae': {
    id: 'ae',
    ogLocale: 'en_AE',
    updatedAt: '2026-12-16',
    title: 'Corporate Training Providers in the UAE | PontLook',
    description:
      'Find verified corporate training providers in the UAE. PontLook matches 50 to 500 staff EPC and engineering firms in Dubai, Abu Dhabi and Sharjah. Free for companies; providers pay only after a deal is closed.',
    hero: {
      headline: 'Find corporate training providers in the UAE, from Dubai to Abu Dhabi and Sharjah.',
      subtitle:
        'Share your training requirement once. We review providers against KHDA and ACTVET accreditation, Emiratization targets, and your delivery timeline. Free for your organisation.',
      providerHeadline: 'Meet companies in the UAE with a real corporate training need.',
      providerSubtitle:
        'We introduce you to 50 to 500 staff EPC and engineering firms in Dubai, Abu Dhabi and Sharjah with a verified training requirement. No upfront or monthly fees: you pay only after a deal is closed.',
    },
    proof: {
      eyebrow: 'UAE market context',
      heading: 'Training that stands up to UAE accreditation and Emiratization rules.',
      body:
        'Most UAE requests come from 50 to 500 staff contractors in solar, MEP and district cooling. Briefs are shaped by Emiratization targets and free zone or mainland accreditation, so provider choice has to fit both the technical need and the localisation plan.',
      niche: 'Built for 50 to 500 staff EPC and MEP contractors in Dubai, Abu Dhabi and Sharjah.',
      regulators: ['KHDA', 'ACTVET'],
      points: [
        {
          title: 'KHDA and ACTVET checks.',
          desc: 'We look for the Dubai and Abu Dhabi accreditation that applies to the brief, including KHDA and ACTVET where relevant.',
        },
        {
          title: 'Emiratization.',
          desc: 'Programmes are framed around the engineering roles you need to localise and the Emiratization targets you report against.',
        },
        {
          title: 'UAE delivery.',
          desc: 'Providers are reviewed for delivery capacity in Dubai, Abu Dhabi and Sharjah, in Arabic or English.',
        },
      ],
      note: 'Accreditation is checked, never assumed.',
    },
    faq: {
      eyebrow: 'UAE questions',
      heading: 'What UAE companies ask before they start.',
      intro: 'Answers on cost, accreditation and Emiratization for teams in Dubai, Abu Dhabi and Sharjah.',
      items: [
        {
          q: 'Is PontLook free for companies in the UAE?',
          a: 'Yes. Matching is free for companies. The training provider pays a success fee only after a deal is closed.',
        },
        {
          q: 'Do you check KHDA and ACTVET accreditation?',
          a: 'We review claimed accreditation, including KHDA and ACTVET where it applies, alongside commercial registration, trainer credentials and delivery capacity. Verification is a screening process, not a guarantee of outcomes.',
        },
        {
          q: 'Can training be aligned with Emiratization?',
          a: 'Yes. We frame the brief around the engineering roles you need to localise and the Emiratization targets you report against.',
        },
      ],
      moreLabel: 'Read all frequently asked questions',
    },
    footerLocation: 'Serving companies across the UAE',
    areaServed: ['United Arab Emirates'],
    contact: CONTACT,
  },
  'ar-ae': {
    id: 'ae',
    ogLocale: 'ar_AE',
    updatedAt: '2026-12-16',
    title: 'مزودو التدريب المؤسسي في الإمارات | PontLook',
    description:
      'اعثر على مزودي تدريب مؤسسي موثوقين في الإمارات. تطابق PontLook شركات المقاولات والهندسة بمقر يضم 50 إلى 500 موظف في دبي وأبوظبي والشارقة. مجانية للشركات، ويدفع المزودون فقط بعد إغلاق الصفقة.',
    hero: {
      headline: 'اعثر على مزودي تدريب مؤسسي في الإمارات، من دبي إلى أبوظبي والشارقة.',
      subtitle:
        'شارك احتياجك التدريبي مرة واحدة. نراجع المزودين وفق اعتماد KHDA وACTVET وأهداف التوطين الإماراتي والجدول الزمني للتنفيذ. مجانية لمنشأتك.',
      providerHeadline: 'التقِ بشركات في الإمارات لديها احتياج تدريب مؤسسي حقيقي.',
      providerSubtitle:
        'نعرّفك بشركات مقاولات وهندسة بمقر يضم 50 إلى 500 موظف في دبي وأبوظبي والشارقة ولديها احتياج تدريبي موثّق. بدون رسوم مسبقة أو شهرية: تدفع فقط بعد إغلاق الصفقة.',
    },
    proof: {
      eyebrow: 'سياق السوق الإماراتي',
      heading: 'تدريب يصمد أمام قواعد الاعتماد والتوطين في الإمارات.',
      body:
        'معظم الطلبات الإماراتية تأتي من مقاولين في قطاع الطاقة الشمسية والهندسة الميكانيكية والكهربائية والتبريد المركزي بمقر يضم 50 إلى 500 موظف. تتشكل موجزاتهم بفعل أهداف التوطين الإماراتي واعتماد المناطق الحرة أو البر الرئيسي، لذلك يجب أن يناسب اختيار المزود الاحتياج الفني وخطة التوطين معاً.',
      niche: 'مصممة لمقاولي المقاولات والهندسة بمقر يضم 50 إلى 500 موظف في دبي وأبوظبي والشارقة.',
      regulators: ['KHDA', 'ACTVET'],
      points: [
        {
          title: 'التحقق من KHDA وACTVET.',
          desc: 'نبحث عن اعتماد دبي وأبوظبي المنطبق على الموجز، بما في ذلك KHDA وACTVET حيث ينطبق.',
        },
        {
          title: 'التوطين الإماراتي.',
          desc: 'تُصاغ البرامج حول الأدوار الهندسية التي تحتاج إلى توطينها وأهداف التوطين الإماراتي التي ترفعون عنها التقارير.',
        },
        {
          title: 'التنفيذ في الإمارات.',
          desc: 'تُراجع قدرة المزودين على التنفيذ في دبي وأبوظبي والشارقة، بالعربية أو الإنجليزية.',
        },
      ],
      note: 'نتحقق من الاعتماد، ولا نفترضه.',
    },
    faq: {
      eyebrow: 'أسئلة من الإمارات',
      heading: 'ما تسأله الشركات الإماراتية قبل البدء.',
      intro: 'إجابات عن التكلفة والاعتماد والتوطين لفرق دبي وأبوظبي والشارقة.',
      items: [
        {
          q: 'هل خدمة PontLook مجانية للشركات في الإمارات؟',
          a: 'نعم. المطابقة مجانية للشركات. يدفع مزود التدريب رسوم نجاح فقط بعد إغلاق الصفقة.',
        },
        {
          q: 'هل تتحققون من اعتماد KHDA وACTVET؟',
          a: 'نراجع الاعتماد المعلن، بما في ذلك KHDA وACTVET حيث ينطبق، إضافة إلى السجل التجاري ومؤهلات المدربين والقدرة على التنفيذ. التحقق عملية فحص وليس ضماناً للنتائج.',
        },
        {
          q: 'هل يمكن ربط التدريب بالتوطين الإماراتي؟',
          a: 'نعم. نصوغ الموجز حول الأدوار الهندسية التي تحتاج إلى توطينها وأهداف التوطين الإماراتي التي ترفعون عنها التقارير.',
        },
      ],
      moreLabel: 'اقرأ جميع الأسئلة الشائعة',
    },
    footerLocation: 'نخدم الشركات في جميع أنحاء الإمارات',
    areaServed: ['United Arab Emirates'],
    contact: CONTACT,
  },
} satisfies Record<Locale, MarketContent>;

export function getMarketContent(locale: Locale | string): MarketContent {
  return markets[locale as Locale] ?? markets.en;
}

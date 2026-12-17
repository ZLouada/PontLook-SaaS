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
    headlineLead: string;
    headlineAccent: string;
    subtitle: string;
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

const GENERIC_REVIEW_ITEMS_EN = ['Registration', 'Relevant accreditation', 'Trainer credentials', 'Delivery capacity'];
const GENERIC_REVIEW_ITEMS_AR = ['السجل التجاري', 'الاعتماد المناسب', 'مؤهلات المدربين', 'القدرة على التنفيذ'];

export const markets = {
  en: {
    id: 'gcc',
    ogLocale: 'en_US',
    updatedAt: '2026-12-17',
    title: 'Corporate training in UAE',
    description:
      'Discover corporate training in UAE with PontLook. Find tailored training solutions and connect with qualified training providers to meet your business and employee development needs.',
    hero: {
      headlineLead: 'Connecting companies that need training with the providers who can deliver it',
      headlineAccent: '',
      subtitle:
        'Share your corporate training requirement with PontLook. We diagnose the need, search for and evaluate suitable providers, and arrange introductions. Free for companies; providers pay only after a deal is closed.',
    },
    proof: {
      eyebrow: 'Our approach',
      heading: 'How we approach each training requirement',
      body:
        'PontLook is a corporate training matchmaking agency. We clarify your training requirement, search for suitable providers, evaluate how their offering fits your brief, and arrange introductions. Your company contracts with and pays the chosen provider directly for training delivery.',
      niche: 'Built for corporate training requirements',
      regulators: GENERIC_REVIEW_ITEMS_EN,
      points: [
        {
          title: 'Diagnose the need.',
          desc: 'We clarify the training objective, audience, format, location and timeline before any search begins.',
        },
        {
          title: 'Search and evaluate.',
          desc: 'We identify providers whose expertise may fit the brief and review the information they share against your requirement.',
        },
        {
          title: 'Match and introduce.',
          desc: 'We introduce suitable options so your company can compare proposals and contract directly with the provider you choose.',
        },
      ],
      note: 'PontLook does not deliver training courses itself.',
    },
    faq: {
      eyebrow: 'Common questions',
      heading: 'Why choose PontLook',
      intro: 'Short answers on cost, scope and how the matching service works.',
      items: [
        {
          q: 'Is PontLook free for companies?',
          a: 'Yes. The matching service is free for companies. Your organisation contracts with and pays the chosen training provider directly. Providers pay PontLook only after a deal is closed.',
        },
        {
          q: 'Which markets do you cover?',
          a: 'We support companies and training providers with corporate training requirements. We review each brief individually and will tell you if we cannot help with a particular scope or location.',
        },
        {
          q: 'Do you deliver training yourselves?',
          a: 'No. We diagnose the need, search for and evaluate providers, and arrange introductions. The provider proposes and delivers the training, and you contract with them directly.',
        },
      ],
      moreLabel: 'Read all frequently asked questions',
    },
    footerLocation: 'Supporting companies and training providers',
    areaServed: ['Saudi Arabia', 'United Arab Emirates', 'Qatar', 'Kuwait', 'Bahrain', 'Oman'],
    contact: CONTACT,
  },
  ar: {
    id: 'gcc',
    ogLocale: 'ar_SA',
    updatedAt: '2026-12-17',
    title: 'التدريب المؤسسي في دولة الإمارات العربية المتحدة',
    description:
      'اكتشف حلول التدريب المؤسسي في الإمارات مع PontLook. اعثر على برامج تدريبية مخصصة، وتواصل مع مزودي التدريب المؤهلين لتطوير مهارات الموظفين وتحقيق أهداف شركتك.',
    hero: {
      headlineLead: 'نربط الشركات بمزودي التدريب المناسبين',
      headlineAccent: '',
      subtitle:
        'شارك PontLook احتياجك التدريبي. نشخّص الاحتياج، ونبحث عن مزودي التدريب المناسبين ونقيّمهم، ونرتّب التواصل معهم. الخدمة مجانية للشركات، ويدفع المزود بعد إتمام الصفقة.',
    },
    proof: {
      eyebrow: 'طريقتنا في العمل',
      heading: 'كيف نتعامل مع كل احتياج تدريبي',
      body:
        'PontLook وكالة ربط بين الشركات ومزودي التدريب. نوضح احتياجك التدريبي، ونبحث عن مزودين مناسبين، ونقيّم مدى توافق عروضهم مع الاحتياج، ونرتّب التواصل. تتعاقد شركتك مع المزود المختار وتدفع له مباشرة مقابل تنفيذ التدريب.',
      niche: 'مصممة لاحتياجات التدريب المؤسسي',
      regulators: GENERIC_REVIEW_ITEMS_AR,
      points: [
        {
          title: 'تشخيص الاحتياج.',
          desc: 'نوضح هدف التدريب والجمهور والأسلوب والموقع والجدول الزمني قبل بدء أي بحث.',
        },
        {
          title: 'البحث والتقييم.',
          desc: 'نحدد المزودين الذين قد تتوافق خبراتهم مع الاحتياج، ونراجع المعلومات التي يشاركونها مقابل متطلباتك.',
        },
        {
          title: 'المطابقة والتواصل.',
          desc: 'نقدّم خيارات مناسبة لتتمكن شركتك من مقارنة العروض والتعاقد مباشرة مع المزود الذي تختاره.',
        },
      ],
      note: 'PontLook لا تقدّم الدورات التدريبية بنفسها.',
    },
    faq: {
      eyebrow: 'أسئلة متكررة',
      heading: 'لماذا تختار PontLook؟',
      intro: 'إجابات قصيرة عن التكلفة والنطاق وطريقة عمل خدمة المطابقة.',
      items: [
        {
          q: 'هل خدمة PontLook مجانية للشركات؟',
          a: 'نعم. خدمة المطابقة مجانية للشركات. تتعاقد مؤسستك مع مزود التدريب المختار وتدفع له مباشرة، ويدفع المزود PontLook فقط بعد إتمام الصفقة.',
        },
        {
          q: 'ما الأسواق التي تغطونها؟',
          a: 'ندعم الشركات ومزودي التدريب في احتياجات التدريب المؤسسي. نراجع كل احتياج على حدة ونخبرك إذا لم نتمكن من المساعدة في نطاق أو موقع محدد.',
        },
        {
          q: 'هل تقدمون التدريب بأنفسكم؟',
          a: 'لا. نشخّص الاحتياج ونبحث عن المزودين ونقيّمهم ونرتّب التواصل. يقدّم المزود العرض وينفذ التدريب، وتتعاقد أنت معه مباشرة.',
        },
      ],
      moreLabel: 'اقرأ جميع الأسئلة الشائعة',
    },
    footerLocation: 'ندعم الشركات ومزودي التدريب',
    areaServed: ['Saudi Arabia', 'United Arab Emirates', 'Qatar', 'Kuwait', 'Bahrain', 'Oman'],
    contact: CONTACT,
  },
  'en-sa': {
    id: 'sa',
    ogLocale: 'en_SA',
    updatedAt: '2026-12-17',
    title: 'Corporate Training Providers in Saudi Arabia | PontLook',
    description:
      'Find corporate training providers in Saudi Arabia. PontLook clarifies your need, evaluates providers, then introduces options. Free for companies.',
    hero: {
      headlineLead: 'Corporate training providers in Saudi Arabia',
      headlineAccent: '',
      subtitle:
        'Share your training requirement with PontLook. We clarify the need, search for and evaluate suitable providers, and arrange introductions. Free for your organisation.',
    },
    proof: {
      eyebrow: 'Saudi market context',
      heading: 'Training requirements in Saudi Arabia',
      body:
        'For companies in Saudi Arabia, we clarify the training requirement and consider the accreditation and localisation context that may apply to the brief. We then search for and evaluate suitable providers and arrange introductions. Your company contracts with the provider directly.',
      niche: 'For corporate training requirements in Saudi Arabia',
      regulators: GENERIC_REVIEW_ITEMS_EN,
      points: [
        {
          title: 'Clarify the brief.',
          desc: 'We review the training objective, audience, format, location and timeline, including any localisation context you share.',
        },
        {
          title: 'Review provider fit.',
          desc: 'We consider relevant registration, accreditation claims, trainer credentials and delivery capacity against the requirement.',
        },
        {
          title: 'Introduce options.',
          desc: 'We introduce suitable providers so your company can compare proposals and contract directly with the provider you choose.',
        },
      ],
      note: 'Review is a screening step, not an endorsement of results.',
    },
    faq: {
      eyebrow: 'Saudi questions',
      heading: 'Why choose PontLook',
      intro: 'Answers on cost, accreditation context and localisation for teams in Saudi Arabia.',
      items: [
        {
          q: 'Is PontLook free for companies in Saudi Arabia?',
          a: 'Yes. Matching is free for companies. Your organisation pays the chosen training provider directly, and the provider pays PontLook only after a deal is closed.',
        },
        {
          q: 'How do you consider accreditation?',
          a: 'We review the registration and accreditation information a provider shares, along with trainer credentials and delivery capacity, against the brief. Review is a screening step, not an endorsement of results.',
        },
        {
          q: 'Can training be aligned with Saudization and Nitaqat?',
          a: 'Yes. We ask about the roles and localisation context you want the training to support so providers can shape their proposals around it.',
        },
      ],
      moreLabel: 'Read all frequently asked questions',
    },
    footerLocation: 'Supporting companies in Saudi Arabia',
    areaServed: ['Saudi Arabia'],
    contact: CONTACT,
  },
  'ar-sa': {
    id: 'sa',
    ogLocale: 'ar_SA',
    updatedAt: '2026-12-17',
    title: 'مزودو التدريب المؤسسي في السعودية | PontLook',
    description:
      'اعثر على مزودي تدريب مؤسسي في السعودية. توضح PontLook احتياجك وتقيّم المزودين ثم تقدّم خيارات مناسبة. الخدمة مجانية للشركات.',
    hero: {
      headlineLead: 'مزودو تدريب مؤسسي في المملكة العربية السعودية',
      headlineAccent: '',
      subtitle:
        'شارك PontLook احتياجك التدريبي. نوضح الاحتياج ونبحث عن مزودين مناسبين ونقيّمهم ونرتّب التواصل. الخدمة مجانية لمنشأتك.',
    },
    proof: {
      eyebrow: 'سياق السوق السعودي',
      heading: 'احتياجات التدريب في السعودية',
      body:
        'للشركات في السعودية، نوضح الاحتياج التدريبي ونأخذ في الاعتبار سياق الاعتماد والتوطين الذي قد ينطبق على الموجز. ثم نبحث عن مزودين مناسبين ونقيّمهم ونرتّب التواصل. تتعاقد شركتك مع المزود مباشرة.',
      niche: 'لاحتياجات التدريب المؤسسي في السعودية',
      regulators: GENERIC_REVIEW_ITEMS_AR,
      points: [
        {
          title: 'توضيح الاحتياج.',
          desc: 'نراجع هدف التدريب والجمهور والأسلوب والموقع والجدول الزمني، بما في ذلك سياق التوطين الذي تشاركه.',
        },
        {
          title: 'مراجعة ملاءمة المزود.',
          desc: 'نأخذ في الاعتبار السجل التجاري وبيانات الاعتماد المعلنة ومؤهلات المدربين والقدرة على التنفيذ مقابل الاحتياج.',
        },
        {
          title: 'تقديم الخيارات.',
          desc: 'نقدّم مزودين مناسبين لتتمكن شركتك من مقارنة العروض والتعاقد مباشرة مع المزود الذي تختاره.',
        },
      ],
      note: 'المراجعة خطوة فحص وليست تزكية للنتائج.',
    },
    faq: {
      eyebrow: 'أسئلة من السعودية',
      heading: 'لماذا تختار PontLook؟',
      intro: 'إجابات عن التكلفة وسياق الاعتماد والتوطين لفرق العمل في السعودية.',
      items: [
        {
          q: 'هل خدمة PontLook مجانية للشركات في السعودية؟',
          a: 'نعم. المطابقة مجانية للشركات. تدفع مؤسستك لمزود التدريب المختار مباشرة، ويدفع المزود PontLook فقط بعد إتمام الصفقة.',
        },
        {
          q: 'كيف تأخذون الاعتماد في الاعتبار؟',
          a: 'نراجع بيانات السجل التجاري والاعتماد التي يشاركها المزود، إلى جانب مؤهلات المدربين والقدرة على التنفيذ، مقابل الاحتياج. المراجعة خطوة فحص وليست تزكية للنتائج.',
        },
        {
          q: 'هل يمكن ربط التدريب بالسعودة ونطاقات؟',
          a: 'نعم. نسأل عن الأدوار وسياق التوطين الذي تريد أن يدعمه التدريب حتى يصوغ المزودون عروضهم على هذا الأساس.',
        },
      ],
      moreLabel: 'اقرأ جميع الأسئلة الشائعة',
    },
    footerLocation: 'ندعم الشركات في السعودية',
    areaServed: ['Saudi Arabia'],
    contact: CONTACT,
  },
  'en-ae': {
    id: 'ae',
    ogLocale: 'en_AE',
    updatedAt: '2026-12-17',
    title: 'Corporate Training Providers in the UAE | PontLook',
    description:
      'Find corporate training providers in the UAE. PontLook clarifies your need, searches for and evaluates providers, then introduces options. Free for companies.',
    hero: {
      headlineLead: 'Corporate training providers in the UAE',
      headlineAccent: '',
      subtitle:
        'Share your training requirement with PontLook. We clarify the need, search for and evaluate suitable providers, and arrange introductions. Free for your organisation.',
    },
    proof: {
      eyebrow: 'UAE market context',
      heading: 'Training requirements in the UAE',
      body:
        'For companies in the UAE, we clarify the training requirement and consider the accreditation and localisation context that may apply to the brief. We then search for and evaluate suitable providers and arrange introductions. Your company contracts with the provider directly.',
      niche: 'For corporate training requirements in the UAE',
      regulators: GENERIC_REVIEW_ITEMS_EN,
      points: [
        {
          title: 'Clarify the brief.',
          desc: 'We review the training objective, audience, format, location and timeline, including any localisation context you share.',
        },
        {
          title: 'Review provider fit.',
          desc: 'We consider relevant registration, accreditation claims, trainer credentials and delivery capacity against the requirement.',
        },
        {
          title: 'Introduce options.',
          desc: 'We introduce suitable providers so your company can compare proposals and contract directly with the provider you choose.',
        },
      ],
      note: 'Review is a screening step, not an endorsement of results.',
    },
    faq: {
      eyebrow: 'UAE questions',
      heading: 'Why choose PontLook',
      intro: 'Answers on cost, accreditation context and localisation for teams in the UAE.',
      items: [
        {
          q: 'Is PontLook free for companies in the UAE?',
          a: 'Yes. Matching is free for companies. Your organisation pays the chosen training provider directly, and the provider pays PontLook only after a deal is closed.',
        },
        {
          q: 'How do you consider accreditation?',
          a: 'We review the registration and accreditation information a provider shares, along with trainer credentials and delivery capacity, against the brief. Review is a screening step, not an endorsement of results.',
        },
        {
          q: 'Can training be aligned with Emiratization?',
          a: 'Yes. We ask about the roles and localisation context you want the training to support so providers can shape their proposals around it.',
        },
      ],
      moreLabel: 'Read all frequently asked questions',
    },
    footerLocation: 'Supporting companies in the UAE',
    areaServed: ['United Arab Emirates'],
    contact: CONTACT,
  },
  'ar-ae': {
    id: 'ae',
    ogLocale: 'ar_AE',
    updatedAt: '2026-12-17',
    title: 'مزودو التدريب المؤسسي في الإمارات | PontLook',
    description:
      'اعثر على مزودي تدريب مؤسسي في الإمارات. توضح PontLook احتياجك وتقيّم المزودين ثم تقدّم خيارات مناسبة. الخدمة مجانية للشركات.',
    hero: {
      headlineLead: 'مزودو تدريب مؤسسي في الإمارات',
      headlineAccent: '',
      subtitle:
        'شارك PontLook احتياجك التدريبي. نوضح الاحتياج ونبحث عن مزودين مناسبين ونقيّمهم ونرتّب التواصل. الخدمة مجانية لمنشأتك.',
    },
    proof: {
      eyebrow: 'سياق السوق الإماراتي',
      heading: 'احتياجات التدريب في الإمارات',
      body:
        'للشركات في الإمارات، نوضح الاحتياج التدريبي ونأخذ في الاعتبار سياق الاعتماد والتوطين الذي قد ينطبق على الموجز. ثم نبحث عن مزودين مناسبين ونقيّمهم ونرتّب التواصل. تتعاقد شركتك مع المزود مباشرة.',
      niche: 'لاحتياجات التدريب المؤسسي في الإمارات',
      regulators: GENERIC_REVIEW_ITEMS_AR,
      points: [
        {
          title: 'توضيح الاحتياج.',
          desc: 'نراجع هدف التدريب والجمهور والأسلوب والموقع والجدول الزمني، بما في ذلك سياق التوطين الذي تشاركه.',
        },
        {
          title: 'مراجعة ملاءمة المزود.',
          desc: 'نأخذ في الاعتبار السجل التجاري وبيانات الاعتماد المعلنة ومؤهلات المدربين والقدرة على التنفيذ مقابل الاحتياج.',
        },
        {
          title: 'تقديم الخيارات.',
          desc: 'نقدّم مزودين مناسبين لتتمكن شركتك من مقارنة العروض والتعاقد مباشرة مع المزود الذي تختاره.',
        },
      ],
      note: 'المراجعة خطوة فحص وليست تزكية للنتائج.',
    },
    faq: {
      eyebrow: 'أسئلة من الإمارات',
      heading: 'لماذا تختار PontLook؟',
      intro: 'إجابات عن التكلفة وسياق الاعتماد والتوطين لفرق العمل في الإمارات.',
      items: [
        {
          q: 'هل خدمة PontLook مجانية للشركات في الإمارات؟',
          a: 'نعم. المطابقة مجانية للشركات. تدفع مؤسستك لمزود التدريب المختار مباشرة، ويدفع المزود PontLook فقط بعد إتمام الصفقة.',
        },
        {
          q: 'كيف تأخذون الاعتماد في الاعتبار؟',
          a: 'نراجع بيانات السجل التجاري والاعتماد التي يشاركها المزود، إلى جانب مؤهلات المدربين والقدرة على التنفيذ، مقابل الاحتياج. المراجعة خطوة فحص وليست تزكية للنتائج.',
        },
        {
          q: 'هل يمكن ربط التدريب بالتوطين الإماراتي؟',
          a: 'نعم. نسأل عن الأدوار وسياق التوطين الذي تريد أن يدعمه التدريب حتى يصوغ المزودون عروضهم على هذا الأساس.',
        },
      ],
      moreLabel: 'اقرأ جميع الأسئلة الشائعة',
    },
    footerLocation: 'ندعم الشركات في الإمارات',
    areaServed: ['United Arab Emirates'],
    contact: CONTACT,
  },
} satisfies Record<Locale, MarketContent>;

export function getMarketContent(locale: Locale | string): MarketContent {
  return markets[locale as Locale] ?? markets.en;
}

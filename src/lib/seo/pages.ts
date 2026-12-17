import type { Metadata } from 'next';
import type { Locale } from '@/i18n/config';
import { getBaseLanguage } from '@/i18n/config';

export type SeoPagePath =
  | ''
  | 'find-training'
  | 'find-training/request'
  | 'find-training/apply'
  | 'for-providers'
  | 'for-providers/apply'
  | 'who-we-are'
  | 'privacy-policy'
  | 'terms-of-service'
  | 'faq'
  | 'resources'
  | 'resources/blog'
  | 'resources/downloads'
  | 'resources/events'
  | 'resources/podcasts';

export interface SeoCopy {
  title: string;
  description: string;
  h1: string;
  h2: string[];
}

export interface SeoPageSpec {
  en: SeoCopy;
  ar: SeoCopy;
  indexable: boolean;
}

/**
 * Approved metadata, headings and indexability for PontLook's core URLs.
 * Arabic and English values follow the same positioning and payment model.
 */
export const SEO_PAGES: Record<SeoPagePath, SeoPageSpec> = {
  '': {
    indexable: true,
    en: {
      title: 'Corporate training in UAE',
      description:
        'Discover corporate training in UAE with PontLook. Find tailored training solutions and connect with qualified training providers to meet your business and employee development needs.',
      h1: 'Connecting companies that need training with the providers who can deliver it',
      h2: [
        'How PontLook helps your company',
        'How matching works',
        'For companies looking for training',
        'For training providers',
        'Why choose PontLook',
      ],
    },
    ar: {
      title: 'التدريب المؤسسي في دولة الإمارات العربية المتحدة',
      description:
        'اكتشف حلول التدريب المؤسسي في الإمارات مع PontLook. اعثر على برامج تدريبية مخصصة، وتواصل مع مزودي التدريب المؤهلين لتطوير مهارات الموظفين وتحقيق أهداف شركتك.',
      h1: 'نربط الشركات بمزودي التدريب المناسبين',
      h2: [
        'كيف تساعد PontLook شركتك؟',
        'كيف تعمل خدمة المطابقة؟',
        'للشركات الباحثة عن التدريب',
        'لمزودي التدريب',
        'لماذا تختار PontLook؟',
      ],
    },
  },
  'find-training': {
    indexable: true,
    en: {
      title: 'Corporate Training providers in UAE, Find the Right Training',
      description:
        'Find and compare corporate training providers in UAE with PontLook. Connect with qualified trainers and training companies to find the right solutions for your business.',
      h1: "Find training providers suited to your company's needs",
      h2: [
        'How we help your company',
        'Steps to finding a training partner',
        'How we evaluate providers',
        'Free for companies',
        'Request a training match',
      ],
    },
    ar: {
      title: 'مقدمو خدمات التدريب للشركات في الإمارات العربية المتحدة | ابحث عن حلول التدريب المناسبة',
      description:
        'ابحث عن أفضل مزودي التدريب المؤسسي في الإمارات عبر PontLook. قارن بين شركات التدريب والمدربين المحترفين، واختر الحلول التدريبية المناسبة لاحتياجات شركتك.',
      h1: 'اعثر على مزودي التدريب المناسبين لاحتياجات شركتك',
      h2: [
        'كيف نساعد شركتك؟',
        'خطوات العثور على شريك التدريب',
        'كيف نقيّم مزودي التدريب؟',
        'الخدمة مجانية للشركات',
        'اطلب مطابقة تدريبية',
      ],
    },
  },
  'find-training/request': {
    indexable: true,
    en: {
      title: 'Corporate Training providers in UAE, Find the Right Training | request',
      description:
        'Find and compare corporate training providers in UAE with PontLook. Connect with qualified trainers and training companies to find the right solutions for your business.',
      h1: 'Request training providers for your organisation',
      h2: [
        'What we need from you',
        'What happens after you submit',
        'Free for companies',
      ],
    },
    ar: {
      title: 'طلب عروض تدريبية مخصصة للشركات',
      description:
        'ابحث عن أفضل مزودي التدريب المؤسسي في الإمارات عبر PontLook. قارن بين شركات التدريب والمدربين المحترفين، واختر الحلول التدريبية المناسبة لاحتياجات شركتك.',
      h1: 'اطلب مزودي تدريب مناسبين لمؤسستك',
      h2: [
        'ما المعلومات التي نحتاجها؟',
        'ماذا يحدث بعد إرسال الطلب؟',
        'الخدمة مجانية للشركات',
      ],
    },
  },
  'find-training/apply': {
    indexable: false,
    en: {
      title: 'Submit a Corporate Training Request | PontLook',
      description:
        "Send your company's training requirements to PontLook. We review your need and look for providers that may fit. The matching service is free for companies.",
      h1: "Submit your organisation's training request",
      h2: [
        'Organisation details',
        'Training needs',
        'Contact details',
        'What happens after you submit',
      ],
    },
    ar: {
      title: 'إرسال طلب احتياجات التدريب للشركات | PontLook',
      description:
        'أرسل متطلبات التدريب في مؤسستك إلى PontLook. نراجع احتياجك ونبحث عن مزودي تدريب قد يناسبونه. خدمة المطابقة مجانية للشركات.',
      h1: 'أرسل طلب التدريب الخاص بمؤسستك',
      h2: [
        'معلومات المؤسسة',
        'احتياجات التدريب',
        'تفاصيل التواصل',
        'ماذا يحدث بعد إرسال الطلب؟',
      ],
    },
  },
  'for-providers': {
    indexable: true,
    en: {
      title: 'Get Corporate Training Clients in UAE',
      description:
        'Looking for corporate training clients in UAE? PontLook connects training providers with companies seeking training solutions. Get qualified opportunities and grow your business.',
      h1: 'Connect with companies looking for training services',
      h2: [
        'How we connect you with relevant companies',
        'Payment only after a deal closes',
        'Who should apply',
        'Apply as a training provider',
      ],
    },
    ar: {
      title: 'احصل على عملاء جدد لخدمات التدريب المؤسسي في الإمارات',
      description:
        'هل تبحث عن عملاء جدد لخدمات التدريب المؤسسي في الإمارات ؟ تربط PontLook شركات التدريب بالمؤسسات التي تبحث عن حلول تدريبية. اكتشف فرصاً تجارية مؤهلة ونمّ أعمالك.',
      h1: 'تواصل مع شركات تبحث عن خدمات التدريب',
      h2: [
        'كيف نربطك بالشركات المناسبة؟',
        'نموذج الدفع بعد إتمام الصفقة',
        'من يناسبه التسجيل؟',
        'سجّل كمزود تدريب',
      ],
    },
  },
  'for-providers/apply': {
    indexable: false,
    en: {
      title: 'Get Corporate Training Clients in UAE | apply',
      description:
        'Looking for corporate training clients in UAE? PontLook connects training providers with companies seeking training solutions. Get qualified opportunities and grow your business.',
      h1: 'Apply as a training provider',
      h2: [
        'Your organisation and services',
        'Training areas',
        'What happens after you apply',
        'How fees work',
      ],
    },
    ar: {
      title: 'احصل على عملاء تدريب الشركات في الإمارات العربية المتحدة | استماره',
      description:
        'هل تبحث عن عملاء تدريب الشركات في دولة الإمارات العربية المتحدة؟ تعمل PontLook على ربط مقدمي التدريب بالشركات التي تبحث عن حلول تدريبية. احصل على فرص مؤهلة وقم بتنمية أعمالك.',
      h1: 'سجّل كمزود تدريب',
      h2: [
        'معلومات المزود وخدماته',
        'مجالات التدريب',
        'ماذا يحدث بعد التسجيل؟',
        'نموذج الرسوم',
      ],
    },
  },
  'who-we-are': {
    indexable: true,
    en: {
      title: 'About PontLook | Corporate Training Matchmaking Agency in UAE',
      description:
        'Discover PontLook, a corporate training matchmaking agency connecting businesses in UAE with qualified training providers through tailored needs assessment and expert matching.',
      h1: 'About PontLook: a corporate training matchmaking agency',
      h2: [
        'What PontLook does',
        'Who we serve',
        'How matching works',
        'How PontLook is paid',
      ],
    },
    ar: {
      title: 'من نحن | PontLook منصة الربط بين الشركات ومزودي التدريب المؤسسي',
      description:
        'تعرّف على PontLook، منصة متخصصة في الربط بين الشركات ومزودي التدريب المؤسسي في الإمارات، لمساعدة المؤسسات في الوصول إلى شركاء التدريب المناسبين لاحتياجاتها.',
      h1: 'من هي PontLook؟',
      h2: [
        'ماذا تفعل PontLook؟',
        'لمن نقدّم خدماتنا؟',
        'كيف نعمل؟',
        'نموذج الدفع بوضوح',
      ],
    },
  },
  'privacy-policy': {
    indexable: true,
    en: {
      title: 'Privacy Policy | PontLook',
      description:
        'Read how PontLook collects, uses and protects personal information when you use pontlook.com.',
      h1: 'Privacy Policy',
      h2: [],
    },
    ar: {
      title: 'سياسة الخصوصية | PontLook',
      description:
        'تعرّف على كيفية جمع PontLook للمعلومات الشخصية واستخدامها وحمايتها عند استخدامك pontlook.com.',
      h1: 'سياسة الخصوصية',
      h2: [],
    },
  },
  'terms-of-service': {
    indexable: true,
    en: {
      title: 'Terms of Service | PontLook',
      description:
        "Read the terms for using pontlook.com and PontLook's services, including the roles of companies and training providers.",
      h1: 'Terms of Service',
      h2: [],
    },
    ar: {
      title: 'شروط الخدمة | PontLook',
      description:
        'اقرأ شروط استخدام pontlook.com وخدمات PontLook، بما في ذلك أدوار الشركات ومزودي التدريب.',
      h1: 'شروط الخدمة',
      h2: [],
    },
  },
  faq: {
    indexable: true,
    en: {
      title: 'FAQs: How PontLook Works for Companies and Providers',
      description:
        "Answers about PontLook's matching service for companies and training providers, including how fees work. Free for companies; providers pay after a deal closes.",
      h1: 'Frequently asked questions',
      h2: [
        'About PontLook',
        'For companies seeking training',
        'For training providers',
        'Fees and payment',
        'Contact',
      ],
    },
    ar: {
      title: 'الأسئلة الشائعة: كيف تعمل PontLook للشركات والمزودين',
      description:
        'إجابات حول خدمة المطابقة من PontLook للشركات ومزودي التدريب، بما في ذلك طريقة الرسوم. مجانية للشركات، ويدفع المزودون بعد إتمام الصفقة.',
      h1: 'الأسئلة الشائعة',
      h2: [
        'عن PontLook',
        'للشركات الباحثة عن التدريب',
        'لمزودي التدريب',
        'الرسوم والدفع',
        'التواصل',
      ],
    },
  },
  resources: {
    indexable: true,
    en: {
      title: 'Free Learning & Development Resources in UAE | PontLook',
      description:
        'Explore free learning and development resources in UAE with PontLook. Access practical guides, industry insights, templates and tools for HR and L&D professionals.',
      h1: 'Corporate training and L&D resources',
      h2: [
        'Blog articles',
        'Downloads',
        'Events',
        'Podcasts',
        'Find training for your company',
      ],
    },
    ar: {
      title: 'موارد التدريب المؤسسي والتطوير | PontLook',
      description:
        'استكشف مقالات ونماذج وفعاليات وحلقات بودكاست للمختصين في الموارد البشرية والتطوير المهني حول التدريب المؤسسي وتنمية القوى العاملة.',
      h1: 'موارد التدريب المؤسسي والتطوير',
      h2: [
        'مقالات المدونة',
        'النماذج والتحميلات',
        'الفعاليات',
        'البودكاست',
        'اعثر على تدريب لمؤسستك',
      ],
    },
  },
  'resources/blog': {
    indexable: true,
    en: {
      title: 'Corporate Training & L&D Insights in UAE',
      description:
        'Explore corporate training, HR and learning & development insights in UAE. Discover practical guides, workforce trends and strategies to develop employee skills.',
      h1: 'Corporate training and L&D articles',
      h2: [
        'Latest articles',
        'Choosing a training provider',
        'L&D and workforce development',
        'Related services',
      ],
    },
    ar: {
      title: 'مقالات التدريب المؤسسي والتطوير | PontLook',
      description:
        'مقالات حول التدريب المؤسسي والتطوير المهني وتنمية القوى العاملة لفرق الموارد البشرية والأعمال، بما في ذلك إرشادات لاختيار مزود التدريب.',
      h1: 'مقالات التدريب المؤسسي والتطوير',
      h2: [
        'أحدث المقالات',
        'اختيار مزود التدريب',
        'التطوير المهني وتنمية القوى العاملة',
        'خدمات ذات صلة',
      ],
    },
  },
  'resources/downloads': {
    indexable: true,
    en: {
      title: 'Download Free L&D Resources, Guides & Templates',
      description:
        'Download free learning and development resources, HR templates, corporate training guides and practical tools to support employee development and workplace learning.',
      h1: 'L&D templates, guides and workbooks',
      h2: ['Templates', 'Guides', 'Workbooks', 'How downloads work'],
    },
    ar: {
      title: 'نماذج وأدلة ودفاتر عمل للتطوير | PontLook',
      description:
        'تصفح نماذج وأدلة ودفاتر عمل للتعلم والتطوير لفرق الموارد البشرية والتدريب. تظهر شروط الوصول قبل التحميل.',
      h1: 'نماذج وأدلة ودفاتر عمل للتطوير',
      h2: ['النماذج', 'الأدلة', 'دفاتر العمل', 'كيف تعمل التحميلات'],
    },
  },
  'resources/events': {
    indexable: true,
    en: {
      title: 'Corporate Training Events & HR Conferences in UAE',
      description:
        'Discover corporate training events, HR conferences, leadership summits and L&D networking opportunities in UAE. Connect with industry experts and professionals.',
      h1: 'Corporate training and L&D events',
      h2: ['Upcoming events', 'Past events', 'Event topics', 'Related resources'],
    },
    ar: {
      title: 'فعاليات التدريب المؤسسي والتطوير | PontLook',
      description:
        'تصفّح مواعيد فعاليات التدريب المؤسسي والموارد البشرية والتطوير القادمة والسابقة، وتحقّق من آخر التفاصيل لدى الجهة المنظمة.',
      h1: 'فعاليات التدريب المؤسسي والتطوير',
      h2: ['الفعاليات القادمة', 'الفعاليات السابقة', 'موضوعات الفعاليات', 'موارد ذات صلة'],
    },
  },
  'resources/podcasts': {
    indexable: true,
    en: {
      title: 'HR & Corporate Learning Podcasts in UAE',
      description:
        'Listen to conversations about corporate learning, leadership development, HR strategies and workforce transformation. Explore insights from L&D experts across UAE',
      h1: 'Corporate learning and L&D podcasts',
      h2: ['Featured episodes', 'Topics', 'Hosts and sources', 'Related articles'],
    },
    ar: {
      title: 'بودكاست التعلم المؤسسي والتطوير | PontLook',
      description:
        'استكشف حلقات بودكاست حول التعلم المؤسسي وتطوير القيادات والموارد البشرية لفرق التطوير والأعمال.',
      h1: 'بودكاست التعلم المؤسسي والتطوير',
      h2: ['الحلقات المميزة', 'الموضوعات', 'المضيفون والمصادر', 'مقالات ذات صلة'],
    },
  },
};

export function normalizeSeoPath(path: string = ''): string {
  return path.replace(/^\/+|\/+$/g, '');
}

export function getSeoCopy(path: SeoPagePath | string, lang: Locale | string): SeoCopy {
  const normalized = normalizeSeoPath(path) as SeoPagePath;
  const spec = SEO_PAGES[normalized] ?? SEO_PAGES[''];
  const base = getBaseLanguage(lang);
  return spec[base];
}

export function isIndexablePath(path: SeoPagePath | string): boolean {
  const normalized = normalizeSeoPath(path) as SeoPagePath;
  const spec = SEO_PAGES[normalized];
  return spec ? spec.indexable : true;
}

export function getRobotsForPath(path: SeoPagePath | string): Metadata['robots'] {
  return isIndexablePath(path)
    ? { index: true, follow: true }
    : { index: false, follow: true };
}

export const getPageRobots = getRobotsForPath;

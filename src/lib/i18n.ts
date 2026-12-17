/**
 * Bilingual (EN / AR) Dictionary & RTL Configuration for PontLook Matching Funnel
 */

export type FunnelLocale = 'en' | 'ar';

export interface FunnelDictionary {
  dir: 'ltr' | 'rtl';
  scaffolding: {
    stepOf: string;
    estimatedTime: string;
    autoSaving: string;
    step1Short: string;
    step2Short: string;
    step3Short: string;
    step4Short: string;
  };
  step1: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    selectedBadge: (count: number) => string;
    otherSpecifyTitle: string;
    otherSpecifySubtitle: string;
    otherPlaceholder: string;
    otherSuggestionsLabel: string;
    noResultsTitle: (query: string) => string;
    noResultsSubtitle: string;
    addAsCustomBtn: (query: string) => string;
    ctaNext: string;
    trustNote: string;
  };
  step2: {
    modeTitle: string;
    modeSubtitle: string;
    cityTitle: string;
    citySubtitle: string;
    langTitle: string;
    langSubtitle: string;
    customizationTitle: string;
    customizationSubtitle: string;
    recommendedTag: string;
    ctaNext: string;
    ctaBack: string;
    trustNote: string;
  };
  step3: {
    cohortTitle: string;
    cohortSubtitle: string;
    timelineTitle: string;
    timelineSubtitle: string;
    budgetTitle: string;
    budgetSubtitle: string;
    kpiLabel: string;
    kpiOptional: string;
    kpiPlaceholder: string;
    ctaNext: string;
    ctaBack: string;
    trustNote: string;
  };
  step4: {
    title: string;
    subtitle: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    jobTitleLabel: string;
    jobTitlePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    emailHint: string;
    orgLabel: string;
    orgPlaceholder: string;
    countryLabel: string;
    phoneLabel: string;
    phoneHint: string;
    privacyTitle: string;
    privacyText: string;
    ctaSubmit: string;
    submitting: string;
    ctaBack: string;
  };
  step5: {
    matchingBadge: string;
    title: (name: string, org: string) => string;
    subtitle: string;
    m1Time: string;
    m1Title: string;
    m1Desc: string;
    m2Time: string;
    m2Title: string;
    m2Desc: string;
    m3Time: string;
    m3Title: string;
    m3Desc: string;
    reportBadge: string;
    reportType: string;
    reportTitle: string;
    reportDesc: string;
    downloadBtn: string;
    downloading: string;
    downloaded: string;
    recapTitle: string;
    homeLink: string;
    contactLink: string;
  };
}

export const FUNNEL_DICTIONARIES: Record<FunnelLocale, FunnelDictionary> = {
  en: {
    dir: 'ltr',
    scaffolding: {
      stepOf: 'Step {current} of {total}',
      estimatedTime: 'Four short steps',
      autoSaving: 'Auto saving',
      step1Short: 'Scope',
      step2Short: 'Delivery',
      step3Short: 'Cohort & Budget',
      step4Short: 'Contact',
    },
    step1: {
      title: 'What training domains do you need?',
      subtitle: 'Select all target capabilities for your enterprise cohort. We’ll match specialized GCC providers to your requirement.',
      searchPlaceholder: 'Search topics, capabilities, or certifications e.g. "PMP", "Vision 2030", "Generative AI", "NEBOSH", "ISO", "Leadership"...',
      selectedBadge: (count) => `${count} ${count === 1 ? 'domain' : 'domains'} selected`,
      otherSpecifyTitle: 'Specify Custom Training Topic or Industry Certification',
      otherSpecifySubtitle: 'Provide the exact framework, technical skill, or business objective you need covered:',
      otherPlaceholder: 'e.g., ESG Reporting Frameworks, Supply Chain Optimization, Lean Six Sigma...',
      otherSuggestionsLabel: 'Suggestions:',
      noResultsTitle: (query) => `No standard catalog match for "${query}"`,
      noResultsSubtitle: 'Select "Other Specialized Domain" below to enter your custom topic or framework.',
      addAsCustomBtn: (query) => `Add "${query}" as Specialized Topic`,
      ctaNext: 'Continue to Delivery & Region',
      trustNote: 'Suitable GCC providers · Free for companies seeking training',
    },
    step2: {
      modeTitle: 'How should the training be delivered?',
      modeSubtitle: 'Choose the instructional format that suits your workforce location and logistics.',
      cityTitle: 'Primary GCC Location for In Person Sessions',
      citySubtitle: 'Select your host city so we can look for providers with trainers and logistics in your hub.',
      langTitle: 'Instruction Language',
      langSubtitle: 'Choose the language for facilitator delivery and course materials.',
      customizationTitle: 'Program Customization Level',
      customizationSubtitle: 'Do you require tailored curriculum adapted to your internal organizational case studies?',
      recommendedTag: 'Suited to GCC organisations',
      ctaNext: 'Continue to Cohort & Budget',
      ctaBack: 'Back',
      trustNote: 'No spam · Curated provider shortlist',
    },
    step3: {
      cohortTitle: 'Target Cohort Size',
      cohortSubtitle: 'How many participants or leaders will be trained in this intake cycle?',
      timelineTitle: 'Target Start Horizon',
      timelineSubtitle: 'When do you expect instruction or onboarding to commence?',
      budgetTitle: 'Estimated Budget Allocation (USD)',
      budgetSubtitle: 'Helps us shortlist providers that fit the budget range you are working within.',
      kpiLabel: 'Specific Outcomes or KPIs to Target',
      kpiOptional: 'Optional',
      kpiPlaceholder: 'e.g., We need to reduce manager turnover by 20%, prepare directors for Vision 2030 initiatives, or align sales teams with enterprise bidding...',
      ctaNext: 'Continue to Contact Details',
      ctaBack: 'Back',
      trustNote: 'No obligation · Free for companies seeking training',
    },
    step4: {
      title: 'Contact Details',
      subtitle: 'Tell us who we should coordinate with. We use these details to arrange relevant provider introductions.',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'e.g. Sarah Al Rashid',
      jobTitleLabel: 'Official Job Title',
      jobTitlePlaceholder: 'e.g. VP of Human Capital / L&D Director',
      emailLabel: 'Corporate Work Email',
      emailPlaceholder: 'name@company.com',
      emailHint: 'Must be your official corporate domain (e.g., @aramco.com, @fab.ae)',
      orgLabel: 'Organization / Company Name',
      orgPlaceholder: 'e.g. Saudi Aramco, FAB Bank, STC',
      countryLabel: 'Primary Country of Operation',
      phoneLabel: 'Direct Phone / WhatsApp',
      phoneHint: 'For follow-up on your request',
      privacyTitle: 'Confidentiality Commitment',
      privacyText: 'Your request is private. We share only the details needed with providers relevant to your requirement. No vendor spam, no unsolicited cold calls.',
      ctaSubmit: 'Request a training match',
      submitting: 'Submitting...',
      ctaBack: 'Back',
    },
    step5: {
      matchingBadge: 'Request received',
      title: (name, org) => `Your training request has been received.`,
      subtitle: `We will review your requirements and follow up about suitable provider options.`,
      m1Time: 'Step 1 · Requirement Review',
      m1Title: 'Requirement review',
      m1Desc: 'Our team reviews your training need and clarifies any details before searching for providers.',
      m2Time: 'Step 2 · Provider Search',
      m2Title: 'Provider search',
      m2Desc: 'We look for training providers whose stated expertise matches your requirement.',
      m3Time: 'Step 3 · Introduction',
      m3Title: 'Introductions',
      m3Desc: 'We arrange introductions with suitable providers. You contract directly with the provider you choose. The matching service is free for companies.',
      reportBadge: 'Request summary',
      reportType: 'Email',
      reportTitle: 'What we do next',
      reportDesc: 'We review your request and follow up about suitable provider options.',
      downloadBtn: 'Next steps',
      downloading: 'Loading...',
      downloaded: 'Done',
      recapTitle: 'Submitted Request Scope',
      homeLink: '← Back to PontLook Home',
      contactLink: 'Contact Matching Desk',
    },
  },
  ar: {
    dir: 'rtl',
    scaffolding: {
      stepOf: 'الخطوة {current} من {total}',
      estimatedTime: 'أربع خطوات قصيرة',
      autoSaving: 'حفظ تلقائي',
      step1Short: 'المجال',
      step2Short: 'التنفيذ',
      step3Short: 'المجموعة والميزانية',
      step4Short: 'التواصل',
    },
    step1: {
      title: 'ما هي مجالات التدريب المطلوبة؟',
      subtitle: 'حدد مجالات تطوير الكفاءات المطلوبة لمنشأتك. نطابقك مع مزودي تدريب متخصصين في الخليج وفق احتياجك.',
      searchPlaceholder: 'ابحث عن المواضيع أو الكفاءات أو الشهادات مثل "PMP" أو "رؤية 2030" أو "الذكاء الاصطناعي" أو "NEBOSH" أو "ISO" أو "القيادة"...',
      selectedBadge: (count) => `تم اختيار ${count} ${count === 1 ? 'مجال' : 'مجالات'}`,
      otherSpecifyTitle: 'حدد موضوع التدريب أو الشهادة المهنية التخصصية',
      otherSpecifySubtitle: 'أدخل المهارة أو الإطار المهني المطلوب تغطيته بدقة:',
      otherPlaceholder: 'مثال: معايير الاستدامة ESG، إدارة سلاسل الإمداد، لين ستة سيجما...',
      otherSuggestionsLabel: 'مقترحات شائعة:',
      noResultsTitle: (query) => `لم نجد نتائج مطابقة لـ "${query}" في الفهرس القياسي`,
      noResultsSubtitle: 'اختر "مجال تخصصي آخر" بالأسفل لإدخال موضوعك المخصص.',
      addAsCustomBtn: (query) => `إضافة "${query}" كموضوع تخصصي`,
      ctaNext: 'المتابعة إلى أسلوب التنفيذ والموقع',
      trustNote: 'مزودو تدريب مناسبون في الخليج · الخدمة مجانية للشركات الباحثة عن التدريب',
    },
    step2: {
      modeTitle: 'كيف تفضل تقديم البرنامج التدريبي؟',
      modeSubtitle: 'اختر النموذج التدريبي الأنسب لفرق العمل ومواقعهم الجغرافية.',
      cityTitle: 'المدينة الخليجية الأساسية للتدريب الحضوري',
      citySubtitle: 'حدد المدينة لنطابق طلبك مع مزودين لديهم مدربون وتجهيزات لوجستية فيها.',
      langTitle: 'لغة تقديم التدريب',
      langSubtitle: 'اختر لغة تقديم المدرب والمواد التدريبية.',
      customizationTitle: 'مستوى تخصيص المحتوى التدريبي',
      customizationSubtitle: 'هل تحتاج إلى محتوى مصمم خصيصاً لدراسات الحالة ومؤشرات الأداء الداخلية لمنشأتك؟',
      recommendedTag: 'مناسب للشركات والمؤسسات الخليجية',
      ctaNext: 'المتابعة إلى حجم المجموعة والميزانية',
      ctaBack: 'السابق',
      trustNote: 'بدون إزعاج · قائمة مزودين مركزة',
    },
    step3: {
      cohortTitle: 'حجم المجموعة التدريبية المستهدفة',
      cohortSubtitle: 'كم عدد المتدربين أو القيادات المتوقع مشاركتهم في هذا البرنامج؟',
      timelineTitle: 'الأفق الزمني لبدء التدريب',
      timelineSubtitle: 'متى تتوقع انطلاق البرنامج التدريبي أو ورش العمل؟',
      budgetTitle: 'الميزانية التقديرية المخصصة (بالدولار الأمريكي)',
      budgetSubtitle: 'تساعدنا في حصر المزودين المتوافقين مع نطاق الميزانية الذي تعمل ضمنه.',
      kpiLabel: 'المخرجات ومؤشرات الأداء (KPIs) المستهدفة',
      kpiOptional: 'اختياري',
      kpiPlaceholder: 'مثال: رفع كفاءة الإدارة الوسطى، تأهيل القيادات لمبادرات التحول الرقمي، تعزيز المبيعات المؤسسية...',
      ctaNext: 'المتابعة إلى بيانات التواصل',
      ctaBack: 'السابق',
      trustNote: 'بدون أي التزام مالي · مجانية للشركات الباحثة عن التدريب',
    },
    step4: {
      title: 'بيانات التواصل',
      subtitle: 'أخبرنا ببيانات التواصل. نستخدمها لترتيب تقديمات ذات صلة مع مزودين مناسبين.',
      fullNameLabel: 'الاسم الكامل',
      fullNamePlaceholder: 'مثال: سارة الراشد',
      jobTitleLabel: 'المسمى الوظيفي الرسمي',
      jobTitlePlaceholder: 'مثال: نائب رئيس الموارد البشرية / مدير التعلم والتطوير',
      emailLabel: 'البريد الإلكتروني المهني (للعمل)',
      emailPlaceholder: 'name@company.com',
      emailHint: 'يجب استخدام نطاق الشركة الرسمي (مثل @aramco.com أو @fab.ae)',
      orgLabel: 'اسم المنشأة / الشركة',
      orgPlaceholder: 'مثال: أرامكو السعودية، بنك أبوظبي الأول، STC',
      countryLabel: 'دولة المقر الرئيسية',
      phoneLabel: 'رقم الهاتف المباشر / واتساب',
      phoneHint: 'للمتابعة بشأن طلبك',
      privacyTitle: 'التزام بالسرية',
      privacyText: 'طلبك خاص. نشارك فقط التفاصيل اللازمة مع المزودين ذوي الصلة باحتياجك. بدون رسائل جماعية أو مكالمات غير مرغوبة.',
      ctaSubmit: 'اطلب مطابقة تدريبية',
      submitting: 'جارٍ الإرسال...',
      ctaBack: 'السابق',
    },
    step5: {
      matchingBadge: 'تم استلام الطلب',
      title: (name, org) => `تم استلام طلب التدريب الخاص بك.`,
      subtitle: `سنراجع متطلباتك ونتواصل معك بشأن خيارات المزودين المناسبة.`,
      m1Time: 'الخطوة الأولى · مراجعة الاحتياج',
      m1Title: 'مراجعة الاحتياج',
      m1Desc: 'يراجع فريقنا احتياجك التدريبي ويوضح التفاصيل قبل البحث عن المزودين.',
      m2Time: 'الخطوة الثانية · البحث عن المزودين',
      m2Title: 'البحث عن المزودين',
      m2Desc: 'نبحث عن مزودي تدريب تتوافق خبراتهم المعلنة مع متطلباتك.',
      m3Time: 'الخطوة الثالثة · التواصل',
      m3Title: 'ترتيب التواصل',
      m3Desc: 'نرتّب التواصل مع المزودين المناسبين. تتعاقد مباشرة مع المزود الذي تختاره. خدمة المطابقة مجانية للشركات.',
      reportBadge: 'ملخص الطلب',
      reportType: 'بريد إلكتروني',
      reportTitle: 'ما الخطوة التالية',
      reportDesc: 'نراجع طلبك ونتواصل معك بشأن خيارات المزودين المناسبة.',
      downloadBtn: 'الخطوات التالية',
      downloading: 'جارٍ التحميل...',
      downloaded: 'تم',
      recapTitle: 'ملخص نطاق التدريب المرسل',
      homeLink: '← العودة للرئيسية',
      contactLink: 'التواصل مع مكتب المطابقة',
    },
  },
};

export function getFunnelDictionary(lang: string = 'en'): FunnelDictionary {
  const normalized = (lang === 'ar' ? 'ar' : 'en') as FunnelLocale;
  return FUNNEL_DICTIONARIES[normalized];
}

export const topics = [
  [
    'leadership-management',
    'Leadership',
    'القيادة',
    'Can managers practice a difficult feedback conversation and get individual coaching?',
    'هل يتدرب المديرون على تقديم ملاحظات صعبة ويحصلون على توجيه فردي؟',
  ],
  [
    'technology-digital',
    'AI & digital skills',
    'الذكاء الاصطناعي والمهارات الرقمية',
    'Which everyday task will participants complete using AI, and how will they verify the result?',
    'ما المهمة اليومية التي سينجزها المشاركون بالذكاء الاصطناعي وكيف سيتحققون من النتيجة؟',
  ],
  [
    'sales-customer-service',
    'Sales & service',
    'المبيعات وخدمة العملاء',
    'Can the trainer run a role-play using objections our customers actually raise?',
    'هل يمكن للمدرب محاكاة اعتراضات حقيقية يطرحها عملاؤنا؟',
  ],
  [
    'business-management',
    'Business operations',
    'إدارة الأعمال والعمليات',
    'Can the team map a real workflow and identify a bottleneck during the session?',
    'هل يستطيع الفريق تحليل سير عمل حقيقي وتحديد سبب تعثره أثناء الجلسة؟',
  ],
  [
    'finance-accounting',
    'Finance & accounting',
    'المالية والمحاسبة',
    'Which financial decisions will the group practice using sample statements?',
    'ما القرارات المالية التي سيتدرب عليها الفريق باستخدام قوائم مالية نموذجية؟',
  ],
  [
    'occupational-safety',
    'Workplace safety',
    'السلامة المهنية',
    'How will you assess hazard recognition in a scenario from our workplace?',
    'كيف ستقيّمون قدرة المشاركين على اكتشاف المخاطر في موقف من بيئة عملنا؟',
  ],
  [
    'communication-influence',
    'Communication',
    'التواصل والتأثير',
    'How will you measure improvement between the first presentation and the last?',
    'كيف ستقيسون التحسن بين العرض الأول والأخير؟',
  ],
  [
    'design-thinking-creativity',
    'Design thinking',
    'التفكير التصميمي',
    'Will the team test a prototype against a real customer need?',
    'هل سيختبر الفريق نموذجاً أولياً يلبي حاجة حقيقية للعميل؟',
  ],
] as const;

export const formats = [
  ['in_person', 'In person', 'حضوري'],
  ['virtual', 'Live online', 'مباشر عبر الإنترنت'],
  ['hybrid', 'Hybrid', 'مدمج'],
] as const;

export const groups = [
  ['1_5_execs', '1–5 executives', '١–٥ قيادات'],
  ['6_20_team', '6–20 people', '٦–٢٠ مشاركاً'],
  ['21_50_dept', '21–50 people', '٢١–٥٠ مشاركاً'],
  ['50_plus_enterprise', '50+ people', 'أكثر من ٥٠ مشاركاً'],
] as const;

export const presets = [
  ['leadership-management', 'in_person', 'Riyadh', '6_20_team'],
  ['technology-digital', 'hybrid', 'Dubai', '21_50_dept'],
  ['sales-customer-service', 'virtual', '', '6_20_team'],
] as const;

export type Brief = { topic: string; mode: string; city: string; group: string };
export const emptyBrief: Brief = { topic: '', mode: '', city: '', group: '' };

export function requestUrl(lang: string, brief: Brief) {
  const params = new URLSearchParams();
  if (brief.topic) params.set('specialty', brief.topic);
  if (brief.mode) params.set('mode', brief.mode);
  if (brief.city && brief.mode !== 'virtual') params.set('city', brief.city);
  if (brief.group) params.set('cohort', brief.group);
  if (params.size) params.set('brief', '1');
  return `/${lang}/find-training/request${params.size ? '?' + params : ''}`;
}

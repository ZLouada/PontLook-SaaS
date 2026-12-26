import { isArabicLocale } from '@/i18n/config';
import type { AdaptedDownload } from '@/lib/payload/resources';

export function downloadPath(slug: string) {
  return `resources/downloads/${encodeURIComponent(slug)}`;
}

// Page-by-page previews for the original English L&D PDFs. Editors can
// replace the outline with the localized Features field on any download.
type Preview = {
  arTitle: string;
  arDescription: string;
  en: string[];
  ar: string[];
};

const previews: Record<string, Preview> = {
  'tna-discovery-and-analysis': {
    arTitle: 'تحليل الاحتياجات التدريبية وتحديد الفجوات',
    arDescription: 'حدّد الحاجة، وافهم فجوة الأداء، وتحقّق من أسبابها قبل اختيار التدريب.',
    en: [
      'Define the business problem, the result you want and the teams affected.',
      'Compare the expected standard with actual performance using evidence from the workplace.',
      'Check whether the gap comes from missing skills, unclear instructions or a process problem.',
      'Summarise the findings, prioritise the gaps and decide where training can help.',
    ],
    ar: [
      'حدّد مشكلة العمل والنتيجة المطلوبة والفرق المعنية.',
      'قارن بين الأداء المتوقع والفعلي استناداً إلى أدلة من مكان العمل.',
      'تحقّق مما إذا كانت الفجوة ناتجة عن نقص المهارات أو غموض التعليمات أو مشكلة في الإجراءات.',
      'لخّص النتائج ورتّب الفجوات حسب الأولوية وحدّد أين يفيد التدريب.',
    ],
  },
  'training-plan-and-provider-brief': {
    arTitle: 'خطة التدريب وموجز متطلبات الجهة التدريبية',
    arDescription: 'حوّل الاحتياجات المؤكدة إلى متطلبات تعليمية واضحة يمكنك مشاركتها مع جهات التدريب.',
    en: [
      'Specify who needs training, what they should be able to do and how the programme will run.',
      'Assign owners and deadlines for each action, then plan how to check the results.',
      'Prepare a one-page brief to share with potential training providers.',
    ],
    ar: [
      'حدّد المشاركين والمهارات التي ينبغي لهم اكتسابها وطريقة تقديم البرنامج.',
      'عيّن مسؤولاً وموعداً لكل إجراء، ثم حدّد كيفية تقييم النتائج.',
      'أعدّ موجزاً من صفحة واحدة لمشاركته مع جهات التدريب المحتملة.',
    ],
  },
  'corporate-training-evaluation-planner': {
    arTitle: 'مخطط تقييم التدريب المؤسسي',
    arDescription: 'حدّد أدلة نجاح البرنامج والمسؤول عن جمعها وموعد المتابعة قبل بدء التدريب.',
    en: [
      'Record the business need, participants, programme dates and person responsible for evaluation.',
      'Turn learning objectives into observable outcomes and choose how to collect evidence.',
      'Set a baseline, schedule follow-up checks and review readiness before delivery.',
      'See how a customer service team could evaluate changes in complaint handling.',
    ],
    ar: [
      'سجّل حاجة العمل والمشاركين ومواعيد البرنامج والمسؤول عن التقييم.',
      'حوّل الأهداف التعليمية إلى نتائج قابلة للملاحظة واختر طريقة جمع الأدلة.',
      'حدّد نقطة البداية ومواعيد المتابعة وراجع الجاهزية قبل التنفيذ.',
      'اطّلع على مثال لتقييم تحسّن تعامل فريق خدمة العملاء مع الشكاوى.',
    ],
  },
  'training-feedback-analysis-worksheet': {
    arTitle: 'ورقة عمل لتحليل ملاحظات المشاركين في التدريب',
    arDescription: 'افهم ملاحظات المشاركين وحدّد ما يحتاج إلى مزيد من البحث بعد التدريب.',
    en: [
      'Record the session, who gave feedback and how many responses you reviewed.',
      'Separate recurring concerns from isolated comments and explore possible causes.',
      'Decide what to change or investigate, assign an owner and set a review date.',
      'Compare feedback with the evidence in your training evaluation plan.',
    ],
    ar: [
      'سجّل تفاصيل الجلسة ومصادر الملاحظات وعدد الردود التي راجعتها.',
      'ميّز المشكلات المتكررة عن التعليقات الفردية وابحث في أسبابها المحتملة.',
      'حدّد ما يجب تغييره أو بحثه، وعيّن مسؤولاً وموعداً للمراجعة.',
      'قارن الملاحظات بالأدلة الواردة في خطة تقييم التدريب.',
    ],
  },
};

export function downloadPreview(item: AdaptedDownload, lang: string) {
  const isAr = isArabicLocale(lang);
  const preview = item.format === 'PDF' ? previews[item.slug] : undefined;
  const pages = preview?.[isAr ? 'ar' : 'en'];
  const usePages = !item.features.length && pages;
  return {
    title: preview && isAr && !/[\u0600-\u06FF]/.test(item.title) ? preview.arTitle : item.title,
    description: preview && isAr && !/[\u0600-\u06FF]/.test(item.desc) ? preview.arDescription : item.desc,
    contents: usePages || item.features,
    pageCount: usePages ? usePages.length + 1 : undefined,
  };
}

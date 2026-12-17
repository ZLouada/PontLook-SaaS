'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@/lib/zodResolver';
import {
  Search,
  Check,
  Users,
  Cpu,
  ShieldCheck,
  Lightbulb,
  X,
  ChevronDown,
  ChevronUp,
  Sliders,
  Layers,
  type LucideIcon,
} from '@/components/icons';
import {
  TRAINING_CATEGORIES,
  type TrainingCategory,
  type SubDomain,
  step1DomainSchema,
  type Step1Data,
  type WizardData,
} from '../schemas';
import { StepNavigation } from '../fields';
import type { FunnelDictionary, FunnelLocale } from '@/lib/i18n';
import { eyebrowClass, inputNormal } from '@/components/funnel/formStyles';

const ICON_MAP: Record<string, LucideIcon> = {
  Users,
  Cpu,
  ShieldCheck,
  Lightbulb,
};

const SUGGESTED_OTHER_TOPICS = [
  'Supply Chain & Procurement',
  'HR Analytics & Strategic Workforce Planning',
  'Cybersecurity & ISO 27001',
  'Customer Experience (CX) Transformation',
  'Design Thinking & Product Innovation',
  'Healthcare Quality & JCI Accreditation',
];

const SUGGESTED_OTHER_TOPICS_AR = [
  'سلاسل الإمداد والمشتريات',
  'تحليلات الموارد البشرية وتخطيط القوى العاملة',
  'الأمن السيبراني و ISO 27001',
  'تحسين تجربة العملاء',
  'التفكير التصميمي وابتكار المنتجات',
  'جودة الرعاية الصحية واعتماد JCI',
];

type Step1Props = {
  data: WizardData;
  lang: FunnelLocale;
  dict: FunnelDictionary;
  onNext: (values: Step1Data, e?: React.BaseSyntheticEvent | React.MouseEvent | React.FormEvent) => void;
  isSubmitting?: boolean;
};

export default function Step1Domain({ data, lang, dict, onNext, isSubmitting }: Step1Props) {
  const isAr = lang === 'ar';
  const [searchQuery, setSearchQuery] = useState('');

  const { initialCategories, initialSubDomains } = useMemo(() => {
    const cats = new Set<string>();
    const subs = new Set<string>();

    if (data.selectedDomains) {
      if (Array.isArray(data.selectedDomains)) {
        for (const item of data.selectedDomains) {
          if (TRAINING_CATEGORIES.some((c) => c.id === item)) {
            cats.add(item);
          } else {
            subs.add(item);
          }
        }
      } else if (typeof data.selectedDomains === 'object') {
        data.selectedDomains.categories?.forEach((c) => cats.add(c));
        data.selectedDomains.subDomains?.forEach((s) => subs.add(s));
      }
    } else if (data.domains && data.domains.length > 0) {
      for (const item of data.domains) {
        if (TRAINING_CATEGORIES.some((c) => c.id === item)) {
          cats.add(item);
        } else if (item === 'executive_leadership') {
          cats.add('soft-skills');
          subs.add('leadership-management');
        } else if (item === 'b2b_sales') {
          cats.add('soft-skills');
          subs.add('sales-customer-service');
        } else if (item === 'ai_data_tech') {
          cats.add('hard-skills');
          subs.add('technology-digital');
        } else if (item === 'grc_compliance') {
          cats.add('qhse');
          subs.add('quality-management');
        } else if (item === 'pm_agile') {
          cats.add('hard-skills');
          subs.add('business-management');
        } else {
          subs.add(item);
        }
      }
    }

    return {
      initialCategories: Array.from(cats),
      initialSubDomains: Array.from(subs),
    };
  }, [data.selectedDomains, data.domains]);

  const [selectedCategories, setSelectedCategories] = useState<string[]>(initialCategories);
  const [selectedSubDomains, setSelectedSubDomains] = useState<string[]>(initialSubDomains);
  const [expandedCategories, setExpandedCategories] = useState<string[]>(
    initialCategories.length > 0 ? initialCategories : []
  );
  const [isOtherOpen, setIsOtherOpen] = useState<boolean>(
    Boolean(data.otherDomainText || (data.domains && data.domains.includes('other')))
  );

  const initialCombinedDomains = useMemo(() => {
    return Array.from(new Set([...initialCategories, ...initialSubDomains]));
  }, [initialCategories, initialSubDomains]);

  const {
    handleSubmit,
    setValue,
    register,
    formState: { errors },
  } = useForm<Step1Data>({
    resolver: zodResolver(step1DomainSchema),
    defaultValues: {
      domains: initialCombinedDomains,
      selectedDomains: {
        categories: initialCategories,
        subDomains: initialSubDomains,
      },
      otherDomainText: data.otherDomainText || data.challenges?.[0] || '',
    },
  });

  useEffect(() => {
    const combined = Array.from(new Set([...selectedCategories, ...selectedSubDomains]));
    if (isOtherOpen) {
      combined.push('other');
    }

    const selectedDomainsPayload = Object.assign([...combined], {
      categories: selectedCategories,
      subDomains: selectedSubDomains,
      join(separator?: string) {
        return combined.join(separator ?? ', ');
      },
    });

    setValue('domains', combined, { shouldValidate: true });
    setValue('selectedDomains', selectedDomainsPayload as any, { shouldValidate: true });
  }, [selectedCategories, selectedSubDomains, isOtherOpen, setValue]);

  useEffect(() => {
    if (!searchQuery.trim()) return;
    const q = searchQuery.toLowerCase().trim();

    const matchedIds = TRAINING_CATEGORIES.filter((cat) => {
      if (
        cat.title.toLowerCase().includes(q) ||
        cat.shortDescription.toLowerCase().includes(q) ||
        cat.targetBuyers.toLowerCase().includes(q)
      ) {
        return true;
      }
      return cat.subDomains.some(
        (sub) =>
          sub.title.toLowerCase().includes(q) ||
          sub.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }).map((c) => c.id);

    if (matchedIds.length > 0) {
      setExpandedCategories((prev) => Array.from(new Set([...prev, ...matchedIds])));
    }
  }, [searchQuery]);

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories((prev) => {
      const isSelected = prev.includes(categoryId);
      if (isSelected) {
        return prev.filter((id) => id !== categoryId);
      } else {
        setExpandedCategories((exp) =>
          exp.includes(categoryId) ? exp : [...exp, categoryId]
        );
        return [...prev, categoryId];
      }
    });
  };

  const toggleAccordion = (categoryId: string) => {
    setExpandedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const toggleSubDomain = (subDomainId: string, parentCategoryId: string) => {
    setSelectedSubDomains((prev) => {
      const isSelected = prev.includes(subDomainId);
      const next = isSelected
        ? prev.filter((id) => id !== subDomainId)
        : [...prev, subDomainId];

      if (!isSelected && !selectedCategories.includes(parentCategoryId)) {
        setSelectedCategories((cats) => [...cats, parentCategoryId]);
      }
      return next;
    });
  };

  const toggleTag = (tag: string, parentCategoryId: string) => {
    setSelectedSubDomains((prev) => {
      const isSelected = prev.includes(tag);
      const next = isSelected ? prev.filter((t) => t !== tag) : [...prev, tag];

      if (!isSelected && !selectedCategories.includes(parentCategoryId)) {
        setSelectedCategories((cats) => [...cats, parentCategoryId]);
      }
      return next;
    });
  };

  const toggleAllSubDomainsForCategory = (category: TrainingCategory) => {
    const subIds = category.subDomains.map((s) => s.id);
    const allSelected = subIds.every((id) => selectedSubDomains.includes(id));

    if (allSelected) {
      setSelectedSubDomains((prev) => prev.filter((id) => !subIds.includes(id)));
    } else {
      setSelectedSubDomains((prev) => Array.from(new Set([...prev, ...subIds])));
      if (!selectedCategories.includes(category.id)) {
        setSelectedCategories((prev) => [...prev, category.id]);
      }
    }
  };

  const areAllSubDomainsSelected = (category: TrainingCategory) => {
    const subIds = category.subDomains.map((s) => s.id);
    return subIds.length > 0 && subIds.every((id) => selectedSubDomains.includes(id));
  };

  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) return TRAINING_CATEGORIES;
    const q = searchQuery.toLowerCase().trim();

    return TRAINING_CATEGORIES.filter((cat) => {
      const matchesTitle = cat.title.toLowerCase().includes(q);
      const matchesDesc = cat.shortDescription.toLowerCase().includes(q);
      const matchesBadge = cat.badge.toLowerCase().includes(q);
      const matchesBuyers = cat.targetBuyers.toLowerCase().includes(q);

      const matchesSubDomains = cat.subDomains.some(
        (sub) =>
          sub.title.toLowerCase().includes(q) ||
          sub.tags.some((tag) => tag.toLowerCase().includes(q))
      );

      return matchesTitle || matchesDesc || matchesBadge || matchesBuyers || matchesSubDomains;
    });
  }, [searchQuery]);

  const selectedCount = useMemo(() => {
    const uniqueItems = new Set([...selectedCategories, ...selectedSubDomains]);
    return uniqueItems.size;
  }, [selectedCategories, selectedSubDomains]);

  const suggestions = isAr ? SUGGESTED_OTHER_TOPICS_AR : SUGGESTED_OTHER_TOPICS;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        handleSubmit((values) => onNext(values, e))(e);
      }}
      noValidate
      className="space-y-6"
    >
      <div>
        <span className={eyebrowClass}>
          {isAr ? 'الخطوة 1 · نطاق التدريب' : 'Step 1 · Training scope'}
        </span>
        <div className="mt-3 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-heading text-2xl font-bold tracking-tight text-[#0B0B0C] sm:text-3xl">
              {dict.step1.title}
            </h3>
            <p className="mt-2 max-w-2xl font-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
              {dict.step1.subtitle}
            </p>
          </div>
          {selectedCount > 0 && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF1E8] px-3.5 py-1.5 font-sans text-xs font-semibold text-[#C2410C]">
              <Layers size={14} />
              {dict.step1.selectedBadge(selectedCount)}
            </span>
          )}
        </div>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-4 text-neutral-400">
          <Search size={18} />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={dict.step1.searchPlaceholder}
          aria-label={isAr ? 'ابحث في مجالات التدريب' : 'Search training domains'}
          className={`${inputNormal} ps-11 pe-10`}
        />
        {searchQuery && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setSearchQuery('');
            }}
            className="absolute inset-y-0 end-0 flex items-center pe-3.5 text-neutral-400 hover:text-[#0B0B0C]"
            aria-label={isAr ? 'مسح البحث' : 'Clear search'}
          >
            <X size={16} />
          </button>
        )}
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredCategories.map((category) => {
            const isCategorySelected = selectedCategories.includes(category.id);
            const isExpanded = expandedCategories.includes(category.id);
            const IconComponent = ICON_MAP[category.icon] || Layers;

            const hasSubSelected = category.subDomains.some(
              (s) => selectedSubDomains.includes(s.id) || s.tags.some((t) => selectedSubDomains.includes(t))
            );

            const isCardActive = isCategorySelected || hasSubSelected;
            const catTitle = isAr && category.titleAr ? category.titleAr : category.title;
            const catDesc = isAr && category.shortDescriptionAr ? category.shortDescriptionAr : category.shortDescription;
            const catBadge = isAr && category.badgeAr ? category.badgeAr : category.badge;

            return (
              <div
                key={category.id}
                className={`overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
                  isCardActive
                    ? 'border-[#FF5C00] shadow-[0_10px_30px_-18px_rgba(255,92,0,0.55)]'
                    : 'border-neutral-200 hover:border-neutral-400'
                }`}
              >
                <div className="p-4 sm:p-5">
                  <div
                    onClick={() => toggleCategory(category.id)}
                    className="cursor-pointer select-none"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleCategory(category.id);
                      }
                    }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                            isCardActive
                              ? 'border-[#FFD9C2] bg-[#FFF1E8] text-[#FF5C00]'
                              : 'border-neutral-200 bg-[#F4F3EF] text-neutral-600'
                          }`}
                        >
                          <IconComponent size={22} />
                        </div>
                        <span className="inline-flex rounded-full bg-[#F4F3EF] px-2.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.08em] text-neutral-600">
                          {catBadge}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleCategory(category.id);
                        }}
                        aria-label={`${catTitle}`}
                        aria-pressed={isCardActive}
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all ${
                          isCardActive
                            ? 'border-[#FF5C00] bg-[#FF5C00] text-white'
                            : 'border-neutral-300 bg-white text-transparent hover:border-[#FF5C00]'
                        }`}
                      >
                        <Check size={15} strokeWidth={3} />
                      </button>
                    </div>

                    <div className="mt-3.5">
                      <h3 className="font-heading text-base font-semibold text-[#0B0B0C]">
                        {catTitle}
                      </h3>
                      <p className="mt-1 font-sans text-sm leading-relaxed text-neutral-600">
                        {catDesc}
                      </p>
                    </div>
                  </div>

                  {/* Card bottom actions */}
                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-neutral-100 pt-3">
                    <span
                      className={`inline-flex items-center gap-1.5 font-sans text-xs font-semibold ${
                        isCardActive ? 'text-[#C2410C]' : 'text-neutral-500'
                      }`}
                    >
                      {isCardActive ? (
                        <>
                          <Check size={13} strokeWidth={3} className="shrink-0" />
                          <span>{isAr ? 'تم اختيار المجال' : 'Category selected'}</span>
                        </>
                      ) : (
                        <span>{isAr ? 'اضغط للاختيار' : 'Tap to select'}</span>
                      )}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleAccordion(category.id);
                      }}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1 font-sans text-xs font-semibold text-neutral-700 transition-colors hover:text-[#FF5C00]"
                    >
                      <span>
                        {isExpanded
                          ? isAr ? 'إخفاء التخصصات' : 'Hide capabilities'
                          : isAr
                            ? `عرض التخصصات (${category.subDomains.length})`
                            : `View capabilities (${category.subDomains.length})`}
                      </span>
                      {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="space-y-3 border-t border-neutral-200 bg-[#FAFAF8] p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-3 text-xs text-neutral-500">
                      <span>{isAr ? 'تخصصات فرعية ووسوم مهارات:' : 'Specific subdomains & capability tags:'}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleAllSubDomainsForCategory(category);
                        }}
                        className="font-sans text-xs font-semibold text-[#C2410C] hover:underline"
                      >
                        {areAllSubDomainsSelected(category)
                          ? isAr ? 'إلغاء تحديد الكل' : 'Deselect all'
                          : isAr ? 'تحديد الكل' : 'Select all'}
                      </button>
                    </div>

                    <div className="space-y-2.5">
                      {category.subDomains.map((subDomain: SubDomain) => {
                        const isSubSelected = selectedSubDomains.includes(subDomain.id);
                        const isQueryMatched =
                          searchQuery &&
                          (subDomain.title.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
                            subDomain.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase().trim())));

                        return (
                          <div
                            key={subDomain.id}
                            className={`rounded-xl border p-3 transition-all ${
                              isSubSelected
                                ? 'border-[#FF5C00]/60 bg-[#FFF8F3]'
                                : isQueryMatched
                                  ? 'border-neutral-400 bg-white'
                                  : 'border-neutral-200 bg-white'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                toggleSubDomain(subDomain.id, category.id);
                              }}
                              className="flex min-h-[36px] w-full items-center gap-2.5 text-start group/sub touch-manipulation"
                            >
                              <span
                                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-all ${
                                  isSubSelected
                                    ? 'border-[#FF5C00] bg-[#FF5C00] text-white'
                                    : 'border-neutral-300 bg-white text-transparent group-hover/sub:border-[#FF5C00]'
                                }`}
                              >
                                <Check size={11} strokeWidth={3} />
                              </span>
                              <span className="font-sans text-xs font-semibold text-[#0B0B0C]">
                                {subDomain.title}
                              </span>
                            </button>

                            <div className="mt-2.5 flex flex-wrap gap-2">
                              {subDomain.tags.map((tag) => {
                                const isTagSelected = selectedSubDomains.includes(tag);
                                const isTagSearchMatch =
                                  searchQuery && tag.toLowerCase().includes(searchQuery.toLowerCase().trim());

                                return (
                                  <button
                                    key={tag}
                                    type="button"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      e.stopPropagation();
                                      toggleTag(tag, category.id);
                                    }}
                                    className={`inline-flex min-h-[34px] items-center rounded-lg px-3 py-1.5 font-sans text-xs font-medium transition-all touch-manipulation ${
                                      isTagSelected
                                        ? 'bg-[#FF5C00] text-white shadow-sm'
                                        : isTagSearchMatch
                                          ? 'border border-neutral-400 bg-white text-[#0B0B0C]'
                                          : 'border border-neutral-200 bg-[#F4F3EF] text-neutral-700 hover:border-neutral-400 hover:bg-white'
                                    }`}
                                  >
                                    {tag}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {filteredCategories.length === 0 && (
          <div className="rounded-2xl border border-dashed border-neutral-300 bg-[#FAFAF8] p-8 text-center">
            <p className="font-sans text-sm font-semibold text-[#0B0B0C]">
              {dict.step1.noResultsTitle(searchQuery)}
            </p>
            <p className="mt-1 font-sans text-sm text-neutral-600">
              {dict.step1.noResultsSubtitle}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsOtherOpen(true);
                  setValue('otherDomainText', searchQuery, { shouldValidate: true });
                  setSearchQuery('');
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5C00] px-4 py-2.5 font-sans text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#E65200] active:scale-95 touch-manipulation"
              >
                <Sliders size={14} />
                <span>{dict.step1.addAsCustomBtn(searchQuery)}</span>
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setSearchQuery('');
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-4 py-2.5 font-sans text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-500 active:scale-95 touch-manipulation"
              >
                <span>{isAr ? 'مسح البحث' : 'Clear search'}</span>
              </button>
            </div>
          </div>
        )}

        {errors.domains && (
          <p className="font-sans text-sm font-medium text-rose-600" role="alert">
            {isAr ? 'يرجى اختيار مجال تدريبي واحد على الأقل للمتابعة.' : errors.domains.message}
          </p>
        )}
      </div>

      <div className="pt-1">
        {!isOtherOpen ? (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsOtherOpen(true);
            }}
            className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-neutral-600 transition-colors hover:text-[#FF5C00]"
          >
            <Sliders size={15} />
            <span>
              {isAr
                ? 'تحتاج إطاراً مخصصاً أو شهادة متخصصة غير مدرجة أعلاه؟'
                : 'Need a custom framework, niche certification, or specialized skill not listed above?'}
            </span>
          </button>
        ) : (
          <div className="rounded-2xl border border-neutral-200 bg-[#FAFAF8] p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <Sliders size={18} className="shrink-0 text-[#FF5C00]" />
                <h4 className="font-heading text-sm font-semibold text-[#0B0B0C]">
                  {dict.step1.otherSpecifyTitle}
                </h4>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsOtherOpen(false);
                  setValue('otherDomainText', '', { shouldValidate: true });
                }}
                className="text-neutral-400 hover:text-[#0B0B0C]"
                aria-label={isAr ? 'إغلاق الحقل المخصص' : 'Close specialized input'}
              >
                <X size={16} />
              </button>
            </div>
            <p className="mt-1 font-sans text-sm leading-relaxed text-neutral-600">
              {dict.step1.otherSpecifySubtitle}
            </p>

            <div className="mt-3">
              <input
                type="text"
                placeholder={dict.step1.otherPlaceholder}
                className={inputNormal}
                {...register('otherDomainText')}
              />
              {errors.otherDomainText && (
                <p className="mt-1.5 font-sans text-xs font-medium text-rose-600" role="alert">
                  {isAr ? 'يرجى كتابة الموضوع التدريبي المخصص.' : errors.otherDomainText.message}
                </p>
              )}
            </div>

            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              <span className="font-sans text-xs font-medium text-neutral-500">{dict.step1.otherSuggestionsLabel}</span>
              {suggestions.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setValue('otherDomainText', topic, { shouldValidate: true });
                  }}
                  className="rounded-lg border border-neutral-200 bg-white px-3 py-1.5 font-sans text-xs font-medium text-neutral-700 transition-colors hover:border-[#FF5C00] hover:text-[#C2410C] active:scale-95 touch-manipulation"
                >
                  + {topic}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <StepNavigation
        nextLabel={dict.step1.ctaNext}
        trustMessage={dict.step1.trustNote}
        isSubmitting={isSubmitting}
      />
    </form>
  );
}

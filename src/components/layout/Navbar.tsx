'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { trackPontLookEvent } from '@/lib/analytics';
import {
  ArrowUpRight,
  Globe,
  ChevronDown,
  Users,
  Mail,
  HelpCircle,
  BookOpen,
  Headphones,
  Download,
  Calendar,
  Folder,
} from '@/components/icons';
import type { Dictionary } from '@/i18n/dictionaries/en';
import {
  Locale,
  locales,
  isArabicLocale,
  getOppositeLanguageLocale,
} from '@/i18n/config';
import ScrollProgress from '@/components/shared/ScrollProgress';
import Motif from './NavMotif';

const CommandMenu = dynamic(() => import('@/components/shared/CommandMenu'), {
  ssr: false,
});

const NavbarMobileDrawer = dynamic(() => import('./NavbarMobileDrawer'), {
  ssr: false,
});

type DropdownKey = 'solutions' | 'about' | 'resources' | null;

export interface NavbarResourcesCardData {
  enabled: boolean;
  badge: string;
  title: string;
  description: string;
  image: string;
  link: string;
  linkText: string;
}

interface NavbarProps {
  nav: Dictionary['nav'];
  lang: Locale;
  resourcesCard?: NavbarResourcesCardData | null;
}

export default function Navbar({
  lang,
  resourcesCard,
  nav,
}: Readonly<NavbarProps>) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<DropdownKey>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [isLightSection, setIsLightSection] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const hovered = useRef<DropdownKey>(null);
  const desktopLinks = useRef<HTMLUListElement>(null);
  const pathname = usePathname() || `/${lang}`;

  const isForProviders =
    pathname?.includes('/for-providers') || pathname?.endsWith('/providers');
  const isRtl = isArabicLocale(lang);
  const oppositeLang = getOppositeLanguageLocale(lang);

  const switchHref = (() => {
    if (!pathname) return `/${oppositeLang}`;
    if (pathname === `/${lang}` || pathname === `/${lang}/`) {
      return `/${oppositeLang}`;
    }
    if (pathname.startsWith(`/${lang}/`)) {
      return pathname.replace(`/${lang}/`, `/${oppositeLang}/`);
    }
    const segments = pathname.split('/').filter(Boolean);
    if ((locales as readonly string[]).includes(segments[0])) {
      segments[0] = oppositeLang;
      return `/${segments.join('/')}`;
    }
    return `/${oppositeLang}${pathname.startsWith('/') ? pathname : `/${pathname}`}`;
  })();

  // Close dropdowns and reset light section on route changes
  useEffect(() => {
    setActiveDropdown(null);
    setOpen(false);
    setIsLightSection(false);
  }, [pathname]);

  // Track the active theme directly under the fixed navbar.
  useEffect(() => {
    let mutationObserver: MutationObserver | null = null;
    let scrollRaf: number | null = null;
    let themeElements: Element[] = [];
    let prevScrolled = false;

    const getDepth = (element: Element) => {
      let depth = 0;
      for (
        let node: Element | null = element;
        node;
        node = node.parentElement
      ) {
        depth += 1;
      }
      return depth;
    };

    const updateTheme = () => {
      const themeProbeY = Math.min(
        100,
        Math.max(50, window.innerHeight * 0.12),
      );
      const elementsUnderNavbar = themeElements.filter((element) => {
        const rect = element.getBoundingClientRect();
        return rect.top <= themeProbeY && rect.bottom > themeProbeY;
      });

      const activeThemeElement = elementsUnderNavbar.reduce<Element | null>(
        (deepest, current) => {
          if (!deepest) return current;
          if (deepest.contains(current)) return current;
          if (current.contains(deepest)) return deepest;

          const depthDifference = getDepth(current) - getDepth(deepest);
          if (depthDifference !== 0)
            return depthDifference > 0 ? current : deepest;

          return deepest.compareDocumentPosition(current) &
            Node.DOCUMENT_POSITION_FOLLOWING
            ? current
            : deepest;
        },
        null,
      );

      setIsLightSection(
        Boolean(
          activeThemeElement &&
          activeThemeElement.getAttribute('data-nav-theme') !== 'dark',
        ),
      );
    };

    const refreshThemeElements = () => {
      themeElements = Array.from(
        document.querySelectorAll(
          '[data-nav-light="true"], [data-nav-theme="light"], [data-nav-theme="dark"]',
        ),
      );
      updateTheme();
    };

    // Watch for dynamic DOM insertions (e.g. deferred client components replacing SSR fallbacks).
    if (typeof MutationObserver !== 'undefined') {
      // Canvas mounts and text updates don't change the navbar theme.
      const selector = '[data-nav-light="true"], [data-nav-theme]';
      const affectsTheme = (node: Node) =>
        node instanceof Element &&
        (node.matches(selector) || node.querySelector(selector));
      mutationObserver = new MutationObserver((changes) => {
        if (
          changes.some(
            ({ addedNodes, removedNodes }) =>
              Array.from(addedNodes).some(affectsTheme) ||
              Array.from(removedNodes).some(affectsTheme),
          )
        )
          refreshThemeElements();
      });
      mutationObserver.observe(document.body, {
        childList: true,
        subtree: true,
      });
    }

    const onScroll = () => {
      if (scrollRaf !== null) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = null;
        updateTheme();

        const scrollY =
          window.scrollY || document.documentElement.scrollTop || 0;
        const nextScrolled = scrollY > 20;
        if (nextScrolled !== prevScrolled) {
          prevScrolled = nextScrolled;
          setScrolled(nextScrolled);
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    refreshThemeElements();

    return () => {
      if (mutationObserver) mutationObserver.disconnect();
      if (scrollRaf !== null) cancelAnimationFrame(scrollRaf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [pathname]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (open) {
      const originalStyle = document.body.style.overflow;
      const desktop = window.matchMedia('(min-width: 1024px)');
      const closeOnDesktop = () => {
        if (desktop.matches) setOpen(false);
      };
      desktop.addEventListener('change', closeOnDesktop);
      document.body.style.overflow = 'hidden';
      return () => {
        desktop.removeEventListener('change', closeOnDesktop);
        document.body.style.overflow = originalStyle;
      };
    }
  }, [open]);

  // Click outside and escape key handling for dropdowns
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const current = desktopLinks.current?.querySelector<HTMLButtonElement>(
          'button[aria-expanded=true]',
        );
        if (current?.parentElement?.contains(document.activeElement))
          current.focus();
        setActiveDropdown(null);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen(false);
        setActiveDropdown(null);
        setCommandOpen((prev) => !prev);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const reset = () => setActiveDropdown(null);
    query.addEventListener('change', reset);
    return () => query.removeEventListener('change', reset);
  }, []);

  const card = resourcesCard || {
    enabled: true,
    badge: isRtl ? 'تقرير تحليلي' : 'SPECIAL REPORT',
    title: isRtl
      ? 'فجوة الكفاءات في مشاريع الطاقة المتجددة'
      : 'Bridging the Clean Energy Skills Gap',
    description: isRtl
      ? 'دراسة ميدانية حول تحديات استقطاب وتأهيل المهندسين في مشاريع الطاقة بالخليج'
      : 'An executive analysis on talent bottlenecks and engineering capability building',
    image: '/images/brand/og-main.png',
    link: `/${lang}/resources/blog/renewable-energy-skills-gap`,
    linkText: isRtl ? 'قراءة التقرير' : 'Read report',
  };
  const isExternal =
    card.link?.startsWith('http://') || card.link?.startsWith('https://');

  const isSolutionsActive =
    pathname.includes('/find-training') || pathname.includes('/for-providers');

  const isAboutActive =
    pathname.includes('/who-we-are') ||
    pathname.includes('/contact') ||
    pathname.includes('/faq');

  const isResourcesActive =
    pathname.includes('/resources') || pathname.includes('/blog');
  const groups = [
    { key: 'solutions', active: isSolutionsActive },
    { key: 'about', active: isAboutActive },
    { key: 'resources', active: isResourcesActive },
  ] as const;
  const destination = isForProviders
    ? `/${lang}/for-providers/apply`
    : `/${lang}/contact`;
  const action = isForProviders
    ? isRtl
      ? 'قدّم طلب الانضمام'
      : 'Apply as a provider'
    : nav.lets_talk;
  const current = (path: string) =>
    pathname === `/${lang}/${path}` ? ('page' as const) : undefined;
  const isBlogArticle = pathname.includes('/resources/blog/');

  return (
    <>
      {!isBlogArticle && <ScrollProgress />}
      <header
        ref={headerRef}
        data-light={isLightSection}
        data-scrolled={scrolled}
        className={`pl-header fixed inset-x-0 mx-auto z-50 liquid-glass-morph-header transition-all duration-300 ${
          scrolled
            ? `top-[max(0.5rem,env(safe-area-inset-top))] xs:top-[max(0.75rem,env(safe-area-inset-top))] w-[94%] sm:w-[92%] max-w-5xl rounded-full py-2 sm:py-2.5 px-3.5 xs:px-4 sm:px-6 ${
                isLightSection
                  ? 'liquid-glass-capsule-light'
                  : 'liquid-glass-capsule-dark'
              }`
            : isLightSection
              ? 'top-0 w-full max-w-full rounded-none px-3.5 xs:px-4 sm:px-6 lg:px-8 xl:px-12 pb-3.5 sm:py-4 pt-[max(1.25rem,calc(env(safe-area-inset-top,0px)+0.875rem))] liquid-glass-top-light'
              : 'top-0 w-full max-w-full rounded-none px-3.5 xs:px-4 sm:px-6 lg:px-8 xl:px-12 pb-3.5 sm:py-4 pt-[max(1.25rem,calc(env(safe-area-inset-top,0px)+0.875rem))] liquid-glass-top-dark'
        }`}
      >
        <nav
          className="container-site !px-0 flex items-center justify-between w-full min-w-0"
          aria-label={isRtl ? 'التنقل الرئيسي' : 'Main navigation'}
        >
          {/* Brand Logo */}
          <Link
            href={`/${lang}`}
            onClick={() => {
              setActiveDropdown(null);
              setOpen(false);
            }}
            className="flex items-center gap-2 group transition-transform duration-200 hover:scale-[1.02] active:scale-95 shrink-0"
            aria-label="PontLook home"
          >
            <div className="relative h-7 w-7 xs:h-8 xs:w-8 shrink-0 flex items-center justify-center">
              <Image
                src={
                  isForProviders
                    ? '/images/brand/pontlook-icon-orange.png'
                    : isLightSection
                      ? '/images/brand/pontlook-icon-black.png'
                      : '/images/brand/pontlook-icon-white.png'
                }
                alt="PontLook"
                width={32}
                height={32}
                className="h-full w-full object-contain"
                priority
              />
            </div>

            <span
              className={`font-heading font-extrabold tracking-tight text-lg xs:text-xl whitespace-nowrap overflow-hidden select-none transition-colors duration-300 ${
                isForProviders
                  ? 'text-[#FF5C00]'
                  : isLightSection
                    ? 'text-neutral-950'
                    : 'text-white'
              }`}
            >
              PontLook
            </span>
          </Link>

          <ul className="pl-desktop" ref={desktopLinks}>
            {groups.map(({ key, active }) => {
              const expanded = activeDropdown === key;
              return (
                <li
                  key={key}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setActiveDropdown((prev) => (prev === key ? null : prev));
                    }
                  }}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== 'mouse') return;
                    hovered.current = key;
                    setActiveDropdown(key);
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType !== 'mouse') return;
                    hovered.current = null;
                    if (
                      !e.currentTarget
                        .querySelector('.pl-panel')
                        ?.contains(document.activeElement)
                    )
                      setActiveDropdown((prev) => (prev === key ? null : prev));
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`pl-${key}`}
                    data-active={active}
                    onClick={(e) => {
                      const fromHover = e.detail > 0 && hovered.current === key;
                      hovered.current = null;
                      setActiveDropdown(expanded && !fromHover ? null : key);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowDown') {
                        e.preventDefault();
                        setActiveDropdown(key);
                        const group = e.currentTarget.parentElement;
                        requestAnimationFrame(() =>
                          group?.querySelector('a')?.focus(),
                        );
                      }
                    }}
                  >
                    {nav[key]}
                    <ChevronDown size={15} aria-hidden="true" />
                  </button>
                  <div
                    hidden={!expanded}
                    id={`pl-${key}`}
                    className="pl-panel"
                    onClick={(e) => {
                      if ((e.target as Element).closest('a'))
                        setActiveDropdown(null);
                    }}
                  >
                    {key === 'solutions' && (
                      <div className="pl-choices">
                        {[
                          [
                            'find-training',
                            isRtl ? 'أبحث عن تدريب' : 'Find training',
                            nav.enterprise_opt_desc,
                          ],
                          [
                            'for-providers',
                            nav.for_providers,
                            nav.provider_opt_desc,
                          ],
                        ].map(([path, label, desc], i) => (
                          <Link
                            key={path}
                            href={`/${lang}/${path}`}
                            prefetch={false}
                            aria-current={current(path)}
                          >
                            <Motif radial={i === 1} />
                            <ArrowUpRight size={25} aria-hidden="true" />
                            <strong>{label}</strong>
                            <span>{desc}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                    {key === 'about' && (
                      <div className="pl-list">
                        {[
                          {
                            path: 'who-we-are',
                            Icon: Users,
                            title: nav.who_we_are,
                            desc: nav.who_we_are_desc,
                          },
                          {
                            path: 'contact',
                            Icon: Mail,
                            title: nav.contact,
                            desc: nav.contact_desc,
                          },
                          {
                            path: 'faq',
                            Icon: HelpCircle,
                            title: nav.faq,
                            desc: nav.faq_desc,
                          },
                        ].map(({ path, Icon, title, desc }) => (
                          <Link
                            key={path}
                            href={`/${lang}/${path}`}
                            prefetch={false}
                            aria-current={current(path)}
                          >
                            <Icon size={21} aria-hidden="true" />
                            <span>
                              {title}
                              <small>{desc}</small>
                            </span>
                            <ArrowUpRight size={20} aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    )}
                    {key === 'resources' && (
                      <div className="pl-library">
                        <div className="pl-list">
                          {[
                            {
                              path: 'resources',
                              Icon: Folder,
                              title: isRtl ? 'كل الموارد' : 'All resources',
                            },
                            {
                              path: 'resources/blog',
                              Icon: BookOpen,
                              title: nav.blog,
                            },
                            {
                              path: 'resources/events',
                              Icon: Calendar,
                              title: nav.events,
                            },
                            {
                              path: 'resources/downloads',
                              Icon: Download,
                              title: nav.downloads,
                            },
                            {
                              path: 'resources/podcasts',
                              Icon: Headphones,
                              title: nav.podcasts,
                            },
                          ].map(({ path, Icon, title }) => (
                            <Link
                              key={path}
                              href={`/${lang}/${path}`}
                              prefetch={false}
                              aria-current={current(path)}
                            >
                              <Icon size={19} aria-hidden="true" />
                              <span>{title}</span>
                              <ArrowUpRight size={18} aria-hidden="true" />
                            </Link>
                          ))}
                        </div>
                        {card.enabled && (
                          <Link
                            className="pl-report"
                            href={card.link || `/${lang}/resources/events`}
                            prefetch={false}
                            target={isExternal ? '_blank' : undefined}
                            rel={isExternal ? 'noopener noreferrer' : undefined}
                          >
                            <Image
                              src={card.image || '/images/brand/og-main.png'}
                              width={300}
                              height={112}
                              alt=""
                            />
                            <div>
                              {card.badge && <small>{card.badge}</small>}
                              <strong>{card.title}</strong>
                              {card.description && <p>{card.description}</p>}
                              <span>
                                {card.linkText ||
                                  (isRtl ? 'التفاصيل' : 'Learn more')}{' '}
                                <ArrowUpRight size={17} aria-hidden="true" />
                              </span>
                            </div>
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center gap-1.5 xs:gap-2 sm:gap-2.5 shrink-0">
            <Link
              href={switchHref}
              prefetch={false}
              className="pl-switch"
              lang={isRtl ? 'en' : 'ar'}
            >
              <Globe size={17} aria-hidden="true" />
              {isRtl ? 'English' : 'العربية'}
            </Link>
            <Link
              href={destination}
              prefetch={false}
              className="pl-action hidden sm:inline-flex"
              onClick={() =>
                trackPontLookEvent({
                  action: 'cta_clicked',
                  locale: lang,
                  cta_label: action,
                  destination,
                  source_section: 'navbar',
                })
              }
            >
              {action}
              <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
            <div className="pl-controls lg:hidden">
              <Link
                href={switchHref}
                prefetch={false}
                className="pl-language"
                lang={isRtl ? 'en' : 'ar'}
                aria-label={isRtl ? 'Switch to English' : 'التحويل إلى العربية'}
              >
                <Globe size={16} />
                {isRtl ? 'EN' : 'عربي'}
              </Link>
              <button
                type="button"
                className="pl-menu-toggle"
                onClick={() => setOpen(true)}
                aria-expanded={open}
                aria-haspopup="dialog"
                aria-label={isRtl ? 'فتح القائمة' : 'Open navigation menu'}
              >
                {isRtl ? 'القائمة' : 'Menu'}
                <svg
                  width="18"
                  height="14"
                  viewBox="0 0 18 14"
                  aria-hidden="true"
                >
                  <path
                    d="M1 4H17M1 10H17"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Dynamically Loaded Mobile Drawer (Lazy Loaded Only When User Taps Hamburger) */}
      {open && (
        <NavbarMobileDrawer
          setOpen={setOpen}
          pathname={pathname}
          lang={lang}
          nav={nav}
          isForProviders={isForProviders}
          switchHref={switchHref}
          resourcesCard={resourcesCard}
        />
      )}

      {commandOpen && (
        <CommandMenu
          open={commandOpen}
          onOpenChange={setCommandOpen}
          lang={lang}
        />
      )}
    </>
  );
}

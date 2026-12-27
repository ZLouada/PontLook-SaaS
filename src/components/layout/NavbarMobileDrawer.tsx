'use client';

import { useEffect, useRef } from 'react';
import Motif from './NavMotif';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Globe, X } from '@/components/icons';
import { isArabicLocale, type Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries/en';
import { trackPontLookEvent } from '@/lib/analytics';
import type { NavbarResourcesCardData } from './Navbar';

interface Props {
  setOpen: (open: boolean) => void;
  lang: Locale;
  nav: Dictionary['nav'];
  pathname: string;
  isForProviders: boolean;
  switchHref: string;
  resourcesCard?: NavbarResourcesCardData | null;
}

export default function NavbarMobileDrawer({
  setOpen,
  lang,
  nav,
  pathname,
  isForProviders,
  switchHref,
  resourcesCard,
}: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const ar = isArabicLocale(lang);
  const close = () => setOpen(false);
  const destination = isForProviders
    ? `/${lang}/for-providers/apply`
    : `/${lang}/contact`;
  const action = isForProviders
    ? ar
      ? 'قدّم طلب الانضمام'
      : 'Apply as a provider'
    : nav.lets_talk;
  const current = (path: string) =>
    pathname === `/${lang}/${path}` ? ('page' as const) : undefined;
  const external = resourcesCard?.link?.startsWith('http');
  useEffect(() => {
    const el = dialog.current!;
    const trigger = document.activeElement;
    el.showModal();
    closeButton.current?.focus({ preventScroll: true });
    return () => {
      el.close();
      if (trigger instanceof HTMLElement)
        trigger.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className="pl-drawer"
      aria-label={ar ? 'قائمة التنقل' : 'Navigation menu'}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="pl-top">
        <Link
          href={`/${lang}`}
          onClick={close}
          className="pl-brand"
          aria-label={nav.home}
        >
          <Image
            src="/images/brand/pontlook-icon-orange.png"
            width={30}
            height={30}
            alt=""
          />
          PontLook
        </Link>
        <Link
          href={switchHref}
          prefetch={false}
          onClick={close}
          className="pl-language"
          lang={ar ? 'en' : 'ar'}
        >
          <Globe size={16} />
          {ar ? 'EN' : 'عربي'}
        </Link>
        <button
          ref={closeButton}
          type="button"
          onClick={close}
          aria-label={ar ? 'إغلاق القائمة' : 'Close menu'}
        >
          <X size={20} />
        </button>
      </div>
      <nav
        className="pl-links"
        aria-label={ar ? 'التنقل الرئيسي' : 'Main navigation'}
      >
        <h2>{nav.solutions}</h2>
        <div className="pl-paths">
          {[
            ['find-training', ar ? 'أبحث عن تدريب' : 'Find training'],
            ['for-providers', nav.for_providers],
          ].map(([path, label], i) => (
            <Link
              key={path}
              href={`/${lang}/${path}`}
              prefetch={false}
              onClick={close}
              aria-current={current(path)}
            >
              <Motif radial={i === 1} />
              <ArrowUpRight size={19} />
              <span>{label}</span>
            </Link>
          ))}
        </div>
        <h2>{nav.about}</h2>
        {[
          ['who-we-are', nav.who_we_are],
          ['contact', nav.contact],
          ['faq', nav.faq],
        ].map(([path, label]) => (
          <Link
            key={path}
            href={`/${lang}/${path}`}
            prefetch={false}
            onClick={close}
            aria-current={current(path)}
          >
            {label}
            <ArrowUpRight size={20} />
          </Link>
        ))}
        <details open={pathname.includes('/resources')}>
          <summary>
            {nav.resources}
            <span aria-hidden="true" />
          </summary>
          {[
            ['resources', ar ? 'كل الموارد' : 'All resources'],
            ['resources/blog', nav.blog],
            ['resources/podcasts', nav.podcasts],
            ['resources/downloads', nav.downloads],
            ['resources/events', nav.events],
          ].map(([path, label]) => (
            <Link
              key={path}
              href={`/${lang}/${path}`}
              prefetch={false}
              onClick={close}
              aria-current={current(path)}
            >
              {label}
              <ArrowUpRight size={17} />
            </Link>
          ))}
          {resourcesCard && resourcesCard.enabled !== false && (
            <Link
              href={resourcesCard.link || `/${lang}/resources/events`}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              prefetch={false}
              onClick={close}
              className="pl-feature"
            >
              <Image
                src={resourcesCard.image || '/images/brand/og-main.png'}
                width={72}
                height={56}
                alt=""
              />
              <span>
                {resourcesCard.badge && <small>{resourcesCard.badge}</small>}
                {resourcesCard.title || resourcesCard.linkText || nav.events}
              </span>
              <ArrowUpRight size={17} />
            </Link>
          )}
        </details>
      </nav>
      <div className="pl-bottom">
        <Link
          href={destination}
          prefetch={false}
          onClick={() => {
            close();
            trackPontLookEvent({
              action: 'cta_clicked',
              locale: lang,
              cta_label: action,
              destination,
              source_section: 'navbar',
            });
          }}
        >
          {action}
          <ArrowUpRight size={22} />
        </Link>
      </div>
    </dialog>
  );
}

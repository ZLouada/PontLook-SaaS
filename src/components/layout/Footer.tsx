import Image from 'next/image';
import Link from 'next/link';
import HomeIsland from '@/components/home/HomeIsland';
import FooterCtaCard from './FooterCtaCard';
import s from './Footer.module.css';
import { getDictionary, Locale } from '@/i18n';
import { isArabicLocale } from '@/i18n/config';
import { getMarketContent } from '@/i18n/markets';

function Profiles() {
  return (
    <svg className={s.profiles} viewBox="0 0 391 557" preserveAspectRatio="none" aria-hidden="true">
      {Array.from({ length: 36 }, (_, i) => (
        <path
          key={i}
          transform={`translate(${-11.25 * i} ${1.55 * i})`}
          d="M-220 -34 H28 C223 -34 311 17 329 141 C334 175 312 182 327 205 L383 279 Q402 303 369 308 L348 312 Q322 316 342 336 Q356 353 331 359 L302 365 Q353 366 332 390 Q307 411 318 435 Q328 471 292 469 L235 469 Q150 463 171 566"
        />
      ))}
    </svg>
  );
}

export default async function Footer({ lang = 'en' }: { lang?: Locale }) {
  const { nav, footer, final_cta: cta } = await getDictionary(lang);
  const { contact, footerLocation } = getMarketContent(lang);
  const isAr = isArabicLocale(lang);
  const year = new Date().getFullYear();
  const groups = [
    {
      title: nav.solutions,
      links: [
        ['find-training', nav.find_training],
        ['for-providers', nav.for_providers],
      ],
    },
    {
      title: footer.platform,
      links: [
        ['who-we-are', nav.who_we_are],
        ['resources', nav.resources],
        ['faq', nav.faq],
        ['contact', nav.contact],
      ],
    },
    {
      title: isAr ? 'الشؤون القانونية' : 'Legal',
      links: [
        ['privacy-policy', footer.privacy_policy],
        ['terms-of-service', footer.terms_of_service],
      ],
    },
  ];

  return (
    <footer data-nav-dark="true" className={s.footer}>
      <section id="conversation" className={s.hero} aria-labelledby="conversation-title">
        <Profiles />
        <Profiles />
        <div className={s.intro}>
          <svg className={s.bubble} viewBox="0 0 48 44" aria-hidden="true">
            <path fill="currentColor" d="M24 2C-2 2 -8 26 12 34L9 42L21 36C56 36 57 2 24 2Z" />
            {[15, 24, 33].map(x => <circle key={x} cx={x} cy="19" r="2.6" fill="#ff772e" />)}
          </svg>
          <h2 id="conversation-title">
            {cta.card_title} <em>{cta.card_accent}</em>
          </h2>
          <p className={s.hook}>{cta.card_subtitle}</p>

          <HomeIsland name="FooterCtaCard">
            <FooterCtaCard lang={lang} btnCall={cta.btn_call} />
          </HomeIsland>
        </div>
      </section>

      <div className={s.wrap}>
        <div className={s.directory}>
          <div className={s.details}>
            <h3>{footer.get_in_touch}</h3>
            <p>{footer.about}</p>
            <div className={s.social}>
              {contact.email && (
                <a dir="ltr" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              )}
              {contact.linkedin && (
                <a dir="ltr" href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </div>
          {groups.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h3>{title}</h3>
              {links.map(([path, label]) => (
                <Link key={path} href={`/${lang}/${path}`}>
                  {label}
                </Link>
              ))}
            </nav>
          ))}
        </div>

        <div className={s.meta}>
          <span>{footerLocation}</span>
          <a href="#top">
            {isAr ? 'العودة للأعلى' : 'Back to top'}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 20V4m-7 7 7-7 7 7" />
            </svg>
          </a>
        </div>
        <Link href={`/${lang}`} className={s.brand} aria-label={nav.home} dir="ltr">
          <Image
            src="/images/brand/pontlook-icon-orange.png"
            alt=""
            width={108}
            height={104}
            unoptimized
          />
          <svg data-brand-wordmark viewBox="0 0 1000 176" aria-hidden="true">
            <defs>
              <linearGradient id="wordmark-metal" x2="0" y2="1">
                <stop stopColor="#fffaf2" />
                <stop offset=".48" stopColor="#c1bbb2" />
                <stop offset="1" stopColor="#554e4b" />
              </linearGradient>
              <radialGradient
                id="wordmark-light"
                gradientUnits="userSpaceOnUse"
                cx="0"
                cy="0"
                r="220"
              >
                <stop stopColor="#fffbed" />
                <stop offset=".34" stopColor="#ff8a3b" />
                <stop offset="1" stopColor="#fa5000" stopOpacity="0" />
              </radialGradient>
            </defs>
            <text id="pontlook-word" x="0" y="159" textLength="992" lengthAdjust="spacingAndGlyphs">
              PontLook
            </text>
            <use href="#pontlook-word" className={s.shine} />
          </svg>
        </Link>
        <div className={s.bottom}>
          <p>
            {isAr
              ? `© ${year} PontLook، تعمل تحت Firstnestcare, LLC. جميع الحقوق محفوظة.`
              : `© ${year} PontLook, operating under Firstnestcare, LLC. All rights reserved.`}
          </p>
          <address dir="ltr">{footer.location}</address>
        </div>
      </div>
    </footer>
  );
}

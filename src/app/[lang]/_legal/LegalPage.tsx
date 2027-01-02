import Link from 'next/link';
import { isArabicLocale, type Locale } from '@/i18n/config';
import { getSeoCopy } from '@/lib/seo/pages';
import faq from '../faq/Faq.module.css';
import s from './LegalPage.module.css';

type Section = {
  title: string;
  arabicTitle?: string;
  paragraphs?: React.ReactNode[];
  bullets?: string[];
  after?: string;
  subsections?: Section[];
};

type LegalProps = {
  lang: Locale;
  page: 'privacy-policy' | 'terms-of-service';
  sections: Section[];
};

function Illustration({ privacy }: { privacy: boolean }) {
  const shape = privacy
    ? 'M120 5 227 46V110Q227 194 120 248Q13 194 13 110V46Z'
    : 'M42 5H151L215 69V219Q215 242 192 242H42Q19 242 19 219V28Q19 5 42 5Z';
  return (
    <svg className={faq.art} viewBox="0 0 390 300" aria-hidden="true">
      <g transform="translate(125 12) rotate(10 120 120)">
        {Array.from({ length: 14 }, (_, i) => (
          <path
            key={i}
            d={shape}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            transform={`translate(${-7 * (i + 1)} ${2.6 * (i + 1)})`}
          />
        ))}
        <path d={shape} fill="currentColor" />
        {privacy ? (
          <g fill="#10100f">
            <path
              d="M90 114V92a30 30 0 0 1 60 0v22"
              stroke="#10100f"
              strokeWidth="15"
              fill="none"
            />
            <rect x="70" y="105" width="100" height="72" rx="12" />
            <circle cx="120" cy="136" r="10" fill="currentColor" />
            <path d="M120 136v20" stroke="currentColor" strokeWidth="10" />
          </g>
        ) : (
          <g fill="#10100f">
            <path d="M151 14V70H207Z" />
            <path
              d="M58 101h116M58 133h116M58 165h64"
              stroke="#10100f"
              strokeWidth="13"
              strokeLinecap="round"
            />
          </g>
        )}
      </g>
    </svg>
  );
}

function SectionText({ section }: { section: Section }) {
  return (
    <>
      {section.paragraphs?.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
      {section.subsections?.map((sub) => (
        <div key={sub.title}>
          <h3>{sub.title}</h3>
          <SectionText section={sub} />
        </div>
      ))}
      {section.bullets && (
        <ul>
          {section.bullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      {section.after && <p>{section.after}</p>}
    </>
  );
}

export default function LegalPage({ lang, page, sections }: LegalProps) {
  const isAr = isArabicLocale(lang);
  const privacy = page === 'privacy-policy';
  const words = getSeoCopy(page, lang).h1.split(' ');
  const accent = words.pop();
  const titles = sections.map(({ title, arabicTitle }) =>
    isAr && arabicTitle ? arabicTitle : title.replace(/^\d+\.\s*/, ''),
  );
  const contents = (
    <>
      {titles.map((title, i) => (
        <a key={title} href={`#section-${i + 1}`}>
          <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          {title}
        </a>
      ))}
    </>
  );
  const label = isAr ? 'محتويات الصفحة' : 'On this page';

  return (
    <>
      <header className={faq.hero} data-nav-theme="dark">
        <div className={faq.wrap}>
          <div>
            <p className={faq.label}>{isAr ? 'المعلومات القانونية' : 'Legal & compliance'}</p>
            <h1>
              {words.join(' ')} <em>{accent}</em>
            </h1>
            <p className={s.dates}>
              <span>
                {isAr ? 'تاريخ السريان: 5 ديسمبر 2026' : 'Effective Date: December 5, 2026'}
              </span>
              <span>{isAr ? 'آخر تحديث: 5 ديسمبر 2026' : 'Last Updated: December 5, 2026'}</span>
            </p>
          </div>
          <Illustration privacy={privacy} />
        </div>
      </header>
      <div className={faq.body} data-nav-theme="light">
        <div className={faq.wrap}>
          <nav aria-label={label} className={s.index}>
            <h2 className={faq.label}>{label}</h2>
            <div className={s.list}>{contents}</div>
            <details>
              <summary>{label}</summary>
              {contents}
            </details>
          </nav>
          <article className={s.article}>
            {sections.map((section, i) => (
              <section
                key={section.title}
                className={faq.group}
                id={`section-${i + 1}`}
                tabIndex={-1}
              >
                <h2>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {titles[i]}
                </h2>
                <div className={s.copy} lang="en" dir="ltr">
                  <SectionText section={section} />
                </div>
              </section>
            ))}
            <div className={s.card} lang="en" dir="ltr">
              {privacy ? (
                <>
                  <p>
                    <strong>Company Name:</strong> Firstnestcare, LLC
                  </p>
                  <p>
                    <strong>Website:</strong> <Link href={`/${lang}`}>pontlook.com</Link>
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <strong>Website Name:</strong> Pontlook
                  </p>
                  <p>
                    <strong>Website URL:</strong> <a href="https://pontlook.com">pontlook.com</a>
                  </p>
                  <p>
                    <strong>Legal Company Name:</strong> Firstnestcare, LLC
                  </p>
                </>
              )}
              <p>
                <strong>Email:</strong>{' '}
                <a href="mailto:contact@pontlook.com">contact@pontlook.com</a>
              </p>
              <p>
                <strong>{privacy ? 'Business Registration:' : 'Company Registration:'}</strong>{' '}
                Delaware, United States
              </p>
              <p>
                <strong>Delaware File Number:</strong> 10259557
              </p>
              <p>
                <strong>Registered Business Address:</strong> 131 Continental Dr, Suite 305, Newark,
                Delaware 19713
              </p>
            </div>
            <p className={s.rights} lang="en" dir="ltr">
              © {new Date().getFullYear()} Firstnestcare, LLC. All rights reserved.
            </p>
          </article>
        </div>
      </div>
    </>
  );
}

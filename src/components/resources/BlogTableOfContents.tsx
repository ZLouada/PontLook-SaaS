'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ChevronDown, Menu } from '@/components/icons';
import type { ArticleHeading } from './RichText';
import s from './BlogTableOfContents.module.css';

interface BlogTableOfContentsProps {
  headings: ArticleHeading[];
  isAr?: boolean;
}

export function BlogTableOfContents({ headings, isAr = false }: BlogTableOfContentsProps) {
  const [active, setActive] = useState('');
  const [progress, setProgress] = useState(0);
  const [scale, setScale] = useState(0);
  const bar = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  const label = isAr ? 'المحتويات' : 'Contents';

  useEffect(() => {
    const text = document.getElementById('article-text');
    if (!text) return;
    const sections = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => !!el);
    let raf = 0;
    const measure = () => {
      raf = 0;
      const bounds = text.getBoundingClientRect();
      const top = bar.current?.getBoundingClientRect().bottom ?? 135;
      const start = Math.min(top + 30, 170);
      bar.current?.toggleAttribute('data-pinned', bounds.top < 130);
      const distance = Math.max(1, bounds.height - window.innerHeight + start);
      setProgress(Math.round(100 * Math.min(1, Math.max(0, (start - bounds.top) / distance))));
      let id = '';
      for (const el of sections) {
        if (el.getBoundingClientRect().top > start + 20) break;
        id = el.id;
      }
      setActive(id);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(text);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    measure();
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [headings]);

  useEffect(() => {
    const el = menu.current;
    if (!el) return;
    const outside = (e: Event) => {
      if (!el.contains(e.target as Node)) el.open = false;
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && el.open) {
        el.open = false;
        el.querySelector('summary')?.focus();
      }
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', escape);
    };
  }, []);

  const resize = (delta: number) => {
    const size = scale + delta;
    setScale(size);
    const text = document.getElementById('article-text');
    if (!text) return;
    // Keep the first visible block in place as the text reflows above it.
    const y = (bar.current?.getBoundingClientRect().bottom ?? 135) + 12;
    const anchor = Array.from(text.querySelectorAll('p,h2,h3,li,blockquote')).find(
      (el) => el.getBoundingClientRect().bottom > y,
    );
    const before = anchor?.getBoundingClientRect().top;
    text.style.setProperty('--adjust', size * 0.125 + 'rem');
    if (anchor && before !== undefined && text.getBoundingClientRect().top < y) {
      window.scrollBy({ top: anchor.getBoundingClientRect().top - before, behavior: 'instant' });
    }
  };

  return (
    <nav ref={bar} className={s.bar} aria-label={isAr ? 'أدوات القراءة' : 'Reading controls'}>
      {headings.length > 0 && (
        <details
          ref={menu}
          onToggle={(event) => {
            const el = event.currentTarget;
            if (el.open) {
              const list = el.querySelector('ul');
              const link = el.querySelector<HTMLElement>('[aria-current]');
              if (list) list.scrollTop = link ? link.offsetTop - list.clientHeight / 3 : 0;
            }
          }}
        >
          <summary>
            <Menu size={18} aria-hidden />
            {label}
            <ChevronDown size={15} aria-hidden />
          </summary>
          <ul>
            <li>
              <a
                href="#article-text"
                onClick={() => {
                  if (menu.current) menu.current.open = false;
                }}
                aria-current={!active ? 'location' : undefined}
              >
                {isAr ? 'مقدمة' : 'Introduction'}
              </a>
            </li>
            {headings.map((h) => (
              <li key={h.id}>
                <a
                  href={'#' + h.id}
                  dir="auto"
                  aria-current={active === h.id ? 'location' : undefined}
                  className={h.level > 2 ? s.sub : undefined}
                  onClick={() => {
                    if (menu.current) menu.current.open = false;
                  }}
                >
                  {h.text}
                </a>
              </li>
            ))}
          </ul>
        </details>
      )}
      <div className={s.progress}>
        <progress
          aria-label={isAr ? 'تقدم القراءة' : 'Reading progress'}
          max={100}
          value={progress}
        />
        <span>{progress}%</span>
      </div>
      <div className={s.font} dir="ltr">
        <button
          type="button"
          disabled={scale <= -2}
          onClick={() => resize(-1)}
          aria-label={isAr ? 'تصغير النص' : 'Decrease text size'}
        >
          A−
        </button>
        <button
          type="button"
          disabled={scale >= 3}
          onClick={() => resize(1)}
          aria-label={isAr ? 'تكبير النص' : 'Increase text size'}
        >
          A+
        </button>
      </div>
      <a className={s.top} href="#article-top" aria-label={isAr ? 'أعلى المقال' : 'Back to top'}>
        <ArrowDown size={18} aria-hidden />
      </a>
    </nav>
  );
}

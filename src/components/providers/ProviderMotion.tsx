'use client';
import { useEffect, useRef, type ReactNode } from 'react';
import styles from './ProvidersPage.module.css';

export default function ProviderMotion({ children, isAr }: { children: ReactNode; isAr: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const page = root.current;
    if (!page || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          target.setAttribute('data-reveal', 'shown');
          observer.unobserve(target);
        });
      },
      { rootMargin: '0px 0px -6% 0px' }
    );
    page.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={root} className={styles.page} dir={isAr ? 'rtl' : 'ltr'} data-nav-theme="light">
      {children}
    </div>
  );
}

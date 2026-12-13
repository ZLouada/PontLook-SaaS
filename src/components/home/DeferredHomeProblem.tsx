'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Dictionary } from '@/i18n/dictionaries/en';

const HomeProblem = dynamic(() => import('./HomeProblem'), { ssr: false });

type ProblemCopy = Dictionary['problem'];

interface DeferredHomeProblemProps {
  copy: ProblemCopy;
  isAr: boolean;
  lang: string;
  fallback: ReactNode;
}

export default function DeferredHomeProblem({ copy, isAr, lang, fallback }: DeferredHomeProblemProps) {
  const [inView, setInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '600px' },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} data-nav-light="true" data-nav-theme="light">
      {inView ? <HomeProblem copy={copy} isAr={isAr} lang={lang} /> : fallback}
    </div>
  );
}

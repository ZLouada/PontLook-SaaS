'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './ProvidersPage.module.css';

interface ProviderFeeTimelineProps {
  stages: string[];
  label: string;
}

export default function ProviderFeeTimeline({ stages, label }: ProviderFeeTimelineProps) {
  const timelineRef = useRef<HTMLOListElement>(null);
  const [motion, setMotion] = useState<'waiting' | 'playing'>();

  useEffect(() => {
    const timeline = timelineRef.current;
    if (
      !timeline ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.4) return;
      setMotion('playing');
      observer.disconnect();
    }, { threshold: 0.4 });

    setMotion('waiting');
    observer.observe(timeline);
    return () => observer.disconnect();
  }, []);

  return (
    <ol ref={timelineRef} className={styles.timeline} aria-label={label} data-motion={motion}>
      {stages.map((stage) => <li key={stage}>{stage}</li>)}
    </ol>
  );
}

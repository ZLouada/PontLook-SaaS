'use client';

import { useEffect } from 'react';
import { initMixpanelClient } from '@/lib/analytics';

type MixpanelProviderProps = {
  locale: string;
};

/**
 * Zero-DOM client island that boots Mixpanel beside `<GoogleAnalytics />`
 * inside the locale layout. Re-registers locale super-properties whenever the
 * visitor switches language.
 */
export function MixpanelProvider({ locale }: MixpanelProviderProps) {
  useEffect(() => {
    initMixpanelClient(locale);
  }, [locale]);

  return null;
}

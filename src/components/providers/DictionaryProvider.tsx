'use client';

import { createContext, useContext, ReactNode } from 'react';
import type { Dictionary } from '@/i18n/dictionaries/en';

type SharedCopy = Pick<Dictionary, 'nav' | 'contact'>;

const DictionaryContext = createContext<SharedCopy | null>(null);

export function DictionaryProvider({ dictionary, children }: Readonly<{ dictionary?: SharedCopy | null, children: ReactNode }>) {
  return (
    <DictionaryContext.Provider value={dictionary ?? null}>
      {children}
    </DictionaryContext.Provider>
  );
}

export function useDictionary(): SharedCopy {
  const context = useContext(DictionaryContext);
  if (!context) {
    throw new Error('useDictionary must be used within a DictionaryProvider');
  }
  return context;
}

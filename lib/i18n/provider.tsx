'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { en, so, type Dict } from '@/lib/i18n/dictionary';
import { KEYS, readJSON, writeJSON } from '@/lib/storage';
import type { Lang } from '@/lib/types';

interface I18nContextValue {
  lang: Lang;
  t: Dict;
  /** Luqadda la doortay (localStorage) — diyaar ma tahay? */
  ready: boolean;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

const DICTIONARIES: Record<Lang, Dict> = { so, en };

export function I18nProvider({ children }: { children: React.ReactNode }) {
  // Server & first client render: Somali (default) — hydration mismatch ma jiro.
  const [lang, setLangState] = useState<Lang>('so');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = readJSON<Lang | null>(KEYS.lang, null);
    if (stored === 'so' || stored === 'en') setLangState(stored);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = lang;
    writeJSON(KEYS.lang, lang);
  }, [lang, ready]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);
  const toggleLang = useCallback(
    () => setLangState((prev) => (prev === 'so' ? 'en' : 'so')),
    [],
  );

  const value = useMemo<I18nContextValue>(
    () => ({ lang, t: DICTIONARIES[lang], ready, setLang, toggleLang }),
    [lang, ready, setLang, toggleLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n waa in lagu isticmaalaa gudaha <I18nProvider>.');
  }
  return context;
}

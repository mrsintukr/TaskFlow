import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { AppLanguage } from '../types/curriculum';
import {
  LANGUAGE_OPTIONS,
  UI_STRINGS,
  UIStrings,
  loadLanguage,
  saveLanguage,
} from '../lib/i18n';

interface LanguageContextValue {
  lang: AppLanguage;
  setLang: (lang: AppLanguage) => void;
  t: UIStrings;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<AppLanguage>(() => loadLanguage());

  const setLang = (next: AppLanguage) => {
    setLangState(next);
    saveLanguage(next);
  };

  useEffect(() => {
    const meta = LANGUAGE_OPTIONS.find((o) => o.code === lang);
    if (typeof document !== 'undefined' && meta) {
      document.documentElement.lang = meta.htmlLang;
    }
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      t: UI_STRINGS[lang],
    }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}

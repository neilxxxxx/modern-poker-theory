import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { UI_COPY, type UiCopy } from './copy';
import { LOCALE_STORAGE_KEY, resolveInitialLocale, type Locale } from './locale';

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function getBrowserLanguage() {
  return typeof navigator === 'undefined' ? 'en' : navigator.language;
}

function getSavedLocale() {
  if (typeof localStorage === 'undefined') return null;

  try {
    return localStorage.getItem(LOCALE_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => resolveInitialLocale(getSavedLocale(), getBrowserLanguage()));

  const value = useMemo<LocaleContextValue>(() => ({
    locale,
    setLocale: nextLocale => {
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
        }
      } catch {
        // Ignore storage failures; the in-memory locale still updates below.
      }
      setLocaleState(nextLocale);
    },
  }), [locale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error('useLocale must be used inside LocaleProvider');
  return context;
}

export function useCopy(): UiCopy {
  const { locale } = useLocale();
  return UI_COPY[locale];
}

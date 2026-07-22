import { useMemo, useState, type ReactNode } from 'react';
import { LocaleContext, type LocaleContextValue } from './LocaleContext';
import { LOCALE_STORAGE_KEY, resolveInitialLocale, type Locale } from './locale';

function getBrowserLanguage() {
  return typeof navigator === 'undefined' ? 'en' : navigator.language;
}

function getSavedLocale() {
  try {
    return globalThis.localStorage?.getItem(LOCALE_STORAGE_KEY) ?? null;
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
        globalThis.localStorage?.setItem(LOCALE_STORAGE_KEY, nextLocale);
      } catch {
        // Ignore storage failures; the in-memory locale still updates below.
      }
      setLocaleState(nextLocale);
    },
  }), [locale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

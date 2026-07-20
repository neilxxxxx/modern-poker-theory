export const LOCALES = ['en', 'zh'] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_STORAGE_KEY = 'mpt-poker-locale';

export function isLocale(value: string | null | undefined): value is Locale {
  return value === 'en' || value === 'zh';
}

export function detectBrowserLocale(browserLanguage: string): Locale {
  return browserLanguage.toLowerCase().startsWith('zh') ? 'zh' : 'en';
}

export function resolveInitialLocale(savedLocale: string | null, browserLanguage: string): Locale {
  if (isLocale(savedLocale)) return savedLocale;
  return detectBrowserLocale(browserLanguage);
}

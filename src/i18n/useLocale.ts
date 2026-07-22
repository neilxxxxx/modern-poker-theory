import { useContext } from 'react';
import { UI_COPY, type UiCopy } from './copy';
import { LocaleContext } from './LocaleContext';

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error('useLocale must be used inside LocaleProvider');
  return context;
}

export function useCopy(): UiCopy {
  const { locale } = useLocale();
  return UI_COPY[locale];
}

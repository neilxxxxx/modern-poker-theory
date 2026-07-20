import type { Locale } from '../i18n/locale';

const LEVEL_NAMES: Record<Locale, Record<number, string>> = {
  en: {
    1: 'Fish',
    2: 'Calling Station',
    3: 'TAG Beginner',
    4: 'Range Reader',
    5: 'GTO Scholar',
    6: 'Exploit Expert',
    7: 'Poker Theorist',
  },
  zh: {
    1: '鱼（Fish）',
    2: '跟注站（Calling Station）',
    3: 'TAG 初学者',
    4: '范围读者（Range Reader）',
    5: 'GTO 学者',
    6: '剥削专家（Exploit Expert）',
    7: '扑克理论家（Poker Theorist）',
  },
};

export function getLocalizedLevelName(locale: Locale, level: number): string {
  return LEVEL_NAMES[locale][level] ?? LEVEL_NAMES.en[level] ?? LEVEL_NAMES.en[1];
}

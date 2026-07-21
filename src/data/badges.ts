import type { Locale } from '../i18n/locale';
import type { Badge } from '../types';
import { EN_BADGES } from './badges.en';
import { ZH_BADGES } from './badges.zh';

const BADGES_BY_LOCALE: Record<Locale, Badge[]> = {
  en: EN_BADGES,
  zh: ZH_BADGES,
};

export const BADGES = EN_BADGES;

export function getBadges(locale: Locale): Badge[] {
  const localizedBadges = BADGES_BY_LOCALE[locale] ?? EN_BADGES;
  if (localizedBadges === EN_BADGES) return EN_BADGES;

  const localizedById = new Map(localizedBadges.map(badge => [badge.id, badge]));
  return EN_BADGES.map(badge => localizedById.get(badge.id) ?? badge);
}

export const MODULE_BADGES: Record<string, string> = {
  module1: 'first-hand',
  module2: 'range-ranger',
  module3: 'math-wizard',
  module4: 'position-pro',
  module5: 'board-reader',
  module6: 'bet-sizer',
  module7: 'river-shark',
  module8: 'exploit-master',
  module9: 'study-master',
  module10: 'mathematician',
};

import type { Locale } from '../i18n/locale';
import type { Module } from '../types';
import { EN_MODULES } from './modules.en';
import { ZH_MODULES } from './modules.zh';

const MODULES_BY_LOCALE: Record<Locale, Module[]> = {
  en: EN_MODULES,
  zh: ZH_MODULES,
};

const MODULE_ORDER = EN_MODULES.map(m => m.id);

export const MODULES = EN_MODULES;

export function getModules(locale: Locale): Module[] {
  const localizedModules = MODULES_BY_LOCALE[locale] ?? EN_MODULES;
  if (localizedModules === EN_MODULES) return EN_MODULES;

  const localizedById = new Map(localizedModules.map(module => [module.id, module]));
  return EN_MODULES.map(module => localizedById.get(module.id) ?? module);
}

export function getModule(locale: Locale, id: string): Module | undefined;
export function getModule(id: string): Module | undefined;
export function getModule(localeOrId: Locale | string, id?: string): Module | undefined {
  const requestedId = id ?? localeOrId;
  const locale = id === undefined ? 'en' : localeOrId as Locale;
  const localized = getModules(locale).find(m => m.id === requestedId);
  return localized ?? EN_MODULES.find(m => m.id === requestedId);
}

export function isModuleUnlocked(moduleId: string, passedModules: string[]): boolean {
  const index = MODULE_ORDER.indexOf(moduleId);
  if (index <= 0) return true;
  return passedModules.includes(MODULE_ORDER[index - 1]);
}

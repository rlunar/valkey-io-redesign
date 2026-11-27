// t(locale) returns a lookup: t('home.h1a'), t('gs.lead', { minutes: 27 }).
// Missing keys fall back to English (the dictionaries are typed, so a missing
// key is also a type error).
import { en, type Dictionary, type MessageKey } from './en';
import { es } from './es';
import { zhCn } from './zh-cn';
import { ptBr } from './pt-br';
import { de } from './de';
import type { Locale } from './locales';

export * from './locales';
export type { MessageKey };

export const dictionaries: Record<Locale, Dictionary> = { en, es, 'zh-cn': zhCn, 'pt-br': ptBr, de };

export function useT(locale: Locale) {
  const dict = dictionaries[locale] ?? en;
  return (key: MessageKey, vars: Record<string, string | number> = {}) =>
    (dict[key] ?? en[key]).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}

/** Dictionary key for each primary navigation link (src/data/site.ts). */
export const navKey: Record<string, MessageKey> = {
  '/get-started/': 'nav.getStarted',
  '/tutorials/': 'nav.tutorials',
  '/commands/': 'nav.commands',
  '/topics/': 'nav.topics',
  '/clients/': 'nav.clients',
  '/blog/': 'nav.blog',
  '/community/': 'nav.community',
  '/download/': 'nav.download',
};

// Multi-language mock. English is the default and has no URL prefix; the
// other languages live under /<code>/. Only the pages in TRANSLATED exist in
// every language; everything else (docs, commands, blog, ...) is English-only,
// and links from a translated page to it go to the English URL.
// Pure helpers (no Astro imports) so scripts/i18n.test.ts can run them.

export const locales = [
  { code: 'en', label: 'English', htmlLang: 'en', hreflang: 'en' },
  { code: 'es', label: 'Español', htmlLang: 'es', hreflang: 'es' },
  { code: 'zh-cn', label: '简体中文', htmlLang: 'zh-CN', hreflang: 'zh-Hans' },
  { code: 'pt-br', label: 'Português (Brasil)', htmlLang: 'pt-BR', hreflang: 'pt-BR' },
  { code: 'de', label: 'Deutsch', htmlLang: 'de', hreflang: 'de' },
] as const;

export type Locale = (typeof locales)[number]['code'];
export const defaultLocale: Locale = 'en';
export const otherLocales = locales.filter((l) => l.code !== defaultLocale).map((l) => l.code) as Exclude<Locale, 'en'>[];
export const localeInfo = (code: Locale) => locales.find((l) => l.code === code)!;
export const isLocale = (s: string): s is Locale => locales.some((l) => l.code === s);

/** English paths that have a page in every language. */
export const TRANSLATED = ['/', '/get-started/'] as const;
export const isTranslated = (path: string) => (TRANSLATED as readonly string[]).includes(path);

/** Split "/es/get-started/" into { locale: 'es', path: '/get-started/' }. */
export function splitPath(pathname: string): { locale: Locale; path: string } {
  const p = pathname.endsWith('/') || /\.[a-z0-9]+$/i.test(pathname) ? pathname : `${pathname}/`;
  const [, first, ...rest] = p.split('/');
  if (first && isLocale(first) && first !== defaultLocale) return { locale: first, path: `/${rest.join('/')}` };
  return { locale: defaultLocale, path: p };
}

/** URL of `path` (an English path) in `locale`, or the English URL when the page is not translated. */
export function localizePath(path: string, locale: Locale): string {
  const [base, hash = ''] = path.split('#');
  if (locale === defaultLocale || !isTranslated(base)) return path;
  return `/${locale}${base}${hash ? `#${hash}` : ''}`;
}

/**
 * Where the language picker sends you from `path` (English path): the
 * translated page when there is one, else that language's home page with
 * ?from=<path> so it can say the page is English-only.
 */
export function switchTarget(path: string, locale: Locale): string {
  if (locale === defaultLocale) return path;
  if (isTranslated(path)) return `/${locale}${path}`;
  return `/${locale}/?from=${encodeURIComponent(path)}`;
}

/** hreflang alternates for a translated page; empty for English-only pages. */
export function alternates(path: string): { hreflang: string; href: string }[] {
  if (!isTranslated(path)) return [];
  return [
    ...locales.map((l) => ({ hreflang: l.hreflang, href: localizePath(path, l.code) })),
    { hreflang: 'x-default', href: path },
  ];
}

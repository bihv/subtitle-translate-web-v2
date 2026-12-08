import en from './en';
import vi from './vi';

export type Locale = 'en' | 'vi';

export type Translations = typeof en;

export const locales: Record<Locale, Translations> = {
  en,
  vi,
};

export const localeNames: Record<Locale, string> = {
  en: 'English',
  vi: 'Tiếng Việt',
};

/**
 * Interpolate `{param}` placeholders inside a translation string.
 */
export function translateWithParams(
  str: string,
  params: Record<string, string | number> = {}
): string {
  return str.replace(/{([^}]+)}/g, (_, key) => {
    const replacement = params[key];
    return replacement !== undefined ? String(replacement) : `{${key}}`;
  });
}

/**
 * Resolve a dot-separated key path (e.g. "common.save") from a locale dictionary.
 */
export function getNestedValue(obj: unknown, path: string): string | undefined {
  const result = path.split('.').reduce<unknown>((prev, curr) => {
    if (prev && typeof prev === 'object' && curr in prev) {
      return (prev as Record<string, unknown>)[curr];
    }
    return undefined;
  }, obj);

  return typeof result === 'string' ? result : undefined;
}

export type { Translations as I18nStrings };
export default locales;

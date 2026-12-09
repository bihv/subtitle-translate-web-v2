"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useCallback,
  useMemo,
  useSyncExternalStore,
  ReactNode,
} from 'react';
import {
  Locale,
  Translations,
  locales,
  translateWithParams,
  getNestedValue,
} from './index';

const LOCALE_STORAGE_KEY = 'subtitle_translator_locale';
const DEFAULT_LOCALE: Locale = 'en';

function isValidLocale(value: string | null): value is Locale {
  return value !== null && Object.prototype.hasOwnProperty.call(locales, value);
}

const localeListeners = new Set<() => void>();
let memoryLocale: Locale | null = null;

function notifyLocaleListeners() {
  localeListeners.forEach((listener) => listener());
}

function subscribeLocale(listener: () => void) {
  localeListeners.add(listener);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === LOCALE_STORAGE_KEY || event.key === null) {
      memoryLocale = isValidLocale(event.newValue) ? event.newValue : null;
      notifyLocaleListeners();
    }
  };

  window.addEventListener('storage', handleStorage);
  return () => {
    localeListeners.delete(listener);
    window.removeEventListener('storage', handleStorage);
  };
}

function readStoredLocale(fallback: Locale): Locale {
  try {
    const savedLocale = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isValidLocale(savedLocale)) {
      return savedLocale;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return memoryLocale ?? fallback;
}

interface I18nContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
  translations: Translations;
  formatParams: (text: string, params?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

interface I18nProviderProps {
  children: ReactNode;
  defaultLocale?: Locale;
  routeLocale?: Locale;
}

export function I18nProvider({
  children,
  defaultLocale = DEFAULT_LOCALE,
  routeLocale,
}: I18nProviderProps) {
  const effectiveDefault = routeLocale ?? defaultLocale;

  const getLocaleSnapshot = useCallback(() => {
    if (routeLocale === 'vi') {
      return 'vi';
    }
    return readStoredLocale(effectiveDefault);
  }, [routeLocale, effectiveDefault]);
  const getLocaleServerSnapshot = useCallback(
    () => effectiveDefault,
    [effectiveDefault]
  );

  const locale = useSyncExternalStore(
    subscribeLocale,
    getLocaleSnapshot,
    getLocaleServerSnapshot
  );

  // Keep <html lang="..."> synchronized with the active locale.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((newLocale: Locale) => {
    memoryLocale = newLocale;
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, newLocale);
    } catch {
      // Ignore storage access errors in restricted environments
    }
    document.documentElement.lang = newLocale;
    notifyLocaleListeners();
  }, []);

  const t = useCallback(
    (key: string, params?: Record<string, string | number>): string => {
      const value =
        getNestedValue(locales[locale], key) ??
        getNestedValue(locales[DEFAULT_LOCALE], key);

      if (value === undefined) {
        if (process.env.NODE_ENV !== 'production') {
          console.warn(`Translation key "${key}" not found for locale "${locale}"`);
        }
        return key;
      }

      return params ? translateWithParams(value, params) : value;
    },
    [locale]
  );

  const formatParams = useCallback(
    (text: string, params?: Record<string, string | number>): string => {
      if (!params) return text;
      return translateWithParams(text, params);
    },
    []
  );

  const value = useMemo<I18nContextType>(
    () => ({
      locale,
      setLocale,
      t,
      translations: locales[locale],
      formatParams,
    }),
    [locale, setLocale, t, formatParams]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}

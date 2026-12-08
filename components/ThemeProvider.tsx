'use client';

import { useCallback, useEffect, useMemo, useSyncExternalStore } from 'react';
import { Theme, ThemeContext } from '@/lib/hooks/useTheme';

interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: Theme;
}

const THEME_STORAGE_KEY = 'theme';
const DARK_MEDIA_QUERY = '(prefers-color-scheme: dark)';

function isValidTheme(value: string | null): value is Theme {
  return value === 'light' || value === 'dark' || value === 'system';
}

const themeListeners = new Set<() => void>();
let memoryTheme: Theme | null = null;

function notifyThemeListeners() {
  themeListeners.forEach((listener) => listener());
}

function subscribeTheme(listener: () => void) {
  themeListeners.add(listener);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY || event.key === null) {
      memoryTheme = isValidTheme(event.newValue) ? event.newValue : null;
      notifyThemeListeners();
    }
  };

  window.addEventListener('storage', handleStorage);
  return () => {
    themeListeners.delete(listener);
    window.removeEventListener('storage', handleStorage);
  };
}

function readStoredTheme(fallback: Theme): Theme {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (isValidTheme(savedTheme)) {
      return savedTheme;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return memoryTheme ?? fallback;
}

function subscribeSystemTheme(listener: () => void) {
  const mediaQuery = window.matchMedia(DARK_MEDIA_QUERY);
  mediaQuery.addEventListener('change', listener);
  return () => mediaQuery.removeEventListener('change', listener);
}

function getSystemThemeSnapshot(): 'light' | 'dark' {
  return window.matchMedia(DARK_MEDIA_QUERY).matches ? 'dark' : 'light';
}

function getSystemThemeServerSnapshot(): 'light' | 'dark' {
  return 'light';
}

function applyThemeClass(effectiveTheme: 'light' | 'dark') {
  const root = document.documentElement;
  root.classList.remove('light', 'dark');
  root.classList.add(effectiveTheme);
}

export function ThemeProvider({ children, defaultTheme = 'system' }: ThemeProviderProps) {
  const getThemeSnapshot = useCallback(() => readStoredTheme(defaultTheme), [defaultTheme]);
  const getThemeServerSnapshot = useCallback(() => defaultTheme, [defaultTheme]);

  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );

  const systemTheme = useSyncExternalStore(
    subscribeSystemTheme,
    getSystemThemeSnapshot,
    getSystemThemeServerSnapshot
  );

  const effectiveTheme = theme === 'system' ? systemTheme : theme;

  useEffect(() => {
    applyThemeClass(effectiveTheme);
  }, [effectiveTheme]);

  const setTheme = useCallback((nextTheme: Theme) => {
    memoryTheme = nextTheme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage access errors in restricted environments
    }
    const resolvedEffective =
      nextTheme === 'system' ? getSystemThemeSnapshot() : nextTheme;
    applyThemeClass(resolvedEffective);
    notifyThemeListeners();
  }, []);

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      systemTheme,
      effectiveTheme,
    }),
    [theme, setTheme, systemTheme, effectiveTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

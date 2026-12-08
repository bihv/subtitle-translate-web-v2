'use client';

import { useEffect } from 'react';
import { useTheme } from '@/lib/hooks/useTheme';

const THEME_CYCLE: Record<'light' | 'dark' | 'system', 'light' | 'dark' | 'system'> = {
  light: 'dark',
  dark: 'system',
  system: 'light',
};

export function useKeyboardShortcuts() {
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && !e.altKey && e.key.toLowerCase() === 't') {
        e.preventDefault();
        setTheme(THEME_CYCLE[theme]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [theme, setTheme]);
}

export function KeyboardShortcuts() {
  useKeyboardShortcuts();
  return null;
}

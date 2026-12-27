import React, { createContext, useContext, useEffect, useMemo } from 'react';

export type ThemeId = 'dark';

export interface ThemeOption {
  id: ThemeId;
  label: string;
  fullName: string;
  description: string;
  swatchBg: string;
  swatchAccent: string;
}

export const THEME_OPTIONS: readonly ThemeOption[] = [
  {
    id: 'dark',
    label: 'Dark',
    fullName: 'Precision Dark',
    description: 'Charcoal canvas with amber telemetry accents',
    swatchBg: '#222222',
    swatchAccent: '#fcb80b',
  },
] as const;

const STORAGE_KEY = 'ml-theme';

interface ThemeContextValue {
  theme: ThemeId;
  setTheme: (next: ThemeId) => void;
  options: readonly ThemeOption[];
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', 'dark');
    root.style.colorScheme = 'dark';

    const metaTheme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.content = '#222222';
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, 'dark');
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme: 'dark',
      setTheme: () => {},
      options: THEME_OPTIONS,
    }),
    [],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}

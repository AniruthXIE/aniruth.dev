'use client';

/**
 * Theme System
 * Provides theme switching functionality with 4 preset themes
 */

import { createContext, useContext, useEffect, useState, useCallback } from 'react';

// ============================================
// Types & Interfaces
// ============================================

export type Theme = 'minimal' | 'dark' | 'creative' | 'professional';

interface ThemeContextValue {
  /** Current active theme */
  theme: Theme;
  /** Set a specific theme */
  setTheme: (theme: Theme) => void;
  /** Cycle to the next theme */
  toggleTheme: () => void;
  /** All available themes */
  availableThemes: readonly Theme[];
}

// ============================================
// Constants
// ============================================

export const THEMES: readonly Theme[] = ['minimal', 'dark', 'creative', 'professional'] as const;

const DEFAULT_THEME: Theme = 'minimal';

const DEFAULT_CONTEXT: ThemeContextValue = {
  theme: DEFAULT_THEME,
  setTheme: () => {},
  toggleTheme: () => {},
  availableThemes: THEMES,
};

// ============================================
// Context
// ============================================

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

// ============================================
// Provider
// ============================================

interface ThemeProviderProps {
  children: React.ReactNode;
  /** Optional initial theme override */
  initialTheme?: Theme;
}

export function ThemeProvider({ children, initialTheme }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(DEFAULT_THEME);
  const [mounted, setMounted] = useState(false);

  // Initialize theme from localStorage or prop
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as Theme | null;

    if (savedTheme && THEMES.includes(savedTheme)) {
      setThemeState(savedTheme);
    } else if (initialTheme && THEMES.includes(initialTheme)) {
      setThemeState(initialTheme);
    }

    setMounted(true);
  }, [initialTheme]);

  // Apply theme to DOM and save to localStorage
  useEffect(() => {
    if (!mounted) return;

    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme, mounted]);

  // Memoized callbacks
  const setTheme = useCallback((newTheme: Theme) => {
    if (THEMES.includes(newTheme)) {
      setThemeState(newTheme);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((current) => {
      const currentIndex = THEMES.indexOf(current);
      const nextIndex = (currentIndex + 1) % THEMES.length;
      return THEMES[nextIndex];
    });
  }, []);

  const value: ThemeContextValue = {
    theme,
    setTheme,
    toggleTheme,
    availableThemes: THEMES,
  };

  // Avoid flash of wrong theme
  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

// ============================================
// Hook
// ============================================

/**
 * useTheme hook for accessing theme context
 * @returns ThemeContextValue
 */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  return context ?? DEFAULT_CONTEXT;
}

// ============================================
// Utility Functions
// ============================================

/**
 * Get theme display label
 */
export function getThemeLabel(theme: Theme): string {
  const labels: Record<Theme, string> = {
    minimal: 'Minimal',
    dark: 'Dark',
    creative: 'Creative',
    professional: 'Professional',
  };
  return labels[theme];
}

/**
 * Get theme emoji icon
 */
export function getThemeIcon(theme: Theme): string {
  const icons: Record<Theme, string> = {
    minimal: '✨',
    dark: '🌙',
    creative: '🎨',
    professional: '💼',
  };
  return icons[theme];
}

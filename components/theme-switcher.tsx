'use client';

/**
 * Theme Switcher Component
 * Floating button group to switch between themes
 */

import { useTheme, getThemeIcon, getThemeLabel } from '@/lib/theme-context';

export function ThemeSwitcher() {
  const { theme, setTheme, availableThemes } = useTheme();

  return (
    <div className="fixed top-4 right-4 z-50 print:hidden">
      <div className="flex gap-2 p-2 rounded-lg bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg border border-gray-200 dark:border-gray-700">
        {availableThemes.map((t) => (
          <button
            key={t}
            onClick={() => setTheme(t)}
            className={`w-10 h-10 rounded-md flex items-center justify-center text-lg transition-all ${
              theme === t
                ? 'bg-blue-500 text-white scale-110'
                : 'hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
            title={getThemeLabel(t)}
            aria-label={`Switch to ${getThemeLabel(t)} theme`}
          >
            {getThemeIcon(t)}
          </button>
        ))}
      </div>
    </div>
  );
}

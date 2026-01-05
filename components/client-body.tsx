'use client';

import { ThemeProvider } from '@/lib/theme-context';
import { ThemeSwitcher } from '@/components/theme-switcher';

export function ClientBody({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <ThemeSwitcher />
      {children}
    </ThemeProvider>
  );
}

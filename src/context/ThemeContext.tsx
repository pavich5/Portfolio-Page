import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type Theme = 'dark' | 'light';
const ThemeContext = createContext<{ theme: Theme; toggleTheme: () => void } | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Keep the first render identical to the static HTML. The head script sets the page colors before paint.
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const systemAppearance = window.matchMedia('(prefers-color-scheme: dark)');
    const syncWithSystem = () => setTheme(systemAppearance.matches ? 'dark' : 'light');

    systemAppearance.addEventListener('change', syncWithSystem);
    syncWithSystem();
    return () => systemAppearance.removeEventListener('change', syncWithSystem);
  }, []);

  useEffect(() => {
    if (!theme) return;
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#18181b' : '#ffffff');
  }, [theme]);

  return <ThemeContext.Provider value={{ theme: theme ?? 'light', toggleTheme: () => setTheme((previous) => previous === 'dark' ? 'light' : 'dark') }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}

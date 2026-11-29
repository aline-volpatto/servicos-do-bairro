import { useCallback, useEffect, useState } from 'react';

export const THEMES = { light: 'claro', dark: 'escuro' };
const STORAGE_KEY = 'tema';

function readInitialTheme() {
  const current = document.documentElement.dataset.theme;
  return current === THEMES.dark ? THEMES.dark : THEMES.light;
}

/** Tema claro/escuro. Começa pelo que o theme-init.js definiu e lembra a escolha do visitante. */
export function useTheme() {
  const [theme, setTheme] = useState(readInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === THEMES.dark ? THEMES.light : THEMES.dark;
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // navegação privada ou storage bloqueado: o tema só não fica salvo
      }
      return next;
    });
  }, []);

  return { theme, toggleTheme };
}

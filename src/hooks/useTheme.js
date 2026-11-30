import { useCallback, useSyncExternalStore } from 'react';

export const THEMES = { light: 'claro', dark: 'escuro' };
const STORAGE_KEY = 'tema';

const readDocumentTheme = () =>
  document.documentElement.dataset.theme === THEMES.dark ? THEMES.dark : THEMES.light;

// Observa o atributo data-theme do <html> (definido pelo theme-init.js e pelo botão).
function subscribe(onChange) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

/**
 * Tema claro/escuro. O theme-init.js aplica o tema antes da página aparecer.
 * No pré-render (servidor) o botão sai como "claro"; no navegador ele lê o tema real logo após hidratar.
 */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, readDocumentTheme, () => THEMES.light);

  const toggleTheme = useCallback(() => {
    const next = readDocumentTheme() === THEMES.dark ? THEMES.light : THEMES.dark;
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // navegação privada ou storage bloqueado: o tema só não fica salvo
    }
  }, []);

  return { theme, toggleTheme };
}

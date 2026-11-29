import { useEffect } from 'react';
import { SITE } from '../config.js';

export function useDocumentTitle(title) {
  useEffect(() => {
    const base = `${SITE.nomeCurto} · Produtos e Serviços`;
    document.title = title ? `${title} · ${base}` : base;
  }, [title]);
}

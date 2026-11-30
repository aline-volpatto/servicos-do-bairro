import { useEffect } from 'react';

/** Atualiza o título da aba ao navegar dentro do site (o pré-render já entrega o título certo no HTML). */
export function useDocumentTitle(title) {
  useEffect(() => {
    if (title) document.title = title;
  }, [title]);
}

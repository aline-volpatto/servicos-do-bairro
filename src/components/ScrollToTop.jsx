import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Ao trocar de página, volta ao topo (a busca na home não dispara, pois só muda o ?q=). */
export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

import { BackLink } from '../components/Layout.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { notFoundMeta } from '../utils/seo.js';

export function NotFound({ message = 'Página não encontrada.' }) {
  useDocumentTitle(notFoundMeta().title);
  return (
    <>
      <BackLink to="/">Voltar ao início</BackLink>
      <h1 className="page-title">Ops!</h1>
      <p className="empty-state">{message}</p>
    </>
  );
}

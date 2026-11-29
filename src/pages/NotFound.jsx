import { BackLink } from '../components/Layout.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

export function NotFound({ message = 'Página não encontrada.' }) {
  useDocumentTitle('Não encontrado');
  return (
    <>
      <BackLink to="/">Voltar ao início</BackLink>
      <h1 className="page-title">Ops!</h1>
      <p className="empty-state">{message}</p>
    </>
  );
}

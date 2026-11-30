import { useParams } from 'react-router-dom';
import { categories, professionals } from '../data/index.js';
import { findByCategory } from '../utils/professionals.js';
import { BackLink } from '../components/Layout.jsx';
import { ProfessionalList } from '../components/ProfessionalCard.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { categoryMeta, notFoundMeta } from '../utils/seo.js';
import { NotFound } from './NotFound.jsx';
import { pluralize } from '../utils/text.js';

export function CategoryPage() {
  const { slug } = useParams();
  const category = categories.find((c) => c.slug === slug);
  useDocumentTitle(category ? categoryMeta(category).title : notFoundMeta().title);

  if (!category) return <NotFound message="Essa categoria não existe." />;

  const list = findByCategory(professionals, category.slug);
  return (
    <>
      <BackLink to="/">Todas as categorias</BackLink>
      <h1 className="page-title">{category.nome}</h1>
      <p className="page-subtitle">{pluralize(list.length, 'profissional', 'profissionais')}</p>
      <ProfessionalList professionals={list} />
    </>
  );
}

import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SITE } from '../config.js';
import { categories, professionals } from '../data/index.js';
import { SearchBar } from '../components/SearchBar.jsx';
import { CategoryCard } from '../components/CategoryCard.jsx';
import { ProfessionalList } from '../components/ProfessionalCard.jsx';
import { searchProfessionals, validateSearchTerm, SEARCH_MAX_LENGTH } from '../utils/search.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { pluralize } from '../utils/text.js';

export function Home() {
  useDocumentTitle('');
  const [searchParams, setSearchParams] = useSearchParams();
  const query = (searchParams.get('q') ?? '').slice(0, SEARCH_MAX_LENGTH);
  const { valid, value, error } = validateSearchTerm(query);

  const results = useMemo(() => (valid ? searchProfessionals(professionals, value) : []), [valid, value]);

  function handleChange(next) {
    // replace: evita encher o histórico do navegador a cada letra digitada
    setSearchParams(next ? { q: next } : {}, { replace: true });
  }

  return (
    <>
      <header className="hero">
        <h1 className="hero__title">
          <span className="hero__logo-wrap">
            <img className="hero__logo" src={SITE.logo} alt={SITE.bairro} width="487" height="246" />
          </span>
          <span className="hero__heading">{SITE.titulo}</span>
        </h1>
        <p className="hero__subtitle">{SITE.subtitulo}</p>
      </header>

      <SearchBar value={query} onChange={handleChange} error={error} />

      {valid ? (
        <section aria-labelledby="resultados-titulo">
          <h2 id="resultados-titulo" className="section-title">
            {pluralize(results.length, 'resultado', 'resultados')} para “{value}”
          </h2>
          {results.length > 0 ? (
            <ProfessionalList professionals={results} />
          ) : (
            <p className="empty-state">Nenhum profissional encontrado. Tente outro termo ou veja as categorias.</p>
          )}
        </section>
      ) : (
        <section aria-labelledby="categorias-titulo">
          <h2 id="categorias-titulo" className="section-title">
            Categorias
          </h2>
          {categories.length > 0 ? (
            <ul className="category-grid">
              {categories.map((c) => (
                <CategoryCard key={c.slug} category={c} />
              ))}
            </ul>
          ) : (
            <p className="empty-state">Ainda não há profissionais cadastrados.</p>
          )}
        </section>
      )}
    </>
  );
}

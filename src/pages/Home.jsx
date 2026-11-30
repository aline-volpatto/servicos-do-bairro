import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SITE } from '../config.js';
import { categories, professionals } from '../data/index.js';
import { SearchBar } from '../components/SearchBar.jsx';
import { CategoryList } from '../components/CategoryList.jsx';
import { BrandLogo } from '../components/BrandLogo.jsx';
import { ProfessionalList } from '../components/ProfessionalCard.jsx';
import { searchProfessionals, validateSearchTerm } from '../utils/search.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { homeMeta } from '../utils/seo.js';
import { pluralize } from '../utils/text.js';

export function Home() {
  useDocumentTitle(homeMeta().title);
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') ?? '';
  // O campo tem estado próprio; a URL só acompanha. Assim nenhuma letra se perde
  // quando a pessoa digita rápido (ou usa o corretor/“deslizar” do celular).
  const [query, setQuery] = useState(urlQuery);

  useEffect(() => {
    if (query === urlQuery) return;
    // replace: evita encher o histórico do navegador a cada letra digitada
    setSearchParams(query ? { q: query } : {}, { replace: true });
  }, [query, urlQuery, setSearchParams]);

  const { valid, value, error } = validateSearchTerm(query);

  const results = useMemo(() => (valid ? searchProfessionals(professionals, value) : []), [valid, value]);

  return (
    <>
      <header className="hero">
        <h1 className="hero__title">
          <BrandLogo />
          <span className="hero__heading">{SITE.titulo}</span>
        </h1>
        <p className="hero__subtitle">{SITE.subtitulo}</p>
      </header>

      <SearchBar value={query} onChange={setQuery} error={error} />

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
            <CategoryList categories={categories} />
          ) : (
            <p className="empty-state">Ainda não há profissionais cadastrados.</p>
          )}
        </section>
      )}
    </>
  );
}

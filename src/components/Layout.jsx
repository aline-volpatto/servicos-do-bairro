import { Link, Outlet, useLocation } from 'react-router-dom';
import { SITE } from '../config.js';
import { ThemeToggle } from './ThemeToggle.jsx';
import { ScrollToTop } from './ScrollToTop.jsx';
import { TreeMark } from './BrandLogo.jsx';

export function Layout() {
  const isHome = useLocation().pathname === '/';
  return (
    <>
      <ScrollToTop />
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header className="topbar">
        {!isHome && (
          <Link className="topbar__brand" to="/">
            <TreeMark size={32} />
            <span>{SITE.nomeCurto}</span>
          </Link>
        )}
        <ThemeToggle />
      </header>
      <main id="conteudo" className="container">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

function ExternalLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  );
}

function Footer() {
  const { autora } = SITE;
  const [portfolio] = autora.links;
  return (
    <footer className="footer">
      <p>
        {SITE.titulo} · {SITE.bairro}
      </p>
      <p className="footer__note">
        Contatos exclusivamente de empreendedores residentes no BR Felice e no Bosque da Mata. Combine os detalhes
        diretamente com o profissional.
      </p>
      <div className="footer__credits">
        <p>
          Desenvolvido por <ExternalLink href={portfolio.url}>{autora.nome}</ExternalLink>
        </p>
        <ul className="footer__links" aria-label={`Contatos de ${autora.nome}`}>
          {autora.links.map((link) => (
            <li key={link.url}>
              <ExternalLink href={link.url}>{link.rotulo}</ExternalLink>
            </li>
          ))}
        </ul>
        <p className="footer__copyright">
          © {new Date().getFullYear()} {autora.nome}. Os contatos listados pertencem aos respectivos profissionais.
        </p>
      </div>
    </footer>
  );
}

export function BackLink({ to = '/', children = 'Voltar' }) {
  return (
    <Link className="back-link" to={to}>
      <span aria-hidden="true">←</span> {children}
    </Link>
  );
}

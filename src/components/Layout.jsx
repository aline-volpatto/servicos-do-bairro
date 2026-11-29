import { Link, Outlet, useLocation } from 'react-router-dom';
import { SITE } from '../config.js';
import { ThemeToggle } from './ThemeToggle.jsx';
import { ScrollToTop } from './ScrollToTop.jsx';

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
            <img src="/favicon.png" alt="" width="32" height="32" />
            <span>{SITE.nomeCurto}</span>
          </Link>
        )}
        <ThemeToggle />
      </header>
      <main id="conteudo" className="container">
        <Outlet />
      </main>
      <footer className="footer">
        <p>
          {SITE.titulo} · {SITE.bairro}
        </p>
        <p className="footer__note">
          Contatos exclusivamente de empreendedores residentes no BR Felice e no Bosque da Mata. Combine os detalhes
          diretamente com o profissional.
        </p>
      </footer>
    </>
  );
}

export function BackLink({ to = '/', children = 'Voltar' }) {
  return (
    <Link className="back-link" to={to}>
      <span aria-hidden="true">←</span> {children}
    </Link>
  );
}

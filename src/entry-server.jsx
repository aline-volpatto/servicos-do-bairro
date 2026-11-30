/* eslint-disable react-refresh/only-export-components -- arquivo de build, não é componente */
// Usado só no build (scripts/prerender.mjs) para gerar o HTML de cada página.
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App.jsx';

export { categories, professionals } from './data/index.js';
export * as seo from './utils/seo.js';

export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  );
}

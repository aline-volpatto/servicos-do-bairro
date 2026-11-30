import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './App.jsx';
import '@fontsource/cinzel/latin-500.css';
import '@fontsource/cinzel/latin-600.css';
import '@fontsource/marcellus/400.css';
import './styles.css';

const container = document.getElementById('root');
const app = (
  <StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </StrictMode>
);

// Páginas pré-renderizadas já chegam com HTML: o React só "assume" (hydrate). No `npm run dev` monta do zero.
if (container.firstElementChild) hydrateRoot(container, app);
else createRoot(container).render(app);

import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout.jsx';
import { Home } from './pages/Home.jsx';
import { CategoryPage } from './pages/CategoryPage.jsx';
import { ProfessionalPage } from './pages/ProfessionalPage.jsx';
import { NotFound } from './pages/NotFound.jsx';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="categoria/:slug" element={<CategoryPage />} />
        <Route path="profissional/:id" element={<ProfessionalPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

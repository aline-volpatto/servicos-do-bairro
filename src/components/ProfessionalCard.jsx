import { Link } from 'react-router-dom';
import { ChevronIcon } from './Icons.jsx';
import { categoryNames } from '../utils/professionals.js';

function subtitle(professional) {
  const categories = categoryNames(professional);
  return professional.descricao ? `${categories} · ${professional.descricao}` : categories;
}

export function ProfessionalCard({ professional }) {
  return (
    <li>
      <Link className="row" to={`/profissional/${professional.id}`}>
        <span className="row__text">
          <span className="row__title">{professional.nome}</span>
          <span className="row__subtitle">{subtitle(professional)}</span>
        </span>
        <ChevronIcon className="row__chevron" />
      </Link>
    </li>
  );
}

export function ProfessionalList({ professionals }) {
  return (
    <ul className="row-list">
      {professionals.map((p) => (
        <ProfessionalCard key={p.id} professional={p} />
      ))}
    </ul>
  );
}

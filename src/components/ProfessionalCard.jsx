import { Link } from 'react-router-dom';
import { ChevronIcon } from './Icons.jsx';
import { Avatar } from './Avatar.jsx';
import { categoryNames } from '../utils/professionals.js';

export function ProfessionalCard({ professional }) {
  return (
    <li>
      <Link className="card professional-card" to={`/profissional/${professional.id}`}>
        <Avatar name={professional.nome} />
        <span className="professional-card__info">
          <span className="professional-card__name">{professional.nome}</span>
          <span className="professional-card__category">
            {professional.descricao ? `${categoryNames(professional)} · ${professional.descricao}` : categoryNames(professional)}
          </span>
        </span>
        <ChevronIcon className="professional-card__chevron" />
      </Link>
    </li>
  );
}

export function ProfessionalList({ professionals }) {
  return (
    <ul className="professional-list">
      {professionals.map((p) => (
        <ProfessionalCard key={p.id} professional={p} />
      ))}
    </ul>
  );
}

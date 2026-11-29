import { Link } from 'react-router-dom';
import { pluralize } from '../utils/text.js';

export function CategoryCard({ category }) {
  const label = pluralize(category.total, 'profissional', 'profissionais');
  return (
    <li>
      <Link className="card category-card" to={`/categoria/${category.slug}`}>
        <span className="category-card__initial" aria-hidden="true">
          {category.nome.charAt(0)}
        </span>
        <span className="category-card__name">{category.nome}</span>
        <span className="category-card__count">{label}</span>
      </Link>
    </li>
  );
}

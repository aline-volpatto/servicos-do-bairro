import { Link } from 'react-router-dom';
import { ChevronIcon } from './Icons.jsx';
import { pluralize } from '../utils/text.js';
import { groupByInitial } from '../utils/categories.js';

export function CategoryList({ categories }) {
  return (
    <div className="letter-groups">
      {groupByInitial(categories).map(([letter, items]) => (
        <section key={letter} className="letter-group" aria-labelledby={`letra-${letter}`}>
          <h3 id={`letra-${letter}`} className="letter-group__letter">
            {letter}
          </h3>
          <ul className="row-list">
            {items.map((category) => (
              <li key={category.slug}>
                <Link className="row" to={`/categoria/${category.slug}`}>
                  <span className="row__title">{category.nome}</span>
                  <span className="row__meta">{pluralize(category.total, 'profissional', 'profissionais')}</span>
                  <ChevronIcon className="row__chevron" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

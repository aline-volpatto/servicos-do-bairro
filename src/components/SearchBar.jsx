import { useId } from 'react';
import { SearchIcon } from './Icons.jsx';
import { SEARCH_MAX_LENGTH } from '../utils/search.js';

export function SearchBar({ value, onChange, error }) {
  const inputId = useId();
  const errorId = useId();
  return (
    <form className="search" role="search" onSubmit={(e) => e.preventDefault()}>
      <label htmlFor={inputId} className="search__label">
        Buscar serviço, produto ou profissional
      </label>
      <div className={`search__field ${error ? 'search__field--error' : ''}`}>
        <SearchIcon className="search__icon" />
        <input
          id={inputId}
          type="search"
          inputMode="search"
          autoComplete="off"
          enterKeyHint="search"
          placeholder="Ex.: pão, eletricista, Maria..."
          maxLength={SEARCH_MAX_LENGTH}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? errorId : undefined}
        />
      </div>
      <p id={errorId} className="search__error" role="status" aria-live="polite">
        {error}
      </p>
    </form>
  );
}

import { useEffect, useId, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from './Icon';
import useSearch from '../../hooks/useSearch';
import { ROUTES } from '../../utils/constants';

export default function SearchBar() {
  const [term, setTerm] = useState('');
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const wrapRef = useRef(null);
  const listId = useId();
  const { results, loading } = useSearch(term);

  useEffect(() => {
    const onClick = (e) => { if (!wrapRef.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const submit = (e) => {
    e.preventDefault();
    const q = term.trim();
    if (!q) return;
    setOpen(false);
    navigate(`${ROUTES.catalog}?busca=${encodeURIComponent(q)}`);
  };

  const showList = open && term.trim().length >= 2;

  return (
    <div className="search" ref={wrapRef} onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <form role="search" onSubmit={submit} className="search__form">
        <Icon name="search" className="search__icon" />
        <input
          type="search"
          className="search__input"
          placeholder="Pesquisar"
          aria-label="Pesquisar produtos"
          aria-controls={listId}
          value={term}
          onChange={(e) => { setTerm(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
        />
      </form>
      {showList && (
        <ul id={listId} className="search__list">
          {loading && <li className="search__status">Buscando…</li>}
          {!loading && results.length === 0 && <li className="search__status">Nenhum produto encontrado.</li>}
          {results.map((p) => (
            <li key={p.id}>
              <Link to={ROUTES.product(p.id)} onClick={() => setOpen(false)}>{p.name}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

import { useEffect, useState } from 'react';
import useDebounce from './useDebounce';
import { productService } from '../services/productService';

/** Sugestões de produtos para a barra de pesquisa. */
export default function useSearch(term) {
  const debounced = useDebounce(term.trim(), 300);
  const [state, setState] = useState({ results: [], loading: false, error: null });

  useEffect(() => {
    if (debounced.length < 2) {
      setState({ results: [], loading: false, error: null });
      return undefined;
    }
    let active = true;
    setState((s) => ({ ...s, loading: true }));
    productService
      .search(debounced)
      .then((r) => active && setState({ results: r.slice(0, 5), loading: false, error: null }))
      .catch((error) => active && setState({ results: [], loading: false, error }));
    return () => { active = false; };
  }, [debounced]);

  return state;
}

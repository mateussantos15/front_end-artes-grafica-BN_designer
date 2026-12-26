import Carousel from '../ui/Carousel';
import CategoryCard from '../ui/CategoryCard';
import useFetch from '../../hooks/useFetch';
import { categoryService } from '../../services/categoryService';

/** Navegação horizontal por categorias (carregadas dinamicamente). */
export default function Navbar() {
  const { data, status } = useFetch(categoryService.getAll);

  return (
    <nav className="navbar" aria-label="Categorias">
      {status === 'loading' && <p className="navbar__status">Carregando categorias…</p>}
      {status === 'error' && <p className="navbar__status">Não foi possível carregar as categorias.</p>}
      {status === 'success' && data.length > 0 && (
        <Carousel label="Categorias" className="navbar__carousel" arrows="fade">
          {data.map((c) => <CategoryCard key={c.id} category={c} />)}
        </Carousel>
      )}
    </nav>
  );
}

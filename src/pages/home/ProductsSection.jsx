import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import ProductCard from '../../components/ui/ProductCard';
import SectionTitle from '../../components/ui/SectionTitle';
import Button from '../../components/ui/Button';
import Loading from '../../components/ui/Loading';
import EmptyState from '../../components/ui/EmptyState';

import useFetch from '../../hooks/useFetch';
import { useToast } from '../../context/ToastContext';
import { addItem } from '../../redux/cartSlice';
import { ROUTES } from '../../utils/constants';

/** Seção de produtos reutilizada em "Destaque" e "Mais Vendidos". 
 * `fetcher` deve ser uma função estável. 
 */
export default function ProductsSection({
  id,
  title,
  fetcher,
  moreTo = ROUTES.catalog
}) {
  const { data, status, error, reload } = useFetch(fetcher);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { notify } = useToast();

  const headingId = `${id}-title`;

  const addToCart = (product) => {
    dispatch(addItem(product));
    notify(`"${product.name}" adicionado ao carrinho.`);
  };

  const buyNow = (product) => {
    dispatch(addItem(product));
    navigate(ROUTES.cart);
  };

  return (
    <section
      id={id}
      className="section products-section"
      aria-labelledby={headingId}
    >
      <SectionTitle id={headingId}>
        {title}
      </SectionTitle>

      {status === 'loading' && (
        <Loading label="Carregando produtos…" />
      )}

      {status === 'error' && (
        <EmptyState
          variant="error"
          title="Não foi possível carregar os produtos."
          message={error?.userMessage ?? error?.message}
          onAction={reload}
        />
      )}

      {status === 'success' && data.length === 0 && (
        <EmptyState
          title="Nenhum produto disponível no momento."
        />
      )}

      {status === 'success' && data.length > 0 && (
        <>
          <div className="product-grid">
            {data.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onBuy={buyNow}
                onAddToCart={addToCart}
              />
            ))}
          </div>

          <div className="section__more">
            <Button
              variant="primary"
              to={moreTo}
            >
              Ver Mais
            </Button>
          </div>
        </>
      )}
    </section>
  );
}
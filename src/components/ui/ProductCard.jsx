import { formatPrice } from '../../utils/format';
import RatingStars from './RatingStars';
import Button from './Button';
import Icon from './Icon';

export default function ProductCard({ product, onBuy, onAddToCart }) {
  const { name, price, rating, imageUrl } = product;
  return (
    <article className="product-card">
      <div className="product-card__media">
        {imageUrl ? (
          <img src={imageUrl} alt={name} loading="lazy" />
        ) : (
          <div className="product-card__placeholder" role="img" aria-label={`Imagem de ${name} indisponível`}>
            Imagem indisponível
          </div>
        )}
      </div>

      <h3 className="product-card__name">{name}</h3>
      <p className="product-card__price">{formatPrice(price)}</p>
      <RatingStars rating={rating} />

      <Button variant="solid" className="product-card__buy" onClick={() => onBuy?.(product)} aria-label={`Comprar ${name}`}>
        Comprar
      </Button>
      <button type="button" className="product-card__link" onClick={() => onAddToCart?.(product)} aria-label={`Adicionar ${name} ao carrinho`}>
        <Icon name="cart" size={16} /> Adicionar ao carrinho
      </button>
    </article>
  );
}
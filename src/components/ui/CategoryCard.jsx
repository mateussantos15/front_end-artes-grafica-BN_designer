import { Link } from 'react-router-dom';
import { ROUTES } from '../../utils/constants';

export default function CategoryCard({ category }) {
  const { slug, name, imageUrl } = category;
  const style = imageUrl ? { backgroundImage: `url(${imageUrl})` } : undefined;
  return (
    <Link to={`${ROUTES.catalog}?categoria=${encodeURIComponent(slug)}`} className="category-card" style={style}>
      <span className="category-card__name">{name}</span>
    </Link>
  );
}

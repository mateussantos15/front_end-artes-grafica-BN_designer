import { formatRating } from '../../utils/format';

const Star = ({ filled }) => (
  <svg width="11" height="11" viewBox="0 0 24 24" aria-hidden="true" className={filled ? 'star star--on' : 'star'}>
    <path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" />
  </svg>
);

export default function RatingStars({ rating, showValue = true, size = 'sm' }) {
  const rounded = Math.round(Number(rating) || 0);
  return (
    <div className={`rating rating--${size}`} role="img" aria-label={`Nota ${formatRating(rating)} de 5`}>
      {showValue && <><span className="rating__value">{formatRating(rating)}</span><span className="rating__sep" /></>}
      <span className="rating__stars">
        {[1, 2, 3, 4, 5].map((n) => <Star key={n} filled={n <= rounded} />)}
      </span>
    </div>
  );
}

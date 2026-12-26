import { useState } from 'react';
import RatingStars from './RatingStars';
import { formatDate } from '../../utils/format';

const COLORS = ['#c13bd6', '#5a55d6', '#e0568a', '#1f8ad6'];
const LIMIT = 90;

export default function TestimonialCard({ review, index = 0 }) {
  const { author, date, rating, text, avatarUrl } = review;
  const [expanded, setExpanded] = useState(false);
  const long = text.length > LIMIT;
  const shown = long && !expanded ? `${text.slice(0, LIMIT).trim()}…` : text;

  return (
    <article className="testimonial">
      {avatarUrl ? (
        <img className="testimonial__avatar" src={avatarUrl} alt={`Foto de ${author}`} />
      ) : (
        <span className="testimonial__avatar" style={{ background: COLORS[index % COLORS.length] }} aria-hidden="true">
          {author.charAt(0).toUpperCase()}
        </span>
      )}
      <div className="testimonial__body">
        <h3 className="testimonial__name">{author}</h3>
        <time className="testimonial__date" dateTime={date}>{formatDate(date)}</time>
        <RatingStars rating={rating} showValue={false} size="lg" />
        <p className="testimonial__text">{shown}</p>
        {long && (
          <button type="button" className="testimonial__more" onClick={() => setExpanded((v) => !v)} aria-expanded={expanded}>
            {expanded ? 'Ler menos' : 'Ler mais'}
          </button>
        )}
      </div>
    </article>
  );
}

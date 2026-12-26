import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import useReducedMotion from '../../hooks/useReducedMotion';

/**
 * Faixa horizontal com rolagem, setas e (opcional) avanço automático.
 * O avanço pausa com mouse, foco ou toque e é desligado com prefers-reduced-motion.
 */
export default function Carousel({ children, label, autoPlay = false, interval = 5000, className = '', arrows = 'edges' }) {
  const trackRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update, children]);

  const scrollByPage = useCallback((dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduced ? 'auto' : 'smooth' });
  }, [reduced]);

  useEffect(() => {
    if (!autoPlay || paused || reduced) return undefined;
    const id = setInterval(() => {
      const el = trackRef.current;
      if (!el) return;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 2) el.scrollTo({ left: 0, behavior: 'smooth' });
      else scrollByPage(1);
    }, interval);
    return () => clearInterval(id);
  }, [autoPlay, paused, reduced, interval, scrollByPage]);

  return (
    <div
      className={`carousel carousel--${arrows}${edges.start ? '' : ' has-prev'}${edges.end ? '' : ' has-next'} ${className}`.trim()}
      role="region"
      aria-roledescription="carrossel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <button type="button" className="carousel__arrow carousel__arrow--prev" aria-label="Anterior" onClick={() => scrollByPage(-1)} disabled={edges.start}>
        <Icon name="left" size={18} />
      </button>
      <div className="carousel__track" ref={trackRef} onScroll={update} tabIndex={0}>
        {children}
      </div>
      <button type="button" className="carousel__arrow carousel__arrow--next" aria-label="Próximo" onClick={() => scrollByPage(1)} disabled={edges.end}>
        <Icon name="right" size={18} />
      </button>
    </div>
  );
}

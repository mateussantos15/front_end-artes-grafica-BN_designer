import { useCallback, useEffect, useState } from 'react';
import Icon from '../ui/Icon';
import useFetch from '../../hooks/useFetch';
import useReducedMotion from '../../hooks/useReducedMotion';
import { contentService } from '../../services/contentService';

const ROTATE_MS = 5000;

export default function AnnouncementBar() {
  const { data } = useFetch(contentService.getAnnouncements);
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const messages = data ?? [];
  const count = messages.length;

  const go = useCallback((dir) => setIndex((i) => (count ? (i + dir + count) % count : 0)), [count]);

  useEffect(() => {
    if (count < 2 || reduced) return undefined;
    const id = setInterval(() => go(1), ROTATE_MS);
    return () => clearInterval(id);
  }, [count, reduced, go]);

  if (!count) return null;
  return (
    <div className="announcement" role="region" aria-label="Avisos da loja">
      <button type="button" className="announcement__arrow" aria-label="Aviso anterior" onClick={() => go(-1)} disabled={count < 2}>
        <Icon name="left" size={16} />
      </button>
      <p key={messages[index].id} className="announcement__text" aria-live="off">{messages[index].text}</p>
      <button type="button" className="announcement__arrow" aria-label="Próximo aviso" onClick={() => go(1)} disabled={count < 2}>
        <Icon name="right" size={16} />
      </button>
    </div>
  );
}

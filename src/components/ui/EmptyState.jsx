import Button from './Button';

/** Ausência de resultados (padrão) ou erro (`variant="error"`, com ação de tentar novamente). */
export default function EmptyState({ title, message, variant = 'empty', onAction, actionLabel = 'Tentar novamente' }) {
  return (
    <div className={`empty-state empty-state--${variant}`} role={variant === 'error' ? 'alert' : undefined}>
      <p className="empty-state__title">{title}</p>
      {message && <p className="empty-state__message">{message}</p>}
      {onAction && <Button variant="outline" onClick={onAction}>{actionLabel}</Button>}
    </div>
  );
}

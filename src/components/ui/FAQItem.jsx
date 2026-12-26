import Icon from './Icon';

export default function FAQItem({ id, question, answer, open, onToggle }) {
  return (
    <div className={`faq-item${open ? ' faq-item--open' : ''}`}>
      <h3 className="faq-item__heading">
        <button
          type="button"
          className="faq-item__button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-button`}
          onClick={onToggle}
        >
          <span>{question}</span>
          <Icon name={open ? 'up' : 'down'} size={18} />
        </button>
      </h3>
      <div className="faq-item__panel" id={`${id}-panel`} role="region" aria-labelledby={`${id}-button`}>
        <div className="faq-item__inner"><p>{answer}</p></div>
      </div>
    </div>
  );
}

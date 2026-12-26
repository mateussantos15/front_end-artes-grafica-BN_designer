import { Link } from 'react-router-dom';
import Icon from '../ui/Icon';
import PaymentBadges from '../ui/PaymentBadges';
import { siteInfo } from '../../data/siteInfo';

export default function Footer() {
  const { quickLinks, contact, payments, socials, copyright } = siteInfo;
  return (
    <footer className="footer">
      <div className="footer__grid">
        <section aria-labelledby="ft-links">
          <h2 id="ft-links" className="footer__title">Links Rápidos</h2>
          <ul className="footer__links">
            {quickLinks.map((l) => <li key={l.label}><Link to={l.to}>{l.label}</Link></li>)}
          </ul>
        </section>

        <section aria-labelledby="ft-contact">
          <h2 id="ft-contact" className="footer__title">Atendimento</h2>
          <ul className="footer__contact">
            <li><Icon name="phone" size={26} /><span>{contact.phone}</span></li>
            <li><Icon name="mail" size={26} /><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><Icon name="clock" size={26} /><span>{contact.hoursLabel}</span></li>
          </ul>
          <p className="footer__hours">{contact.hoursText}</p>
        </section>

        <section aria-labelledby="ft-pay" className="footer__side">
          <h2 id="ft-pay" className="footer__title">Formas de Pagamento</h2>
          <PaymentBadges methods={payments} />
          <h2 className="footer__title footer__title--social">Mídias Sócias</h2>
          <ul className="footer__socials">
            {socials.map((s) => (
              <li key={s.id}>
                {s.url ? (
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className={`social social--${s.id}`} aria-label={s.label}><Icon name={s.id} size={20} /></a>
                ) : (
                  <span className={`social social--${s.id}`} role="img" aria-label={`${s.label} (link ainda não configurado)`}><Icon name={s.id} size={20} /></span>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>
      <p className="footer__copy">{copyright}</p>
    </footer>
  );
}

import { Link } from 'react-router-dom';

/** Ponto de integração para telas que ainda serão implementadas. Não simula funcionalidade. */
export default function PlaceholderPage({ title, description = 'Esta tela ainda será desenvolvida.' }) {
  return (
    <section className="section placeholder">
      <h1 className="placeholder__title">{title}</h1>
      <p>{description}</p>
      <Link to="/" className="btn btn--outline">Voltar ao início</Link>
    </section>
  );
}

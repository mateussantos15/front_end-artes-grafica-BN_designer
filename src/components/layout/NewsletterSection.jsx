import { useState } from 'react';
import Button from '../ui/Button';
import { validateNewsletter } from '../../utils/validators';
import { newsletterService } from '../../services/newsletterService';

export default function NewsletterSection() {
  const [form, setForm] = useState({ name: '', email: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [message, setMessage] = useState('');

  const change = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = validateNewsletter(form);
    setErrors(found);
    if (Object.keys(found).length) { setStatus('idle'); setMessage(''); return; }

    setStatus('loading');
    try {
      await newsletterService.subscribe(form);
      setStatus('success');
      setMessage('Cadastro realizado! Você receberá nossas novidades.');
      setForm({ name: '', email: '' });
    } catch (err) {
      setStatus('error');
      setMessage(err.userMessage ?? 'Não foi possível concluir o cadastro. Tente novamente.');
    }
  };

  return (
    <section className="newsletter" aria-labelledby="newsletter-title">
      <h2 id="newsletter-title" className="newsletter__title">Se inscreva. Receba atualizações. Lançamentos e Desconto.</h2>
      <form className="newsletter__form" onSubmit={submit} noValidate>
        <div className="newsletter__field newsletter__field--name">
          <label htmlFor="nl-name" className="sr-only">Seu nome</label>
          <input id="nl-name" type="text" placeholder="Digite seu nome" autoComplete="name" value={form.name} onChange={change('name')} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'nl-name-err' : undefined} />
          {errors.name && <span id="nl-name-err" className="newsletter__error">{errors.name}</span>}
        </div>
        <div className="newsletter__field newsletter__field--email">
          <label htmlFor="nl-email" className="sr-only">Seu e-mail</label>
          <input id="nl-email" type="email" placeholder="Digite seu e-mail" autoComplete="email" value={form.email} onChange={change('email')} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'nl-email-err' : undefined} />
          {errors.email && <span id="nl-email-err" className="newsletter__error">{errors.email}</span>}
        </div>
        <Button type="submit" variant="dark" disabled={status === 'loading'}>
          {status === 'loading' ? 'ENVIANDO…' : 'CADASTRE-SE'}
        </Button>
      </form>
      <p className={`newsletter__feedback newsletter__feedback--${status}`} role="status" aria-live="polite">
        {status === 'success' || status === 'error' ? message : ''}
      </p>
    </section>
  );
}

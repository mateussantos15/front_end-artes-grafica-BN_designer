const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const isValidEmail = (email) => EMAIL_RE.test(String(email).trim());

export function validateNewsletter({ name, email }) {
  const errors = {};
  if (String(name).trim().length < 2) errors.name = 'Informe seu nome.';
  if (!String(email).trim()) errors.email = 'Informe seu e-mail.';
  else if (!isValidEmail(email)) errors.email = 'Digite um e-mail válido.';
  return errors;
}

import { request } from '../api/request';

export const newsletterService = {
  /** Com VITE_USE_MOCK=true apenas simula a resposta. Nada é gravado. */
  subscribe: ({ name, email }) =>
    request('newsletter', { mockData: { ok: true }, method: 'POST', data: { name, email } }),
};

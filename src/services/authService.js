import { request } from '../api/request';

// Sem mockData: login e sessão dependem do backend (contrato a definir).
export const authService = {
  login: (credentials) => request('login', { method: 'POST', data: credentials }),
  getCurrentUser: () => request('currentUser'),
};

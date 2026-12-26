import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';
import { tokenStorage } from '../utils/storage';

const http = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: { Accept: 'application/json' },
});

// AUTENTICAÇÃO: o esquema (Bearer, cookie, etc.) ainda depende do contrato do backend.
// Ajuste apenas aqui quando ele for definido.
http.interceptors.request.use((config) => {
  const token = tokenStorage.get();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

http.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    error.userMessage = !error.response
      ? 'Não foi possível conectar ao servidor. Verifique sua conexão.'
      : status === 401
        ? 'Sua sessão expirou. Acesse sua conta novamente.'
        : 'Não foi possível concluir a solicitação. Tente novamente.';
    return Promise.reject(error);
  },
);

export default http;

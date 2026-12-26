export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '';
export const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';
export const TOKEN_STORAGE_KEY = 'bn_designer_token';

export const ROUTES = {
  home: '/',
  catalog: '/catalogo',
  product: (id = ':id') => `/produto/${id}`,
  login: '/login',
  account: '/conta',
  files: '/meus-arquivos',
  cart: '/carrinho',
};

import { TOKEN_STORAGE_KEY } from './constants';

export const tokenStorage = {
  get() {
    try { return localStorage.getItem(TOKEN_STORAGE_KEY); } catch { return null; }
  },
  set(token) {
    try { localStorage.setItem(TOKEN_STORAGE_KEY, token); } catch { /* ignora */ }
  },
  clear() {
    try { localStorage.removeItem(TOKEN_STORAGE_KEY); } catch { /* ignora */ }
  },
};

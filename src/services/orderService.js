import { request } from '../api/request';

// Sem mockData: pedidos e arquivos adquiridos dependem do backend (contrato a definir).
export const orderService = {
  list: () => request('orders'),
  listPurchasedFiles: () => request('purchasedFiles'),
};

import { request } from '../api/request';
import { featuredProducts, bestSellerProducts } from '../data/products';
import { normalize } from '../utils/string';

export const productService = {
  getFeatured: () => request('productsFeatured', { mockData: featuredProducts }),
  // Quais são os "mais vendidos" é decisão do backend.
  getBestSellers: () => request('productsBestSellers', { mockData: bestSellerProducts }),
  async search(term) {
    const all = await request('productsSearch', {
      mockData: [...featuredProducts, ...bestSellerProducts],
      params: { q: term },
    });
    const query = normalize(term);
    // Com API real o filtro é do servidor; no mock filtramos aqui.
    return all.filter((p) => normalize(p.name).includes(query));
  },
};

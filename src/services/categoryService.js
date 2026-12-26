import { request } from '../api/request';
import { categories } from '../data/categories';

export const categoryService = {
  getAll: () => request('categories', { mockData: categories }),
};

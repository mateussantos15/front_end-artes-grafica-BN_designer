import { request } from '../api/request';
import { reviews } from '../data/reviews';

export const reviewService = {
  getAll: () => request('reviews', { mockData: reviews }),
};

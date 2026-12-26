import http from './http';
import { ENDPOINTS } from './endpoints';
import { USE_MOCK } from '../utils/constants';
import { mockResponse } from '../utils/mock';

/**
 * Ponto único de decisão entre dados simulados e API real.
 * `mockData` é usado apenas com VITE_USE_MOCK=true.
 */
export async function request(endpointKey, { mockData, ...axiosConfig } = {}) {
  if (USE_MOCK && mockData !== undefined) return mockResponse(mockData);

  const url = ENDPOINTS[endpointKey];
  if (!url) {
    throw new Error(`Endpoint "${endpointKey}" ainda não foi definido em src/api/endpoints.js.`);
  }
  const { data } = await http.request({ url, ...axiosConfig });
  return data;
}

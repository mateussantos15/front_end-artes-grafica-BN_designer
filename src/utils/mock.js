/** Simula a latência de rede nos dados de desenvolvimento. */
export const mockResponse = (value, ms = 450) =>
  new Promise((resolve) => setTimeout(() => resolve(structuredClone(value)), ms));

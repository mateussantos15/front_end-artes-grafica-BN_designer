/** Minúsculas e sem acentos, para buscas. */
export const normalize = (text) =>
  String(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

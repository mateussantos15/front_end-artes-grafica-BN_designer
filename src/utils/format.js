const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const MONTHS = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

export const formatPrice = (value) => `${brl.format(Number(value) || 0)} BRL`;
export const formatRating = (value) => (Number(value) || 0).toFixed(1);

/** "2025-03-19" -> "19 de Março, 2025" */
export function formatDate(iso) {
  const [year, month, day] = String(iso).slice(0, 10).split('-').map(Number);
  if (!year || !month || !day) return '';
  return `${day} de ${MONTHS[month - 1]}, ${year}`;
}

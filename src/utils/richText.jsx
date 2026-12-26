/** Converte trechos **negrito** em <strong>. Mantém o conteúdo editável como texto puro. */
export function renderBold(text) {
  return String(text)
    .split(/(\*\*[^*]+\*\*)/g)
    .map((part, i) =>
      part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part,
    );
}

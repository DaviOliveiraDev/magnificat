const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

export function comBase(caminho: string): string {
  if (!caminho.startsWith('/')) return caminho;
  return `${BASE}${caminho}`;
}

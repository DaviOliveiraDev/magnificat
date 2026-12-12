// Dados locais tipados do acervo. Campos não confirmados ficam undefined.
export type Tecnica = 'bordado' | 'croche' | 'aquarela';
export type Disponibilidade = 'disponivel' | 'vendida' | 'encomenda' | 'a-confirmar';

export interface Foto {
  src: string;        // imagem derivada servida
  original: string;   // caminho do original em fotos/originais
  alt: string;
  vista: 'frente' | 'lateral' | 'verso' | 'close' | 'macro';
}

export interface Peca {
  slug: string;
  nome: string;
  tecnica: Tecnica;
  autoria?: string[];
  medidas?: { larguraCm: number; alturaCm: number; profundidadeCm?: number };
  disponibilidade: Disponibilidade;
  descricao?: string;
  fotos: Foto[];
  modelo3d?: string;  // GLB em public/modelos
  piloto?: boolean;
}

export const pecas: Peca[] = [];

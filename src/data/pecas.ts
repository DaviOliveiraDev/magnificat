// Dados locais tipados do acervo.
// Campos com `provisorio: true` foram preenchidos para o protótipo e precisam de revisão do grupo.
export type Tecnica = 'bordado' | 'croche' | 'aquarela';
export type Situacao = 'disponivel' | 'encomenda' | 'entregue';

export const rotuloSituacao: Record<Situacao, string> = {
  disponivel: 'Disponível',
  encomenda: 'Sob encomenda',
  entregue: 'Peça entregue · referência',
};

export interface Foto {
  src?: string;       // imagem derivada servida (public/pecas), quando existir
  original: string;   // caminho do original em fotos/originais
  alt: string;
  vista: 'frente' | 'lateral' | 'verso' | 'close' | 'macro' | 'obliqua';
}

export interface Peca {
  slug: string;
  numero: number;     // Nº no acervo
  nome: string;
  tecnica: Tecnica;
  autoria: string[];
  medidas?: { diametroCm?: number; larguraCm?: number; alturaCm?: number; provisorio?: boolean };
  pontos?: { lista: string[]; provisorio?: boolean };
  situacao: Situacao;
  descricao?: string;
  fotos: Foto[];
  modelo3d?: string;  // GLB em public/modelos
  piloto?: boolean;
}

const ORIG = 'fotos/originais/bordado';

export const pecas: Peca[] = [
  {
    slug: 'virgem-com-o-menino',
    numero: 1,
    nome: 'Virgem com o Menino',
    tecnica: 'bordado',
    autoria: ['Clara Maria'],
    medidas: { diametroCm: 30, provisorio: true },
    pontos: {
      lista: ['Pontos longos e curtos (matiz) no ícone', 'Ponto haste nos caules', 'Ponto margarida nas folhas', 'Rosinhas enroladas nas flores'],
      provisorio: true,
    },
    situacao: 'entregue',
    descricao: 'Ícone mariano bordado em bastidor, com raminhos de flores azuis e caules dourados.',
    fotos: [
      { original: `${ORIG}/bastidor-virgem-com-menino/01-frente-cavalete-mesa-madeira.jpg`, alt: 'Bastidor bordado com a Virgem e o Menino sobre fundo azul e auréola dourada, num cavalete sobre mesa de madeira', vista: 'frente' },
      { original: `${ORIG}/bastidor-virgem-com-menino/02-obliqua-sobre-sofa.jpg`, alt: 'O mesmo bastidor visto de lado, apoiado num sofá de trama cinza', vista: 'obliqua' },
      { original: `${ORIG}/bastidor-virgem-com-menino/03-frente-cavalete-estante.jpg`, alt: 'O mesmo bastidor num cavalete diante de uma estante', vista: 'frente' },
    ],
    piloto: true,
  },
  {
    slug: 'capela',
    numero: 2,
    nome: 'Capela',
    tecnica: 'bordado',
    autoria: ['Clara Maria'],
    medidas: { diametroCm: 20, provisorio: true },
    pontos: {
      lista: ['Ponto cheio nas paredes e telhados', 'Ponto espinha na cerca', 'Ponto haste no versículo'],
      provisorio: true,
    },
    situacao: 'entregue',
    descricao: 'Capela com torre, palmeiras e o versículo de Filipenses 2,2, com laço de fita de cetim.',
    fotos: [
      { original: `${ORIG}/bastidor-capela/01-frente-cavalete-mesa-madeira.jpg`, alt: 'Bastidor bordado com uma capela de torre alta, palmeiras e laço de fita branca, num cavalete sobre mesa de madeira', vista: 'frente' },
    ],
  },
];

export const pecaPiloto = pecas.find((p) => p.piloto)!;

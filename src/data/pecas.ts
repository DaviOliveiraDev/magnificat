// Dados locais tipados do acervo.
// Campos com `provisorio: true` foram preenchidos para o protótipo e precisam de revisão do grupo.
export type Tecnica = 'bordado' | 'croche' | 'aquarela';
export type Situacao = 'demonstracao' | 'disponivel' | 'encomenda' | 'entregue';

export const rotuloSituacao: Record<Situacao, string> = {
  demonstracao: 'Peça demonstrativa',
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

/** Imagem servida pelo site (pasta public). */
export interface ImagemSite {
  src: string;
  alt: string;
  largura: number;
  altura: number;
  /** de onde vem: foto real, render do modelo, ilustração, digitalização */
  origem: string;
  /** marcada como provisória na prévia */
  provisoria?: boolean;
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
  abertura?: boolean; // peça que abre o site
  /** aparece no site (acervo e ficha) */
  publicada?: boolean;
  /** a peça inteira é um marcador provisório, sem obra real por trás */
  provisoria?: boolean;
  imagem?: ImagemSite;
  detalhes?: ImagemSite[];
}

const ORIG = 'fotos/originais/bordado';

export const pecas: Peca[] = [
  {
    slug: 'bastidor-magnificat',
    numero: 1,
    nome: 'Bastidor Magnificat',
    tecnica: 'bordado',
    autoria: ['Clara Maria'],
    medidas: { diametroCm: 30, provisorio: true },
    pontos: {
      lista: ['Pontos longos e curtos (matiz) no ícone', 'Ponto haste nos caules e na caligrafia', 'Ponto margarida nas folhas', 'Rosinhas enroladas nas flores'],
      provisorio: true,
    },
    situacao: 'demonstracao',
    descricao: 'Ícone mariano bordado em bastidor, com "Magnificat" em caligrafia, guirlanda de flores azuis e raminhos de caules dourados.',
    fotos: [],
    modelo3d: '/modelos/bastidor-magnificat.glb',
    abertura: true,
    publicada: true,
    imagem: {
      src: '/pecas/bastidor-magnificat-frente-1200.webp',
      alt: 'Bastidor bordado à mão: ícone da Virgem com o Menino sobre fundo azul e auréola dourada, “Magnificat” em caligrafia, guirlanda de flores azuis e raminhos de caules dourados.',
      largura: 1200,
      altura: 1200,
      origem: 'Render da vista frontal do modelo 3D. Foto real desta peça pendente.',
      provisoria: true,
    },
  },
  {
    slug: 'virgem-com-o-menino',
    numero: 2,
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
    publicada: true,
    imagem: {
      src: '/atelie/bordado-icone.webp',
      alt: 'Detalhe bordado da Virgem com o Menino: auréola dourada, véu escuro com fios coloridos e fundo azul-pervinca.',
      largura: 366,
      altura: 513,
      origem: 'Recorte de foto real (foto 03), sem os nomes bordados.',
    },
    detalhes: [
      { src: '/atelie/bordado-macro.webp', alt: 'Close dos pontos longos da auréola e do véu.', largura: 330, altura: 260, origem: 'Recorte de foto real (foto 03).' },
      { src: '/atelie/bordado-ramo.webp', alt: 'Raminho bordado com caule dourado, folhas lilás e flores azuis enroladas.', largura: 244, altura: 445, origem: 'Recorte de foto real (foto 01).' },
    ],
    fotos: [
      { original: `${ORIG}/bastidor-virgem-com-menino/01-frente-cavalete-mesa-madeira.jpg`, alt: 'Bastidor bordado com a Virgem e o Menino sobre fundo azul e auréola dourada, num cavalete sobre mesa de madeira', vista: 'frente' },
      { original: `${ORIG}/bastidor-virgem-com-menino/02-obliqua-sobre-sofa.jpg`, alt: 'O mesmo bastidor visto de lado, apoiado num sofá de trama cinza', vista: 'obliqua' },
      { original: `${ORIG}/bastidor-virgem-com-menino/03-frente-cavalete-estante.jpg`, alt: 'O mesmo bastidor num cavalete diante de uma estante', vista: 'frente' },
    ],
  },
  {
    slug: 'capela',
    numero: 3,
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
  {
    slug: 'trama-de-croche',
    numero: 4,
    nome: 'Trama de crochê',
    tecnica: 'croche',
    autoria: [],
    medidas: { diametroCm: 35, provisorio: true },
    pontos: { lista: ['Correntinha', 'Leques', 'Picô'], provisorio: true },
    situacao: 'demonstracao',
    descricao: 'Marcador de lugar para a estação de crochê, até chegarem as fotos de uma peça do grupo.',
    fotos: [],
    publicada: true,
    provisoria: true,
    imagem: {
      src: '/atelie/croche-trama-provisoria.svg',
      alt: 'Ilustração de uma toalhinha redonda de crochê com pétalas, arcos de correntinha e bico de picôs.',
      largura: 800,
      altura: 800,
      origem: 'Ilustração provisória gerada para o protótipo. Não é uma peça real.',
      provisoria: true,
    },
  },
  {
    slug: 'estudo-da-marca',
    numero: 5,
    nome: 'Estudo da marca',
    tecnica: 'aquarela',
    autoria: [],
    situacao: 'demonstracao',
    descricao: 'Monograma, coroa e fita em nanquim sobre papel de aquarela com aguada ocre.',
    fotos: [],
    publicada: true,
    imagem: {
      src: '/atelie/aquarela-estudo-marca.webp',
      alt: 'Desenho a nanquim do monograma Magnificat, com coroa, volutas e fita, sobre papel de aquarela com aguada ocre.',
      largura: 900,
      altura: 895,
      origem: 'Digitalização real da logo desenhada à mão. Usada no lugar de uma aquarela do acervo, que ainda não chegou.',
      provisoria: true,
    },
  },
];

export const pecasPublicadas = pecas.filter((p) => p.publicada);

export const pecaAbertura = pecas.find((p) => p.abertura)!;

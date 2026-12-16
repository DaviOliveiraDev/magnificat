import { comBase } from '../utils/url';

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

const pecasBase: Peca[] = [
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
    slug: 'ave-maria-tecido',
    numero: 4,
    nome: 'Ave Maria em tecido vinho',
    tecnica: 'bordado',
    autoria: [],
    situacao: 'demonstracao',
    descricao: 'Monograma mariano bordado à mão com linha clara sobre tecido vinho e estudo de bastidor em processo à luz da janela.',
    fotos: [],
    publicada: true,
    imagem: {
      src: '/atelie/obras/bordado-ave-maria.webp',
      alt: 'Bordado manual do monograma Ave Maria em linha clara sobre tecido vinho.',
      largura: 450,
      altura: 390,
      origem: 'Foto real enviada pelo grupo (recorte focado no bordado).',
    },
    detalhes: [
      {
        src: '/atelie/obras/bordado-processo-bastidor.webp',
        alt: 'Bastidor em madeira com risco e pontos iniciais contra a luz suave da janela.',
        largura: 472,
        altura: 590,
        origem: 'Foto real de processo no bastidor.',
      },
    ],
  },
  {
    slug: 'amigurumi-ursinho',
    numero: 5,
    nome: 'Amigurumi em fio de veludo',
    tecnica: 'croche',
    autoria: [],
    situacao: 'demonstracao',
    descricao: 'Pequena peça em crochê amigurumi confeccionada com fio macio de veludo marrom.',
    fotos: [],
    publicada: true,
    imagem: {
      src: '/atelie/obras/croche-amigurumi-frente.webp',
      alt: 'Amigurumi artesanal em fio de veludo marrom apoiado na palma da mão junto à janela.',
      largura: 408,
      altura: 510,
      origem: 'Foto real enviada pelo grupo (frente).',
    },
    detalhes: [
      {
        src: '/atelie/obras/croche-amigurumi-costas.webp',
        alt: 'Vista traseira do amigurumi em fio de veludo marrom na palma da mão.',
        largura: 400,
        altura: 500,
        origem: 'Foto real enviada pelo grupo (verso).',
      },
    ],
  },
  {
    slug: 'porta-copos-buque',
    numero: 6,
    nome: 'Porta-copos buquê de rosas',
    tecnica: 'croche',
    autoria: [],
    pontos: { lista: ['Ponto alto', 'Folha em V', 'Rosa enrolada'], provisorio: true },
    situacao: 'demonstracao',
    descricao: 'Porta-copos artesanal em algodão cru com borda de folhas verde-musgo e rosas em relevo na cor vinho que, ao ser recolhido, se transforma em um pequeno buquê.',
    fotos: [],
    publicada: true,
    imagem: {
      src: '/atelie/obras/croche-buque-aberto.webp',
      alt: 'Porta-copos em crochê aberto, com centro em algodão cru e borda de folhas verdes e rosas em linha vinho.',
      largura: 472,
      altura: 590,
      origem: 'Foto real enviada pelo grupo (peça aberta).',
    },
    detalhes: [
      {
        src: '/atelie/obras/croche-buque-fechado.webp',
        alt: 'O mesmo porta-copos recolhido em forma de buquê de rosas bordô na ponta dos dedos.',
        largura: 472,
        altura: 590,
        origem: 'Foto real enviada pelo grupo (peça fechada em buquê).',
      },
    ],
  },
  {
    slug: 'trama-de-croche',
    numero: 6,
    nome: 'Trama de crochê',
    tecnica: 'croche',
    autoria: [],
    medidas: { diametroCm: 35, provisorio: true },
    pontos: { lista: ['Correntinha', 'Leques', 'Picô'], provisorio: true },
    situacao: 'demonstracao',
    descricao: 'Estudo ilustrativo de renda vazada em algodão cru sobre mesa de madeira, enquanto aguardamos fotos de rendas do grupo.',
    fotos: [],
    publicada: false,
    provisoria: true,
    imagem: {
      src: '/atelie/cenario/croche-exemplo-mesa.webp',
      alt: 'Toalhinha de crochê em algodão cru sobre linho e mesa de madeira, acompanhada de agulha de madeira e novelo.',
      largura: 1000,
      altura: 750,
      origem: 'Imagem ilustrativa de exemplo · aguardando fotos de rendas do grupo.',
      provisoria: true,
    },
    detalhes: [
      {
        src: '/atelie/cenario/croche-exemplo-pontos.webp',
        alt: 'Close dos pontos de crochê em algodão cru sobre linho.',
        largura: 864,
        altura: 1152,
        origem: 'Imagem ilustrativa de exemplo · detalhe dos pontos.',
        provisoria: true,
      },
    ],
  },
  {
    slug: 'cruz-florida',
    numero: 7,
    nome: 'Cruz florida',
    tecnica: 'aquarela',
    autoria: [],
    situacao: 'demonstracao',
    descricao: 'Pintura em aquarela sobre papel algodão texturizado com cruz dourada ornamentada, flores azul-pervinca e folhagens.',
    fotos: [],
    publicada: true,
    imagem: {
      src: '/atelie/obras/aquarela-cruz-florida.webp',
      alt: 'Aquarela sobre papel texturizado retratando uma cruz dourada cercada de flores azuis e folhas verdes.',
      largura: 718,
      altura: 1004,
      origem: 'Foto real enviada pelo grupo.',
    },
  },
  {
    slug: 'janela-com-flores',
    numero: 8,
    nome: 'Janela com flores',
    tecnica: 'aquarela',
    autoria: [],
    situacao: 'demonstracao',
    descricao: 'Janela em arco de pedra com folhagens, céu azul profundo e floreira vermelha em aquarela.',
    fotos: [],
    publicada: true,
    imagem: {
      src: '/atelie/obras/aquarela-janela-flores.webp',
      alt: 'Aquarela de janela em arco com céu azul noturno e flores vermelhas na floreira.',
      largura: 688,
      altura: 996,
      origem: 'Foto real enviada pelo grupo.',
    },
  },
  {
    slug: 'petala-em-aquarela',
    numero: 9,
    nome: 'Estudo botânico em aquarela',
    tecnica: 'aquarela',
    autoria: [],
    situacao: 'demonstracao',
    descricao: 'Close botânico de flor em camadas translúcidas de rosa e verde sobre papel texturizado.',
    fotos: [],
    publicada: true,
    imagem: {
      src: '/atelie/obras/aquarela-petala-rosa.webp',
      alt: 'Aquarela botânica em close de pétalas rosa e estames amarelos e verdes.',
      largura: 612,
      altura: 855,
      origem: 'Foto real enviada pelo grupo.',
    },
  },
  {
    slug: 'borboleta-na-mesa',
    numero: 10,
    nome: 'Borboleta azul e estudos de mesa',
    tecnica: 'aquarela',
    autoria: [],
    situacao: 'demonstracao',
    descricao: 'Aquarela de borboleta azul sobre a bancada de pintura do ateliê, acompanhada de marcadores botânicos e retratos devocionais.',
    fotos: [],
    publicada: true,
    imagem: {
      src: '/atelie/obras/aquarela-mesa-borboleta.webp',
      alt: 'Aquarela de borboleta azul sobre mesa de madeira rodeada por estojos de tinta e pincéis.',
      largura: 1024,
      altura: 766,
      origem: 'Foto real da mesa de pintura do ateliê.',
    },
    detalhes: [
      {
        src: '/atelie/obras/aquarela-mesa-marcadores.webp',
        alt: 'Marcadores de página em aquarela com joaninha, libélula, paisagem e flores ao lado dos godês.',
        largura: 745,
        altura: 992,
        origem: 'Foto real da bancada de pintura.',
      },
      {
        src: '/atelie/obras/aquarela-guadalupe.webp',
        alt: 'Aquarela devocional de Nossa Senhora de Guadalupe com resplendor ocre.',
        largura: 620,
        altura: 925,
        origem: 'Foto real enviada pelo grupo.',
      },
      {
        src: '/atelie/obras/aquarela-carlo-acutis.webp',
        alt: 'Aquarela e nanquim de Carlo Acutis com a frase "Não eu, mas Deus".',
        largura: 636,
        altura: 952,
        origem: 'Foto real enviada pelo grupo.',
      },
      {
        src: '/atelie/obras/aquarela-santo-agostinho.webp',
        alt: 'Cartão em aquarela e nanquim com flores lilases e citação de Santo Agostinho sobre a amizade.',
        largura: 815,
        altura: 555,
        origem: 'Foto real enviada pelo grupo.',
      },
    ],
  },
  {
    slug: 'estudo-da-marca',
    numero: 11,
    nome: 'Estudo da marca',
    tecnica: 'aquarela',
    autoria: [],
    situacao: 'demonstracao',
    descricao: 'Monograma, coroa e fita em nanquim sobre papel de aquarela com aguada ocre.',
    fotos: [],
    publicada: false,
    imagem: {
      src: '/atelie/aquarela-estudo-marca.webp',
      alt: 'Desenho a nanquim do monograma Magnificat, com coroa, volutas e fita, sobre papel de aquarela com aguada ocre.',
      largura: 900,
      altura: 895,
      origem: 'Digitalização real da logo desenhada à mão.',
      provisoria: true,
    },
  },
];

export const pecas: Peca[] = pecasBase.map((p) => ({
  ...p,
  modelo3d: p.modelo3d ? comBase(p.modelo3d) : undefined,
  imagem: p.imagem ? { ...p.imagem, src: comBase(p.imagem.src) } : undefined,
  detalhes: p.detalhes?.map((d) => ({ ...d, src: comBase(d.src) })),
}));

export const pecasPublicadas = pecas.filter((p) => p.publicada);

export const pecaAbertura = pecas.find((p) => p.abertura)!;

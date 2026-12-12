# Magnificat — brief de direção de arte e interação

Versão 2 · decisões do grupo incorporadas · para aprovação de Clara Maria, Maria Cecilia e Laura · base: [PLANO.md](PLANO.md)

> Os itens marcados com **[confirmar]** dependem de resposta do grupo antes da publicação. Eles estão reunidos na seção 10.

## Decisões do grupo (v2 e v3)

- **Peça de abertura (v3):** o **bastidor Magnificat em 3D**, uma peça demonstrativa com a composição da Virgem com o Menino e "Magnificat" no lugar dos nomes. Ela abre o site, recebe a inclinação e o modo 3D e é a primeira do acervo. O bastidor da foto 01 continua como referência da composição.
- **Proposta do site nesta fase:** mostrar **o que pode ser feito**, sem catálogo de produtos reais à venda. As peças funcionam como demonstração fiel do trabalho do ateliê.
- **Autoria:** as duas peças são de **Clara Maria**.
- **Nomes dos casais:** saem do site. As imagens derivadas retiram a caligrafia com retoque de tecido. Os originais ficam intactos em `fotos/originais`. A data bordada pode ficar como está.
- **Situação:** as duas peças **já foram entregues**. No acervo aparecem como `Peça entregue · referência`.
- **Parte técnica:** nomes de pontos, medidas e títulos estão **provisórios** em `src/data/pecas.ts`, marcados com `provisorio: true`, até o grupo revisar.
- **Contato:** canal definido depois. Até lá, o botão de contato não aparece.
- **Ícone dourado** (fundo da foto 03): pode entrar no acervo. Fotos a caminho.
- **Grafia:** Maria Cecilia.
- **Modelo 3D:** `public/modelos/bastidor-magnificat.glb`, otimizado de 83 MB para 2,2 MB (118 mil triângulos, Meshopt e texturas WebP de 2048 px). O original fica em `blender/`, fora do Git. O grupo aprovou o modelo como peça demonstrativa fiel ao trabalho.

---

## Marca

**Logo recebida:** desenho à mão a tinta sobre papel de aquarela ocre, guardado em `marca/original/logo-magnificat-aquarela.jpg`. Ela tem:
- o monograma mariano: um M atravessado por uma cruz com pontas de flor-de-lis;
- uma coroa no alto e volutas dos dois lados;
- uma fita com "Magnificat ✦" em letra caligráfica;
- uma flor-de-lis embaixo.

**Versão de trabalho:** `public/marca/logo-magnificat.png`, só o traço com fundo transparente, extraído da foto. A cor da tinta é a média medida no original, `#3C3B2D`. A versão serve para o protótipo. Para publicar, **vetorizar em SVG** de cor única, seguindo o traço original sem redesenhar.

**Como entra no site**
- **Abertura:** a logo completa ocupa o lugar do título "Magnificat" das seções 4 e 5. O `<h1>` contém a imagem com `alt="Magnificat"`. A altura fica entre 280 e 320 px no desktop e em cerca de 180 px no celular. A frase da home vem logo abaixo, em itálico.
- **Barra de navegação:** só o monograma (coroa e M), com 36 px de altura, seguido de "Magnificat" em Cormorant.
- **Favicon:** uma versão simplificada do monograma em vetor. As volutas e a fita somem abaixo de 32 px.
- **Cor:** a logo usa sempre a própria tinta (`#3C3B2D`) sobre o papel marfim, com contraste de cerca de 10:1. Ela fica entre `--tinta` e `--oliva` e conversa com as duas.
- **Diálogo com o percurso:** a fita da logo e o fio dourado contam a mesma história. A etiqueta `ACERVO`, onde o fio termina, pode repetir o recorte das pontas da fita.

**Critério extra para a demonstração:** a logo não pode ter halo amarelo, traço serrilhado nem manchas do papel. O sombreado a lápis da fita deve continuar suave.

---

## 1. O que foi avaliado

Recebi **4 fotos, todas de bordado em bastidor**: 3 de uma peça e 1 de outra. Não recebi nenhuma foto de crochê ou aquarela.

| Arquivo | Peça | O que mostra | Uso possível |
|---|---|---|---|
| `bastidor-virgem-com-menino/01` | Virgem com o Menino, "Ana Laura & Ithallo Junior" | Frente no cavalete, mesa de madeira, parede cinza, luz frontal suave | Melhor referência de enquadramento. O cavalete cobre a borda inferior do aro |
| `bastidor-virgem-com-menino/02` | mesma | Vista oblíqua (cerca de 30°) apoiada num sofá de trama cinza | Mostra a espessura do aro e a direção dos pontos com luz rasante. Serve de referência para o 3D |
| `bastidor-virgem-com-menino/03` | mesma | Frente no cavalete, estante com globo, livros e um ícone dourado ao fundo | Tem as cores mais saturadas e é a **referência de cor**. O fundo é carregado demais para a abertura |
| `bastidor-capela/01` | Capela, "Águida & João" | Frente no cavalete, mesma mesa e parede da foto 01 | Bom cartão de acervo. A fita de cetim tem volume real e complica o 3D |

**O que as fotos permitem afirmar**
- **Tecido:** cru, num tom creme quente próximo de `#ECE4D3`. O aro é de madeira clara.
- **Pontos que parecem visíveis** **[confirmar a nomenclatura com o grupo]**:
  - rosinhas enroladas nas flores;
  - pétalas em ponto margarida nas folhas lilás;
  - ponto haste nos caules dourados e na caligrafia;
  - preenchimento em pontos longos no ícone (véu, auréola e pele), com direção de linha bem marcada.
- **Cores da peça piloto:**
  - azul-pervinca no fundo do ícone, perto de `#5E66B5`;
  - ocre dourado nas auréolas e hastes, perto de `#D49B2C`;
  - azul-marinho nas letras;
  - vermelho no manto;
  - verde-musgo e marrom no véu.
- **Peça da capela:** vinho nos nomes, perto de `#7B2A33`, verde nas palmeiras e no versículo, e uma cerca em espinha de peixe azul-marinho.
- **Resolução:** as fotos têm 1200 × 1600 px e compressão de aplicativo de mensagem. Servem para composição e para avaliar cor. **Não servem para macro nem para textura 3D.**

**O que falta para a etapa 3**
- Frente da peça piloto sem cavalete: a peça deitada sobre mesa ou presa na parede, câmera paralela ao tecido e luz difusa lateral.
- 2 ou 3 macros dos pontos (auréola, véu e uma rosinha), com luz rasante.
- Uma lateral (perfil do aro) e o verso.
- O diâmetro do aro em centímetros e o arquivo original da câmera, sem passar por mensageiro.
- Fotos de pelo menos uma peça de crochê e uma de aquarela, para o acervo ter as três categorias.

---

## 2. Dois tratamentos da mesma ideia

Nos dois tratamentos, a mesa de ateliê leva ao arquivo de peças e um fio liga uma ponta à outra. O que muda é **como a peça real entra na página**.

### Tratamento A — "Retrato na mesa"
A fotografia inteira da peça vira a abertura: bastidor, cavalete, tampo de madeira e parede, ocupando a tela de ponta a ponta. O texto fica numa coluna de papel ao lado (desktop) ou abaixo (celular). O fio nasce da borda da foto e desce até o acervo. No acervo, cada peça aparece com a foto em que foi fotografada.

- **Ganha:** autenticidade imediata, com o objeto no lugar onde foi feito. Usa as fotos sem recorte.
- **Perde:**
  - Cada foto tem um fundo diferente (madeira, sofá, estante), e o acervo fica desigual.
  - No celular, a peça encolhe dentro da cena e os pontos somem.
  - O cavalete compete com o bordado.
  - O 3D não consegue nascer da mesma imagem.

### Tratamento B — "Bastidor no papel" ✅ recomendado
A peça é **recortada pelo contorno do aro**, que é um círculo e permite um recorte limpo e preciso. Ela fica pousada sobre uma folha de linho, por cima do papel marfim da página, com uma sombra suave de luz lateral. A mesa é sugerida por materiais (papel, linho, etiqueta, fio) e não por uma foto de cenário. O fio sai do próprio bordado, continuando o caule dourado do raminho direito, atravessa o aro e desce até uma etiqueta de coleção. No acervo, todas as peças aparecem sobre o mesmo papel, cada uma recortada pelo próprio contorno (aro, borda do crochê ou folha da aquarela). A foto com contexto vai para a ficha.

- **Ganha:**
  - A peça ocupa 80–90% da largura no celular, o que deixa os pontos legíveis.
  - As três técnicas ficam num arquivo uniforme.
  - O círculo recortado é a mesma imagem que vira textura do disco 3D, e a troca entre foto e 3D fica invisível.
  - O fio nasce de uma linha que existe de verdade na peça.
- **Perde:** exige refotografar a frente sem o cavalete, porque o pé do cavalete cobre a borda inferior do aro nas fotos 01 e 03. O contexto real (mesa e casa) fica para a ficha.

**Por que escolho o B.** As fotos recebidas mostram peças bonitas em cenários que mudam a cada foto. O B **isola o que as três fizeram**, o bordado e os pontos, e dá a ele o maior tamanho possível em qualquer tela. É também o único tratamento em que o 3D é a continuação natural da imagem de abertura. O contexto continua na ficha, onde a visitante decide se quer a peça.

---

## 3. Paleta, tipografia e materiais

**Paleta da interface** (texto, botões, rótulos). Os valores do plano foram mantidos e conferidos contra o fundo:

| Token | Cor | Uso | Contraste sobre `--papel` |
|---|---|---|---|
| `--papel` | `#F3EBDB` | Fundo da página | — |
| `--linho` | `#E6DCC8` | Folha sob a peça e fundo dos cartões. Destaca o tecido creme do papel | — |
| `--tinta` | `#302820` | Títulos e texto | cerca de 12:1 |
| `--vinho` | `#783E45` | Links, botão principal, foco e o estado "selecionado" | cerca de 7:1 |
| `--oliva` | `#555B45` | Metadados (técnica, medidas) | cerca de 6:1 |
| `--fio` | `#C9932E` | **Só o fio e o ilhós da etiqueta.** Nunca texto, porque fica abaixo de 3:1 | decorativo |

**Ajuste proposto.** O tecido cru (`#ECE4D3`) é quase igual ao papel (`#F3EBDB`), e a borda da peça desaparece. Por isso a peça pousa sobre a folha de linho, ligeiramente mais escura, e ganha duas sombras: uma de contato curta e outra difusa, deslocada para a direita (luz vindo da esquerda). As cores azul, ocre e vinho **ficam só nas peças**. A interface não as copia, para que o bordado seja o único ponto de cor forte da tela.

**Tipografia**
- **Cormorant Garamond 500** para o nome Magnificat e os títulos. A itálica fica para a frase da home e para o nome de cada peça.
- **Instrument Sans 400/600** para texto corrido, botões e rótulos.
- **Rótulos de arquivo:** Instrument Sans 600, caixa alta, espaçamento de +0,08 em e números tabulares, por exemplo `ACERVO · Nº 001`, `BORDADO`, `Ø 30 CM`.

**Materiais**
- **Papel marfim:** com grão de ruído a 3–4% de opacidade.
- **Folha de linho:** sob a peça, com a borda levemente irregular.
- **Etiqueta de coleção:** cartão `#E4D3B4` com ilhós. O fio termina amarrado nela.
- **Luz:** sempre lateral esquerda, difusa. Nada de brilho especular.

---

## 4. Abertura — desktop (1440 × 900)

```
┌──────────────────────────────────────────────────────────────────────┐
│ Magnificat                                 Peças   Sobre   Contato    │  barra 64 px
│                                                                       │
│  BORDADO · CROCHÊ · AQUARELA            ┌───────── linho ─────────┐  │
│                                         │      ╭───────────╮      │  │
│  Magnificat                             │    ╱   bastidor    ╲    │  │
│                                         │   │   recortado     │   │  │
│  Feito à mão, para guardar.             │   │   Ø ≈ 560 px    │   │  │
│                                         │    ╲               ╱~~~~fio  │
│  Ver peças ↓                            │      ╰───────────╯   │  ⌇  │
│                                         └──────────────────────┘  ⌇  │
│  ─────                                                            ⌇  │
│  PEÇA EM DESTAQUE                     Mova o cursor sobre a peça   ⌇  │
│  Bastidor bordado à mão                                           ⌇  │
└──────────────────────────────────────────────────────────────────────┘
```

**Distribuição (grade de 12 colunas, margem de 64 px)**
- **Colunas 1–5, texto alinhado à esquerda e centralizado na vertical:**
  - sobretítulo `BORDADO · CROCHÊ · AQUARELA` (rótulo, oliva);
  - **Magnificat** (Cormorant 500, `clamp(88px, 9vw, 128px)`, tinta);
  - frase em Cormorant itálico de 30 px;
  - **Ver peças ↓** (Instrument Sans 600, 16 px, vinho, sublinhado de 1 px que engrossa no foco);
  - no pé da coluna, um bloco de legenda `PEÇA EM DESTAQUE / Bastidor bordado à mão`. A medida entra quando for confirmada.
- **Colunas 6–12:** folha de linho com o bastidor recortado (diâmetro de cerca de 560 px), deslocado 24 px para a direita do centro da folha e girado −2°, como se tivesse sido pousado à mão. O fio sai da base do caule dourado direito e escapa pela borda inferior direita da tela.

**Hierarquia:** a peça, depois Magnificat, depois a frase, depois "Ver peças", depois a legenda. O link "Ver peças" fica sempre acima da dobra.

---

## 5. Abertura — celular (390 × 844)

```
┌────────────────────────────┐
│ Magnificat          Peças ≡│  barra 56 px
│                            │
│ BORDADO · CROCHÊ · AQUAREL │
│ Magnificat                 │  56 px
│ Feito à mão, para guardar. │  22 px itálico
│                            │
│   ┌──── linho ────────┐    │
│   │   ╭─────────╮     │    │
│   │  │ bastidor  │    │    │  86 vw, sangra 6 vw à direita
│   │   ╰─────────╯ ~~~~~~~fio
│   └──────────────────┘     │
│ PEÇA EM DESTAQUE           │
│ Bastidor bordado à mão     │
│                            │
│ [ Ver peças            ↓ ] │  botão vinho, 48 px
│   Explorar em 3D ⟳         │  link secundário
└────────────────────────────┘
```

- Leitura linear: rótulo, nome, frase, peça, legenda e ações. O botão "Ver peças" ocupa a largura inteira e precisa caber na primeira tela, num aparelho de 390 × 844.
- A peça mede 86 vw (cerca de 335 px) e sai 6 vw pela direita. Essa assimetria herda a composição do desktop sem cortar o bordado: o corte cai no linho e no aro, nunca nos pontos.
- "Explorar em 3D" só carrega a cena quando tocado. Fora do modo 3D, a rolagem com um dedo nunca é capturada pela peça.

---

## 6. Abertura com imagem, estado com 3D e indicação de interação

**Estado inicial (imagem)**
- A imagem é um render da vista frontal do modelo 3D da peça de abertura, recortado pelo aro (v3). Antes valia o recorte da frente refotografada, em AVIF ou WebP com canal alfa, servido a 800 px no celular (no máximo 300 KB) e a 1200 px no desktop.
- O espaço da imagem é reservado com `width`/`height` e `aspect-ratio: 1`, para que o layout não pule.
- A sombra é feita em CSS, para poder ser reaproveitada pelo 3D.
- O primeiro carregamento é este e nada mais: **o 3D não entra no caminho crítico.**

**Estado com 3D**
- **Cena:** disco de tecido com a mesma imagem como textura, aro modelado pelas medidas e luz lateral esquerda. Sem pós-processamento, com `frameloop="demand"`.
- **Enquadramento registrado:**
  - A câmera é ajustada para que a vista frontal do 3D coincida pixel a pixel com a imagem.
  - Quando o primeiro quadro útil fica pronto, a troca é um cruzamento de 200 ms entre a foto e a cena.
  - A visitante não deve perceber a troca.
- **Desktop:** a peça acompanha o ponteiro com inclinação de no máximo ±8° na vertical e ±12° na horizontal, com amortecimento. Depois de 1,5 s parada, volta à frente. Arrastar gira até o limite liberado (±12° no piloto).
- **Celular:** o modo 3D abre no mesmo lugar da imagem, com uma barra de controles abaixo: `↺ Girar à esquerda` · `Girar à direita ↻` · `Voltar à frente` · `Fechar`. O arraste com o dedo só gira dentro desse modo.
- **Teclado:** a peça recebe foco (`tabindex=0`, anel de foco vinho de 2 px). As setas giram 6° por toque, `Home` volta à frente e `Esc` fecha o modo 3D no celular.

**Como indicar a interação**
- **Desktop:**
  - Quando o 3D fica pronto, aparece sob a peça o rótulo *"Mova o cursor sobre a peça"*, que some após a primeira interação.
  - Sobre a peça, o cursor vira a mãozinha de arrastar.
  - Não há giro automático de demonstração.
- **Celular:** o próprio link "Explorar em 3D ⟳" é a indicação, com ícone e texto e sem gesto escondido.
- **Movimento reduzido:** nenhum rótulo de cursor e nenhuma inclinação por ponteiro. O 3D continua disponível pelo link e gira apenas pelos botões, em passos sem animação.
- **Falha** (sem WebGL, GLB inválido ou conexão lenta): a imagem permanece, o link "Explorar em 3D" some e nenhuma mensagem de erro aparece na abertura.

---

## 7. Cinco momentos do percurso

| # | Momento | O que a visitante vê | O que pode fazer | Camadas que se movem | Movimento reduzido |
|---|---|---|---|---|---|
| 1 | **A mesa** (abertura) | Nome, frase e o bastidor pousado no linho. O fio sai do caule dourado | Inclinar a peça com o cursor ou abrir o 3D. Ir para "Ver peças" | Peça (inclinação), sombra (desloca no sentido oposto) e grão do papel (12–24 px de deslocamento em um trecho curto da rolagem) | Composição estática. Peça e fio já no lugar |
| 2 | **De perto** | A peça cresce para um detalhe e cede lugar a uma **macro real** dos pontos (auréola ou véu), com legenda curta sobre o ponto usado **[confirmar]** | Continuar rolando. Tocar na macro abre em tela cheia | Macro entra por cima com escala de 1,0 para 1,04 e opacidade. Folha de linho desliza 16 px | Macro exibida como figura fixa com legenda |
| 3 | **O fio** | O fio dourado se desenha pela página ao longo de cerca de 60 vh de rolagem, passa por um texto de transição de uma linha e termina amarrado numa etiqueta `ACERVO` | Rolar. O fio acompanha a rolagem nos dois sentidos | Traço do fio (comprimento proporcional à rolagem) e etiqueta (balanço de 2° ao receber o fio) | Fio desenhado por inteiro e parado, etiqueta já amarrada |
| 4 | **O acervo** | Arquivo em cartões de linho: recorte da peça, `Nº 001`, nome em itálico, técnica, medida e situação. Abas `Todas · Bordado · Crochê · Aquarela` em forma de etiqueta | Filtrar por técnica e abrir uma ficha | Cartões aparecem uma vez (opacidade e 8 px). No hover do desktop, o cartão sobe 4 px e a sombra abre | Cartões já visíveis e hover só com mudança de sombra |
| 5 | **A ficha** | Foto frontal grande, galeria com as fotos de contexto (mesa, estante, sofá), macros, técnica, pontos, medidas, autoria, situação e botão de contato **[pendente]**. Na peça piloto, "Explorar em 3D" | Navegar pela galeria (setas e teclado), abrir o 3D e entrar em contato | Galeria (deslize horizontal) e 3D sob demanda | Galeria sem deslize animado. 3D apenas pelos botões |

**Rótulos de interface:** `Ver peças` · `Explorar em 3D` · `Girar à esquerda` · `Girar à direita` · `Voltar à frente` · `Fechar` · `Todas` · `Bordado` · `Crochê` · `Aquarela` · `Ver ficha` · `Falar com a Magnificat` (oculto até o canal ser definido).

**Situação da peça:** `Peça entregue · referência` para as duas peças atuais. `Disponível` e `Sob encomenda` ficam previstos para peças futuras.

---

## 8. Frase da home

**Proposta:** *Feito à mão, para guardar.*

As duas peças recebidas foram feitas para guardar uma data, e a frase fala disso sem prometer nada que não foi confirmado. A linha descritiva do plano continua no sobretítulo, `BORDADO · CROCHÊ · AQUARELA`, e na meta descrição: "Bordado, crochê e aquarela feitos à mão."

**Alternativas:** *Ponto a ponto, à mão.* · *Bordado, crochê e aquarela feitos à mão.* (a frase original do plano)

---

## 9. Critérios para aceitar ou rejeitar a primeira demonstração

**Aceitar se:**
1. No celular de 390 × 844, a primeira tela mostra o nome, a frase, a peça inteira e o botão "Ver peças", sem rolar.
2. A borda do bastidor se distingue do fundo em todas as telas, porque o tecido creme não se funde ao papel.
3. Na comparação lado a lado com a foto 03, as cores batem:
   - o azul-pervinca não puxa para roxo;
   - o ocre não vira laranja;
   - a pele não fica acinzentada;
   - nada fica mais saturado que a foto.
4. Na abertura do desktop, a direção dos pontos longos da auréola e do véu é visível sem zoom.
5. O aro é um círculo, não uma elipse: os diâmetros horizontal e vertical diferem menos de 1%. O recorte não deixa halo do fundo nem resto do cavalete.
6. A troca entre imagem e 3D não é percebida: a posição, o tamanho e a cor coincidem na vista frontal.
7. O fio parece linha (1,5–2 px, cor ocre, com leve irregularidade e terminando amarrado na etiqueta), e não uma barra de progresso.
8. Com movimento reduzido, a página mostra a composição completa, sem elemento faltando.
9. Nas imagens derivadas, a área dos nomes retirados não deixa mancha, borrão nem trama repetida visível a 100%.

**Rejeitar se:**
- O 3D tiver brilho plástico, sombra pesada ou textura esticada na borda do disco.
- A inclinação passar de ±12° no piloto ou mostrar lateral e verso que não foram fotografados.
- Qualquer parte gerada por IA aparecer como se fosse a peça real.
- O layout pular ao carregar (CLS acima de 0,1) ou a abertura depender do 3D para aparecer.
- A rolagem com um dedo no celular for capturada pela peça fora do modo 3D.

---

## 10. Pendências para o grupo

**Resolvidas na v2:** grafia, autoria, nomes dos casais, data, disponibilidade, uso do ícone e escolha da peça piloto (ver "Decisões do grupo").

| Item | Situação |
|---|---|
| Contato | Canal a definir pelo grupo. O botão fica oculto até lá. |
| Títulos, pontos e medidas | Provisórios no código. Revisar com Clara Maria antes de publicar. |
| Fita da capela | Confirmar se é porta-alianças, para a descrição da ficha. |
| Fotos da peça piloto | Frente sem cavalete, 2 ou 3 macros, lateral, verso e arquivos originais da câmera. |
| Ícone dourado | Fotos a caminho. Confirmar técnica e autoria. |
| Crochê e aquarela | Ao menos uma peça de cada técnica. |

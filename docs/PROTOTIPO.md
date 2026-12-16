# Protótipo navegável — registro de testes

Protótipo experimental: introdução com a logo → ateliê com a peça em 3D → três estações (Bordado, Crochê, Aquarela) → Acervo.
Testado em 11/12/2026 sobre o **build de produção** (`npm run build` + `astro preview`, porta 4322), no navegador embutido do app (Chromium).

## Como rodar

```
npm run dev            # desenvolvimento, porta 4321
npm run build          # gera dist/
npx astro preview --port 4322
```

Parâmetros de teste (só alteram o comportamento da página aberta com eles):

| Parâmetro | Efeito |
|---|---|
| `?atraso=5000` | segura o carregamento do 3D por 5 s (simula rede lenta) |
| `?glb=falha` | aponta para um GLB inexistente (simula falha do modelo) |
| `?webgl=0` | finge que o navegador não tem WebGL |
| `?movimento=reduzido` | aplica a versão de movimento reduzido sem mudar o sistema |

A introdução aparece uma vez por sessão do navegador (`sessionStorage`, chave `magnificat:intro`). Para revê-la, feche a aba ou rode `sessionStorage.clear()` no console.

## Quando o modelo aparece já na entrada

O 3D substitui a imagem de reserva **sem salto visual** (a imagem é um render do mesmo enquadramento da câmera) quando:

1. o navegador tem WebGL;
2. o usuário não pediu economia de dados (`Save-Data`);
3. o GLB (2,1 MB) e o código 3D (256 KB gzip) chegam antes do teto da introdução, que é de **2 s contados do início da navegação**.

Com tudo isso, a introdução sai já com o 3D pronto (medido: `saiuEmMs` ≈ 1 860 ms no desktop e 1 890 ms no celular, com `peca3d: pronto`).
Se o 3D não chega a tempo, a introdução sai no teto mesmo assim, a imagem de reserva fica na mesa e o 3D entra depois (medido com `?atraso=5000`: imagem até ~6 s, depois o 3D).
Sem WebGL, com Save-Data ou com movimento reduzido sem WebGL, a imagem fica e nada de three.js é baixado.

## Pesos (build de produção)

| Arquivo | Peso |
|---|---|
| `modelos/bastidor-magnificat.glb` (Meshopt, texturas WebP 2048, ~118 mil triângulos) | 2 160 KB |
| `pecas/bastidor-magnificat-frente-1200.webp` / `-800.webp` (imagem de reserva) | 125 / 67 KB |
| `atelie/aquarela-estudo-marca.webp` | 84 KB |
| `atelie/bordado-icone.webp` | 59 KB |
| `atelie/bordado-macro.webp` | 32 KB |
| `atelie/bordado-ramo.webp` | 27 KB |
| `atelie/croche-trama-provisoria.svg` | 36 KB |
| `marca/logo-magnificat.png` / `monograma-96.png` | 81 / 8 KB |
| JS do visualizador 3D (three + R3F + drei), carregado sob demanda | 972 KB (256 KB gzip) |
| JS do React/Astro client | 200 KB (62 KB gzip) |
| JS da introdução (inclui Motion) | 76 KB (28 KB gzip) |
| JS das estações | 7 KB (3 KB gzip) |
| `index.html` + CSS | 28 + 25 KB |

O primeiro quadro útil (logo, papel, imagem de reserva) depende só do HTML, do CSS, da logo e da imagem de 800/1200 px, que são pré-carregadas.

## Material provisório

Tudo aparece na página com o selo **Provisório** e está listado no rodapé.

- **Imagem de reserva do Bastidor Magnificat:** é um render do modelo, não uma foto. A foto real da peça ainda não existe.
- **Trama de crochê:** ilustração vetorial gerada, no lugar de uma peça real do grupo.
- **Estudo da marca:** a estação Aquarela usa a digitalização da logo original em nanquim e aguada, no lugar de uma aquarela de catálogo.
- **Detalhes técnicos** (medidas, pontos, materiais), **autoria** e **contato** são provisórios; o contato aparece como "Canal a definir".
- **Texturas de linho, madeira e papel:** procedurais (SVG), não fotografadas.
- **Recortes da peça Virgem com o Menino:** são reais (fotos 01 e 03), mas os recortes excluem os nomes e a data.

## O que foi efetivamente verificado

Desktop 1440×900 e celular 375×812 (emulação do navegador com toque e user agent Android).

| Cenário | Desktop | Celular | Como |
|---|---|---|---|
| Primeira visita: introdução com revelação de tinta, saída ≤ 2 s, ateliê revelado | ✅ | ✅ | capturas + log `[magnificat] introdução` |
| Visita repetida na mesma sessão: sem introdução | ✅ | — | `data-intro="pular"`, overlay oculto |
| Botão "Pular introdução" | ✅ | — | clique programático no botão: sai em ~250 ms e libera a rolagem |
| Links diretos `/#croche` e `/#aquarela` (vindo de outra página, sessão limpa): sem introdução, seção no topo | ✅ | — | posição da seção e `data-intro` |
| Rolagem para frente e para trás nas estações: `--p`, planos e transição sombra→pigmento são reversíveis | ✅ | ✅ | valores medidos indo e voltando |
| Barra marca a estação atual e nada no topo | ✅ | ✅ | `aria-current` |
| Rede lenta (`?atraso=5000`): imagem de reserva, introdução sai no teto, 3D entra depois | ✅ | — | **simulada** por parâmetro, não por limitação real de rede |
| Falha do GLB (`?glb=falha`): imagem fica, sem canvas nem controles, acervo intacto | ✅ | — | estado `falhou` |
| Sem WebGL (`?webgl=0`): imagem fica, nenhum código 3D baixado | ✅ | — | estado `indisponivel`, lista de recursos |
| Movimento reduzido: sem introdução, estações estáticas, sem inclinação pelo cursor, botões de giro mantidos | ✅ | — | **simulado** com `?movimento=reduzido` |
| 3D automático no celular, `touch-action: pan-y` (rolagem vertical preservada), botões de 44 px, sem rolagem horizontal | ✅ | ✅ | estilos e medidas |
| Página de peça no celular: imagens e links | — | ✅ | captura |

### Não verificado

- Aparelho real (iPhone/Android físico), Safari e Firefox.
- Rede lenta real (3G ou limitação do DevTools): só a simulação por parâmetro.
- A preferência de movimento reduzido do sistema operacional: testada só a classe equivalente. Ela aplica as mesmas regras CSS, mas por caminho diferente.
- Gestos de toque reais (arrastar para girar): no celular só foram verificados os estilos e os botões.
- Leitor de tela de ponta a ponta: verificados os rótulos e a árvore de acessibilidade, não a leitura com NVDA ou VoiceOver.
- Desempenho em celular de entrada (GPU fraca) com o GLB de 2,1 MB.

---

## Rodada 2 — imagens de cenário (12/12/2026)

As imagens geradas no Antigravity (lotes 1 a 4, parcial) foram integradas em `public/atelie/cenario/`, por cima do cenário em CSS. Se uma imagem falha, o CSS por baixo continua visível.

### Arquivos e pesos

| Arquivo | Dimensões | Alfa | Peso |
|---|---|---|---|
| `intro-papel.webp` | 1024 × 1024 | não | 37 KB |
| `atelie-fundo-desktop.webp` | 1344 × 756 | não | 45 KB |
| `atelie-fundo-mobile.webp` | 864 × 1152 | não | 47 KB |
| `atelie-borda.webp` | 1344 × 756 | sim | 77 KB |
| `bordado-linho.webp` | 1120 × 630 | não | 111 KB |
| `bordado-fio.webp` | 1344 × 756 | sim | 24 KB |
| `croche-trama.webp` *(estudo interno)* | 800 × 800 | sim | 179 KB |
| `croche-sombra.webp` *(estudo interno)* | 560 × 560 | sim | 83 KB |
| `aquarela-pigmento-aberto.webp` *(estudo interno)* | 768 × 768 | sim | 152 KB |
| `acervo-papel.webp` | 1344 × 756 | não | 19 KB |
| **Total** | | | **773 KB** (antes da compressão: 1,4 MB) |

`croche-trama`, `croche-sombra`, `aquarela-pigmento-aberto` e `bordado-linho` foram reduzidos ao tamanho em que aparecem na tela e recomprimidos. Os arquivos originais estão nas pastas `cenario-lote-*` do Antigravity.

Na primeira tela entram só `intro-papel` (na primeira visita), `atelie-fundo-*` (uma das duas, escolhida pelo `<picture>`) e `atelie-borda`. As demais imagens carregam sob demanda (`loading="lazy"`). A foto de fundo do ateliê não tem prioridade alta, para não disputar banda com a imagem da peça e a logo.

### Ajustes feitos na revisão

- **Ateliê:** a foto tem o horizonte da mesa em cerca de 70%, e o suporte ficava flutuando na borda de trás da mesa. A nova variável `--apoio: 76%` põe o bastidor sobre o pano de linho. O recorte `atelie-borda` foi descido para o primeiro plano, para não cortar o pano no meio.
- **Ateliê, celular:** um bloco de CSS duplicado, colado dentro da media query, foi removido.
- **Bordado:** o fio fotográfico passava grosso sobre o rosto da Virgem. Ele agora fica no plano do linho, atrás da obra, aparece no começo da estação e some antes de `--p = .74`.
- **Aquarela:** a mancha de pigmento ficava escondida atrás da obra e aparecia como uma borda suja em volta da moldura. O núcleo foi para o lado da obra, perto do pincel. No movimento reduzido a mancha continua centrada no ponto certo.

### Verificado nesta rodada (build de produção, `localhost:4322`)

- **Desktop 1440×900:**
  - primeira visita: a introdução sai em 1 855 ms com `peca3d: pronto`;
  - ateliê com o bastidor sobre o linho;
  - estações e Acervo percorridos em capturas.
- **Rede lenta simulada (`?atraso=5000`):** a introdução sai em 1 857 ms com a imagem de reserva, e o 3D entra por volta de 7 s.
- **`?glb=falha`:** a imagem de reserva fica e não há canvas.
- **Imagens de cenário ocultas** (todas as `/cenario/` com `visibility: hidden`): o cenário em CSS aparece e a peça continua apoiada no linho.
- **`?movimento=reduzido`:** a Aquarela fica estática, com a mancha ao lado da obra.
- **Celular 390×844:**
  - o `<picture>` carrega `atelie-fundo-mobile.webp`;
  - `atelie-borda` fica oculta (abaixo de 420 px);
  - não há rolagem horizontal;
  - 3D pronto em cerca de 0,9 s ao recarregar com cache;
  - estações percorridas em capturas.

### Pendências

- Ainda não geradas: `aquarela-papel`, o estado contido de `aquarela-pigmento` e `aquarela-canto`. Até lá, a Aquarela usa o papel em CSS e um único estado da mancha. Existe um `aquarela_pigmento_contido_*.jpg` na pasta do Antigravity, mas não foi validado nem integrado.
- **Celular, Aquarela:** a obra ocupa quase toda a largura, e a mancha aparece só na borda direita.
- **Crochê:** a sombra da trama (`croche-sombra`) ficou discreta sobre a madeira escura.
- Não testado: aparelho físico, Safari, Firefox e rede lenta real.

---

## Rodada 3 — percurso imersivo (12/12/2026)

Pedido do grupo: menos "rolagem simples", mais um mundo de arte para atravessar. Nenhuma imagem nova foi adicionada; tudo é CSS, SVG e Motion sobre o que já existia. O canvas continua reservado à peça de abertura.

### O que acontece agora

| Momento | Animação | Onde roda |
|---|---|---|
| Introdução → ateliê | A logo cresce como se a câmera atravessasse o cruzamento do M (escala 1 → 9), e o papel se abre em círculo a partir dali (íris), revelando o ateliê. A sala ainda desliza um pouco para dentro (`scale` 1,16 → 1). | desktop e celular |
| Ateliê em repouso | Poeira suspensa flutuando na luz da janela (18 grãos, só CSS). | desktop e celular |
| Ateliê → Bordado | **Mergulho no bastidor:** ao rolar, a câmera avança até o centro da peça (até 12×), o texto sai para a esquerda e o linho do Bordado se abre como um aro a partir do centro do bordado. A seção ganha altura extra (215vh) com palco fixo. | só desktop |
| Bordado | Uma agulha de aço puxa o fio dourado pelo linho, seguindo a ponta do traço e girando na direção da costura. | desktop e celular |
| Crochê | A trama se faz do centro para fora, volta a volta, enquanto gira e assenta na mesa; a agulha de crochê trabalha junto. | desktop e celular |
| Aquarela | A obra floresce no papel com a borda irregular de uma mancha molhada e termina intacta, sem máscara; o pincel vem junto. | desktop e celular |
| Saída de cada estação | A estação que sai recua como uma folha na pilha (escala, cantos arredondados, sombra). | desktop e celular |
| Acervo | As fichas pousam na mesa uma a uma, levemente giradas; o título se revela da esquerda para a direita. | desktop e celular |
| Cursor | Um fio dourado segue o mouse como linha presa à mão; parado, ele se recolhe e o laço de animação para. | só ponteiro fino |

O crochê e a aquarela usam o progresso de **entrada** da seção (`--p-entrada`). Assim, a animação acontece enquanto a estação sobe para a tela, e um link direto (`/#croche`, `/#aquarela`) já chega com a obra completa.

### Correções feitas no caminho

- **Introdução:** a saída nunca aparecia. A regra CSS só exibia o overlay em `data-intro="mostrar"`, e ele sumia de uma vez ao passar para `saindo`. Agora fica visível durante a saída. O log passou a registrar `comecouEmMs` (início da saída) além de `saiuEmMs` (fim).
- **3D:** o R3F remedia o canvas a cada rolagem com `getBoundingClientRect`, que inclui transformações CSS. No mergulho isso redesenhava a peça deslocada e criaria um buffer de quase 6 000 px. Agora o canvas usa `resize={{ scroll: false }}`, e durante o mergulho a imagem registrada ao pixel substitui o canvas (`data-mergulhando`).

### Verificado (build de produção, 1440×900 e 390×844)

- **Introdução:** amostras de 150 em 150 ms mostram a saída começando em 0,9 s (3D já em cache), a logo chegando a cerca de 7× com a íris em 0,96, e a remoção em cerca de 2,3 s. O ateliê aparece com o 3D pronto.
- **Mergulho:**
  - capturas em `--m` = 0,16, 0,42, 0,61 e 0,70 mostram a câmera centrada no bastidor e o aro de linho se abrindo a partir do centro;
  - de volta ao topo, o canvas mede 834 px e mantém o estado 3D.
- **Bordado:** a agulha segue a ponta do fio e fica oculta no início e no fim do traço.
- **Crochê e Aquarela:** crescimento e florescimento capturados no meio da entrada; com `--p` ≥ 0,2, as obras aparecem completas.
- **Fio do cursor:** com eventos `pointermove` sintéticos o caminho é desenhado; parado, ele se recolhe ao ponto do cursor.
- **Movimento reduzido (`?movimento=reduzido`):**
  - sem introdução, poeira, mergulho, fio do cursor ou animação do acervo;
  - ateliê em altura normal;
  - crochê e aquarela completos e sem máscara.
- **Celular:**
  - sem mergulho (ateliê em altura normal, palco relativo), sem fio do cursor;
  - poeira, crochê crescendo e recuo das estações funcionando;
  - sem rolagem horizontal.

### Não verificado

- Fluidez (fps) em máquina modesta e em celular real. O mergulho escala a cena inteira, com a foto de fundo, e as máscaras da aquarela são recalculadas a cada quadro.
- Safari: `mask-image` com duas camadas e a propriedade `scale`.
- O fio do cursor com mouse físico; só foi testado com eventos sintéticos.

## Rodada 4 — logo desenhada, transformação em bordado e costura da página (12/12/2026)

Pedido: começar só com a logo, que aparece como desenho animado; na rolagem, ela se transforma na área do Bordado, onde está o objeto 3D; e a página inteira é "costurada" à medida que se rola.

### O que acontece agora

- **Abertura (`Abertura.astro`)** substitui a introdução sobreposta e o ateliê.
  - A logo foi vetorizada (`scripts/vetorizar-logo.mjs`, potrace 2.1.8, como dependência de desenvolvimento) em 49 contornos, em `src/data/logo-tracos.json` (63 KB).
  - Cada contorno é traçado com `stroke-dashoffset`, de cima para baixo. Depois a tinta preenche a logo (um único caminho com `evenodd`, para manter os vazios) e aparecem a frase e a dica de rolagem.
  - O desenho é só CSS: funciona mesmo se o JS falhar.
  - Na primeira visita da sessão o desenho é completo, em cerca de 2,5 s. Nas seguintes, o mesmo desenho é mais rápido (`data-abertura="rapida"`).
- **Transformação** (palco fixo de 300vh, progresso `--m`):
  - a tinta vira pontos corridos dourados que correm com a rolagem;
  - o papel vira linho;
  - um aro de bastidor se fecha em volta da logo;
  - a logo desliza e encolhe até o aro desenhado cair sobre o aro do bastidor em 3D (medido no navegador);
  - o linho se abre em círculo a partir do bastidor, revelando a mesa;
  - entram o texto e os controles da estação Bordado.
- **Bordado de perto:** a antiga estação Bordado continua como `#bordado-pontos` ("Ponto a ponto"). O link "Bordado" da barra e o link da ficha da peça (`/#bordado`) caem direto no estado final, com a peça em 3D.
- **Costura da página (`Costura.astro`):**
  - uma linha de pontos corridos desce pela margem e, a cada troca de seção, atravessa a página em viés, como a costura entre dois panos;
  - a agulha vai à frente, na altura de leitura (62% da tela), e os pontos ficam para trás;
  - o traçado é refeito quando a altura da página muda.
- **Imagem nova:** `abertura-linho.webp` (118 KB) é a mesma foto de linho sem a marca de aro, que competia com o aro desenhado.
- **Desempenho:**
  - a trama do crochê perdeu o `drop-shadow` animado, e a máscara agora está só na trama;
  - a saída das estações não anima mais o raio da borda;
  - objetos que se movem ganharam camada própria;
  - o mergulho que escalava a cena inteira foi removido.
- **Removidos:** `Intro.astro` e `Atelie.astro`.

### Verificado (build de produção, painel visível)

- **Desenho da logo:** capturas em 0,8 s, 1,6 s e 4 s mostram os traços, depois a tinta, a frase e a dica, sem erros no console.
- **Transformação:** capturas em `--m` = 0,2, 0,45, 0,66, 0,78 e 1, todas coerentes. No fim, a peça está em 3D, "Bordado" fica marcado na barra e os controles aparecem.
- **Quadros** (rolagem automática de 24 px por quadro, 1440×900): média de 7,9 a 8,5 ms em todos os trechos (abertura, pontos, crochê, aquarela e acervo), sem nenhum quadro acima de 33 ms. Na rodada 3, o crochê levava 86 ms e o mergulho 52 ms.
- **Costura:** o caminho atravessa nas fronteiras (2700, 5040, 7380 e 9720 px); a agulha fica na ponta e se orienta pela curva.
- **`/#bordado`:** chega com `--m` = 1 e a peça em 3D. **`?glb=falha#bordado`:** a imagem e o selo de reserva aparecem.
- **Movimento reduzido:** a logo já aparece pronta, a cena do Bordado vem logo abaixo, a costura aparece inteira sem agulha e há 0 animações ativas.
- **Celular (390×844):** desenho, linho, aro e bastidor coerentes, sem rolagem horizontal.

### Não verificado

- Celular real e máquina modesta; as medições acima são de um computador com tela de 120 Hz.
- Safari: máscara radial com `calc` aninhado e `pathLength` nos traços da logo.
- O encaixe da logo sobre o bastidor depende das medidas do primeiro carregamento. Ele é refeito ao redimensionar, mas não foi testado girando um celular.

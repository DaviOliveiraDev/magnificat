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

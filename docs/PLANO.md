# Magnificat — plano criativo e técnico

## A proposta

**Uma mesa de ateliê que se abre conforme você percorre a página.** A Magnificat, criada por Clara Maria, Maria Cecíliia e Laura, reúne bordado, crochê e pintura em aquarela. A pessoa começa diante de uma peça, aproxima-se dos pontos e da textura e chega a um catálogo organizado como um arquivo de obras.

O gesto que dá identidade à experiência é **um fio que acompanha a passagem da mesa para o catálogo**. Ele nasce perto do bastidor, acompanha um trecho da rolagem e termina numa etiqueta de coleção. Na tela inicial, a peça responde aos movimentos do ponteiro com uma inclinação curta. Mais abaixo, as fotos macro assumem o primeiro plano. A peça guia a experiência e a navegação continua disponível o tempo todo.

**Direção visual.** Vintage de ateliê de costura e caderno de aquarela. Papel marfim `#F3EBDB`, tinta escura `#302820`, vinho `#783E45` e verde oliva `#555B45`, a ajustar ao ver as peças. Luz lateral difusa e grão discreto nas superfícies. Cormorant Garamond para os títulos e Instrument Sans para textos, medidas e botões. A cor e a textura da obra vêm das fotos originais. Composição assimétrica no desktop, com uma leitura linear no celular.

## O que entra na primeira versão

| Área | Conteúdo e interação |
|---|---|
| Abertura | Nome Magnificat, frase curta, peça de destaque e link “Ver peças”. Sugestão de frase para validação: “Bordado, crochê e aquarela feitos à mão.” |
| Da mesa ao acervo | Transição com o fio e uma foto macro real. O movimento ocupa um trecho curto da rolagem. |
| Acervo | Uma coleção pequena, inicialmente 3 a 6 peças se houver fotos suficientes. Categorias Bordado, Crochê e Aquarela. Cada cartão abre a ficha da peça. |
| Ficha | Foto frontal e detalhes reais, técnica, medidas, disponibilidade e autoria quando confirmadas. Botão de contato quando o canal estiver definido. Visualizador 3D opcional para a peça piloto. |
| Sobre e contato | Apresentação de Clara Maria, Maria Cecíliia e Laura com história, fotos e canal que elas aprovarem. |

A primeira versão assume um catálogo com contato direto. Caso as três queiram compra imediata, o checkout e a gestão de estoque entram como uma decisão própria depois do protótipo. Confirmar também a grafia pública dos nomes, a autoria de cada peça e se haverá encomendas.

## Como transformar as fotos

Arrumar primeiro as fotos em pastas por peça. Guardar os originais intactos e registrar, para cada peça, nome, técnica, medidas, frente, lateral, verso e close disponíveis. Cada imagem derivada aponta para o original correspondente. Fotos de catálogo servem para confirmar desenho, contorno, cor e acabamento.

| Peça | Caminho inicial | Quando ampliar |
|---|---|---|
| **Bordado em bastidor** | Modelar o aro e o disco de tecido no Blender a partir das medidas. Aplicar a foto frontal reta como textura, corrigindo perspectiva. Se necessário, testar um mapa de relevo sutil com base num close real. Exibir uma inclinação inicial de até ±12° e oferecer a macro real na ficha. | Com foto lateral e do verso, modelar a espessura e o acabamento observados. Liberar ângulos maiores depois de validar esses detalhes. |
| **Crochê** | Para peça plana ou aberta, usar recorte fiel, com transparência entre os pontos, sombra e movimento 2,5D. Para uma peça volumétrica e firme, testar fotogrametria se houver cobertura de vários ângulos. | Comparar os vazios do tecido, bordas e a silhueta com as fotos. Se a malha fechar buracos ou borrar pontos, manter a galeria real ou apresentar um volume simplificado de ângulo limitado. |
| **Aquarela** | Digitalização ou foto frontal corrigida sobre plano fino no Blender ou em camadas HTML. A profundidade vem do papel, da moldura ou da sombra. Usar uma imagem de detalhe para mostrar pigmento e textura. | Testar uma leve curvatura do papel apenas se ela existir na peça. Conferir se o balanço de branco conserva os tons originais. |

**Com uma foto frontal**, o resultado pode ser recorte com profundidade visual (2,5D) ou uma geometria simples com a frente fotografada. Se uma ferramenta gerar laterais a partir da foto, trate essas vistas como estudo. Para publicar uma rotação completa, fotografe e confira lateral e verso. Um carrossel com fotos reais por ângulo também pode resolver a inspeção.

**Para refotografar**, use luz suave e constante, mantenha a obra imóvel, faça uma foto frontal alinhada, macros e fotos laterais. Para fotogrametria, faça voltas em duas alturas com boa sobreposição entre tomadas, como ponto de partida cerca de 70% a 75% seguindo a orientação da ferramenta. Confira os pontos vazados e as regiões finas antes de investir na limpeza da malha. Use as capturas originais no processamento. [Guia de captura do Polycam](https://learn.poly.cam/hc/en-us/articles/27425185907348-How-to-Use-Object-Mode).

**Pacote por peça piloto.** Foto frontal de referência, imagem estática para a página, macro, recorte transparente quando necessário e GLB quando houver cena 3D. Para o GLB, aplique as transformações, centralize o pivô para a inspeção, use escala baseada nas medidas, exporte materiais compatíveis e reabra o arquivo no visualizador web. Compare frente e ângulos liberados com as fotos. Comece com texturas de 1K ou 2K, conforme o detalhe, e experimente KTX2 apenas se o peso ou a memória justificarem. Refaça a comparação visual após comprimir. [Blender glTF](https://docs.blender.org/manual/en/3.0/addons/import_export/scene_gltf2.html) · [Khronos KTX2](https://www.khronos.org/news/press/khronos-ktx-2-0-textures-enable-compact-visually-rich-gltf-3d-assets).

## Tecnologia recomendada

**Astro + TypeScript + CSS + React nas ilhas interativas + Three.js via React Three Fiber + Motion nas seções que exigem sincronização com a rolagem. Blender para preparar GLB.** É uma boa combinação para um catálogo editorial cujo texto, imagens e links podem sair como HTML estático. As ilhas do Astro permitem carregar JavaScript onde a experiência pede interação. Na documentação consultada, React Three Fiber v9 é a combinação estável para React 19. Fixar as versões compatíveis no lockfile. [Ilhas no Astro](https://docs.astro.build/en/concepts/islands/) · [Compatibilidade do React Three Fiber](https://r3f.docs.pmnd.rs/getting-started/introduction).

| Camada | Escolha |
|---|---|
| Páginas e catálogo | Astro com dados locais tipados, páginas de peça e imagens responsivas. Hospedagem estática quando o projeto estiver pronto para publicação. |
| Movimento | CSS para interações simples de interface. Motion para mapear o avanço da rolagem à posição do fio e das camadas, com movimento reduzido respeitado. [Rolagem](https://motion.dev/docs/react-use-scroll) · [Movimento reduzido](https://motion.dev/docs/react-use-reduced-motion). |
| 3D | Um canvas ativo por vez, carregado sob demanda. Começar com WebGL, uma iluminação simples e sem pós-processamento. Usar renderização sob demanda quando a cena puder repousar. [React Three Fiber e desempenho](https://r3f.docs.pmnd.rs/advanced/scaling-performance). |
| Expansão | Considerar Next.js se a Magnificat evoluir para uma aplicação baseada em React com fluxo de compra, área autenticada ou integrações que justifiquem a mudança. Se o protótipo revelar cenas sincronizadas complexas, avaliar GSAP ScrollTrigger para elas. |

### Como o movimento se comporta

- **Desktop.** A foto aparece no primeiro carregamento. A cena substitui a apresentação estática visualmente quando o primeiro quadro útil estiver pronto. Testar um deslocamento de cerca de 12–24 px na camada decorativa durante um trecho curto de rolagem. Rotação da peça responde à inspeção e repousa ao terminar.
- **Celular.** A foto faz a abertura. O botão “Explorar em 3D” carrega a cena sob demanda. A rolagem de um dedo continua natural fora da inspeção. Oferecer controles visíveis para girar e retornar à posição inicial, acessíveis também por teclado.
- **Movimento reduzido e falhas.** Exibir composição estática quando a preferência estiver ativa. Se o 3D estiver indisponível, a foto já presente e a galeria continuam a funcionar. Testar com WebGL indisponível, GLB inválido e conexão lenta. Cabeçalhos, texto da ficha e links são HTML.
- **Metas iniciais do piloto.** Mirar até 300 KB na imagem principal servida ao celular e até 2 MB transferidos no GLB piloto, podendo ajustar depois de conferir os pontos e a textura. Medir a home sem o 3D no caminho crítico. Usar LCP até 2,5 s e CLS até 0,1 como metas de experiência em produção, com os ensaios locais e em celular real registrados à parte. [Web Vitals](https://web.dev/articles/vitals).

## Ordem de trabalho

| Etapa | Estimativa de trabalho | Entrega para avançar |
|---|---|---|
| **1. Escolher a peça** | ½ dia | Fotos reais de uma peça por técnica, seleção da peça piloto e uma frase sobre o que a visitante deve sentir ou conseguir fazer. |
| **2. Fechar a direção** | ½ a 1 dia | Claude explora dois tratamentos da mesa de ateliê. Nano Banana cria referências de papel e luz. O grupo aprova uma abertura em desktop e celular com as fotos reais como referência. |
| **3. Fazer o experimento central** | 1 a 3 dias | Codex monta a home experimental. Blender produz o GLB da peça piloto. Comparar a mesma abertura com foto, 2,5D e 3D no celular e no desktop. Aprovar a solução que torna a peça mais legível e torna a entrada no acervo fácil de encontrar. |
| **4. Construir o catálogo** | 2 a 4 dias | Codex implementa fichas, páginas, galeria e contato aprovado. Clara Maria, Maria Cecíliia e Laura conferem arte, conteúdo, créditos e disponibilidade. |
| **5. Revisar e preparar entrega** | 1 a 2 dias | Conferir gestos, carregamento, teclado e versão com movimento reduzido em prévia. Registrar os resultados e fechar os ajustes. |

Estimativas para uma primeira versão com poucos produtos. Refotografar e limpar malhas de crochê pode alongar a etapa 3. Espere pela avaliação da peça piloto antes de repetir o processo nas outras obras.

## Papéis das três IAs

- **Claude Opus 5.5** detalha a direção de arte, roteiriza o percurso e revisa o protótipo lendo cada tela como visitante. A entrega inicial é um brief aprovado pelo grupo. [Claude Opus 5.5](https://www.anthropic.com/claude-opus-5-5).
- **Antigravity com Nano Banana 3** cria estudos de cenário, recortes experimentais e texturas de ambiente. A saída do Nano Banana é imagem. O volume publicável é modelado ou reconstruído com ferramentas 3D a partir de fotos reais. [Nano Banana 3 no Antigravity](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/).
- **Codex** mantém a implementação no repositório, integra os arquivos aprovados, compara as três versões do piloto e verifica a experiência no navegador. Trabalha a partir deste plano e do brief aprovado.

Use o [arquivo de prompts](PROMPTS.md) na ordem das etapas. O material mais útil para começar é a melhor foto frontal de cada técnica e, do provável piloto, uma lateral e um close. Se houver bastidor e a foto mostrar bem a trama, ele é a primeira aposta para a abertura.

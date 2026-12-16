# Magnificat — prompts prontos para usar

Anexe o **PLANO.md** a cada ferramenta. Troque os campos entre colchetes quando houver material e mantenha como pendente o que ainda for desconhecido. As telas e fotos reprovadas podem ficar como referência interna. A ficha de produto usa arquivos aprovados pelo grupo.

## 1. Claude Opus 5.5 — direção de arte e storyboard

```text
Você é diretor de arte e designer de interação da Magnificat, grupo criado por Clara Maria, Maria Cecíliia e Laura. Elas fazem bordado, crochê e pintura em aquarela. Leia o PLANO.md e analise as fotos reais anexadas [FOTOS]. Informe quais materiais você conseguiu avaliar. Preserve a grafia dos nomes e peça confirmação no brief onde houver dúvida.

Explore dois tratamentos da mesma ideia: entrar num ateliê vintage a partir da logo e atravessar estações de Bordado, Crochê e Aquarela até chegar ao acervo. Use luz suave, tipografia editorial e transições que nascem dos materiais. O percurso deve ser legível em uma tela de celular. Escolha o tratamento que faz as peças reais aparecerem melhor e explique sua escolha ao grupo.

Entregue uma proposta de abertura para desktop e outra para celular, com distribuição de elementos, hierarquia, tipografia, paleta, materiais e rótulos. Descreva a entrada com a logo, a revelação da peça em 3D, a passagem pelas três técnicas e a chegada ao acervo. Para cada um, indique o que a visitante vê, o que pode fazer, quais camadas se movem e a versão com movimento reduzido. Especifique a abertura com imagem, o estado com 3D e como indicar interação. Proponha uma frase curta para a home e critérios visuais para aceitar ou rejeitar a primeira demonstração. Use somente fatos fornecidos sobre o grupo e sinalize autoria, disponibilidade e canal de contato pendentes.
```

## 2. Antigravity / Nano Banana 3 — ambiente do ateliê

```text
Crie um estudo fotográfico de cenário para a abertura de Magnificat, um pequeno ateliê de bordado, crochê e aquarela. Use o brief visual anexo [BRIEF]. Enquadramento levemente superior, composição assimétrica, luz de janela difusa lateral, papel marfim com grão fino, linho cru e madeira fosca. Use vinho e verde oliva como pequenos acentos. Preserve área ampla e limpa para inserir o título e a foto real da peça posteriormente. Mantenha a luz, a quantidade de grão e o nível de contraste próximos de uma fotografia editorial de ateliê.

Gere uma composição horizontal 16:10 com área livre à esquerda para texto e espaço à direita para a peça. Gere em outra rodada uma composição vertical 4:5 com espaço livre no alto e base calma para inserir a mesma peça. Entregue apenas o ambiente nesses estudos. Em arquivos separados, gere um close uniforme de papel marfim e um único fio de algodão cru curvado em fundo transparente, se disponível. Gere também estudos de ambiente para as três estações: linho com luz lateral para Bordado, sombra de trama vazada para Crochê e papel claro com pigmento difuso para Aquarela. Mantenha a perspectiva e a direção da luz coerentes com a abertura. Separe, se disponível, primeiro plano, mesa e fundo para o parallax. Exclua letras, marcas e obras do cenário. As fotos reais serão colocadas por cima na edição.
```

## 3. Antigravity / Nano Banana 3 — recorte de teste

```text
Edite a fotografia real anexada [FOTO_ORIGINAL] para testar um recorte da peça destinada ao site Magnificat. Isole a peça e altere somente o fundo para transparência. Mantenha enquadramento, perspectiva, proporção, cores, desenho, bordas, pontos, trama e vazios entre fios. Retenha os detalhes da borda e o espaço dentro das aberturas do crochê. Entregue a imagem no mesmo ângulo e, se disponível, em PNG com canal alfa e sem sombra incorporada.

Se a ferramenta precisar recriar partes da peça ou não conseguir preservar os vazios e contornos, registre essa limitação para que eu faça uma máscara manual sobre a fotografia. Vou comparar o resultado com o original lado a lado antes de aceitar o arquivo. Use a foto original como referência de frente para o modelo e este recorte apenas onde for aprovado.
```

## 4. Antigravity ou Codex — preparar o piloto no Blender

```text
Analise as fotos originais [FRENTE, LATERAL, VERSO, MACRO] e as medidas [MEDIDAS] da peça Magnificat [PEÇA]. Leia o fluxo de 3D no PLANO.md. Trabalhe com as ferramentas instaladas e registre o que conseguiu inspecionar. Avalie se cabe um modelo de geometria simples texturizado pela frente real, um recorte em 2,5D ou uma reconstrução por fotogrametria a partir de capturas com boa cobertura.

Para o bastidor, monte aro e disco de tecido na escala informada e aplique a foto frontal corrigida via UV. Use só as vistas registradas para validar laterais e verso. Se houver apenas frente, restrinja o ângulo de apresentação e documente o limite. Para o crochê, confira se a malha preserva a silhueta e os vazios. Para aquarela, trate a obra como papel sobre um plano fino. Use relevo discreto somente quando houver referência real para ele.

Se houver Blender disponível e fotos suficientes, entregue um arquivo editável .blend ou um script Blender Python reproduzível, o GLB exportado e uma captura frontal para comparar com a fotografia. Centralize o pivô de inspeção e registre escala, textura usada, ângulos verificados e tamanho final. Abra o GLB para conferir o resultado. Se faltar uma referência decisiva, liste a próxima foto exata que resolverá a dúvida e deixe pronto o caminho 2,5D com a frente disponível. Identifique claramente qualquer arquivo de demonstração.
```

## 5. Codex — protótipo imersivo do ateliê

```text
Implemente no workspace um protótipo navegável e experimental da Magnificat, grupo de Clara Maria, Maria Cecíliia e Laura. A visitante deve sentir que entrou em um ateliê vintage e caminhou por três estações de trabalho. Leia PLANO.md e use o material disponível [LOGO], [GLB DA PEÇA PILOTO], [FOTOS REAIS] e [BRIEF]. Preserve o trabalho já existente. Use Astro, TypeScript e CSS para o site, React Three Fiber para a ilha 3D e Motion para o parallax e as transições de rolagem. Fixe versões estáveis compatíveis no lockfile.

1. CARREGAMENTO COM A LOGO. Na primeira entrada da sessão, mostre a logo Magnificat sobre papel marfim texturizado. Revele a logo como tinta aparecendo no papel. Vincule a saída da introdução ao carregamento real da abertura, com teto inicial de 2 segundos e ação “Pular introdução”. Com rede lenta, mostre o ateliê com a foto de reserva enquanto o modelo termina de carregar. Se a logo final estiver pendente, use Magnificat em tipografia provisória. Em movimento reduzido, abra direto na composição estática.

2. REVELAÇÃO DO ATELIÊ. A logo se dissolve e revela uma mesa em perspectiva com luz lateral de janela, madeira fosca e linho cru. A peça piloto está exposta em um suporte, enquadrada de frente. Com GLB e WebGL disponíveis, mostre a peça em 3D na própria abertura, inclusive no celular, com ativação automática. Faça uma aproximação breve de câmera no desktop. Use a foto da peça até haver um quadro 3D útil. Permita girar a peça nos ângulos verificados e voltar à posição inicial, com controles por toque e teclado. Se faltar um GLB aprovado, use um modelo de demonstração identificado como provisório na prévia e prepare a integração do definitivo.

3. ESTAÇÕES DE BORDADO, CROCHÊ E AQUARELA. Conduza o percurso pela rolagem nativa. Em cada estação, mova três planos em velocidades distintas: detalhe de primeiro plano, a obra no centro e o ambiente ao fundo. Mude a textura, a luz e a composição de acordo com a técnica, preservando a continuidade do espaço. Em Bordado, aproxime a vista do linho e deixe um fio cruzar o enquadramento. Na passagem para Crochê, o fio conduz o olhar até uma trama vazada, com sombras projetadas sobre a mesa. Na passagem para Aquarela, a sombra da trama se dissolve em pigmento sobre papel claro, revelando uma foto ou digitalização real. Aplique o efeito de pigmento ao cenário e preserve a obra. O progresso deve responder à rolagem para a frente e para trás. Reserve o canvas para a peça piloto e construa os demais planos com CSS e imagens.

4. ACERVO. Depois da Aquarela, chegue a uma vista editorial com as três técnicas e links para as fichas. Mantenha links HTML para Bordado, Crochê, Aquarela e Acervo disponíveis ao longo do percurso. Links diretos para uma estação devem abrir sem esperar pela introdução. Identifique imagens e dados provisórios na prévia.

Renderize a abertura em HTML com espaço reservado para a foto. Carregue primeiro o material da abertura. Use um único canvas, renderização sob demanda quando em repouso e camadas mais simples no celular. Preserve a rolagem vertical por toque. Com movimento reduzido, mantenha as estações em sequência estática, com fotos, títulos e links. Mantenha a foto e a galeria disponíveis se o GLB falhar ou se não houver WebGL.

Entregue uma prévia executável e rode o build. Teste em desktop e celular a primeira visita, a visita repetida, o botão de pular, links diretos, rolagem nos dois sentidos, rede lenta, movimento reduzido e falha do GLB ou WebGL. Registre em quais condições o modelo aparece já na entrada, o peso do GLB e das imagens, o material provisório e o que foi efetivamente verificado.
```

## 6. Claude Opus 5.5 — revisão do protótipo

```text
Revise o protótipo da Magnificat com base em [LINK OU CAPTURAS], [VÍDEO CURTO DA ROLAGEM], [FOTOS REAIS] e [DADOS DOS TESTES]. Avalie celular e desktop. Se alguma evidência estiver ausente, diga exatamente o que ficou sem verificação.

Percorra a introdução com a logo, a revelação da peça em 3D, as transições entre Bordado, Crochê e Aquarela, a chegada ao acervo e a ficha de peça. Confira se o ambiente muda com a técnica e se a visitante percebe a continuidade do ateliê. Avalie se a perspectiva, o recorte, os fios e as cores parecem fiéis às fotos. Indique onde o movimento melhora a inspeção e onde ele dificulta achar a peça ou ler o conteúdo. Compare a abertura em 3D com a foto de reserva. Indique se a transição entre os dois estados é discreta e se vale oferecer inspeção 3D na ficha.

Entregue até cinco alterações em ordem de impacto, indicando seção, evidência, mudança concreta e como conferir o resultado. Preserve o que as criadoras aprovaram. Priorize fotos fiéis, legibilidade, controle da rolagem e acesso ao acervo.
```

## 7. Codex — fechar a versão do catálogo

```text
Continue no repositório da Magnificat. Use a versão do piloto [OPÇÃO_APROVADA], a revisão [AJUSTES_APROVADOS] e os dados reais [CONTEÚDO]. Aplique a direção validada às fichas, à apresentação das três criadoras e ao canal de contato confirmado. Use as fotos reais aprovadas, crédito e disponibilidade informados. Para cada peça, inclua título, técnica, medidas quando fornecidas, foto e macro quando existente. Mantenha as rotas do acervo acessíveis por links HTML e adicione título, descrição e imagem social adequados.

Remova o comparador temporário da versão pública. Rode o build de produção. Verifique as fichas, navegação, foco de teclado e zoom de texto, toque, movimento reduzido, falhas do visualizador e links de contato. Compare com as metas do PLANO.md e registre quais medições foram feitas. Entregue uma prévia e um resumo curto com o que já foi testado e o que depende de conteúdo confirmado pelo grupo.
```

## 8. Gemini / Nano Banana — cenário em camadas e direção de movimento

Cole o prompt abaixo e anexe `docs/BRIEF.md`, `docs/PROTOTIPO.md` e capturas da introdução, da abertura e das três estações. Se possível, inclua também uma captura de celular e os arquivos atuais de `public/atelie`. No Antigravity com acesso ao projeto, indique a pasta do repositório. No Gemini pelo navegador, use as capturas como referência e peça a ficha de integração junto com as imagens.

```text
Trabalhe como diretor de arte e designer de movimento para a Magnificat, um ateliê de bordado, crochê e aquarela. Já temos um protótipo em Astro com Motion e um bastidor em 3D. Use as capturas e os documentos anexos como referência visual. Quero tornar o percurso mais rico em detalhes e fazer cada ambiente nascer visualmente do anterior. Preserve a logo oficial, o bastidor aprovado, as fotografias das obras e a estrutura da página. As novas imagens devem enriquecer o cenário ao redor dessas peças.

DIREÇÃO DE ARTE
Imagine todas as estações como partes da mesma mesa: papel marfim com fibras finas, madeira fosca marcada pelo uso, linho cru, luz difusa vindo do alto à esquerda, sombras suaves e pequenos acentos de ocre, vinho e oliva. Use as cores e a direção da luz das capturas como referência final. Faça os detalhes parecerem encontrados sobre uma mesa de trabalho: uma ourela irregular, dobras no linho, um fio curto, a marca de água junto à cerâmica ou pigmento seco em um canto. Distribua esses detalhes nas bordas e perto das transições. Reserve áreas calmas para textos, controles e a silhueta da obra. Evite textura forte sob texto, saturação sépia e adereços espalhados por toda parte.

IMAGENS DE SUPORTE
Gere a abertura primeiro e use o resultado aprovado como referência para os capítulos seguintes. Entregue cada camada como arquivo individual. Cada nome abaixo identifica uma imagem independente. Mantenha luz, escala, perspectiva e horizonte coerentes entre os arquivos da mesma cena. Use transparência real nos elementos recortados e deixe vazia a área de apoio da peça 3D. Se o modo atual não exportar alfa, use fundo liso de cor contrastante e identifique o arquivo como versão para recorte.

- intro-papel: papel de aquarela marfim em macro, com meio quase uniforme para a logo oficial e grão fino nas bordas. A logo será sobreposta no site. Use aspecto 1:1 e iluminação uniforme.
- atelie-fundo: mesa e espaço do ateliê em perspectiva editorial, madeira fosca, linho e sombra de janela suave. Reserve a área da peça e do texto conforme a captura. Gere desktop em 16:10 e uma composição vertical 4:5, com foco reposicionado para o celular.
- atelie-borda: recorte transparente de um canto de linho com dobra e fibras visíveis. Posicione o peso visual na borda do enquadramento e preserve espaço para mover a camada sem revelar um corte.
- bordado-linho: close fotográfico de linho cru, sem desenho, com marca sutil de tensão e luz rasante. O tecido deve continuar visualmente a superfície da abertura.
- bordado-fio: fio dourado fino, curvado e incorporado à perspectiva da mesa, em camada transparente. Entregue o recorte como estudo visual para casar com o fio já animado no site. A mudança principal de posição do fio será feita no navegador.
- croche-trama: amostra cenográfica de trama aberta em algodão cru com vazios transparentes e volume natural, independente da obra do catálogo. Preserve a cor do fio e a leitura dos pontos vazados.
- croche-sombra: sombra suave da mesma trama, isolada em camada com alfa, sem o tecido e sem fundo. As células devem se alinhar às aberturas da trama quando sobrepostas. Use o mesmo enquadramento e direção da luz.
- aquarela-papel: papel de algodão marfim com ourela irregular e área central livre. A luz e o tom de chegada devem combinar com o papel sob a sombra do crochê.
- aquarela-pigmento: mancha translúcida de ocre com borda irregular, granulação e pequenas migrações da tinta no papel. Use alfa e mantenha o núcleo na posição em que a sombra de crochê termina. Entregue dois estados alinhados, um contido e outro mais aberto, para sobrepor durante a transição.
- aquarela-canto: detalhe transparente de um canto com cerâmica ou pincel, com luz e sombras consistentes. Fica na periferia e ocupa pouco espaço no celular.
- acervo-papel: textura discreta de etiqueta ou papel de arquivo que retoma o marfim da introdução. Preserve a região do texto e das fichas praticamente lisa.

Entregue fundos com enquadramento que aceite recorte e margem de segurança de cerca de 10% além da composição útil. Gere uma variante vertical só se o recorte do fundo horizontal cortar o foco. Quando houver suporte, use PNG com alfa para camadas isoladas e uma imagem sem transparência para cada fundo. Evite textos, legendas, molduras de interface, montagens do site e réplicas de peças da Magnificat nas imagens geradas. Qualquer crochê ou mancha gerada serve de cenário e deve ser identificada como estudo interno na entrega.

TRANSIÇÕES SUAVES
Descreva cada transição em três quadros, no início, no cruzamento e no fim, com posição da camada, escala, opacidade e peça visível. Use os mesmos pontos de referência nos quadros consecutivos. A câmera parece percorrer uma única bancada. Na introdução, mantenha o papel e a luz coerentes durante a revelação da mesa. Na passagem para Bordado, a dobra de linho fica no mesmo lugar enquanto a trama aproxima. De Bordado para Crochê, o fio de saída aponta para a primeira laçada e os dois capítulos se sobrepõem por um trecho curto. De Crochê para Aquarela, a sombra se torna pigmento no mesmo ponto da tela sobre um papel que já vinha aparecendo. No Acervo, o pigmento fica no canto, a mesa se aquieta e a etiqueta repete a forma da fita da marca. Faça as passagens funcionarem nos dois sentidos da rolagem. Prefira sobreposição gradual e posições contínuas entre capítulos. Use o mesmo sentido de deslocamento e intensidade de luz ao longo de cada passagem.

AJUDA NO DESENVOLVIMENTO
Para cada arquivo, informe seção, plano, enquadramento, posição em porcentagem nos dois eixos, área segura para textos, uso no celular e quais camadas devem cruzar juntas. Recomende quais arquivos converter para WebP e quais preservar com alfa. Faça uma proposta curta de integração para Intro.astro, Atelie.astro, Estacoes.astro, Acervo.astro e os estilos existentes. Se tiver acesso ao workspace, leia os componentes primeiro. Aproveite o progresso --p já calculado no scroll das estações e indique onde convém compartilhar progresso entre trechos adjacentes para evitar reinícios bruscos. Faça a rolagem comandar diretamente os efeitos reversíveis. Use transform e opacity para os planos em movimento. Reserve o primeiro plano para a maior amplitude, a obra para deslocamento curto e o fundo para o movimento mais lento. Evite filtros pesados a cada quadro e mantenha o canvas existente para o bastidor.

No celular, mantenha a rolagem nativa por toque, reduza distâncias e o número de elementos móveis e posicione o texto fora das regiões de detalhe intenso. Em movimento reduzido, mostre as composições completas em repouso. A logo, as fotos e a peça precisam aparecer mesmo que os novos fundos ou camadas ainda não tenham carregado. Preserve a troca alinhada entre a imagem de reserva e o bastidor 3D.

Comece gerando apenas intro-papel, atelie-fundo e atelie-borda. Após a abertura ser aprovada, continue em lotes por estação, usando a última composição aprovada como referência. Entregue as imagens e a ficha de movimento. Se estiver no Antigravity com acesso aos arquivos e for solicitada a implementação, trabalhe no protótipo existente, guarde as imagens aprovadas em public/atelie/cenario/ e valide a ida e a volta das transições em desktop e celular. No chat, apresente instruções de integração e descreva os testes a fazer. Informe quais imagens, transparências e variações você conseguiu efetivamente gerar.
```

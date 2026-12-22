# Análise completa do Maré Mansa para venda

Data da análise: 21 de dezembro de 2026
Versão analisada: branch `main` (commit `31e3872`, build local `5ed5ca7f784c`)
Escopo: diagnóstico técnico, visual, sonoro, de jogabilidade e comercial — **sem alterar nenhum arquivo do jogo**.

> Como ler este documento: em cada bloco, separo sempre **O que vi e testei** (fatos lidos no código e vistos nas 65 fotos tiradas em servidor local `127.0.0.1`) de **O que acho / suponho** (interpretação, risco comercial e estimativa de mercado). Todas as proporções estão em linguagem simples, sem porcentagens.

> **Segunda rodada de testes (mesmo dia, à noite) — leia junto.** A primeira rodada desenhou o jogo **por software** (sem placa de vídeo). Refiz os testes com **placa de vídeo de verdade** e achei 2 erros e 5 pontos que faltavam. Tudo está na **Seção 13**. O mais importante:
> 1. **Cuidado com domínio próprio.** O save fica preso ao endereço do site. Se o jogo mudar de `luqinhaxdx-arch.github.io` para `maremansa.com.br` (ou virar app), **todo jogador começa do zero**, a não ser que antes exista um jeito de levar o save. Por isso, o "Exportar/Importar save" vem **antes** de qualquer troca de endereço.
> 2. **Testado de verdade:** com o jogo fechado por 2 horas, o barco não pescou nada (mesmos peixes e moedas na volta).
> 3. **Correção:** com placa de vídeo, o jogo roda liso. O aviso "Jogo lento", a imagem borrada e o serrilhado de algumas fotos da primeira rodada vieram do teste por software, não do jogo. E o barco faz **de 6 a 35 desenhos por quadro** (medido), não "250 a 400".
> 4. **No celular, o jogador novo começa com limite de 120 quadros por segundo** (no PC são 60). Em celular com tela de 120 Hz, isso gasta o dobro de trabalho num jogo calmo.
> 5. **A hora do jogo segue o tempo jogado, não o relógio.** Fechei às 12:19 do jogo e, 2 horas depois, voltei às 10:29. O `BALANCEAMENTO.md` diz que a hora é igual para todos.

---

## Resumo de uma página — Os 10 pontos mais urgentes para vender o jogo

O **Maré Mansa** já tem alma, identidade carismática (Seu Chico, Dona Rosa, 3 mapas, 3 barcos, 377 espécies de peixes, 21 lendas, cartas náuticas e diário ilustrado) e funciona bem como protótipo web jogável. **Porém, hoje ele ainda não está pronto para ir à venda numa loja de aplicativos nem cobrar dinheiro real.** Abaixo estão os 10 pontos mais importantes, em ordem de urgência:

1. **Remover referências externas e consertar bugs visíveis já na primeira sessão (Urgência máxima — Esforço pequeno / Impacto alto):**
   O botão **Ranking** do topo abre uma tela que ainda diz *"O ranking da turma fica no link do jogo no ChatGPT"*, mesmo rodando fora de lá (`tela-ranking.png`). Além disso, encontramos 4 bugs visíveis no jogo atual: à noite na Amazônia o rodapé exibe *"Aurora boreal"* (o frio do Ártico vaza quando se viaja de lá para o rio — `amazonia-noite-celular.png`), a pausa do jacaré mostra ícone de tubarão (`bicho-amazonia-jacare-perto.png`), existem textos em inglês soltos (*"Gold Fish"* e *"GOLD FISH · AGORA!"* em `tela-conquistas.png` e `bicho-artico-urso-perto.png`) e alertas empilham atrás do Presente Diário sem fundo escuro (`tela-bonus-diario.png`).

2. **Tirar 6 MB de imagens travando a abertura do jogo (Urgência máxima — Esforço pequeno a médio / Impacto alto):**
   O `index.html` pesa **7,80 MB** brutos (5,15 MB compactado). Mais de três quartos desse peso (**5,94 MB**) são 24 imagens WebP embutidas em base64 (as 6 páginas do Diário, os 3 mapas e um fundo de 3072×1836 no CSS) que o celular precisa baixar **antes** mesmo de rodar o motor do jogo (que pesa só 1,88 MB). Em rede 4G no celular, isso derruba a conversão antes da primeira fisgada. Separar essas imagens em arquivos sob demanda corta o download inicial para cerca de um quarto do atual.

3. **Destravar o gargalo de manutenção do código (392 patches `once()` sobre HTML minificado) (Urgente — Esforço médio / Impacto alto):**
   Hoje o jogo é montado aplicando **392 trocas de texto (`once()`)** em cima de `base-11.5.2.html` minificado. Para continuar evoluindo o jogo comercialmente (corrigir bugs, trocar modelos 3D, colocar compra na loja, save na nuvem e traduções) sem quebrar o que está no ar, é obrigatório separar o código em módulos organizados (Vite + ES Modules) preservando intactas as chaves `mare-mansa-*` no `localStorage`.

4. **Resolver a falta de save na nuvem, privacidade (LGPD), licenças e trava de celular em pé (Urgente para venda — Esforço médio / Impacto alto):**
   Hoje o save existe só no navegador local (trocou de celular ou limpou o Safari, perdeu tudo; **mudar o endereço do site ou lançar o app também zera todo mundo** — ver Seção 13), não existe **Política de Privacidade**, **Termos de Uso**, tela de créditos/licenças dos áudios CC0 (`audio/*.mp3`) nem telemetria básica. Além disso, segurar o celular em pé bloqueia totalmente o jogo com *"Gire o celular"* (`tela-celular-em-pe.png`), afastando quem joga casual com uma mão só.

5. **Corrigir a direção de arte quebrada na Amazônia e a qualidade desigual das lendas (Alta prioridade — Esforço médio / Impacto alto):**
   Mar Aberto e Ártico têm visual coeso e gostoso de olhar. A Amazônia destoa forte: metade de baixo da tela é um marrom-oliva chapado quase vazio (`amazonia-dia-pc.png`), as árvores parecem bolhas verdes repetidas e as lendas misturam **3 estilos incompatíveis** no mesmo mapa — Boitatá em vetor limpo, Iara em ilustração 2D pintada e Mapinguari em sprite pixelado com borda serrilhada (`lenda-amazonia-boitata.png`, `lenda-amazonia-iara.png`, `lenda-amazonia-mapinguari.png`).

6. **Refazer os modelos 3D mais fracos usando Blender + glTF (Alta prioridade — Esforço médio a grande / Impacto alto):**
   O jogo não é 3D completo de cena: ele renderiza barco, pescador, pets e peixes num WebGL ortográfico offscreen (sem perspectiva, sem sombra projetada e sem reflexo na água) e cola como figurinha sobre um canvas 2D. Os piores modelos vistos de perto são o **Papagaio** (parece um pino de boliche verde — nota 2/5), os **tubarões e peixes lendários/abissais 3D** da coleção (todos têm olho fofo gigante e corpo de salsicha — nota 2/5), a **parede lisa da Chalana** (caixa branca sem textura — nota 2,5/5) e as **mãos/pés em blocos** dos pescadores (nota 2,5/5).

7. **Ajustar antissinergias graves de economia e ritmo (Prioridade média-alta — Esforço pequeno / Impacto alto):**
   Hoje comprar o **Cachorro** (650 moedas) e o **Gato** (1.000 moedas) **pune o jogador ativo**, bloqueando o *Fishing Rush* e o *Animal Rush* e obrigando o dono a deixar os pets que comprou em terra (`pets-loja-perto.png`). Há também um abismo de preço entre o Farol (**3.500 moedas**) e a Chalana (**100.000 moedas**, quase 29 vezes mais cara, chegando a 280.000 com as duas varas extras), raridade **Relíquia em 1 a cada 50.000 peixes** (mais de 200 horas de tela ligada) e zero progresso real de peixes/moedas com o aplicativo fechado (só simula salto de tempo na mesma sessão em aba minimizada). **Testado na 2ª rodada:** jogo fechado por 2 horas → mesmos 3 peixes e 99 moedas na volta (`volta-depois-de-2h-celular.jpg`).

8. **Melhorar "fotografia", iluminação noturna e integração barco-água (Prioridade média — Esforço médio / Impacto médio-alto):**
   À noite, a cabine da Chalana fica totalmente apagada (só acende o lampião perto da madrugada), a lua bate atrás do HUD ou da bandeira (`artico-noite-pc.png`), e o encontro do casco com a água é um corte seco sem reflexo nem sombra submersa. Acender as janelas à noite, suavizar a linha d'água e dar textura de madeira/tecido aos modelos eleva muito a cara de "jogo pago".

9. **Completar e padronizar a trilha e os efeitos sonoros (Prioridade média — Esforço pequeno a médio / Impacto médio-alto):**
   A trilha híbrida recente (`audio/*.mp3` + `audio.js`) deu um salto enorme, mas ainda há **chuva duplicada** tocando em dois motores ao mesmo tempo (`audio.js` e `Om` legado), macaco/arara/grilo ainda soam como sintetizador antigo (onda dente-de-serra), faltam sons de interface (toque em botão, compra, aba), arremesso/molinete, motor do barco e sons próprios para tubarão, orca, jacaré, boto e baleia.

10. **Preparar empacotamento comercial, monetização justa e página de loja (Médio prazo — Esforço grande / Impacto alto):**
    O ícone atual (`icon-512.png`) é só texto branco num fundo azul — péssimo para chamar clique em loja. Para vender bem sem estragar o clima calmo, o caminho mais saudável é **PWA otimizado + empacotamento nativo via Capacitor** (iOS/Android) com **cosméticos pagos, expansão de mapas e pacote fundador / sem anúncios** — evitando caixas pagas aleatórias (*loot boxes*), inclusive por causa das regras rígidas do **ECA Digital** no Brasil.

---

## 1. Mecânica e economia

### O que vi e testei no código e no jogo
- **Laço principal:** pesca automática contínua com janela de toque na fisgada (`!`, boa ou perfeita) que gera combo (até o dobro de moedas do peixe após seguidas perfeitas) e adianta etapas das lendas (até 3 minutos por perfeita). Em paralelo, bichos visitam o barco a cada 40 segundos e acumulam moedas na caixinha (`mmVisV = 2`, multiplicado por `1,5` no Farol e `1,75` na Chalana; mais multiplicador do mapa: `1,25` no Ártico e `1,7` na Amazônia).
- **Conteúdo catalogado:** **377 espécies de peixes** distribuídas em 3 mapas (137 no Mar Aberto, restante dividido entre Ártico e Amazônia) e **9 faixas de raridade**:
  - Comum: cerca de dois terços dos peixes (`64,918` em 100)
  - Incomum: quase 1 em cada 4 (`23` em 100)
  - Raro: cerca de 1 em cada 12 (`8` em 100)
  - Épico: cerca de 1 em cada 33 (`3` em 100)
  - Lendário: cerca de 1 em cada 111 (`0,9` em 100)
  - Mítico: cerca de 1 em cada 1.111 (`0,09` em 100)
  - Especial: cerca de 1 em cada 1.250 (`0,08` em 100)
  - Abissal: **1 em cada 10.000** (`0,01` em 100)
  - Relíquia: **1 em cada 50.000** (`0,002` em 100)
- **Progressão da loja (valores exatos no código):**
  - **Melhorias:** Amigo dos Animais (8 níveis), Petiscos (até nível 150, preço crescendo `1,2` vez por nível), Isca (8 níveis, até 24.000 moedas), Linha reforçada (5 níveis, até 10.000), Molinete (5 níveis, até 9.000), Caixa de gelo (até nível 150, crescendo `1,18` vez por nível), Caixinha maior (6 níveis, 60 a 2.600 moedas, comportando de 20 a 650 visitas com multiplicador `×2` no Farol e `×2,5` na Chalana).
  - **Consumíveis (15 min):** Vento favorável (50), Isca especial (70), Amuleto da sorte (100), Isca premium (150), Apito dos animais (150).
  - **Pets:** Cachorro (650 moedas, exige 100 peixes), Gato (1.000 moedas, exige 120 peixes), Papagaio (1.300 moedas, exige 150 peixes).
  - **Barcos:** Clássico (grátis), Farol (**3.500 moedas**), Chalana (**100.000 moedas**, exige 1.500 peixes e 30 espécies da Amazônia) + Porta-vara I (**60.000**) + Porta-vara II (**120.000**).
- **Retenção diária e bônus:** Presente diário de 5 dias com meta de **20 dias seguidos** para liberar o chapéu de Capitão Pirata (`patches.py`), mas **pular um único dia zera toda a sequência para 0**. Baús caem durante a pesca (4 cliques para abrir) e dão peças de roupa/barco/aquário ou, quando completos, cor de pet / 10 min de renda.
- **Tempo fora / offline:** No código, a simulação em lote (`dt > 30`, teto de 86.400 s) acontece dentro da sessão ativa (aba escondida ou celular bloqueado sem matar a aba). Se o navegador fecha a aba ou o usuário fecha o app e volta no dia seguinte, **não existe cálculo de ganho offline baseado na hora do último save** para entregar "enquanto você dormia, seu barco pescou X peixes".
- **Antissinergia confirmada em `pets-loja-perto.png`:** O texto oficial da loja confirma que o Cachorro bloqueia o *Fishing Rush* e o Gato bloqueia o *Animal Rush*, mandando o jogador *"deixar o respectivo pet em terra"* para tentar o bônus manual.

### O que acho / suponho + diagnóstico detalhado

#### Ponto 1.1 — Antissinergia dos pets (Cachorro e Gato punem o jogador ativo)
- **O problema:** Comprar um pet deveria ser sempre uma melhoria clara. Hoje, levar o Cachorro ou o Gato no barco cancela os eventos dourados manuais (*Fishing Rush* e *Animal Rush*).
- **Por que importa:** Frustra o jogador que economizou moedas e o obriga a ficar abrindo menu para tirar e colocar pet. Para vender skins de pets, ninguém quer deixar um pet bonito "em terra".
- **Como resolver (proposta — não alterei nada):** Fazer o Cachorro e o Gato espantarem apenas os invasores **comuns** (tubarão/orca/jacaré/pirata/macaco normal), mas **chamarem atenção / latirem / miarem** quando vier o **Dourado**, mantendo o evento manual liberado — ou até dando uma janela maior para o jogador clicar.
- **Ferramenta / IA que ajuda:** Planilha (Google Sheets / Excel) para simular renda/hora com e sem pets.
- **Esforço:** Pequeno. **Impacto:** Alto.

#### Ponto 1.2 — Abismo econômico entre Farol (3.500) e Chalana (100.000 + 180.000)
- **O problema:** O começo do jogo tem metas curtas e gostosas (650 → 1.000 → 1.300 → 3.500 moedas). Depois do Farol, o próximo grande marco visual salta **quase 29 vezes** (100.000 moedas pela Chalana, mais 180.000 pelas duas varas extras).
- **Por que importa:** No meio do jogo, muitos jogadores cansam quando o próximo barco parece longe demais e passam dias só subindo níveis repetitivos de *Caixa de gelo* e *Petiscos* (que vão até nível 150 sem mudança visual).
- **Como resolver (proposta):** Criar **metas intermediárias visíveis** entre o Farol e a Chalana (por exemplo, melhorias visuais do Farol na faixa de 10.000 a 40.000 moedas, ou uma "embarcação intermediária" / upgrades visíveis de convés), e revisar a curva de preços da Chalana e das varas extras após medir a renda real dos jogadores.
- **Ferramenta / IA que ajuda:** Planilha de curva de economia + telemetria real de tempo de sessão.
- **Esforço:** Médio (rebalanceamento precisa de teste e aprovação). **Impacto:** Alto.

#### Ponto 1.3 — Falta de ganho offline real ao fechar o jogo + punição dura na sequência diária
- **O problema:** Um jogo "meio idle" no celular precisa recompensar quem fecha o app, trabalha 4 horas e abre de volta. Hoje, se o Safari/Chrome encerrar a aba em segundo plano, a pesca para. Além disso, zerar 19 dias seguidos no Presente Diário porque o jogador esqueceu 1 dia gera raiva, não fidelidade.
- **Por que importa:** Em jogos casuais relaxantes (*cozy idle*), o "Bem-vindo de volta! Seu barco juntou X moedas e pescou Y peixes" é o principal gatilho que faz a pessoa abrir o app 3 vezes por dia. Zerar a sequência de 20 dias de forma seca faz o jogador abandonar o jogo.
- **Como resolver (proposta):** Salvar `lastSeenAt` no save e, ao reabrir após mais de 5 minutos fechado, calcular uma renda offline justa (por exemplo, limitada a 2 a 8 horas conforme o tamanho da Caixinha/barco, dando utilidade real à Caixinha!). No Presente Diário, trocar *"20 dias seguidos sem falhar"* por *"20 dias acumulados"* ou dar 1 "escudo de folga" por semana.
- **Ferramenta / IA que ajuda:** Apenas código + planilha de economia.
- **Esforço:** Pequeno a médio. **Impacto:** Alto.

#### Ponto 1.4 — Raridades extremas (Abissal 1 em 10.000 e Relíquia 1 em 50.000) e sobrecarga de sistemas no início
- **O problema:** Com 1 em 50.000 na Relíquia, mesmo pescando sem parar 4 peixes por minuto, a média matemática passa de **200 horas** de tela ligada por peça. Paralelamente, o jogador novo encara cedo demais: 9 raridades, variantes, 7 melhorias, 5 consumíveis, 3 pets, baús, garrafas, expedições, pistas de lendas, combo, Maré Dourada, Fishing Rush e Animal Rush.
- **Por que importa:** Quem começa se sente perdido no excesso de ícones e textos da loja (`tela-loja-melhorias.png` tem um bloco denso de regras no topo); quem joga meses desanima de completar a coleção.
- **Como resolver (proposta):** Introduzir sistemas aos poucos conforme o nível de capturas (revelação progressiva), adicionar um sistema de "proteção contra azar" (*pity* / isca de expedição) para Abissal e Relíquia, e criar 3 **missões diárias curtas** (ex.: "faça 3 fisgadas perfeitas", "pesque 5 peixes no Ártico", "espante 1 pirata") para dar propósito claro em sessões de 5 minutos.
- **Ferramenta / IA que ajuda:** Planilha de simulação + testes com 5 jogadores novos observando a primeira meia hora.
- **Esforço:** Médio. **Impacto:** Alto.

---

## 2. Visual e direção de arte

### O que vi e testei nas fotos
- **Pontos muito fortes:** A paleta azul-petróleo escuro + dourado quente da interface (`tela-mapa.png`, `tela-diario.png`, `tela-bau.png`) tem cara própria, acolhedora e bem acabada. O **Mar Aberto** (ilhas em camadas, farol ao fundo, raios de sol na água turquesa, águas-vivas, algas) e o **Ártico** (montanhas facetadas com neve, icebergs submersos translúcidos, aurora boreal, focas no gelo) conversam muito bem entre si.
- **Quebra de identidade grave em 3 frentes visíveis nas fotos:**
  1. **Amazônia muito abaixo dos outros dois mapas (`amazonia-dia-pc.png`, `amazonia-noite-pc.png`):** A parte de baixo da tela (quase metade do enquadramento) vira um retângulo marrom-oliva quase liso com 2 troncos verticais borrados. A faixa de superfície do rio é estreita e quase sem ondas, e a mata ao fundo parece uma repetição de nuvens verdes / "brócolis" (`mmJCrown2`). O contraste contra a riqueza de Mar Aberto e Ártico salta aos olhos imediatamente.
  2. **Quatro estilos de arte diferentes brigando na mesma tela:**
     - **3D liso tipo boneco de plástico** (barcos, pescador, pets, peixes 3D);
     - **Vetor 2D limpo com degradês** (cenário, tubarão, orca, tartaruga, golfinhos, jacaré, lendas do Mar/Ártico e as 5 lendas refeitas da Amazônia como o Boitatá);
     - **Ilustração 2D pintada realista/cartoon** (fundos de coral das fichas de peixes em `peixes-colecao-raridades.png`, Iara em `lenda-amazonia-iara.png`, páginas do Diário e mapas);
     - **Sprite pixelado com borda serrilhada** (Mapinguari em `lenda-amazonia-mapinguari.png`, onde os degraus de pixel ficam gritantes ao lado do barco suave).
  3. **Choque nos cartões de peixe (`peixe-detalhe-comum.png`, `peixe-detalhe-lendario.png`):** O fundo de coral/kelp ilustrado é super detalhado e pictórico, enquanto o peixe 3D na frente é liso, sem textura de escamas e sem luz do ambiente — parece um adesivo colado em cima de uma pintura.

### O que acho / suponho + como resolver

#### Ponto 2.1 — Unificar o estilo das 2 lendas restantes da Amazônia (Iara e Mapinguari) e enriquecer o fundo submerso do rio
- **O problema:** Iara e Mapinguari quebram a coerência visual construída no Ártico e no novo Boitatá, e o rio amazônico parece vazio e barrento demais embaixo d'água.
- **Por que importa:** A Amazônia é o maior diferencial brasileiro do jogo para divulgação e venda — hoje ela passa a pior primeira impressão visual dos 3 mapas.
- **Como resolver:**
  - Refazer **Iara** e **Mapinguari** no mesmo estilo vetorial nítido das lendas do Ártico e do novo Boitatá (ou padronizar TODAS as lendas num único estilo se houver troca de arte geral).
  - Enriquecer o submerso da Amazônia: galhos submersos com raízes retorcidas em silhueta, raízes de vitória-régia descendo da superfície, cardumes maiores de peixes pequenos, pedras/troncos no fundo com degradê mais profundo (âmbar/verde-escuro no alto para marrom-abissal embaixo), e melhorar a silhueta da floresta com árvores de formatos mais variados (castanheiras, palmeiras açaí/buriti mais nítidas, névoa entre camadas).
- **Ferramenta / IA que ajuda:** Inkscape / Figma / Affinity Designer para vetores limpos; Midjourney ou Recraft apenas para estudo de paleta e composição (referência visual, sem colar estilos misturados direto no jogo).
- **Esforço:** Médio. **Impacto:** Alto.

#### Ponto 2.2 — Definir uma "bíblia visual" única (3D estilizado + cenários que combinam)
- **O problema:** Como o jogo cresceu por camadas ao longo de meses, cada feature nova entrou com o estilo da ferramenta usada naquele momento.
- **Por que importa:** Jogos casuais que vendem bem (como *Animal Crossing*, *Dredge*, *Cast n Chill*, *Abyssrium*) têm uma regra de ouro: **tudo parece feito pela mesma mão**. Inconsistência visual passa sensação instantânea de "projeto amador / montado com peças soltas".
- **Como resolver:** Escolher UMA identidade oficial — a mais forte do Maré Mansa hoje é **"diorama estilizado aconchegante com cores quentes e formas suaves"** — e alinhar: (a) peixes 3D com textura pintada à mão (*hand-painted*) para conversar com os fundos das fichas; (b) cenário da Amazônia com camadas mais ricas; (c) todas as lendas no mesmo traço.
- **Ferramenta / IA que ajuda:** Blender + Substance Painter / ArmorPaint (texturas pintadas à mão); Recraft / Krita para guias de cor.
- **Esforço:** Grande (contínuo). **Impacto:** Alto.

---

## 3. Modelagem 3D (lista completa com notas de 1 a 5)

### O que vi e testei no código e nas fotos de perto
No código (`index.html` e `fonte12/chalana/chalana.js`), **não existe nenhum arquivo de modelo 3D externo** (`.glb`/`.obj`). Tudo é montado com primitivas geométricas em código: caixas arredondadas (`K`), esferas/elipsoides (`G`/`O`), cilindros/cones (`fl`/`i`), tubos (`pl`/`k`) e revoluções (`T`). Os materiais usam sombreamento simples sem mapa de textura (salvo pintura por vértice nos pets/peixes), sem mapa de relevo (*normal map*), sem rugosidade variada e sem oclusão ambiental.

### Lista completa de TODOS os modelos 3D (e referência dos bichos 2D e cenário)

| Modelo | Tipo | Nota (1 a 5) | O que está bom | O que está errado (visto de perto nas fotos e código) |
|---|---|---:|---|---|
| **Barco Clássico (`L_`)** | 3D código | **4,0 / 5** | Silhueta mais charmosa e equilibrada do jogo; boia, bandeira, lampião e motor de popa dão leitura imediata (`barco-classico-perto.png`). | Motor de popa muito blocudo, caixa térmica lisa sem tampa/alça detalhada, pilha de moedas 2D colada em cima parece adesivo; casco sem textura de madeira/pintura. |
| **Barco Farol (`h_`)** | 3D código | **3,5 / 5** | Proporção aconchegante, vigia redonda na porta, pneus de borracha no casco, farolete aceso na chuva dá charme (`barco-farol-perto.png`, `tela-loja-barcos.png`). | Cabine bem "de caixinha" com quinas rígidas, teto e paredes lisas sem textura nem desgaste, grades/respiradores desenhados como barrinhas chapadas. |
| **Barco Chalana (`mmChalana`)** | 3D código | **2,5 / 5** | Ideia excelente e cheia de vida (terraço, varal, vasinhos, sino, interior visível com cortina e bananas, persianas que fecham na chuva — `barco-chalana-perto.png`). | A lateral da cabine é um **paredão branco totalmente liso em forma de caixa de sapato**; a porta é um retângulo plano com risco branco fingindo reflexo no vidro; o "bonsai" no terraço são 3 ovais verdes empilhados que **camuflam o Papagaio verde** em cima dele; defeito "de caixinha" mais gritante dos 3 barcos. |
| **Seu Chico (`z_`)** | 3D código | **3,5 / 5** | Rosto muito simpático, barba fofa, chapéu amarelo icônico e cachecol vermelho que dão marca ao jogo (`pescador-chico-perto.png`). | **Braços e mãos são cilindros/bolinhas sem dedos nem pulso** (`pescador-chico-perto.png`), botas parecem tijolinhos quadrados, calça e camisa são blocos sem dobra de tecido nem textura; ao segurar a vara, o antebraço atravessa ligeiramente o torso/vara. |
| **Dona Rosa (`z_`)** | 3D código | **3,5 / 5** | Óculos redondos, coque e brincos dão personalidade imediata e carismática (`pescador-rosa-perto.png`). | Mesmos defeitos estruturais do Seu Chico (mãos sem dedos, pernas/pés em blocos rígidos, roupa sem volume de tecido). |
| **Fantasias e Chapéus (`fantasias.js`)** | 3D código | **3,5 / 5** | Ideias criativas (Guardião da Floresta com penas no chapéu de palha, Boto Encantado com chapéu branco e flor rosa — `pescador-fantasia-1-perto.png`, `pescador-fantasia-2-perto.png`). | Como alteram o mesmo boneco de cilindros e esferas, os enfeites parecem peças coladas sobre a mesma silhueta dura; a pena do chapéu e as flores são cápsulas simples. |
| **Pet: Cachorro (`ze.dog`)** | 3D código | **3,5 / 5** | Cara adorável, orelhas caídas simpáticas e leitura instantânea mesmo pequeno na proa (`pets-loja-perto.png`, `barco-classico-perto.png`). | Aparência de boneco de vinil liso sem pelo, patas sem dedos (dois toquinhos na frente), corpo rígido em postura sempre sentada. |
| **Pet: Gato (`ze.cat`)** | 3D código | **3,0 / 5** | Olhos grandes expressivos e bigodes finos funcionam bem de longe (`pets-loja-perto.png`, `barco-farol-perto.png`). | Orelhas são cones pontudos bem geométricos, corpo é um tubo reto demais, listras parecem pintadas por cima de plástico liso e o pescoço quase não tem transição. |
| **Pet: Papagaio (`ze.parrot`)** | 3D código | **2,0 / 5** | Cores vivas (verde/azul) ajudam a localizar quando não está sobre a árvore. | **Pior modelo 3D dos pets (`pets-loja-perto.png`):** parece um **pino de boliche ou feijão verde** com dois pés cinzentos saindo de baixo, asas coladas rentes como adesivos e bico redondo demais sem curvatura real de papagaio; de frente a cauda nem aparece e na Chalana ele some visualmente em cima da árvore verde (`barco-chalana-perto.png`). |
| **Invasor 3D: Papagaio Pirata (`ze.thief`)** | 3D código | **2,5 / 5** | Tapa-olho e chapéu ajudam na leitura rápida do vilão. | Sofre da mesma base oval/cilíndrica rígida do papagaio pet; asa batendo é só rotação simples de peça colada. |
| **Invasor 3D: Macaco-prego (`mmMk`)** | 3D código | **2,5 / 5** | Rabo enrolado e topete escuro dão silhueta reconhecível (`lenda-amazonia-mapinguari.png`, topo da Chalana). | Cabeça e focinho são esferas empilhadas (`O()`), braços e pernas são tubos finos (`k()`) com bolinhas pretas nas pontas sem mãos; em tamanho real no barco fica pequeno e rígido. |
| **Peixes 3D — Comuns e de Recife (`pd`)** | 3D código | **3,0 / 5** | Peixe-palhaço, Peixe-anjo e Sardinha ficam fofos e bem coloridos na coleção (`peixes-colecao-raridades.png`, `peixe-detalhe-comum.png`, `peixe-detalhe-raro.png`). | Todos usam o mesmo molde inflado por perfil matemático com nadadeiras triangulares serrilhadas, zero textura de escamas e o mesmo olho esférico de bolinha. |
| **Peixes 3D — Épicos, Lendários, Tubarões e Abissais (`pd`)** | 3D código | **2,0 / 5** | Fácil de gerar 377 variações rápido em código. | **Um dos piores pontos 3D do jogo (`peixes-colecao-lendarios.png`, `peixe-detalhe-epico.png`, `peixe-detalhe-lendario.png`, `peixe-detalhe-abissal.png`):** Peixe-espada (Épico) e Marlim-azul (Lendário) são quase idênticos só trocando a cor; **6 tubarões lendários parecem sardinhas gordinhas fofas com olho de desenho animado**; o *Leviatã Abissal* (1 em 10.000!) parece uma lagarta roxa com triângulos azuis colados no dorso. Mata a emoção de pegar um peixe raríssimo. |
| **Bichos visitantes 2D (Tubarão, Orca, Tartaruga, Golfinhos, Foca, Urso, Jacaré, Boto, Gaivota, Arara)** | 2D Canvas | **3,5 / 5** | Golfinhos saltando (`bicho-mar-golfinhos-perto.png`), foca mergulhando (`bicho-artico-foca-perto.png`), família de urso polar (`bicho-artico-urso-perto.png`), orca (`bicho-artico-orca-perto.png`), tartaruga (`bicho-mar-tartaruga-perto.png`) e jacaré (`bicho-amazonia-jacare-perto.png`) têm ótimo carisma e leitura clara! | Como são planos em 2D, não têm volume de luz igual ao barco; os botos (`bicho-amazonia-boto-perto.png`) ficam um pouco simples/chapados de longe e a gaivota/arara pousadas no barco (`bicho-mar-gaivota-perto.png`, `bicho-amazonia-arara-perto.png`) destoam por serem desenhos 2D pousados em cima de um telhado 3D. |
| **Cenário (Ilhas, montanhas, geleiras, árvores)** | 2D Canvas | **3,5 / 5** (Mar/Ártico) · **2,0 / 5** (Amazônia) | Mar Aberto e Ártico têm silhueta limpa, estilizada e agradável. | Na Amazônia (`amazonia-dia-pc.png`), as árvores em bolhas repetidas e o submerso marrom liso parecem protótipo inacabado; no Ártico os picos triangulares são bonitos, mas em modo de resolução reduzida serrilham nas diagonais. |

### Quais são os piores modelos e por onde começar?
**Os 4 piores modelos hoje (ordem de ataque recomendada):**
1. **Papagaio 3D (pet e pirata) — nota 2,0/5:** é o mais constrangedor de perto na aba Pets da Loja (`pets-loja-perto.png`).
2. **Peixes Lendários, Míticos, Abissais e Tubarões 3D — nota 2,0/5:** são os grandes prêmios da coleção e hoje parecem brinquedos repetidos do mesmo molde da sardinha (`peixes-colecao-lendarios.png`, `peixe-detalhe-abissal.png`).
3. **Cabine da Chalana — nota 2,5/5:** é o barco mais caro do jogo (100.000 moedas!) e tem a parede mais "caixinha de papelão" dos três (`barco-chalana-perto.png`).
4. **Mãos, braços, pés e texturas de tecido do Seu Chico / Dona Rosa — nota 3,5/5 (mas estão no centro da tela o tempo inteiro!):** melhorar o pescador eleva a qualidade percebida em todas as telas do jogo.

**Por onde começar (estratégia prática):**
- **O problema:** Modelar 377 peixes do zero em Blender levaria meses, mas continuar tudo em primitivas de código limita o teto visual do jogo para venda.
- **Por que importa:** O jogador olha o **pescador + barco + pets** o tempo todo e abre a **ficha do peixe raro** nos momentos de maior emoção.
- **Como resolver:** Começar pelos **5 ativos de maior tempo de tela** em Blender (`.glb` leve): (1) Seu Chico + Dona Rosa com esqueleto único e roupas trocáveis; (2) Papagaio, Cachorro e Gato; (3) os 3 barcos (especialmente dar relevo de tábuas, frisos, texturas pintadas e telhado detalhado à Chalana); (4) criar **12 a 15 moldes-base em Blender** para os peixes (em vez de um tubo liso) + **modelos exclusivos** para os 15–20 peixes Lendários/Míticos/Abissais/Relíquias mais famosos!
- **Ferramenta / IA que ajuda:** **Blender** (gratuito, padrão comercial) para modelar e otimizar; **Tripo3D / Meshy / Rodin** apenas como rascunho de bloco inicial (sempre passando por retopologia e limpeza no Blender); **ArmorPaint / Substance Painter** para texturas pintadas à mão.
- **Esforço:** Grande (fatiado em entregas de 2 semanas por grupo). **Impacto:** Alto.

---

## 4. "Fotografia" (câmera, luz, sombras, água, céu e pós-processamento)

### O que vi e testei no código e nas fotos
- **Câmera 3D:** O motor 3D (`Sl()` em `index.html`) usa **`OrthographicCamera`** (`new co(-1, 1, 1, -1, 0.1, 100)`) — projeção totalmente paralela, sem ponto de fuga nem sensação de profundidade real. O barco é desenhado num canvas WebGL transparente à parte e colado no canvas 2D com `drawImage`.
- **Sombras e pós-processamento:** Confirmado no código: **`shadowMap = 0`**, **`castShadow = 0`**, **`receiveShadow = 0`**, **`toneMapping = 0`** e **zero pós-processamento** (sem bloom real, sem vinheta cinematográfica, sem correção de cor unificada).
- **Água e linha d'água (`barco-chalana-perto.png`, `barco-farol-perto.png`):** O fundo submerso do Mar Aberto usa um pequeno shader WebGL2 (`Kg`) de caustics/luz, mas a linha da onda na frente do barco é um recorte 2D sólido. Por isso, **não há reflexo do casco na água, não há sombra do barco embaixo d'água e a pintura vermelha corta a seco contra o ciano**.
- **Enquadramento e céu (`mar-aberto-noite-pc.png`, `artico-noite-pc.png`, `amazonia-noite-pc.png`):**
  - A lua cheia frequentemente nasce **atrás do botão de moedas/Loja ou bem atrás da bandeira da Chalana**, brigando com o HUD e com o mastro.
  - À noite (22h), as **3 janelas da Chalana ficam escuras/apagadas** (apenas o lampião da porta acendeu nas fotos da madrugada 04:17 em `lenda-mar-kraken.png`), perdendo a chance mais fácil de criar clima acolhedor de "barco-casa iluminado no mar escuro".
  - O farol na ilha ao fundo (`mar-aberto-noite-pc.png`) tem feixe luminoso bonito, mas não reflete na superfície da água.
- **Resolução dinâmica (`xv.width`):** Em hardware lento ou em modo "Notebook" (`eco`), a resolução cai para cerca de `732×412` esticado na tela inteira (`mar-aberto-temporal-pc.png`), deixando varas, linhas e montanhas claramente serrilhadas.

### O que acho / suponho + comparação com jogos casuais bem acabados

Comparando com referências comerciais próximas (*Cast n Chill*, *Dredge*, *Fishing Paradiso*, *Abyssrium / Tap Tap Fish*, *Animal Crossing: Pocket Camp*):
- Em **Cast n Chill** e **Dredge**, o barco e o céu conversam o tempo inteiro: à noite, a luz quente da cabine reflete na água escura; no pôr do sol, a lateral do barco ganha brilho alaranjado (*rim light*); a água tem espuma abraçando o casco e sombra suave abaixo dele.
- No **Maré Mansa**, o céu muda de cor (dia, entardecer, noite, temporal), mas o barco 3D recebe uma mudança de luz muito tímida — muitas vezes parece iluminado "de estúdio" flutuando na frente de um cenário noturno.

#### Ponto 4.1 — Iluminação noturna da cabine, reflexo falso na água e sombra sob o casco
- **O problema:** O barco parece colado sobre o mar e fica frio/apagado à noite.
- **Por que importa:** "Fotografia" boa é o que faz o jogador parar e tirar print para mandar para amigos — e o que vende o jogo nas 5 fotos da App Store/Google Play.
- **Como resolver:**
  1. Acender as janelas da Chalana e do Farol automaticamente assim que escurecer (`night > 0,25`), com brilho quente (`#ffd27d`) e halo suave vazando sobre o convés.
  2. Pintar uma **sombra suave elíptica** embaixo do casco na água + um **reflexo espelhado ondulado** (mesmo em 2D Canvas, invertendo o sprite do barco com transparência baixa e distorção de onda horizontal já transforma a cena!).
  3. Pintar uma **espuma fina na linha d'água** acompanhando o balanço do casco e aplicar luz de recorte (*rim light* dourada no pôr do sol, azulada à noite) nos materiais do barco e pescador.
  4. Ajustar a trajetória da lua/sol para nunca cruzar atrás da barra superior do HUD.
- **Ferramenta / IA que ajuda:** Shaders simples em GLSL / Three.js `EffectComposer` (bloom leve só nas luzes: lampião, lua, aurora, peixe dourado, lendas) e `ACESFilmicToneMapping`.
- **Esforço:** Médio. **Impacto:** Alto.

---

## 5. Animação

### O que vi e testei no código e nas fotos
- **Pontos positivos que dão vida ao jogo:**
  - A rotina do pescador na Chalana (subir a escada para o terraço em `lenda-artico-raposa.png`, acenar lá de cima em `lenda-artico-serpente.png`, guardar a vara) e a caminhada refinada do Farol (`mmWalk` em `patches.py`, com tornozelo nivelado e passo preso ao chão) são detalhes de carinho raros em jogos web.
  - Persianas da Chalana fechando na tempestade (`artico-temporal-pc.png`), vara envergando, balanço físico do barco nas ondas (simulador de onda 1D em `step()`), golfinhos pulando em arco (`bicho-mar-golfinhos-perto.png`) e foca mergulhando do gelo (`bicho-artico-foca-perto.png`) funcionam muito bem.
  - As 5 lendas refeitas da Amazônia (como o Boitatá) e as lendas do Ártico (Serpente de Ymir, Raposa das Neves) têm curvas suaves e animação orgânica.
- **O que está duro, robótico ou quebrado:**
  - **Pescador (`z_`):** Por não ter esqueleto de verdade com pele deformável (*skinning*), braços, pernas e cabeça giram em pivôs rígidos tipo boneco de madeira. As mãos não têm gesto de soltar/puxar linha nem o corpo inclina com peso real na fisgada de um peixe grande.
  - **Pets:** Cachorro, gato e papagaio ficam quase o tempo todo parados como estatuetas rígidas no convés/telhado, com animações curtas de balançar cabeça/rabo/pular — falta respiro contínuo, deitar/enrolar para dormir, reagir olhando para o peixe quando sai da água.
  - **Peixes 3D:** Na ficha 3D e na captura, o peixe só ondula lateralmente por senoide simples; não abre boca, não bate nadadeira peitoral independente, nem dá um salto dramático com respingo grande na hora de fisgar um Lendário.
  - **Lendas misturadas:** Mapinguari (`lenda-amazonia-mapinguari.png`) tem animação de peças recortadas com aspecto duro e pixelado; Iara (`lenda-amazonia-iara.png`) usa recorte por pivôs de imagem 2D que destoa das curvas fluidas de Boitatá e Serpente.
  - **Interface (HUD):** Textos flutuantes de moeda **encavalam um em cima do outro** quando as varas extras da Chalana pescam perto da vara principal (`+75MOEDAS` ilegível em `bicho-mar-tartaruga-perto.png` e texto encavalado em `bicho-amazonia-jacare-perto.png`). Falta também "suco" (*game feel*): leve tremor de tela (*screen shake*) e brilho ao pegar peixe Épico/Lendário, e fila organizada para notificações.

### O que acho / suponho + como resolver

#### Ponto 5.1 — Rigging real (esqueleto) nos personagens/pets + "suco" na fisgada e fila de avisos
- **O problema:** Animação por código em primitivas rígidas atinge rápido um teto "robótico", e avisos sem fila encavalam na tela.
- **Por que importa:** Num jogo calmo de olhar por minutos, **animação viva é metade do encanto**. A sensação tátil da fisgada (som + brilho + respingo + vibração suave + reação do pescador e dos pets) é o coração da diversão.
- **Como resolver:**
  - Curto prazo (sem mudar modelos): criar uma **fila vertical para os textos flutuantes de moeda** (nunca desenhar dois na mesma coordenada Y), adicionar um leve impacto visual + respingo reforçado nas capturas Raras/Lendárias e deixar os pets olharem para a boia na hora da fisgada.
  - Médio prazo (com modelos em Blender): usar **esqueleto (`Armature`) exportado em glTF** com 6 a 8 clipes reais por personagem (esperando tranquilo, alerta na mordida, puxando peixe leve, fazendo força com peixe gigante, comemorando, tomando café/cochilando) misturados suavemente (`AnimationMixer.crossFadeTo`).
- **Ferramenta / IA que ajuda:** **Blender** (animação chave manual), **Mixamo** (gratuito para poses base humanas, ajustadas no Blender) ou **Cascadeur** (animação assistida por física).
- **Esforço:** Pequeno (fila de UI e suco) / Médio a grande (esqueleto nos modelos). **Impacto:** Alto.

---

## 6. Som (inventário completo, qualidade e o que falta)

### O que vi e testei no código (`audio/`, `fonte12/audio.js`, `base-11.5.2.html`, `chalana.js`)

Hoje o jogo usa um **sistema híbrido com 2 motores Web Audio rodando em paralelo** (`ctx` novo em `fonte12/audio.js` e `bm` legado em `base-11.5.2.html`), mais **7 arquivos `.mp3`** externos carregados sob demanda na pasta `audio/` (**3,31 MB** no total):

| Som / Música | Origem | Arquivo / Função | Qualidade atual (avaliada no código e arquivos) |
|---|---|---|---|
| **Música — Mar Aberto** | `.mp3` externo (CC0 OpenGameArt) | `audio/mar-aberto.mp3` (1,08 MB, 90 s, 96 kbps) | **Boa:** calma e coerente com o clima relaxante, loop de 90 s com crossfade suave de 1,8 s ao trocar de mapa. |
| **Música — Ártico** | `.mp3` externo (CC0 OpenGameArt) | `audio/artico.mp3` (1,08 MB, 90 s, 96 kbps) | **Muito boa:** atmosférica, sinos suaves, encaixa muito bem no gelo. |
| **Música — Amazônia** | `.mp3` externo (CC0 OpenGameArt) | `audio/amazonia.mp3` (1,08 MB, 90 s, 96 kbps) | **Boa:** calma e agradável, mas os 3 mapas compartilham estética bem próxima (falta tempero acústico regional sutil na Amazônia, como violão/flauta suave). |
| **Ambiente de fundo (mar / vento / floresta)** | Web Audio procedural (`audio.js`) | Ruído rosa filtrado + LFO (`startAmbientEngine`) | **Razoável:** funciona como cama suave, mas soa um pouco "chiado de rádio" em fone de ouvido; **não há gravação real de ondas batendo no casco nem de floresta viva**. |
| **Chuva** | **DUPLICADA em dois lugares!** | `audio.js` (`rSrc` bandpass 2600 Hz) **E** `base-11.5.2.html` (`Om` ruído branco 3050 Hz) | **Problema técnico real:** quando chove, os dois ruídos artificiais tocam ao mesmo tempo e o ruído legado (`Om`) **ignora o controle de volume "Ambiente"** das Configurações! |
| **Trovão** | Web Audio legado (`Om`) | 7 osciladores descendo de 60–100 Hz | **Fraca:** soa como "bzz/ronco grave de sintetizador", bem distante de trovão real. |
| **Grilos e passarinhos da Amazônia / Sinos do Ártico** | Web Audio procedural (`audio.js`) | `synthCricket` (triângulo 4150 Hz), `synthForestBird` (senoide), `synthIceChime` | **Fraca a razoável:** os grilos e pássaros em oscilador puro entregam fácil o som "eletrônico/bipe" em fones bons. |
| **Gaivota, Pirata, Gato, Cachorro** | `.mp3` externos (CC0 OpenGameArt) | `gaivota.mp3` (29 KB), `pirata.mp3` (8 KB), `gato.mp3` (14 KB), `cachorro.mp3` (18 KB) | **Boas:** muito mais naturais que osciladores, curtas e leves. |
| **Macaco e Arara** | Web Audio procedural (`audio.js`) | `sfxMacaco` e `sfxArara` (onda `sawtooth` + bandpass) | **Fraca:** onda dente-de-serra filtrada soa como buzina/brinquedo eletrônico, destoando feio ao lado do gato e cachorro reais em `.mp3`. |
| **Moedas (3 variações) e Caixinha** | Web Audio procedural (`audio.js`) | `coinTone` / `sfxCoinAqua` / `sfxCaixinha` | **Boa:** desenhadas sob medida, agradáveis, sem agudo irritante, alternando entre 3 timbres para não enjoar. |
| **Captura de peixe + Splash** | Legado `Cm` + `audio.js` `sfxSplash` | Arpejo de senoide (2 ou 4 notas) + ruído filtrado | **Razoável:** o splash é curto/seco e o arpejo legado é simples demais para um Lendário/Mítico (e `Cm` não obedece ao slider separado de Efeitos!). |
| **Abertura de baú** | Legado `km` | 2 osciladores subindo de tom a cada clique | **Fraca:** muito simples para o momento de abrir um tesouro. |
| **Sino da Chalana** | Legado `mmChBellSfx` (`chalana.js`) | 4 harmônicos senoidais | **Boa:** timbre de sino metálico convincente e charmoso. |
| **Aparição de lenda** | Legado `Om` + `audio.js` `sfxLenda` | 2 graves + arpejo de 5 notas em triângulo | **Razoável:** marca a entrada, mas falta impacto cinematográfico por lenda (trovão/fogo no Boitatá, canto na Iara, grave submerso no Kraken). |

**O que está COMPLETAMENTE SEM SOM hoje:**
- Todos os cliques de interface (abrir Loja, trocar aba, comprar melhoria, equipar fantasia, abrir Mapa, virar página do Diário);
- Arremesso da linha, boia caindo na água, alerta de mordida (`!`), molinete girando ao recolher, peixe escapando;
- Barco navegando (motor suave do Clássico/Farol/Chalana, água cortando a proa);
- Bichos sem som próprio: **tubarão, orca, jacaré, boto, tartaruga, golfinhos, foca, urso polar, papagaio pet, tucano**;
- Conquista desbloqueada, bônus diário coletado, início de Maré Dourada / Rush.

**Risco jurídico de áudio encontrado:** Os 7 `.mp3` vieram de bancos CC0 (OpenGameArt), mas **não existe nenhum arquivo `LICENSES.md` / `CREDITS.md` no repositório** listando URL original, autor, nome do arquivo e licença de cada som.

### O que acho / suponho + como resolver

#### Ponto 6.1 — Unificar o motor de áudio, limpar sons sintéticos fracos e cobrir interface + pesca + bichos
- **O problema:** Dois motores de áudio separados quebram o mixer (chuva duplicada, `Cm`/`km`/`Om`/`mmChBellSfx` fora dos controles de volume de Efeitos/Ambiente), macaco/arara/trovão soam eletrônicos e ações centrais (cliques, arremesso, molinete, compra) são mudas.
- **Por que importa:** Em jogo casual no celular, **o som de toque, compra, linha indo pra água e captura** cria metade do prazer tátil. Um jogo mudo nos menus parece protótipo inacabado.
- **Como resolver:**
  1. Rotear **todos os sons** (inclusive legado `Cm`, `km`, `mmChBellSfx`, trovão) para um único `AudioContext` com os 3 barramentos (`Música`, `Ambiente`, `Efeitos`) e remover a chuva duplicada do `Om`.
  2. Trocar `sfxMacaco`, `sfxArara`, chuva, ondas e trovão por amostras curtas reais em `.ogg`/`.mp3` (64–96 kbps) com licença comercial documentada.
  3. Adicionar pacote enxuto de 12–15 sons curtos de interface e pesca (clique madeira/água suave, compra/caixa registradora calma, arremesso *whoosh*, *plop* da boia, zumbido de alerta `!`, molinete, celebração de peixe raro, conquista, golfinho, orca, água do jacaré).
  4. Criar `LICENSES.md` registrando origem e licença de cada arquivo de áudio.
- **Ferramenta / IA que ajuda:**
  - **ElevenLabs Sound Effects** (ótimo para SFX de bicho, splash, arremesso, trovão, clique de madeira; plano pago libera uso comercial);
  - **Freesound.org (filtro CC0)** + **Sonniss GDC Audio Bundle** (packs profissionais grátis com licença comercial livre de royalties);
  - **Suno / Udio** ou **compositor humano freelancer / Epidemic Sound / Ovani Sound** para expandir trilhas (atenção aos riscos de licença na Seção 10!).
- **Esforço:** Pequeno a médio. **Impacto:** Médio a alto.

---

## 7. Interface e experiência (HUD, celular, PC, leitura, toque e acessibilidade)

### O que vi e testei no celular (`852×393`) e no PC (`1366×768`)
- **Contagem real de botões visíveis na tela principal (medida via script no DOM):**
  - **Celular deitado (`852×393`):** **14 elementos clicáveis** simultâneos. Todos os botões principais respeitam o mínimo confortável de toque (`44×44 px` a `54×48 px`), exceto o botão de voltar/fechar em avisos (`back`, `90×38 px`). **Porém, 10 botões principais ficam só com ícone, sem texto** (`mar-aberto-dia-celular.png`), obrigando o jogador novo a decorar o que cada desenho abre.
  - **PC (`1366×768`):** **19 botões visíveis** (incluindo Picture-in-Picture, Tela cheia e 3 botões de zoom `- 1× +` de `42×39 px` e `mmCoinHit` de `62×37 px`). No PC os rótulos aparecem (`LOJA`, `PERSONALIZAR`, `RANKING`, `DIÁRIO`, `COLEÇÃO`, `CONQUISTAS`, `MAPA`) — leitura excelente.
- **Problemas concretos vistos nas fotos de interface:**
  1. **Celular em pé bloqueado (`tela-celular-em-pe.png`):** Ao segurar o iPhone em pé (`393×852`), uma tela azul tapa o jogo inteiro com *"GIRE O CELULAR — O Maré Mansa é jogado com o celular deitado"*.
  2. **Ranking falando de ChatGPT (`tela-ranking.png`):** A tela de Ranking exibe explicitamente *"O ranking da turma fica no link do jogo no ChatGPT. Aqui ficam seus recordes pessoais."* E deixa o campo *"Seu apelido"* + botão *"Entrar no ranking"* acesos mesmo sem servidor funcionando.
  3. **Empilhamento feio atrás do Presente Diário (`tela-bonus-diario.png`):** O popup `#mmDaily` não escurece o fundo (sem *backdrop*) e deixa notificações de Conquista e Dicas da Benedita vazando por trás da borda. Além disso, em celulares com altura menor que 430 px (caso do iPhone 16 deitado), o CSS esconde a descrição dos 5 dias (`#mmDaily li span { display: none }`), então o Dia 5 diz só *"Baú da Maré"* sem contar o que vem dentro.
  4. **Aba Barcos da Loja cortada no celular (`tela-loja-barcos.png`):** As imagens 3D dos barcos ocupam quase toda a altura útil da tela de 393 px, escondendo preços, benefícios e o botão de comprar/equipar abaixo da dobra de rolagem.
  5. **Bug de texto `"Aurora boreal"` à noite na Amazônia (`amazonia-noite-celular.png`, `amazonia-noite-pc.png`):** Confirmado no código: `mmSky` grava `globalThis.mmCold = 1` no Ártico, mas a Amazônia chama `mmKSky` e nunca zera `mmCold`. Resultado: à noite na floresta aparece *"22:09 ♦ Aurora boreal"*.
  6. **Pequenos deslizes de idioma e contexto:** Aba *"Gold Fish"* em `tela-conquistas.png` e aviso *"GOLD FISH · AGORA!"* em `bicho-artico-urso-perto.png` (inglês no meio de um jogo todo em português); pausa do Jacaré na Amazônia exibindo ícone de tubarão (`bicho-amazonia-jacare-perto.png`); texto redundante na Loja (*"+12,5 de visitas (+12,5)"* em `tela-loja-melhorias.png` — no jogo aparece com sinal de porcentagem); e a aba **Loja** aparece duplicada no celular (pílula de moedas no topo + ícone de toldo no canto inferior direito).
  7. **Acessibilidade:** O código já tem bons pontos (`aria-label` na maioria dos botões, suporte a `prefers-reduced-motion`, região `aria-live`), mas falta **escala de fonte** para quem joga no celular com vista cansada, **modo daltônico** (hoje as 9 raridades dependem muito de cor parecida entre Incomum/Raro/Épico) e **navegação por teclado consistente** no PC.

### O que acho / suponho + como resolver

#### Ponto 7.1 — Limpar os 6 bugs de UI imediatamente + enxugar o HUD no celular
- **O problema:** Referência ao ChatGPT, "Aurora boreal" na Amazônia, inglês solto, textos encavalados e popups sem fundo escuro passam cara de protótipo em construção.
- **Por que importa:** Qualquer revisor da App Store ou comprador de primeira viagem que abrir o Ranking e ler "link no ChatGPT" perde confiança na hora.
- **Como resolver:**
  - Esconder ou adaptar o Ranking até existir servidor próprio (mostrar só *"Meus Recordes"* locais com visual caprichado, sem mencionar ChatGPT).
  - Zerar `mmCold = 0` ao entrar na Amazônia; trocar ícone do timer de pausa para jacaré na Amazônia; traduzir *"Gold Fish"* para *"Peixe Dourado"*; adicionar `backdrop` escuro no Presente Diário; enfileirar textos flutuantes de moedas.
  - No celular (`852×393`), agrupar os botões menos usados (Ranking, Conquistas, Aquário, Personalizar) num **menu retrátil ("Mais")** ou gaveta limpa, deixando na tela principal só **Moedas/Loja, Mapa, Coleção, Diário, Som e Configurações**, com legenda curta de 1 palavra embaixo dos ícones.
  - Na aba Barcos da Loja no celular, usar layout horizontal compacto (foto à esquerda, nome + resumo + botão à direita) para tudo caber sem precisar rolar.
- **Ferramenta / IA que ajuda:** Figma (prototipar layout responsivo celular 852×393 e 393×852) + testes em iPhone real.
- **Esforço:** Pequeno a médio. **Impacto:** Alto.

#### Ponto 7.2 — Suportar celular em pé (*portrait*) como opção
- **O problema:** Travar o jogo inteiro quando o celular está em pé (`tela-celular-em-pe.png`).
- **Por que importa:** A maioria esmagadora dos jogadores casuais de celular joga **em pé com uma mão só** (no ônibus, fila, sofá). Exigir virar o celular de lado derruba muito a frequência de sessões curtas de 2 minutos.
- **Como resolver:** Criar um enquadramento vertical dedicado: metade superior com céu + barco centralizado mais próximo, metade inferior com água submersa profunda (ótima para ver peixes e lendas!), HUD compacto em barra inferior alcançável pelo polegar. Manter o modo deitado para quem preferir ver o panorama largo.
- **Ferramenta / IA que ajuda:** Figma + CSS Grid/Flexbox + ajuste de enquadramento da câmera no canvas.
- **Esforço:** Médio. **Impacto:** Alto (para retenção e venda mobile).

---

## 8. Desempenho e tamanho

### O que vi e testei no código (medições exatas no build atual `main`)
- **Tamanho dos arquivos entregues:**
  - `index.html`: **7,80 MB** bruto (**5,15 MB** após compressão gzip no servidor).
  - Pasta `audio/` (carregada só quando o jogador liga o som): **3,31 MB** no total (3 músicas de 1,08 MB cada + 4 efeitos de 8 a 29 KB).
  - Ícones PWA (`icon-180.png`, `icon-192.png`, `icon-512.png`): **305 KB**.
  - **Total do jogo completo hoje:** ~**11,4 MB**.
- **Onde está escondido o peso gigantesco de `index.html` (auditoria byte a byte):**
  - **24 imagens WebP em base64:** **5,94 MB** (mais de três quartos do HTML inteiro!!):
    - `mmPages` (6 páginas do Diário de Bordo, `1734×907` e `1254×1254`): **3,88 MB** em texto base64 (mesmo se o jogador NUNCA abrir o Diário na primeira sessão!).
    - `mmBiomes` (3 mapas náuticos `1500×1049`): **1,32 MB** em base64.
    - 1 imagem WebP `3072×1836` embutida dentro do `<style>` CSS: **458 KB** em base64!
    - Peças das lendas `.webp` (Iara e Mapinguari): ~**280 KB**.
  - **Código do jogo + Three.js (`<script> #2`):** apenas **1,88 MB** (~700 KB do Three.js + ~1,18 MB do jogo, incluindo Amazônia, Chalana, Fantasias, Animações e Áudio).
  - **Fontes embutidas (`Paytone`, `Nunito`, `Fraunces` em `.woff2`):** **132 KB** (ótimo tamanho).
  - **CSS sem base64:** **108 KB**.
  - **Service Worker:** **Não existe** (`serviceWorker: False`), apesar de existir `manifest.webmanifest`. Ou seja, o navegador não instala cache offline real de PWA e precisa revalidar 7,8 MB a cada atualização (`version.txt`).
- **O que pesa na GPU, CPU, memória RAM e bateria (lido direto no código):**
  1. **Dois contextos WebGL2 ativos + Canvas 2D principal em loop contínuo:** um WebGL2 em `Sl()` (barco, pescador, pets, peixes 3D com `antialias: true`) + um WebGL2 em `Kg` (shader de água submersa) + Canvas 2D principal repintando a tela inteira a cada quadro (`requestAnimationFrame`). Em PCs e celulares sem limite travado em 30 FPS ou quando o jogador escolhe qualidade alta (`5,2 milhões` de pixels), a CPU+GPU trabalha pesado copiando texturas entre WebGL e Canvas 2D (`ctx.drawImage(webglCanvas)` causa sincronização GPU→CPU/compositor todo quadro!).
  2. **Redimensionamento do canvas WebGL em `Sl().render()`:** Quando o mesmo renderizador `Sl()` desenha tamanhos diferentes (ex.: barco principal e cartões de peixe/pets), `n.setSize(o, s, false)` realoca *renderbuffers* na GPU.
  3. **Cache de árvores e nuvens da Amazônia (`mmJTile` e `mmKClouds`):** `mmJTile` cria até 3 canvases offscreen de largura até **4096 pixels** × altura da tela × DPR (em celular Retina 2x, são dezenas de megabytes de RAM de imagem só para a mata de fundo!), embora o código já tenha um ótimo cuidado de repintar no máximo 1 camada por quadro quando a luz muda.
  4. **Geometria procedural recriada e número de primitivas:** A Chalana sozinha monta **mais de 196 primitivas** (`93` caixas `K`, `37` esferas `G`, `31` cilindros `fl`, `35` tubos `pl`), o Clássico ~134, o Farol ~92 e o pescador ~109 — tudo em *draw calls* individuais sem mesclagem (*instancing* ou *mergeGeometries*). **Correção da 2ª rodada (medido, não estimado):** com placa de vídeo real, a contagem ficou em **6 a 35 desenhos 3D por quadro** (6,5 no Clássico no celular, 8,7 na Chalana na Amazônia no celular, 35 na Chalana no PC) — bem abaixo dos "250 a 400" estimados lendo o código. Mesclar peças continua sendo uma boa ideia, mas **não é urgente**.
  5. **Renderização de teste (SwiftShader):** Nos nossos testes em software, forçar qualidade `high` (2732×1536) travou um quadro por mais de 30 segundos, enquanto o modo `auto` caiu dinamicamente para `732×412` e exibiu o alerta *"Jogo lento? Experimente o modo Notebook"*. **Atenção (2ª rodada):** isso é efeito do teste por software. Com placa de vídeo real (PC), o mesmo jogo rodou a **120 quadros por segundo** na tela de celular e **sem** o aviso "Jogo lento" (ver `placa-de-video-*.jpg` e a Seção 13).

### O que precisa ser medido em aparelhos reais (obrigatório antes de lançar)
Como o teste aqui rodou por software (SwiftShader), os números reais de fluidez **não podem ser chutados** — precisam ser medidos fisicamente em **um iPhone 16** (seu aparelho), **um iPhone antigo (ex.: iPhone 11/SE)** e **um Android intermediário (ex.: Moto G / Galaxy A de 4 GB de RAM)**:
1. **Tempo até o jogo aparecer e ficar clicável** numa conexão 4G comum (meta comercial: menos de 3 segundos; hoje com 7,8 MB de HTML único deve passar facilmente de 6–10 segundos no 4G).
2. **FPS real e estabilidade (*frametime*)** nos 3 mapas (especialmente Amazônia com chuva + Chalana + 3 pets + 2 varas extras) — checar se mantém 60 FPS ou cai para 20–30 FPS.
3. **Temperatura e drenagem de bateria** em 20 minutos seguidos com tela ligada no brilho médio (jogos com loop 60 FPS contínuo + `drawImage` de WebGL costumam esquentar iPhones se não houver opção de 30 FPS ou otimização de *draw calls*).
4. **Pico de memória RAM e WebGL (`Safari Web Inspector` / `Chrome DevTools Memory`)** ao abrir Loja → Barcos → Coleção → Diário → Mapa em sequência (no iOS Safari, passar de ~350–500 MB costuma fazer o Safari recarregar a aba do nada e frustrar o jogador!).
5. **Queda de contexto WebGL (`webglcontextlost`)** ao bloquear a tela do iPhone, abrir WhatsApp e voltar 5 minutos depois.

### Como reduzir peso e consumo (sem estragar o visual)

#### Ponto 8.1 — Fatiar os 5,94 MB de imagens embutidas em arquivos externos sob demanda + Service Worker
- **O problema:** Baixar quase 6 MB de imagens do Diário e dos Mapas em base64 dentro do `index.html` trava o primeiro acesso e desperdiça memória.
- **Por que importa:** Em jogos web e mobile, cada segundo extra de tela de carregamento derruba quase metade das pessoas que clicam num anúncio ou link.
- **Como resolver:** Tirar `mmPages`, `mmBiomes`, rigs `.webp` e a imagem de `3072×1836` do CSS para uma pasta `assets/` com carregamento sob demanda (só baixa o mapa do Ártico quando abrir o Mapa; só baixa a página do Diário quando abrir o Diário) e redimensionar aquela imagem CSS de `3072×1836` para o tamanho máximo realmente usado (ela está dentro de um contêiner `max-width: 170px`!!). Adicionar um **Service Worker** leve (Workbox) para cache offline instantâneo.
- **Ferramenta / IA que ajuda:** Vite + Sharp / Squoosh (recompressão WebP/AVIF) + Workbox.
- **Esforço:** Pequeno a médio. **Impacto:** Alto (corta o carregamento inicial para cerca de um quarto do tamanho atual!).

#### Ponto 8.2 — Mesclar geometrias estáticas do barco e oferecer modo 30 FPS padrão para economia de bateria
- **O problema:** Centenas de primitivas separadas na Chalana/Farol + cópia WebGL→2D a 60 FPS gastam bateria à toa num jogo calmo.
- **Por que importa:** Ninguém quer o celular quente e a bateria caindo rápido num jogo relaxante de pesca.
- **Como resolver:** Mesclar partes estáticas do casco/cabine (`BufferGeometryUtils.mergeGeometries` ou malha única vinda do Blender) reduzindo de ~300 *draw calls* para menos de 15; limitar a largura máxima dos tiles da Amazônia em telas de celular; testar teto adaptativo de 30/45/60 FPS configurável sem degradar a nitidez da tela.
- **Ferramenta / IA que ajuda:** Three.js `Spector.js` (para contar *draw calls* reais), Safari Web Inspector, Chrome DevTools Performance.
- **Esforço:** Médio. **Impacto:** Médio a alto.

---

## 9. Tecnologia: continuar como está ou mudar?

### O que vi no código atual
Hoje o projeto é um **arquivo único gerado por 392 patches `once()` em Python sobre `base-11.5.2.html` minificado**, misturando **Canvas 2D** (cenário, água, bichos 2D, lendas) + **Three.js offscreen ortográfico** (barcos, pescador, pets, peixes 3D) + **WebGL2 shader** (submerso). Todo o progresso dos jogadores fica em `localStorage` nas chaves `mare-mansa-portatil-71`, `mare-mansa-moedas`, `mare-mansa-extras` e `mare-mansa-tutorial`.

### Comparação sincera dos 3 caminhos

| Critério | (a) Continuar em Three.js montando tudo em código | (b) Continuar em Three.js + modelos em Blender (glTF/Draco/KTX2) + esqueleto | (c) Migrar para engine (Godot 4, Unity, PlayCanvas ou Babylon.js) |
|---|---|---|---|
| **Prós** | Zero reescrita do motor; você já domina o fluxo; arquivos pequenos de código; save totalmente preservado. | Mantém **toda a lógica já pronta e testada** (377 peixes, 21 lendas, economia, rotinas da Chalana, física de onda); **salto visual enorme** nos modelos, texturas e animações; continua rodando direto na web + empacota fácil no iOS/Android com **Capacitor**; mantém **todos os saves** na web sem esforço. | Editor visual completo de luz, câmera, pós-processamento, partículas e sombras; exportação nativa forte para iOS/Android/Steam (especialmente **Unity** e **Godot 4**); contratação mais fácil de artistas/devs no futuro. |
| **Contras** | Teto visual baixo (cara de "caixinha" e "pino de boliche" difícil de superar só escrevendo coordenadas); 392 patches `once()` vão ficar ingerenciáveis; animação continua rígida. | Exige primeiro **desmontar o monolito `base-11.5.2.html` + `once()`** para módulos JS/TS com Vite; câmera/luz 3D integrada ao cenário exige refatoração cuidadosa do compositor 2D+3D; em iOS via Capacitor ainda depende do WebView (Safari/WKWebView). | **Reescrever quase tudo do zero** (meses sem novidades no jogo!); **Godot 4** ainda tem suporte WebGL/iOS web mais pesado e com restrições de threads/áudio no Safari; **Unity** gera builds web muito pesados (20–40 MB) e cobra licenças/taxas em escala comercial; **PlayCanvas** tem plano pago para projetos privados; **Babylon.js** exige reescrever toda a camada Three.js para um ganho parecido com o caminho (b). |
| **Custo estimado** | Quase zero em software (só tempo). | Muito baixo em software (**Blender, Three.js, Vite, Capacitor são gratuitos**; gasto opcional com artista 3D freelancer ou ferramentas de textura/som). | Médio a alto (meses de desenvolvimento parado + possível custo de licença Unity Pro no futuro ou equipe). |
| **Risco para o jogo no ar** | **Alto no médio prazo:** o visual trava a venda comercial e os 392 `once()` aumentam a chance de bugs difíceis. | **Baixo a médio** (se feito em etapas sem desligar o jogo atual). | **Muito alto:** clássico risco de "passar 6 meses refazendo o mesmo jogo, perder o embalo e deixar bugs novos em mecânicas já maduras". |
| **Tempo até ficar vendável** | 1 a 2 meses (mas com teto visual bem menor para cobrar dinheiro). | **2 a 4 meses** em entregas contínuas já melhorando o jogo a cada semana. | **6 a 12 meses** para atingir a mesma quantidade de conteúdo atual (377 peixes, 21 lendas, 3 barcos, 3 mapas, Diário, Aquário). |
| **O que acontece com o save dos jogadores (`mare-mansa-*`)?** | **Intacto automaticamente** (mesmo domínio, mesmas chaves `localStorage`). | **Intacto automaticamente na web!** E ao publicar app iOS/Android via Capacitor (que tem seu próprio `localStorage`), basta oferecer **"Exportar código de transferência / Login na nuvem"** para puxar o save da web para o app em 10 segundos sem perder nada. | **Quebra o formato nativo local:** exigiria escrever um **conversor/importador exato** do JSON das chaves `mare-mansa-portatil-71`, `mare-mansa-moedas` e `mare-mansa-extras` dentro da nova engine + mecanismo de transferência da web para o app nativo. Se errar um campo, o jogador perde progresso. |

### Minha recomendação sincera: **Caminho (b) — Three.js + Blender (glTF/Meshopt + KTX2) + esqueleto + Capacitor**
**Por quê?** Porque o seu maior patrimônio hoje **não é a tecnologia da renderização — é a quantidade absurda de carinho, conteúdo e sistemas prontos** (377 espécies, 21 lendas, rotina viva da Chalana, 3 mapas, diário, garrafas, economia). Jogar isso fora para reescrever em Unity ou Godot agora pararia o projeto por meio ano sem garantia de vender mais.

Ao mesmo tempo, continuar no caminho (a) (392 patches em cima de HTML minificado + primitivas de código) **vai travar a qualidade comercial**. O caminho **(b)** entrega cara de jogo indie pago em 3D mantendo toda a lógica e todos os saves vivos.

### Ordem exata para fazer a transição SEM parar o jogo que está no ar
1. **Fase 1 (2 semanas) — Desmontar o monolito com zero mudança visual:** substituir `base-11.5.2.html` + 392 `once()` por uma estrutura limpa em **Vite + ES Modules** (`src/barcos/`, `src/economia/`, `src/audio/`, `src/mapas/`, `src/ui/`), tirando os 6 MB de WebPs para `public/assets/`. Publica idêntico no GitHub Pages, usando **as exatas mesmas chaves `mare-mansa-*`**. Jogadores nem percebem — mas o jogo abre 4 vezes mais rápido e fica fácil de evoluir.
2. **Fase 2 (3 a 5 semanas) — Trocar os piores 3D por modelos `.glb` (Blender + Meshopt/Draco + KTX2):** plugar `GLTFLoader` no `Sl()` existente trocando uma peça por vez, mantendo o mesmo jogo rodando: primeiro **Pets (Papagaio, Gato, Cachorro)** → depois **Seu Chico + Dona Rosa com esqueleto** → depois **Chalana, Farol e Clássico** → por fim **moldes-base e Lendários dos peixes**.
3. **Fase 3 (3 a 4 semanas) — Iluminação, reflexo na água, câmera melhorada e modo em pé:** acender janelas à noite, adicionar sombra/reflexo na água, `ACESFilmicToneMapping`, bloom suave e suporte a celular em pé.
4. **Fase 4 (2 a 4 semanas) — Nuvem, loja e empacotamento Capacitor:** conta opcional / backup em nuvem (importando automaticamente o save local `mare-mansa-*`), compras in-app nativas e envio para App Store + Google Play.

---

## 10. Ferramentas e modelos (3D, texturas, animação, concept art, ícones e som)

> **Atenção sobre o que é fato e o que é estimativa:** preços e termos de serviços de IA mudam com frequência; os valores abaixo são referências aproximadas de mercado em 2026 e **devem ser conferidos na página oficial de cada ferramenta antes de pagar**.

| Área | Ferramenta / Modelo | O que faz bem | Custo aproximado | Licença comercial e riscos reais |
|---|---|---|---|---|
| **Modelagem 3D definitiva** | **Blender** (software local) | Padrão da indústria para modelar barcos, personagens, pets e peixes limpos, otimizados para celular (`glTF`/`GLB` com Meshopt/Draco). | **Grátis** (código aberto GPL). | **Risco zero:** tudo que você cria no Blender é totalmente seu para uso comercial, sem royalty. |
| **Rascunho 3D por IA** | **Tripo3D**, **Meshy**, **Hyper3D Rodin** | Geram malha 3D rápida a partir de imagem ou texto — úteis como **bloco de referência** (ex.: testar silhueta do Papagaio ou peixe abissal). | Planos pagos entre **US\$ 15 e US\$ 40/mês** (R\$ 85 a R\$ 230/mês). | **Risco médio-alto:** planos gratuitos quase sempre proíbem uso comercial (CC BY 4.0 ou não-comercial); só planos pagos dão licença comercial. Além disso, malhas de IA vêm pesadas e com topologia bagunçada (não animam bem sem refazer no Blender) e **conteúdo gerado puramente por IA pode não ter proteção de direitos autorais** nos EUA e no Brasil. **Regra segura:** use só como referência/base e finalize manualmente no Blender. |
| **Texturas 3D** | **ArmorPaint** / **Substance 3D Painter** / **Poly Haven** | Pintura estilizada direto no modelo 3D (madeira gasta da Chalana, tecido do chapéu, escamas de peixe). Poly Haven tem materiais PBR gratuitos. | ArmorPaint (~US\$ 19 pagamento único ou grátis compilando); Substance (~US\$ 20/mês); Poly Haven (**Grátis CC0**). | **Risco baixíssimo:** texturas pintadas por você ou CC0 do Poly Haven têm uso comercial tranquilo (só guardar o link/licença no `LICENSES.md`). |
| **Animação 3D** | **Blender** + **Mixamo** (Adobe) / **Cascadeur** | Blender anima tudo (esqueleto, peixes, pets); Mixamo dá animações humanas prontas grátis; Cascadeur ajuda na física do movimento. | Blender e Mixamo: **Grátis**; Cascadeur: grátis indie com restrição de faturamento ou ~US\$ 25/mês. | **Risco baixo:** Mixamo permite uso comercial sem royalty em jogos. Atenção às regras de faturamento do plano gratuito do Cascadeur antes de usar comercialmente. |
| **Concept art e ícones 2D** | **Recraft**, **Midjourney**, **Flux (local/API)** + **Figma / Krita / Inkscape** | Recraft gera vetores SVG e estilos super consistentes (ótimo para ícones de UI e estudo de cor); Midjourney/Flux ótimos para rascunhar cenários e ícone da loja; Figma/Krita finalizam com traço único. | Recraft/Midjourney: ~**US\$ 10 a US\$ 30/mês**; Figma (grátis inicial), Krita e Inkscape (**Grátis**). | **Risco médio:** só use planos pagos que garantam uso comercial; a **Steam exige declaração explícita** de uso de IA generativa na página do jogo; e arte puramente de IA sem retoque humano fica com estilo inconsistente e sem registro autoral forte. **Melhor caminho:** usar IA para rascunho/estudo e finalizar os ícones/ícone da loja à mão (ou com ilustrador freelancer para a capa/ícone oficial!). |
| **Efeitos sonoros (SFX)** | **ElevenLabs Sound Effects**, **Freesound (só CC0)**, **Sonniss GDC Bundle**, **Audacity / Reaper** | ElevenLabs SFX gera sons limpos de bicho, splash, arremesso, madeira e cliques em segundos; Sonniss GDC traz dezenas de GB de sons reais de estúdio de graça. | ElevenLabs Starter/Creator: ~**US\$ 5 a US\$ 22/mês**; Freesound CC0 e Sonniss GDC: **Grátis**; Audacity (**Grátis**). | **Risco baixo a médio:** ElevenLabs **só libera uso comercial em planos pagos** (plano grátis exige atribuição e veta comercial). Em Freesound, filtre **estritamente por CC0** (nunca CC-BY-NC!) e salve o link + autor em `LICENSES.md`. |
| **Música / Trilha sonora** | **Ovani Sound** / **Epidemic Sound (licença comercial)** / **Compositor indie** vs **Suno / Udio** | Packs de música de jogo (Ovani, Humble Bundle, Unity Asset Store) dão trilhas em loop profissional sem dor de cabeça; compositor indie dá identidade única; Suno/Udio geram música rápida por IA. | Packs prontos: **US\$ 15 a US\$ 50 pagamento único**; compositor indie: **R\$ 500 a R\$ 1.500 por faixa**; Suno/Udio Pro: ~**US\$ 10/mês**. | **ATENÇÃO — Risco ALTO em música de IA (Suno/Udio):** há disputas judiciais ativas de gravadoras contra geradores musicais de IA, planos gratuitos **proíbem uso comercial**, e sistemas de Content ID do YouTube/TikTok às vezes geram reivindicação chata em vídeos de criadores jogando seu jogo. **Para vender nas lojas sem susto:** prefira trilhas **CC0 auditadas**, **packs comerciais livres de royalty** (ex.: Ovani Sound) ou **compositor freelancer com contrato simples de cessão**. |

---

## 11. Venda (comercialização)

### O que vi no estado atual
- O jogo roda hoje em GitHub Pages sem backend próprio, sem nuvem, sem analítica, sem Termos de Uso, sem Política de Privacidade/LGPD, sem `LICENSES.md`, sem Service Worker offline, com ícone de texto (`icon-512.png`) e com o botão Ranking ainda apontando para "link do jogo no ChatGPT".

### O que falta para colocar o Maré Mansa à venda de verdade

#### Ponto 11.1 — Onde publicar: Lojas de App (Capacitor) vs Web/PWA vs Portais Web
- **O problema:** Só publicar no GitHub Pages não gera descoberta orgânica nem facilita pagamento no celular (ninguém digita cartão de crédito num site casual para comprar roupinha de R\$ 9,90 — no iPhone/Android a pessoa paga com Face ID em 2 segundos).
- **Por que importa:** Onde o jogo está publicado define quantas pessoas encontram o jogo e se elas confiam para pagar.
- **Como resolver (estratégia em 2 degraus):**
  1. **Web / PWA melhorado (imediato, custo zero):** domínio próprio (`maremansa.com.br`) — **só depois de existir "Exportar/Importar save", senão todos os jogadores perdem o progresso na troca (Seção 13.1)** —, Service Worker offline e distribuição em portais web (Itch.io ou Poki/CrazyGames se fizer versão adaptada) para validar retenção e boca a boca.
  2. **App Store (iOS) e Google Play (Android) via Capacitor (médio prazo):** o **Capacitor** empacota exatamente seu código web/Three.js num app nativo com acesso a **Apple StoreKit / Google Play Billing** (via **RevenueCat**), vibração nativa, tela cheia real e login nativo.
     - **Custos oficiais:** Apple Developer = **US\$ 99/ano**; Google Play Console = **US\$ 25 taxa única**. Comissão das lojas para pequenos desenvolvedores (*Small Business Program*): cerca de **um sétimo a um sexto** da venda (~15 de cada 100 reais faturados).
     - **Alerta crítico da Apple (Diretriz 4.2 — Funcionalidade Mínima):** a Apple **rejeita** apps que parecem "apenas um site empacotado". Para passar tranquilo na revisão da App Store, o app precisa: rodar totalmente offline (assets dentro do app, sem puxar HTML de servidor externo), ter compras in-app nativas, notificações locais opcionais ou Game Center, e interface adaptada às áreas seguras do iPhone (Dynamic Island / barra inferior).
- **Ferramenta / IA que ajuda:** **Capacitor** (gratuito), **RevenueCat** (grátis até US\$ 2.500/mês de receita mensal), Xcode (exige Mac para compilar iOS — ou serviço de nuvem como Codemagic/MacinCloud).
- **Esforço:** Médio a grande. **Impacto:** Alto.

#### Ponto 11.2 — Monetização que combina com um jogo calmo (e não estraga a diversão)
- **O problema:** Colocar propaganda pop-up a cada 2 minutos ou travar a pesca atrás de energia paga **destrói** a proposta relaxante do Maré Mansa e gera nota 1 estrela nas lojas.
- **Por que importa:** Jogos *cozy* ganham dinheiro vendendo **carinho, estilo e conforto**, nunca vendendo frustração.
- **Como resolver (proposta — tudo precisa da sua aprovação):**
  1. **Modelo recomendado: Grátis para baixar + Cosméticos e Expansões (sem *pay-to-win*):**
     - **Pacotes cosméticos diretos (sem sorteio!):** fantasias exclusivas para Seu Chico e Dona Rosa, temas de decoração da Chalana/Farol (ex.: Chalana Caiçara, Barco Viking, Iate Retrô), cores/acessórios de pets (coleira, chapéu de marinheiro pro cachorro) e decorações do Aquário — faixa sugerida **R\$ 4,90 a R\$ 19,90**.
     - **Pacote Apoiador / Fundador (compra única ~R\$ 14,90 a R\$ 24,90):** remove qualquer oferta de anúncio opcional, dá 1 fantasia exclusiva + 1 decoração do barco + borda dourada no diário + bônus suave de conforto (ex.: capacidade extra da caixinha offline).
     - **Expansões de novos mapas no futuro (R\$ 9,90 a R\$ 19,90 ou desbloqueável jogando muito):** ex. *Pantanal*, *Recife de Corais / Caribe* ou *Fiordes do Japão*.
     - **Anúncio premiado totalmente OPCIONAL (só se o jogador quiser, limite de 3 por dia):** ex. assistir 30 s para dobrar o ganho offline ao voltar, ou ativar 15 min de Isca Especial grátis. **Nunca** interromper a pesca com banner ou vídeo forçado.
  2. **O que EVITAR de jeito nenhum:** **NÃO venda baús aleatórios pagos (*loot boxes*) por dinheiro real!** Além de irritar jogadores casuais, o Brasil sancionou o **ECA Digital (Lei 15.211/2025, com vigência em 2026)**, que **proíbe caixas de recompensa pagas (*loot boxes*) em jogos acessíveis a crianças e adolescentes**! Baús ganhos **jogando de graça** continuam tranquilos, mas tudo que custar dinheiro real precisa mostrar exatamente o que o jogador está comprando antes de pagar.
- **Ferramenta / IA que ajuda:** RevenueCat + StoreKit / Google Play Billing (+ AdMob apenas se decidir por anúncios opcionais).
- **Esforço:** Médio. **Impacto:** Alto.

#### Ponto 11.3 — Save na nuvem e troca de aparelho
- **O problema:** Hoje todo o progresso mora no `localStorage` de um único navegador. Se o cliente pagar R\$ 20 numa fantasia e trocar de iPhone 3 meses depois, perde tudo — e pede reembolso + avaliação negativa.
- **Por que importa:** É obrigatório para qualquer jogo que venda itens digitais.
- **Como resolver:**
  - Nível 1 (rápido, antes até de criar login): botão **"Backup do Save"** em Configurações que gera um arquivo `.json` ou código de resgate simples para importar em outro aparelho.
  - Nível 2 (comercial): login opcional com **Apple / Google** (lembrando: se colocar Login com Google no iOS, a Apple **exige** oferecer *Sign in with Apple* também!) sincronizando os JSONs `mare-mansa-*` numa tabela simples no **Supabase** ou **Firebase** (plano gratuito atende tranquilamente milhares de jogadores iniciais), resolvendo conflito sempre mantendo o save com mais progresso (`total` / `played`) ou perguntando ao usuário qual manter.
- **Ferramenta / IA que ajuda:** **Supabase** (Postgres + Auth, plano grátis generoso) ou **Firebase** + **iCloud/Game Center** no iOS.
- **Esforço:** Médio. **Impacto:** Alto.

#### Ponto 11.4 — Estatísticas, anti-trapaça, LGPD, Termos e Direitos Autorais
- **O problema:** Hoje você "voa no escuro" (não sabe quantos jogadores abandonam nos primeiros 2 minutos, em qual mapa travam ou quantos voltam no dia seguinte), qualquer um pode editar `localStorage` no navegador para ter 999.999.999 moedas e o jogo não tem nenhum documento jurídico exigido pelas lojas.
- **Por que importa:** Sem analítica, você chuta o que melhorar; sem Política de Privacidade/LGPD, **Apple e Google nem deixam publicar o app**; sem validação no servidor, um ranking público vira bagunça em 24 horas.
- **Como resolver:**
  - **Estatísticas de uso (privacidade primeiro):** integrar **PostHog**, **TelemetryDeck** ou **Firebase Analytics** medindo apenas eventos anônimos essenciais: abriu o jogo, completou tutorial, 1ª captura, comprou 1º pet, comprou Farol, chegou ao Ártico, chegou à Amazônia, comprou Chalana, tempo de sessão e erros (`pageerror`).
  - **Anti-trapaça:** em jogo majoritariamente solo, **não complique o jogo offline com DRM pesado** (só irrita jogador honesto). Foque a proteção no **Ranking e compras**: compras sempre validadas no servidor (via RevenueCat/Apple/Google), e ranking só aceitando recordes plausíveis verificados no backend (limites físicos de peso/espécies/tempo real de conta).
  - **Jurídico (LGPD + Termos + ECA Digital):** criar uma página web simples (`privacidade.html` e `termos.html`, linkada dentro de Configurações e na página da loja) explicando de forma clara em português o que é coletado, finalidade, como pedir exclusão de conta/dados (**obrigatório na Apple se tiver conta!**) e e-mail de contato comercial. Recomenda-se revisão rápida por advogado digital antes de abrir vendas no CNPJ/CPF.
  - **Direitos de imagem e som:** criar `LICENSES.md` listando todos os arquivos da pasta `audio/` (origens OpenGameArt CC0), fontes (`Paytone One`, `Nunito`, `Fraunces` — todas SIL OFL, uso comercial liberado!) e origem de toda arte/imagem usada no Diário, mapas e lendas.
- **Ferramenta / IA que ajuda:** PostHog / TelemetryDeck, Supabase Edge Functions, RevenueCat, revisão jurídica especializada.
- **Esforço:** Médio. **Impacto:** Alto (obrigatório para publicar e vender).

#### Ponto 11.5 — Página na loja (nome, ícone, fotos e vídeo curto)
- **O que vi:**
  - **Nome ("Maré Mansa"):** excelente nome em português — curto, fácil de pronunciar, passa calma imediatamente! Vale checar busca no INPI (registro de marca no Brasil) e na App Store / Google Play antes de investir em marketing (e pensar em nome em inglês caso venda lá fora no futuro, ex.: *Calm Tide* / *Maré Mansa: Cozy Fishing*).
  - **Ícone atual (`icon-512.png`):** **Fraco para loja!** É só texto branco "MARÉ MANSA" sobre fundo azul chapado. Na tela do celular ou nos resultados de busca da loja, o nome já aparece escrito embaixo do ícone — repetir texto dentro do ícone desperdiça o espaço mais valioso de clique.
- **Como resolver:**
  - **Novo ícone:** close-up vibrante e sem texto do **Seu Chico sorrindo com o chapéu amarelo e um peixe colorido ou o Cachorro Caramelo** no mar turquesa, com alto contraste para ler bem até minúsculo.
  - **6 fotos de loja (screenshots comerciais):** cada foto com frase curta e grande em cima (lida no celular pequeno): (1) *"Pesque com calma em 3 mundos"* (Mar Aberto + Chalana); (2) *"Descubra 377 espécies de peixes"* (Coleção + captura); (3) *"Encontre 21 lendas misteriosas"* (Serpente de Ymir ou Kraken); (4) *"Monte seu barco e leve seus pets"* (Chalana + pets); (5) *"Explore o Ártico e a Amazônia"* (Aurora Boreal + Carta Náutica); (6) *"Personalize Seu Chico e Dona Rosa"* (Fantasias).
  - **Vídeo curto (15 a 30 segundos):** primeiros 3 segundos já mostrando a fisgada de um peixe bonito + respingo → corte rápido para a Chalana com pets → aurora boreal com a Serpente de Ymir → frase final *"Relaxe. Pesque. Descubra."* + logo.
- **Ferramenta / IA que ajuda:** Figma (molduras das fotos da loja), CapCut / DaVinci Resolve (vídeo curto), ilustrador 2D/3D (para o ícone definitivo da loja).
- **Esforço:** Pequeno a médio. **Impacto:** Alto (dobrar ou triplicar cliques na página da loja).

---

## 12. Plano de próximos passos (em ordem de execução)

> Itens marcados com **`[PRECISA DA SUA APROVAÇÃO]`** envolvem decisão sua de negócio, economia, preços ou gasto com ferramentas/profissionais antes de executar.

### Agora — Curto prazo (1 a 2 semanas) · *Limpar bugs, acelerar carregamento e arrumar a casa*
1. **Consertar os 6 bugs visíveis encontrados no diagnóstico** *(Esforço: Pequeno · Impacto: Alto)*:
   - Remover menção ao "ChatGPT" da tela de Ranking (exibir *Meus Recordes* limpos até ter servidor);
   - Corrigir `"Aurora boreal"` aparecendo à noite na Amazônia (zerar `mmCold` na troca de mapa);
   - Traduzir `"Gold Fish"` para `"Peixe Dourado"` nas Conquistas e na fisgada;
   - Trocar ícone de tubarão por jacaré na pausa da Amazônia;
   - Colocar fundo escuro (*backdrop*) no Presente Diário e enfileirar textos flutuantes de moeda para não encavalarem (`+75MOEDAS`).
2. **Tirar os 5,94 MB de imagens base64 do `index.html` + adicionar Service Worker** *(Esforço: Pequeno a médio · Impacto: Alto)*:
   - Mover páginas do Diário, mapas e imagem CSS de `3072×1836` para pasta externa sob demanda; cortar o download inicial para cerca de um quarto do tamanho atual.
3. **Unificar o motor de áudio e documentar licenças (`LICENSES.md`)** *(Esforço: Pequeno · Impacto: Médio-alto)*:
   - Eliminar a chuva duplicada, passar todos os sons legados pelos controles de volume, adicionar 10–12 sons curtos de interface/pesca e registrar a licença CC0 de cada áudio.
4. **Revisar a antissinergia dos pets e a sequência diária** **`[PRECISA DA SUA APROVAÇÃO]`** *(Esforço: Pequeno · Impacto: Alto)*:
   - Aprovar se Cachorro e Gato passam a espantar só invasores comuns (mantendo *Fishing Rush* e *Animal Rush* ativos) e se o Presente Diário passa a contar dias acumulados / folga semanal em vez de zerar tudo.
5. **Medir desempenho em aparelhos reais (iPhone 16 + Android intermediário)** *(Esforço: Pequeno · Impacto: Alto)*:
   - Registrar FPS real, tempo de abertura no 4G, pico de RAM e aquecimento em 20 min antes de iniciar a reforma 3D.

**Entram também no "Agora" (2ª rodada — detalhes na Seção 13):**
- **Botão "Exportar / Importar save"** em Configurações, antes de qualquer troca de endereço, app ou nuvem *(Esforço: Pequeno · Impacto: Alto)*.
- **Limite padrão de 60 quadros por segundo também no celular** (hoje o jogador novo no celular começa em 120) *(Esforço: Pequeno · Impacto: Médio)*.
- **Decidir se a hora do jogo segue o relógio de verdade ou o tempo jogado**, e deixar o código e o `BALANCEAMENTO.md` dizendo a mesma coisa **`[PRECISA DA SUA APROVAÇÃO]`** *(Esforço: Pequeno · Impacto: Médio)*.
- **Aviso de moedas não pode cobrir o balão da caixinha** (entra junto com a fila de textos flutuantes do item 1) *(Esforço: Pequeno · Impacto: Médio)*.

### Médio prazo (1 a 2 meses) · *Salto de qualidade visual, base limpa e retenção mobile*
6. **Sair dos 392 patches `once()` para projeto modular em Vite + ES Modules** *(Esforço: Médio · Impacto: Alto)*:
   - Preservando **todas as chaves `mare-mansa-*`**, sem desligar o jogo no ar.
7. **Unificar a Amazônia e completar o estilo das lendas** *(Esforço: Médio · Impacto: Alto)*:
   - Refazer Iara e Mapinguari no estilo limpo do Boitatá/Ártico e enriquecer o fundo submerso e a floresta da Amazônia.
8. **Reforma 3D em Blender (glTF/Meshopt + KTX2) — Onda 1 (os piores modelos primeiro)** **`[PRECISA DA SUA APROVAÇÃO]`** *(Esforço: Grande · Impacto: Alto)*:
   - Decidir se faz você mesmo no Blender, contrata artista 3D freelancer ou assina ferramentas auxiliares; ordem: **Papagaio + Gato + Cachorro → Seu Chico e Dona Rosa com esqueleto → Chalana/Farol/Clássico → 15 moldes-base de peixes + 15 Lendários/Abissais exclusivos**.
9. **Upgrade de "Fotografia" + Modo Celular em Pé (*portrait*) + Enxugar HUD mobile** *(Esforço: Médio · Impacto: Alto)*:
   - Acender janelas dos barcos à noite, adicionar reflexo/sombra suave na água, corrigir posição da lua e liberar jogar com o celular em pé com uma mão.
10. **Economia de meio/fim de jogo + ganho offline real + 3 missões diárias** **`[PRECISA DA SUA APROVAÇÃO]`** *(Esforço: Médio · Impacto: Alto)*:
    - Aprovar nova curva entre Farol (3.500) e Chalana (100.000), teto de ganho offline amarrado à Caixinha e proteção contra azar em Abissal/Relíquia.

### Longo prazo (2 a 5 meses) · *Empacotamento, nuvem, jurídico e lançamento comercial*
11. **Save na nuvem + Telemetria anônima + Documentos jurídicos (LGPD / Termos)** **`[PRECISA DA SUA APROVAÇÃO]`** *(Esforço: Médio · Impacto: Alto)*:
    - Escolher backend (ex.: Supabase), aprovar revisão jurídica de Privacidade/Termos/ECA Digital e migrar o save local `mare-mansa-*` com segurança para a nuvem.
12. **Empacotamento nativo iOS + Android (Capacitor) + Monetização justa (RevenueCat)** **`[PRECISA DA SUA APROVAÇÃO]`** *(Esforço: Grande · Impacto: Alto)*:
    - Aprovar tabela de preços dos cosméticos / Pacote Fundador / contas Apple Developer (US\$ 99/ano) e Google Play (US\$ 25) e publicar teste fechado (*TestFlight* + beta fechado Android).
13. **Identidade de loja (novo ícone ilustrado, 6 fotos, vídeo de 20 s) e lançamento** **`[PRECISA DA SUA APROVAÇÃO]`** *(Esforço: Médio · Impacto: Alto)*:
    - Aprovar arte do novo ícone (sem texto), registro de marca e campanha inicial de lançamento (TikTok/Reels/Shorts mostrando o contraste antes/depois e a calma da pesca na Amazônia e no Ártico).

---

## 13. Segunda rodada de testes (placa de vídeo real) — o que muda e o que faltava

### Como foi feito
- Mesmo cuidado da primeira rodada: build de teste fora do repositório, servido só em `http://127.0.0.1`, perfil de navegador temporário (nenhum save real tocado), nada no site publicado, nenhum arquivo do jogo alterado.
- Diferença: o navegador usou a **placa de vídeo do PC** (desenho por hardware), e não o desenho por software. Por isso as medidas de fluidez abaixo valem mais que as da primeira rodada — mas **ainda não são de celular**: o "celular" aqui é a tela do PC imitando o tamanho e o toque de um celular.
- Versão testada: build de teste de antes da trilha sonora entrar no `main` (commit `dfb9f01`). Os pontos abaixo não dependem do som e conferi no `main` atual que o código continua igual.
- 27 fotos novas em JPG (mais leves: 3,9 MB no total), listadas no fim do Anexo (parte G).

### O que vi e testei
| Teste | Resultado |
|---|---|
| Jogo fechado por 2 horas (simulei o relógio andando 2 h com a aba fechada) | **Nada aconteceu:** 3 peixes e 99 moedas antes e depois (`volta-depois-de-2h-celular.jpg`). |
| Hora do jogo depois de 2 h fechado | Era 12:19 no jogo; voltei e estava **10:29**. A hora segue o tempo **jogado**, não o relógio. O `fonte11/BALANCEAMENTO.md` diz "igual para todos os jogadores". |
| Fluidez na tela de celular, Chalana na Amazônia | **120 quadros por segundo**, 8,7 desenhos 3D por quadro, cerca de 15 mil triângulos, 42 MB de memória. |
| Fluidez na tela de celular, Clássico no Mar Aberto | 6,5 desenhos 3D por quadro, cerca de 11 mil triângulos, 69 MB de memória. |
| PC, Chalana no Mar Aberto | 35 desenhos 3D por quadro, cerca de 60 mil triângulos, 68 MB de memória. |
| Aviso "Jogo lento" com placa de vídeo | **Não apareceu** em nenhum teste (ver `placa-de-video-*.jpg`, bem mais nítidas). |
| Resolução que o modo automático escolheu no "celular" | Clássico no Mar: cerca de 2 terços dos pixels da tela. **Chalana na Amazônia: cerca de 1 quarto dos pixels da tela** (imagem mais mole). Não sei ainda por que ele desceu tanto ali. |
| Limite de quadros por segundo de quem começa do zero | **Celular: 120. PC: 60.** Está no código (`limit: 120` quando a tela é de toque). |
| Desenho do jogo na Chalana (canvas 2D) | Entre 127 e 847 operações de desenho 2D por quadro e cerca de 29 degradês criados a cada quadro. |
| Aviso "+2 MOEDAS · Pelo peixe, na caixinha" | Fica **por cima do balão de moedas** do barco e os dois textos se misturam (`aviso-moedas-por-cima-pc.jpg`). |
| Momento da captura (comum, raro, lendário, mítico, abissal) | É o **mesmo cartão pequeno** no alto da tela, com o peixe do tamanho de um ícone. Muda só a etiqueta e a cor (`captura-*.jpg`). |
| Começo do jogo (jogador novo, celular) | 5 caixas de texto da Benedita. Depois de uns 4 minutos de jogo: **2 peixes e 21 moedas** (`comeco-*.jpg`). Os avisos do tutorial podem ter atrasado a pesca no teste. |
| Erros no console | Nenhum, em nenhum teste. |
| Analítica, política de privacidade, termos | Não existem no jogo (confirmado no código). |

### O que acho / suponho + como resolver

#### Ponto 13.1 — Trocar de endereço ou virar app apaga o save de todo mundo
- **O problema:** o save mora no `localStorage`, e o navegador guarda o `localStorage` **por endereço**. O que está salvo em `luqinhaxdx-arch.github.io` não aparece em `maremansa.com.br`, nem dentro de um app (Capacitor), nem numa versão de PC para Steam. Hoje não existe "Exportar save".
- **Por que importa:** o plano da Seção 11 sugere domínio próprio logo no começo. Se isso for feito antes, **todos os jogadores atuais começam do zero** — o pior jeito de tratar quem já gosta do jogo.
- **Como resolver:**
  1. Primeiro, colocar em Configurações **"Exportar save"** (gera um código ou arquivo com as chaves `mare-mansa-*`) e **"Importar save"** (lê o código e grava as mesmas chaves). Isso não mexe em nada do save de hoje.
  2. Só depois, trocar de endereço. O site antigo continua no ar por uns meses com um aviso "o jogo mudou para…" e um botão que leva o save junto (o código de exportação vai no link ou é copiado e colado).
  3. Mais tarde, o save na nuvem (Seção 11.3) resolve de vez a troca de aparelho.
- **Ferramenta:** só código (JSON + `btoa`/compressão). Para o link curto, um QR code gerado no próprio jogo.
- **Esforço:** Pequeno. **Impacto:** Alto.

#### Ponto 13.2 — Ganho com o jogo fechado (testado: hoje é zero)
- Confirma o Ponto 1.3 com teste de verdade. Para um jogo de "deixar pescando", isso é o ponto de retenção mais forte que falta.
- **Proposta (precisa da sua aprovação, mexe na economia):** ao abrir, calcular o tempo fora pelo relógio e entregar uma parte da renda até um teto ligado à Caixinha (por exemplo, até 2 horas no começo, subindo com as melhorias). Mostrar um cartão "Enquanto você estava fora…" com peixes e moedas.
- **Esforço:** Pequeno a médio. **Impacto:** Alto.

#### Ponto 13.3 — Hora do jogo: relógio de verdade ou tempo jogado?
- **O problema:** o documento de economia diz uma coisa e o jogo faz outra. Hoje, quem joga sempre na hora do almoço pode nunca ver a noite (ou o contrário), e lendas que dependem da noite ficam mais difíceis para quem joga pouco.
- **Proposta (precisa da sua aprovação):** escolher uma das duas regras e deixar o código e o `BALANCEAMENTO.md` iguais. Eu prefiro o **relógio de verdade** (todo mundo vê a mesma hora, o que combina com o ranking e com o ganho fora do jogo).
- **Esforço:** Pequeno. **Impacto:** Médio.

#### Ponto 13.4 — Celular começa em 120 quadros por segundo
- **O problema:** num jogo calmo, 120 quadros por segundo dobra o trabalho do celular em relação a 60, sem ganho que o jogador perceba. Só pesa em celulares com tela de 120 Hz (iPhone Pro, muitos Android); em tela de 60 Hz o próprio celular já trava em 60.
- **Como resolver:** começar em 60 no celular, como no PC, e deixar 120 como opção. Jogadores que já mudaram a opção continuam com a escolha deles.
- **Esforço:** Pequeno. **Impacto:** Médio (bateria e calor).

#### Ponto 13.5 — Correções nas fotos e nos números da primeira rodada
- Fotos da primeira rodada que mostram "Jogo lento", imagem borrada ou serrilhado forte (por exemplo `mar-aberto-temporal-pc.png`, `artico-dia-pc.png`, `lenda-mar-kraken.png`) mostram o **teste por software**, não o que um jogador com placa de vídeo vê. Para página de loja e para julgar a arte, use as fotos `placa-de-video-*.jpg`.
- Os "250 a 400 desenhos por quadro" eram estimativa. O medido foi **6 a 35**. Mesclar peças continua útil, mas sai do "urgente".
- O que **continua valendo**: a resolução automática do celular cai muito na Amazônia com a Chalana (1 quarto dos pixels). Isso deve ser medido num celular de verdade antes de mexer.

#### Ponto 13.6 — O momento da captura é fraco para peixes raros
- **O problema:** um Abissal (1 em 10.000) aparece no mesmo cartãozinho de um Comum, com o peixe do tamanho de um ícone (`captura-abissal-pc.jpg` × `captura-comum-pc.jpg`).
- **Como resolver:** do Raro para cima, mostrar o peixe grande no meio da tela por 2 segundos (salto da água, respingo, brilho na cor da raridade, som próprio e vibração leve no celular). No Comum, fica como está.
- **Esforço:** Pequeno a médio. **Impacto:** Alto (é o momento que as pessoas filmam e mandam para os amigos).

#### Ponto 13.7 — O pirata que leva moedas briga com o nome "Maré Mansa"
- **O que vi no `BALANCEAMENTO.md`:** o pirata passa a cada 2 a 4 minutos e leva 10 de cada 100 moedas da pilha; só o gato bloqueia.
- **Acho:** perder moedas de tempos em tempos é tensão, não calma. E faz o gato virar "seguro obrigatório".
- **Proposta (precisa da sua aprovação):** transformar o pirata em chance (tocar nele a tempo dá um bônus) e deixar o gato dar um bônus extra, em vez de ser o único jeito de não perder.
- **Esforço:** Pequeno. **Impacto:** Médio.

#### Ponto 13.8 — Uma porta de venda que combina muito: PC na Steam, "no canto da tela"
- **O que vi:** o jogo já tem **"Janela flutuante"** (o jogo numa janelinha por cima das outras), pesca sozinho e tem visual calmo.
- **Acho:** jogos de "deixar no canto da tela enquanto trabalha" venderam bem na Steam nos últimos anos (por exemplo *Rusty's Retirement* e *Bongo Cat*). O Maré Mansa encaixa nesse estilo quase sem mudar nada.
- **Como resolver:** empacotar a versão web para PC (Tauri ou Electron), com uma janela fina na parte de baixo da tela e preço único baixo. Atenção: o save do PC também fica em outro "endereço" (ver 13.1), e a Steam pede para declarar se usou IA para gerar arte ou som.
- **Custo:** taxa da Steam de US\$ 100 por jogo (devolvida depois de US\$ 1.000 em vendas, pela regra que eu conheço — confira antes).
- **Esforço:** Médio. **Impacto:** Médio a alto. **`[PRECISA DA SUA APROVAÇÃO]`**

#### Ponto 13.9 — GitHub Pages e venda
- **Acho (conferir nos termos do GitHub):** o GitHub Pages não é feito para hospedar site cujo foco principal é vender. Enquanto o jogo for grátis, está tudo bem. Quando houver compra dentro do jogo na web, é melhor mudar para uma hospedagem própria (Cloudflare Pages ou Netlify têm plano grátis) — sempre depois do 13.1.

---

## Anexo: Galeria completa das 65 fotos (com o que está bom e o que está ruim em cada uma)

Todas as 65 fotos foram tiradas em servidor local (`http://127.0.0.1`), em resolução `2×` (`deviceScaleFactor: 2`), nas telas de celular deitado (`852×393`, toque/mobile) e PC (`1366×768`), salvas em `planos/analise-fotos/`.

> **Aviso da 2ª rodada:** estas 65 fotos foram desenhadas **por software**. O aviso "Jogo lento", a imagem borrada e o serrilhado forte que aparecem em algumas delas vêm do teste, não do jogo num aparelho com placa de vídeo. As fotos da parte G (`*.jpg`) foram feitas com placa de vídeo.

### A. Mapas — Dia, Noite e Temporal (Celular e PC)

1. **`analise-fotos/mar-aberto-dia-celular.png`** — Mar Aberto de dia no celular (`852×393`).
   - **Bom:** Paleta turquesa convidativa, ilhas e farol em camadas nítidas, tubarão e águas-vivas dão vida embaixo d'água, enquadramento da Chalana e HUD bem alinhados na tela do celular.
   - **Ruim:** 10 botões sem texto exigem adivinhar ícones; o ícone de Loja aparece redundante junto da pílula de moedas; a parede branca da Chalana já mostra cara de caixa lisa.
2. **`analise-fotos/mar-aberto-noite-celular.png`** — Mar Aberto à noite no celular (`852×393`).
   - **Bom:** Feixe de luz do farol distante e lua cheia criam bom clima noturno sem atrapalhar a leitura dos botões.
   - **Ruim:** As janelas da Chalana ficam totalmente apagadas à noite (perde aconchego); o aviso de moedas ("Dica da Benedita") cobre quase metade da cena submersa.
3. **`analise-fotos/mar-aberto-temporal-celular.png`** — Mar Aberto com temporal no celular (`852×393`).
   - **Bom:** Ondas mais altas, chuva inclinada, persianas da Chalana fechadas e tubarão passando no escuro dão sensação real de tempestade.
   - **Ruim:** A resolução reduzida no modo automático deixa a linha da vara serrilhada e o barco sem reflexo na água revolta.
4. **`analise-fotos/mar-aberto-dia-pc.png`** — Mar Aberto de dia no PC (`1366×768`).
   - **Bom:** Excelente nitidez em qualidade alta, todos os botões com texto legível, boa profundidade com veleiros, farol, cardume e tubarão.
   - **Ruim:** 19 botões nas bordas deixam o topo um pouco carregado; o papagaio verde quase se confunde com o bonsai verde no terraço da Chalana.
5. **`analise-fotos/mar-aberto-noite-pc.png`** — Mar Aberto à noite no PC (`1366×768`).
   - **Bom:** Clima sereno com lua, farol aceso, tubarão e águas-vivas iluminadas no azul profundo.
   - **Ruim:** A lua encosta bem atrás da pílula de moedas e da bandeira do barco; a cabine da Chalana continua fria/apagada por dentro.
6. **`analise-fotos/mar-aberto-temporal-pc.png`** — Mar Aberto com temporal no PC (`1366×768`).
   - **Bom:** Atmosfera dramática de chuva e ondas grandes, leitura clara do rodapé "18:45 ♦ Tempestade".
   - **Ruim:** No modo automático sob software, o jogo reduziu a resolução e exibiu "Dica da Benedita · Jogo lento?", deixando o barco borrado e serrilhado.
7. **`analise-fotos/artico-dia-celular.png`** — Ártico de dia no celular (`852×393`).
   - **Bom:** Montanhas facetadas com neve, icebergs submersos translúcidos e foca no gelo criam identidade forte e bem distinta do Mar Aberto.
   - **Ruim:** Linhas das varas extras ficam pixeladas e o corte da linha d'água contra o casco continua seco, sem espuma nem sombra submersa.
8. **`analise-fotos/artico-noite-celular.png`** — Ártico à noite no celular (`852×393`).
   - **Bom:** A aurora boreal verde e violeta no céu é um dos visuais mais bonitos do jogo inteiro.
   - **Ruim:** A Chalana apagada no meio da cena não ilumina o gelo ao redor; a lua fica quase colada na bandeira.
9. **`analise-fotos/artico-temporal-celular.png`** — Ártico com nevasca no celular (`852×393`).
   - **Bom:** Neve caindo, orca deslizando atrás do iceberg e persianas da Chalana fechadas contam uma história visual muito boa.
   - **Ruim:** A orca meio transparente atrás do bloco de gelo perde um pouco de contraste e as arestas das montanhas serrilham em resolução reduzida.
10. **`analise-fotos/artico-dia-pc.png`** — Ártico de dia no PC (`1366×768`).
    - **Bom:** Ótima composição ampla, com foca, pinguins/casinhas ao longe, cardume e Seu Chico cochilando (`Z z`) na Chalana.
    - **Ruim:** Serrilhado forte nas diagonais das montanhas quando a resolução automática cai; aviso "Jogo lento" polui o centro inferior.
11. **`analise-fotos/artico-noite-pc.png`** — Ártico à noite no PC (`1366×768`).
    - **Bom:** Aurora boreal e reflexo frio no mar dão forte apelo para fotos promocionais de loja.
    - **Ruim:** Lua posicionada atrás do mastro/bandeira; janela da cabine sem luz interna; resolução suave em modo automático.
12. **`analise-fotos/artico-temporal-pc.png`** — Ártico com nevasca no PC (`1366×768`).
    - **Bom:** Clima fechado convincente e contraste claro entre o vermelho do casco e o azul gelado da nevasca.
    - **Ruim:** Falta névoa/brilho nas luzes do barco para quebrar o cinza da tempestade; banner de desempenho ocupa a água.
13. **`analise-fotos/amazonia-dia-celular.png`** — Amazônia de dia no celular (`852×393`).
    - **Bom:** Traz um bioma brasileiro original com floresta em camadas, nuvens brancas e folhas flutuando no rio.
    - **Ruim:** **Ponto visual mais fraco dos 3 mapas:** a metade inferior inteira é um marrom-oliva chapado quase vazio (só 2 troncos borrados) e a floresta parece repetição de bolhas verdes.
14. **`analise-fotos/amazonia-noite-celular.png`** — Amazônia à noite no celular (`852×393`).
    - **Bom:** Vaga-lumes brilhando na mata dão charme tropical.
    - **Ruim:** **Bug real capturado na tela:** o rodapé exibe **"AMAZÔNIA · 22:09 ♦ Aurora boreal"**; a água vira um bloco marrom-escuro totalmente vazio e sem vida.
15. **`analise-fotos/amazonia-temporal-celular.png`** — Amazônia com temporal no celular (`852×393`).
    - **Bom:** Névoa branca subindo na linha das árvores e chuva fina criam clima úmido de floresta.
    - **Ruim:** O fundo submerso continua um bloco liso sem peixes, raízes detalhadas nem contraste, parecendo inacabado.
16. **`analise-fotos/amazonia-dia-pc.png`** — Amazônia de dia no PC (`1366×768`).
    - **Bom:** Palmeiras, árvores com flores rosas/amarelas e nuvens volumosas ajudam a diferenciar o céu.
    - **Ruim:** Em tela grande de PC, o vazio da metade inferior marrom e o padrão repetido das copas ficam ainda mais evidentes.
17. **`analise-fotos/amazonia-noite-pc.png`** — Amazônia à noite no PC (`1366×768`).
    - **Bom:** Vaga-lumes na margem direita criam pontos de interesse bonitos no escuro.
    - **Ruim:** Repete o **bug "22:10 ♦ Aurora boreal"** na Amazônia; a lua fica cortada atrás do botão Loja e a cabine da Chalana segue apagada.
18. **`analise-fotos/amazonia-temporal-pc.png`** — Amazônia com temporal no PC (`1366×768`).
    - **Bom:** Cortina de chuva diagonal e persianas fechadas na Chalana passam bem a ideia de temporal forte.
    - **Ruim:** A água do rio vira uma massa quase preta-amarronzada sem detalhes nem luz do barco refletindo.

### B. Barcos — Tela Cheia e de Perto (Clássico, Farol e Chalana)

19. **`analise-fotos/barco-classico-cheia.png`** — Barco Clássico em tela cheia (PC).
    - **Bom:** Proporção encantadora de barquinho de pesca artesanal, combina muito bem com a escala do oceano e das ilhas.
    - **Ruim:** Menos elementos vivos que os barcos maiores; pilha de moedas 2D parece grande demais em cima da caixa térmica.
20. **`analise-fotos/barco-classico-perto.png`** — Barco Clássico de perto.
    - **Bom:** Melhor silhueta dos 3 barcos, com lampião aceso, bandeira, boia salva-vidas, âncora pintada e cachorro caramelo na proa.
    - **Ruim:** Motor de popa muito simples/quadrado, caixa térmica sem relevo e falta de textura na madeira do casco.
21. **`analise-fotos/barco-farol-cheia.png`** — Barco Farol em tela cheia (PC).
    - **Bom:** Evolução visual super satisfatória sobre o Clássico, levando cachorro no teto e gato na proa.
    - **Ruim:** Cabine já começa a ficar bem quadrada vista de perfil.
22. **`analise-fotos/barco-farol-perto.png`** — Barco Farol de perto (na chuva).
    - **Bom:** Farolete amarelo no teto aceso com halo quente, porta de madeira com vigia redonda e pneus nas laterais dão personalidade.
    - **Ruim:** Cabine tem aparência "de caixinha" com cantos retos e paredes lisas sem textura; a pilha de moedas 2D flutua chapada sobre a popa 3D.
23. **`analise-fotos/barco-chalana-cheia.png`** — Barco Chalana em tela cheia (PC, alta nitidez).
    - **Bom:** Conceito de barco-casa riquíssimo (terraço, varal, 3 pets, 2 varas extras) que faz o jogador sentir conquista real.
    - **Ruim:** A lateral branca grande demais domina o centro da tela como um bloco plano; o papagaio verde se camufla em cima da árvore verde.
24. **`analise-fotos/barco-chalana-perto.png`** — Barco Chalana de perto (alta nitidez).
    - **Bom:** Dá para ver o capricho no interior pelas janelas (cortinas rosa, prateleira com potes e até bananas), sino, vasinhos e escada metálica.
    - **Ruim:** **Mostra sem filtro o limite da modelagem por código:** paredão branco liso sem tábuas nem sombras de contato, porta plana com risco branco pintado no vidro, árvore feita de 3 ovais verdes, defensas em cápsula simples e recorte seco do casco contra a água.

### C. Pescadores e Fantasias (de perto)

25. **`analise-fotos/pescador-chico-perto.png`** — Seu Chico de perto.
    - **Bom:** Rosto muito carismático (barba, bigode, bochecha corada, chapéu amarelo com emblema de peixe) — tem força real de mascote para ícone de loja!
    - **Ruim:** Braços e mãos são cilindros sem dedos nem articulação de pulso; botas são blocos quadrados; roupa sem textura de tecido nem sombra de contato.
26. **`analise-fotos/pescador-rosa-perto.png`** — Dona Rosa de perto.
    - **Bom:** Óculos redondos, brincos e coque dão identidade própria e muito acolhedora.
    - **Ruim:** Mesma rigidez nas mãos/braços e pés em blocos herdada do molde base.
27. **`analise-fotos/pescador-fantasia-1-perto.png`** — Fantasia Guardião da Floresta (Dona Rosa) de perto.
    - **Bom:** Chapéu de palha trançada com penas coloridas e vara verde dão variedade legal de cores e tema amazônico.
    - **Ruim:** As penas parecem palitinhos/cápsulas lisas e o colete segue o mesmo corpo cilíndrico duro sem dobras.
28. **`analise-fotos/pescador-fantasia-2-perto.png`** — Fantasia Boto Encantado (Dona Rosa) de perto.
    - **Bom:** Paleta branca e rosa suave bem limpa e diferenciada, incluindo a vara combinando.
    - **Ruim:** O branco liso sem textura nem sombra de oclusão deixa o tronco com cara de peça plástica monocromática.

### D. Pets e Bichos Visitantes (de perto)

29. **`analise-fotos/pets-barco-perto.png`** — Pets juntos na Chalana de perto.
    - **Bom:** Ver o cachorro na proa e o gato em cima da caixa no terraço dá sensação real de companhia e aconchego.
    - **Ruim:** Os pets ficam em pose de estátua dura; o gato no terraço divide espaço com o balão 2D de moedas (`79`) quase colado nele.
30. **`analise-fotos/pets-loja-perto.png`** — Os 3 pets de perto na aba Pets da Loja.
    - **Bom:** Cards limpos com troca rápida de cores e visual fofo no Cachorro e no Gato.
    - **Ruim:** **Evidencia dois problemas graves:** (1) o **Papagaio 3D** parece um pino de boliche verde com dois pés cinzentos; (2) a própria descrição oficial admite a **antissinergia** de ter que deixar Cachorro e Gato em terra para conseguir *Fishing Rush* e *Animal Rush*.
31. **`analise-fotos/bicho-mar-tubarao-perto.png`** — Tubarão no Mar Aberto.
    - **Bom:** Silhueta imponente, sombreado bem feito na barriga e na cauda, reação clara do Seu Chico (`!`) e cronômetro `Pausa 00:11` bem visível.
    - **Ruim:** Como é vetor 2D plano, não interage com os raios de luz submersos nem projeta sombra.
32. **`analise-fotos/bicho-mar-tartaruga-perto.png`** — Tartaruga no Mar Aberto.
    - **Bom:** Casco geométrico bonito, leitura imediata e combinação harmoniosa com as águas-vivas ao lado.
    - **Ruim:** Movimento e sombreamento bem simples se comparados a jogos subaquáticos 3D.
33. **`analise-fotos/bicho-mar-golfinhos-perto.png`** — Cardume de golfinhos no Mar Aberto.
    - **Bom:** Uma das cenas mais vivas do jogo — um golfinho saltando fora d'água enquanto dois nadam por baixo.
    - **Ruim:** Faltam respingos mais marcantes na entrada/saída do salto para reforçar o impacto visual.
34. **`analise-fotos/bicho-mar-gaivota-perto.png`** — Gaivota pousada no Barco Farol.
    - **Bom:** Interação adorável com o Seu Chico olhando para cima sorrindo para a ave no telhado.
    - **Ruim:** A gaivota é bem pequenina e 2D chapada em cima de um telhado 3D, causando leve estranheza de perspectiva.
35. **`analise-fotos/bicho-artico-orca-perto.png`** — Orca no Ártico.
    - **Bom:** Grande presença na tela, manchas brancas nítidas, leitura imediata do perigo e timer `Pausa 00:19`.
    - **Ruim:** Quando passa exatamente no centro inferior, a nadadeira encosta sobre o texto `ÁRTICO` no rodapé.
36. **`analise-fotos/bicho-artico-foca-perto.png`** — Foca mergulhando no Ártico.
    - **Bom:** Cena super simpática da foca mergulhando da placa de gelo bem perto do anzol enquanto outra observa atrás.
    - **Ruim:** O corpo da foca em ângulo de mergulho tem degradê mais simples que o das lendas do Ártico.
37. **`analise-fotos/bicho-artico-urso-perto.png`** — Família de urso polar + fisgada do Peixe Dourado.
    - **Bom:** Urso polar com dois filhotes no gelo é um detalhe encantador; o brilho dourado do peixe na linha chama atenção na hora!
    - **Ruim:** O rótulo exibe **"GOLD FISH · AGORA!"** em inglês no meio de uma interface toda em português.
38. **`analise-fotos/bicho-amazonia-jacare-perto.png`** — Jacaré-açu na Amazônia (durante Pororoca).
    - **Bom:** Arte vetorial do jacaré muito bem detalhada (dentes, escamas do dorso, olho amarelo, cauda listrada); aviso de Pororoca no topo dá clima de evento.
    - **Ruim:** **Bug visual claro:** o cronômetro `Pausa 00:20` à direita mostra um **ícone de tubarão** para o jacaré; e o fundo submerso continua um marrom chapado sem vida.
39. **`analise-fotos/bicho-amazonia-boto-perto.png`** — Botos-cor-de-rosa na Amazônia ao anoitecer.
    - **Bom:** Botos rosados se destacam bem no rio escuro com vaga-lumes no fundo.
    - **Ruim:** Silhueta e sombreamento dos botos são bem mais simples que o jacaré e as lendas.
40. **`analise-fotos/bicho-amazonia-arara-perto.png`** — Arara-vermelha pousada no Farol na Amazônia.
    - **Bom:** Cores vibrantes (vermelho/amarelo/azul) trazem brasilidade e alegria, com Seu Chico reagindo feliz.
    - **Ruim:** Muito pequena na escala da tela e em 2D plano sobre o barco 3D.

### E. Peixes por Raridade e Lendas nos 3 Mapas

41. **`analise-fotos/peixes-colecao-raridades.png`** — Grade da Coleção (Comuns).
    - **Bom:** Cartões muito atraentes, numeração clara (`001` a `015`), filtros por mapa e por todas as 9 raridades organizados no topo.
    - **Ruim:** Os fundos pintados de coral são riquíssimos e fazem os peixes 3D lisos parecerem mais simples em contraste; a barra da Dica da Benedita corta a terceira fileira.
42. **`analise-fotos/peixes-colecao-lendarios.png`** — Grade da Coleção filtrada em Lendários.
    - **Bom:** Ajuda a ver os grandes objetivos do Mar Aberto numa tela só.
    - **Ruim:** **Expõe o limite do gerador procedural:** 6 tubarões lendários (inclusive o *Tubarão-branco*) têm cara de peixinho fofo de aquário com olho gigante redondo, perdendo imponência.
43. **`analise-fotos/peixe-detalhe-comum.png`** — Ficha 3D de peixe Comum (Peixe-palhaço).
    - **Bom:** Cartão limpo, opções "Girar em 3D" e "Ampliar", estatísticas de capturas e peso bem legíveis; o estilo fofo funciona bem para o Peixe-palhaço.
    - **Ruim:** Fundo ilustrado muito mais detalhado que o modelo 3D liso; sem textura de escamas nem reflexo de água no peixe.
44. **`analise-fotos/peixe-detalhe-raro.png`** — Ficha 3D de peixe Raro (Peixe-anjo).
    - **Bom:** Cores amarelo e azul vibrantes e botão prático "Localizar no mapa · Arcos de Coral".
    - **Ruim:** Nadadeiras triangulares bem simples e mesmo molde de olho esférico dos comuns.
45. **`analise-fotos/peixe-detalhe-epico.png`** — Ficha 3D de peixe Épico (Peixe-espada).
    - **Bom:** Vela dorsal e bico fino diferenciam bem dos peixes redondos; fundo de kelp com raios solares é lindo.
    - **Ruim:** Corpo prateado muito liso e olho fofo demais para um predador veloz.
46. **`analise-fotos/peixe-detalhe-lendario.png`** — Ficha 3D de peixe Lendário (Marlim-azul).
    - **Bom:** Cores fortes e ficha organizada.
    - **Ruim:** Quase idêntico em silhueta ao *Peixe-espada* (Épico), só trocando cor e altura da dorsal — diminui a sensação de raridade especial.
47. **`analise-fotos/peixe-detalhe-abissal.png`** — Ficha 3D de peixe Abissal (Leviatã Abissal, 1 em 10.000).
    - **Bom:** Fundo roxo bioluminescente é super atmosférico e os espinhos ciano chamam atenção.
    - **Ruim:** Um peixe de **1 em 10.000** parecer uma lagarta cilíndrica lisa com triângulos espetados e olhinho fofo decepciona frente à raridade extrema.
48. **`analise-fotos/lenda-mar-kraken.png`** — Lenda Kraken no Mar Aberto.
    - **Bom:** Visual espetacular! Tentáculos abraçando o barco e olhos brilhantes gigantes embaixo d'água criam momento memorável; lampião da porta da Chalana aceso aquece a cena.
    - **Ruim:** O banner "Jogo lento" cortou exatamente os olhos do Kraken (falta suprimir dicas não urgentes durante aparição de lenda!).
49. **`analise-fotos/lenda-mar-baleia.png`** — Lenda Baleia Celestial no Mar Aberto.
    - **Bom:** Constelações brilhantes no dorso da baleia e olhar gentil casam perfeitamente com o espírito mágico e calmo do jogo.
    - **Ruim:** Mesma interferência do banner de desempenho embaixo e janelas da Chalana sem luz interna.
50. **`analise-fotos/lenda-artico-raposa.png`** — Lenda Raposa das Neves no Ártico.
    - **Bom:** Uma das artes mais bonitas do jogo inteiro — cauda luminosa, traço elegante, contraste perfeito com a aurora boreal, e Seu Chico subindo a escada da Chalana ao fundo!
    - **Ruim:** Nenhum defeito grave na lenda em si; só o contraste de resolução quando o jogo reduz qualidade no modo automático.
51. **`analise-fotos/lenda-artico-serpente.png`** — Lenda Serpente de Ymir no Ártico.
    - **Bom:** Presença épica, escamas bem desenhadas, espinhos brilhantes e composição digna de capa/vídeo de loja!
    - **Ruim:** A lua cheia encostou atrás da bandeira da Chalana; banner de dica distrai no rodapé.
52. **`analise-fotos/lenda-amazonia-boitata.png`** — Lenda Boitatá na Amazônia (estilo vetor atualizado).
    - **Bom:** Imponente, ameaçador e perfeitamente alinhado com o padrão visual da Serpente de Ymir; o fogo contrasta muito bem com a chuva escura.
    - **Ruim:** O rio marrom vazio embaixo tira parte do brilho da composição (não há reflexo do fogo na água!).
53. **`analise-fotos/lenda-amazonia-iara.png`** — Lenda Iara na Amazônia (rig em camadas `.webp`).
    - **Bom:** Notas musicais flutuando e silhueta reconhecível da sereia amazônica.
    - **Ruim:** Estilo de ilustração cartoon 2D completamente diferente do Boitatá e das lendas do Ártico, quebrando a unidade artística do mapa.
54. **`analise-fotos/lenda-amazonia-mapinguari.png`** — Lenda Mapinguari na Amazônia (+ captura de Matrinxã + Macaco espantado).
    - **Bom:** Mostra o jogo vivo com várias interações acontecendo (cartão de captura nítido `Matrinxã · Incomum · 3,23 kg`, gato defendendo a Chalana com `FFF!`).
    - **Ruim:** O **Mapinguari tem aspecto pixelado com serrilhado gritante** que briga feio com todo o resto do jogo; além disso, o texto `XÔ, MACACO!` encosta quase no cartão de captura.

### F. Telas de Interface (Celular e PC)

55. **`analise-fotos/tela-loja-melhorias.png`** — Loja (aba Melhorias) no celular.
    - **Bom:** Botões dourados de preço grandes e fáceis de tocar, contraste excelente e informação clara de renda/hora antes e depois da compra.
    - **Ruim:** Parágrafo de regras no topo é um bloco denso de 3 linhas cheio de números antes da primeira melhoria; texto redundante `+12,5 de visitas (+12,5)` em *Amigo dos Animais*.
56. **`analise-fotos/tela-loja-barcos.png`** — Loja (aba Barcos) no celular.
    - **Bom:** Prévias 3D de Chalana e Farol super nítidas, muito mais bonitas que em baixa resolução.
    - **Ruim:** No celular deitado (`393 px` de altura), as fotos ocupam toda a tela e **empurram preço, descrição e botão de compra/uso para fora da área visível**.
57. **`analise-fotos/tela-colecao.png`** — Coleção no celular.
    - **Bom:** Layout em 4 colunas muito limpo, legível e gostoso de navegar no toque.
    - **Ruim:** A troca de mapa (botão `Ártico` no canto esquerdo) cicla um por vez em vez de mostrar abas diretas `Mar Aberto | Ártico | Amazônia` (como o Diário já faz bem).
58. **`analise-fotos/tela-diario.png`** — Diário de Bordo no celular.
    - **Bom:** **Melhor tela de interface do jogo!** Visual de caderno de papel envelhecido, 5 abas claras no topo, barra de progresso em 4 etapas e botão direto "Iniciar e navegar".
    - **Ruim:** Na parte inferior direita, o selo de recompensa (`AO CONFIRMAR · CASCO FANTASMA · +6.160 MOEDAS`) fica bem rente à borda da tela de 393 px.
59. **`analise-fotos/tela-conquistas.png`** — Conquistas no celular.
    - **Bom:** Filtros claros, carimbos "NOVA" em destaque, contador `19 / 39` e boa leitura em duas colunas.
    - **Ruim:** Aba **`Gold Fish`** em inglês destoando de todas as outras abas em português.
60. **`analise-fotos/tela-mapa.png`** — Carta Náutica (Mapa) no celular.
    - **Bom:** Arte belíssima de mapa náutico ilustrado, rota tracejada clara, busca por espécie excelente e lista de espécies da região na lateral.
    - **Ruim:** O botão de viajar para o Ártico ou Amazônia fica escondido abaixo da rolagem lateral no celular, não saltando à vista de primeira.
61. **`analise-fotos/tela-personalizar.png`** — Personalizar no PC.
    - **Bom:** Prévia ao vivo do pescador no próprio barco atual, troca imediata entre Seu Chico e Dona Rosa e barra especial para o Casaco do Ártico.
    - **Ruim:** Banner "Dica da Benedita" corta parte do texto de contagem `44 / 44 peças` na parte inferior do modal.
62. **`analise-fotos/tela-bonus-diario.png`** — Presente Diário da Benedita no celular.
    - **Bom:** Visual bonito dos 5 cartões e botão amarelo chamativo "Pegar presente".
    - **Ruim:** **Falta fundo escuro atrás do modal** (notificação de Conquista e Dica da Benedita vazam por trás!); em telas baixas de celular o jogo esconde o subtítulo do que vem em cada dia (o Dia 5 vira só "Baú da Maré").
63. **`analise-fotos/tela-bau.png`** — Tela de abrir Baú no celular.
    - **Bom:** Limpa, centralizada, com raios luminosos, os 4 losangos de toque e cara genuína de jogo mobile bem polido.
    - **Ruim:** O contador no botão de baú do canto inferior direito atrás do modal aparece `0` enquanto o texto central diz `2 baús guardados`.
64. **`analise-fotos/tela-ranking.png`** — Tela de Ranking no celular.
    - **Bom:** Estrutura limpa de abas Semanal/Geral e categorias de recorde.
    - **Ruim:** **Bloqueador comercial crítico:** exibe a frase *"O ranking da turma fica no link do jogo no ChatGPT. Aqui ficam seus recordes pessoais."* e deixa o botão *"Entrar no ranking"* ativo mesmo sem servidor online.
65. **`analise-fotos/tela-celular-em-pe.png`** — Celular em pé (`393×852`).
    - **Bom:** Tela de aviso limpa, com ícone animado e botão para tentar tela cheia horizontal.
    - **Ruim:** **Bloqueia completamente o uso com uma mão em pé**, o que é um grande obstáculo para jogo casual de celular vendido em loja.

### G. Fotos da 2ª rodada (placa de vídeo real, JPG)

66. **`analise-fotos/captura-comum-pc.jpg`** — Momento da captura de um Comum (Peixe-palhaço).
    - **Bom:** Cartão limpo no alto, não atrapalha a cena; a cena do Mar Aberto com placa de vídeo é nítida e bonita.
    - **Ruim:** O peixe é do tamanho de um ícone.
67. **`analise-fotos/captura-raro-pc.jpg`** — Captura de um Raro (Peixe-leão).
    - **Bom:** Etiqueta da raridade com cor própria.
    - **Ruim:** Mesmo cartão e mesmo tamanho do Comum; nada na cena comemora.
68. **`analise-fotos/captura-lendario-pc.jpg`** — Captura de um Lendário (Tubarão-baleia).
    - **Bom:** O jogo avisa a raridade na etiqueta.
    - **Ruim:** Um tubarão-baleia lendário aparece como um peixinho redondo no mesmo cartão pequeno. Momento de festa desperdiçado.
69. **`analise-fotos/captura-mitico-pc.jpg`** — Captura de um Mítico.
    - **Bom:** Cartão legível mesmo com o mar agitado.
    - **Ruim:** Igual aos outros; o jogador quase não percebe que pegou algo muito raro.
70. **`analise-fotos/captura-abissal-pc.jpg`** — Captura de um Abissal (Jörmungandr), na tempestade.
    - **Bom:** A tempestade com a lanterna do barco é linda.
    - **Ruim:** Peixe de 1 em 10.000 no mesmo cartãozinho do Comum.
71. **`analise-fotos/lenda-artico-narval.jpg`** — Lenda Narval de ouro no Ártico.
    - **Bom:** Chifre dourado e silhueta forte, combina com o estilo do Ártico.
    - **Ruim:** Fica cortada na borda esquerda da tela no começo da aparição.
72. **`analise-fotos/lenda-artico-cervo.jpg`** — Lenda Cervo de cristal no Ártico.
    - **Bom:** Cristal claro e brilhante, muito bonito contra o céu rosado.
    - **Ruim:** Parte do corpo some na borda esquerda; pequeno em relação ao barco.
73. **`analise-fotos/lenda-amazonia-onca.jpg`** — Lenda Onça no temporal da Amazônia.
    - **Bom:** Onça simpática, bem desenhada, encaixa no clima de chuva.
    - **Ruim:** É uma pintura 2D com traço diferente do barco 3D e do Boitatá; a água embaixo vira quase preto.
74. **`analise-fotos/lenda-amazonia-boto.jpg`** — Lenda Boto cor-de-rosa.
    - **Bom:** O rosa se destaca bem no rio escuro.
    - **Ruim:** Desenho simples demais para uma lenda; parece um bicho visitante comum.
75. **`analise-fotos/lenda-mar-navio.jpg`** — Lenda Navio fantasma no Mar Aberto.
    - **Bom:** Ideia ótima e cor verde-fantasma clara.
    - **Ruim:** Aparece pequeno, no canto direito, quase saindo da tela. Passa despercebido.
76. **`analise-fotos/pescador-chico-fantasia-viking.jpg`** — Seu Chico de Viking (de perto, no Clássico).
    - **Bom:** Capacete com chifres e barba ficam muito simpáticos; boa foto para ícone e loja.
    - **Ruim:** Mãos em bolinha e corpo em blocos, como nas outras fantasias.
77. **`analise-fotos/pescador-chico-fantasia-boto.jpg`** — Seu Chico de Boto encantado.
    - **Bom:** Cores claras e chapéu branco bem diferentes da roupa normal.
    - **Ruim:** Roupa branca lisa, sem dobras nem sombra, parece plástico.
78. **`analise-fotos/pescador-rosa-fantasia-rainha.jpg`** — Dona Rosa de Rainha.
    - **Bom:** Coroa e capa dão leitura imediata.
    - **Ruim:** Mesmo corpo duro do molde base.
79. **`analise-fotos/pescador-rosa-fantasia-natal.jpg`** — Dona Rosa de Natal.
    - **Bom:** Gorro e bandeira de Natal combinam; ótima para evento de fim de ano.
    - **Ruim:** O balão "Cheia" e a pilha de moedas ficam colados ao rosto dela, disputando atenção.
80. **`analise-fotos/comeco-1-abertura-celular.jpg`** — Primeira tela de um jogador novo.
    - **Bom:** A Benedita se apresenta com texto curto e amigável.
    - **Ruim:** A primeira coisa que a pessoa vê é uma caixa de texto por cima de uma cena escura, não o jogo.
81. **`analise-fotos/comeco-2-agora-celular.jpg`** — Tutorial: "Espere o Agora!".
    - **Bom:** Explica a fisgada.
    - **Ruim:** Explica com texto em vez de mostrar; usa "Gold Fish" em inglês.
82. **`analise-fotos/comeco-3-primeiros-minutos-celular.jpg`** — Depois de uns 4 minutos de jogo.
    - **Bom:** Dica sobre a caixinha e o pirata aparece na hora certa.
    - **Ruim:** Só 2 peixes e 21 moedas; ainda há caixa de dica cobrindo a água.
83. **`analise-fotos/volta-depois-de-2h-celular.jpg`** — Volta depois de 2 horas fechado.
    - **Bom:** O save voltou certinho.
    - **Ruim:** **Nada foi pescado** enquanto o jogo estava fechado (mesmos 3 peixes e 99 moedas).
84. **`analise-fotos/placa-de-video-mar-aberto-temporal-pc.jpg`** — Mar Aberto na tempestade (placa de vídeo).
    - **Bom:** A foto mais bonita do jogo: onda alta, chuva, lanterna acesa, farol ao fundo. Serve para a loja.
    - **Ruim:** Barco sem reflexo nem sombra na água.
85. **`analise-fotos/placa-de-video-artico-dia-pc.jpg`** — Ártico de dia (placa de vídeo).
    - **Bom:** Nítido, sem serrilhado e sem o aviso "Jogo lento" da primeira rodada.
    - **Ruim:** O fundo submerso azul é grande e vazio.
86. **`analise-fotos/placa-de-video-amazonia-dia-pc.jpg`** — Amazônia de dia (placa de vídeo).
    - **Bom:** Nítida, mata com flores e palmeiras.
    - **Ruim:** Mesmo com imagem boa, a metade de baixo continua marrom e vazia: o problema é de arte, não de qualidade de imagem.
87. **`analise-fotos/aviso-moedas-por-cima-pc.jpg`** — Aviso de moedas por cima do balão (Ártico, com urso polar).
    - **Bom:** Urso com filhotes e foca no gelo deixam a cena viva.
    - **Ruim:** "+2 MOEDAS · Pelo peixe, na caixinha" fica em cima do balão de moedas do barco; os dois ficam ilegíveis.
88. **`analise-fotos/bicho-artico-filhote-foca.jpg`** — Filhote de foca no Ártico, ao pôr do sol.
    - **Bom:** Filhote fofo pulando do gelo; céu rosado muito bonito.
    - **Ruim:** Aviso "Caixinha cheia!" no meio da tela, por cima do barco.
89. **`analise-fotos/bicho-amazonia-tracaja.jpg`** — Tracajá nadando na Amazônia.
    - **Bom:** Bicho brasileiro reconhecível, nadando perto do anzol.
    - **Ruim:** Pequeno e escuro contra a água marrom; quase some.
90. **`analise-fotos/bicho-amazonia-macaco-ladrao.jpg`** — Macacos-ladrões no telhado da Chalana.
    - **Bom:** A ideia (macaco-prego roubando a caixinha) é engraçada e bem brasileira.
    - **Ruim:** Os macacos 3D são tão pequenos que parecem dois borrões marrons.
91. **`analise-fotos/tela-aquario-pc.jpg`** — Aquário.
    - **Bom:** Tela bonita e calma, com os peixes pescados nadando entre corais. Ótima para "olhar e relaxar".
    - **Ruim:** Os peixes simples ficam ainda mais evidentes ao lado do fundo pintado detalhado.
92. **`analise-fotos/tela-configuracoes-pc.jpg`** — Configurações.
    - **Bom:** Opções claras de qualidade e de quadros por segundo, com explicação.
    - **Ruim:** Falta "Exportar / Importar save" (ver 13.1) e um tamanho de letra maior.
